import{$ as e,$n as t,A as n,Ar as r,At as i,B as a,Bn as o,Br as s,Bt as c,C as l,Cr as u,Ct as d,D as f,Dr as p,Dt as m,E as h,Er as g,Et as _,F as v,Fn as y,Fr as b,Ft as x,G as S,Gn as C,Gt as w,H as T,Hr as E,Ht as D,I as O,Ir as k,It as A,J as ee,Jn as j,Jt as M,K as N,Kn as P,Kt as F,L as te,Ln as ne,Lr as re,Lt as ie,M as ae,Mr as oe,Mt as I,N as se,Nn as L,Nr as R,Nt as z,O as ce,Or as le,Ot as ue,P as de,Pn as fe,Pr as pe,Pt as me,Q as he,Qn as ge,Qt as _e,R as ve,Rn as ye,Rr as be,Rt as xe,S as Se,Sr as Ce,St as we,T as Te,Tr as Ee,Tt as De,U as Oe,Ut as ke,V as Ae,Vr as je,Vt as Me,W as Ne,Wt as B,X as Pe,Xn as Fe,Xt as Ie,Y as Le,Yn as V,Yt as H,Z as U,_ as Re,_r as ze,_t as Be,a as Ve,ar as He,at as Ue,br as We,bt as Ge,c as Ke,cr as qe,ct as Je,dt as Ye,er as Xe,et as Ze,f as Qe,fr as $e,ft as et,g as tt,gr as nt,gt as rt,h as it,hr as at,ht as ot,i as st,ir as ct,j as W,jr as lt,jt as ut,k as dt,kr as ft,kt as pt,l as mt,lr as ht,lt as gt,m as _t,mr as vt,mt as yt,n as bt,nn as xt,nr as St,nt as Ct,o as wt,or as Tt,ot as Et,p as Dt,pt as Ot,q as kt,qn as At,qt as jt,r as Mt,rn as Nt,rr as Pt,rt as Ft,s as It,sr as Lt,st as Rt,tr as zt,tt as Bt,u as Vt,ur as Ht,ut as Ut,v as Wt,vr as Gt,vt as Kt,w as qt,wr as Jt,wt as Yt,x as Xt,xr as Zt,xt as Qt,y as $t,yr as G,yt as en,z as tn,zn as nn,zr as rn,zt as an}from"./Mapa3D-CJKbLoif.js";function on(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var cn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new h(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _},alphaMap:{value:null},alphaMapTransform:{value:new _},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _}},envmap:{envMap:{value:null},envMapRotation:{value:new _},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new h(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new h(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _},alphaTest:{value:0},uvTransform:{value:new _}},sprite:{diffuse:{value:new h(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _},alphaMap:{value:null},alphaMapTransform:{value:new _},alphaTest:{value:0}}},ln={basic:{uniforms:R([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:cn.meshbasic_vert,fragmentShader:cn.meshbasic_frag},lambert:{uniforms:R([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new h(0)},envMapIntensity:{value:1}}]),vertexShader:cn.meshlambert_vert,fragmentShader:cn.meshlambert_frag},phong:{uniforms:R([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new h(0)},specular:{value:new h(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:cn.meshphong_vert,fragmentShader:cn.meshphong_frag},standard:{uniforms:R([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new h(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cn.meshphysical_vert,fragmentShader:cn.meshphysical_frag},toon:{uniforms:R([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new h(0)}}]),vertexShader:cn.meshtoon_vert,fragmentShader:cn.meshtoon_frag},matcap:{uniforms:R([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:cn.meshmatcap_vert,fragmentShader:cn.meshmatcap_frag},points:{uniforms:R([K.points,K.fog]),vertexShader:cn.points_vert,fragmentShader:cn.points_frag},dashed:{uniforms:R([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cn.linedashed_vert,fragmentShader:cn.linedashed_frag},depth:{uniforms:R([K.common,K.displacementmap]),vertexShader:cn.depth_vert,fragmentShader:cn.depth_frag},normal:{uniforms:R([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:cn.meshnormal_vert,fragmentShader:cn.meshnormal_frag},sprite:{uniforms:R([K.sprite,K.fog]),vertexShader:cn.sprite_vert,fragmentShader:cn.sprite_frag},background:{uniforms:{uvTransform:{value:new _},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cn.background_vert,fragmentShader:cn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _}},vertexShader:cn.backgroundCube_vert,fragmentShader:cn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cn.cube_vert,fragmentShader:cn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cn.equirect_vert,fragmentShader:cn.equirect_frag},distance:{uniforms:R([K.common,K.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cn.distance_vert,fragmentShader:cn.distance_frag},shadow:{uniforms:R([K.lights,K.fog,{color:{value:new h(0)},opacity:{value:1}}]),vertexShader:cn.shadow_vert,fragmentShader:cn.shadow_frag}};ln.physical={uniforms:R([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _},sheen:{value:0},sheenColor:{value:new h(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _},attenuationDistance:{value:0},attenuationColor:{value:new h(0)},specularColor:{value:new h(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _}}]),vertexShader:cn.meshphysical_vert,fragmentShader:cn.meshphysical_frag};var un={r:0,b:0,g:0},dn=new m,fn=new _;fn.set(-1,0,0,0,1,0,0,0,1);function pn(e,t,n,r,i,a){let o=new h(0),s=i===!0?0:1,c,l,u=null,d=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function g(t){let r=!1,i=m(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(t,n){let i=m(n);i&&i.isCubeTexture?(l===void 0&&(l=new ue(new Re(1,1,1),new j({name:`BackgroundCubeMaterial`,uniforms:Ee(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fn),l.material.toneMapped=f.getTransfer(i.colorSpace)!==P,(u!==i||d!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ue(new B(2,2),new j({name:`BackgroundMaterial`,uniforms:Ee(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=f.getTransfer(i.colorSpace)!==P,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function v(t,r){t.getRGB(un,lt(e)),n.buffers.color.setClear(un.r,un.g,un.b,r,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:g,addToRenderList:_,dispose:y}}function mn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function hn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function gn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(b(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&b(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&b(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:C}}function _n(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ke,s=new _,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vn=class extends u{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new n(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Re(5,5,5),i=new j({name:`CubemapFromEquirect`,uniforms:Ee(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ue(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rt),new ce(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yn=256,bn=3,xn=20,Sn=256,Cn=16,wn=3,Tn=new G,En=new h,Dn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ce(1,10,null),this._boxMesh=new ue(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(En));let h=new ce(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yn,ft(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=On(e,!1,!1),n=Math.log2(e)-bn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=On(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=An(),this._integrationMaterial=jn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function On(e,t,n){return new vn(e,{minFilter:Be,generateMipmaps:t,type:he,colorSpace:en,depthBuffer:n})}function kn(e,t,n){return new j({name:e,uniforms:t,vertexShader:cn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function An(){return kn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sn}u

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
	`)}function jn(){return kn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cn}},`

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
	`)}function Mn(){return kn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xn}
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
	`)}function Nn(){return kn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Pn(){return kn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new vn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Dn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Dn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function In(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&k(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ln(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0?(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++,t):t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?qe:Lt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Rn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function zn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:le(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Bn(e,t,n){let r=new WeakMap,i=new We;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new se(h,p,m,u);g.type=kt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Gt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Vn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Hn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Un(e,t,n,r,i,a){let o=new u(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,d=null,p=new $t;p.setAttribute(`position`,new N([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new N([0,2,0,0,2,0],2));let m=new y({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(p,m),g=new c(-1,1,1,-1,0,1),_=null,v=null,b=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&s===null&&(s=new u(t,n,{type:he,depthBuffer:!1,stencilBuffer:!1}),l=new u(t,n,{type:he,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new te(t,n),a===!0&&(d.format=O,d.type=$e)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,b=!0;let n=o,r=s;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},f.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=Hn[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(h,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),p.dispose(),m.dispose()}}var Wn=new Pt,Gn=new te(1,1),Kn=new dt(1),qn=new se,Jn=new ae,Yn=new n,Xn=[],Zn=[],Qn=new Float32Array(16),$n=new Float32Array(9),er=new Float32Array(4);function tr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Xn[i];if(a===void 0&&(a=new Float32Array(i),Xn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ir(e,t){let n=Zn[t];n===void 0&&(n=new Int32Array(t),Zn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ar(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nr(n,t))return;e.uniform2fv(this.addr,t),rr(n,t)}}function sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nr(n,t))return;e.uniform3fv(this.addr,t),rr(n,t)}}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nr(n,t))return;e.uniform4fv(this.addr,t),rr(n,t)}}function lr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rr(n,t)}else{if(nr(n,r))return;er.set(r),e.uniformMatrix2fv(this.addr,!1,er),rr(n,r)}}function ur(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rr(n,t)}else{if(nr(n,r))return;$n.set(r),e.uniformMatrix3fv(this.addr,!1,$n),rr(n,r)}}function dr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rr(n,t)}else{if(nr(n,r))return;Qn.set(r),e.uniformMatrix4fv(this.addr,!1,Qn),rr(n,r)}}function fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nr(n,t))return;e.uniform2iv(this.addr,t),rr(n,t)}}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nr(n,t))return;e.uniform3iv(this.addr,t),rr(n,t)}}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nr(n,t))return;e.uniform4iv(this.addr,t),rr(n,t)}}function gr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nr(n,t))return;e.uniform2uiv(this.addr,t),rr(n,t)}}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nr(n,t))return;e.uniform3uiv(this.addr,t),rr(n,t)}}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nr(n,t))return;e.uniform4uiv(this.addr,t),rr(n,t)}}function br(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?br(Gn):Wn,n.setTexture2D(t||a,i)}function Sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Jn,i)}function Cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?br(Kn):Yn,n.setTextureCube(t||a,i)}function wr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||qn,i)}function Tr(e){switch(e){case 5126:return ar;case 35664:return or;case 35665:return sr;case 35666:return cr;case 35674:return lr;case 35675:return ur;case 35676:return dr;case 5124:case 35670:return fr;case 35667:case 35671:return pr;case 35668:case 35672:return mr;case 35669:case 35673:return hr;case 5125:return gr;case 36294:return _r;case 36295:return vr;case 36296:return yr;case 35678:case 36198:case 36298:case 36306:case 35682:return xr;case 35679:case 36299:case 36307:return Sr;case 35680:case 36300:case 36308:case 36293:return Cr;case 36289:case 36303:case 36311:case 36292:return wr}}function Er(e,t){e.uniform1fv(this.addr,t)}function Dr(e,t){let n=tr(t,this.size,2);e.uniform2fv(this.addr,n)}function Or(e,t){let n=tr(t,this.size,3);e.uniform3fv(this.addr,n)}function kr(e,t){let n=tr(t,this.size,4);e.uniform4fv(this.addr,n)}function Ar(e,t){let n=tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jr(e,t){let n=tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mr(e,t){let n=tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nr(e,t){e.uniform1iv(this.addr,t)}function Pr(e,t){e.uniform2iv(this.addr,t)}function Fr(e,t){e.uniform3iv(this.addr,t)}function Ir(e,t){e.uniform4iv(this.addr,t)}function Lr(e,t){e.uniform1uiv(this.addr,t)}function Rr(e,t){e.uniform2uiv(this.addr,t)}function zr(e,t){e.uniform3uiv(this.addr,t)}function Br(e,t){e.uniform4uiv(this.addr,t)}function Vr(e,t,n){let r=this.cache,i=t.length,a=ir(n,i);nr(r,a)||(e.uniform1iv(this.addr,a),rr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?br(Gn):Wn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Hr(e,t,n){let r=this.cache,i=t.length,a=ir(n,i);nr(r,a)||(e.uniform1iv(this.addr,a),rr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Jn,a[e])}function Ur(e,t,n){let r=this.cache,i=t.length,a=ir(n,i);nr(r,a)||(e.uniform1iv(this.addr,a),rr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?br(Kn):Yn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Wr(e,t,n){let r=this.cache,i=t.length,a=ir(n,i);nr(r,a)||(e.uniform1iv(this.addr,a),rr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||qn,a[e])}function Gr(e){switch(e){case 5126:return Er;case 35664:return Dr;case 35665:return Or;case 35666:return kr;case 35674:return Ar;case 35675:return jr;case 35676:return Mr;case 5124:case 35670:return Nr;case 35667:case 35671:return Pr;case 35668:case 35672:return Fr;case 35669:case 35673:return Ir;case 5125:return Lr;case 36294:return Rr;case 36295:return zr;case 36296:return Br;case 35678:case 36198:case 36298:case 36306:case 35682:return Vr;case 35679:case 36299:case 36307:return Hr;case 35680:case 36300:case 36308:case 36293:return Ur;case 36289:case 36303:case 36311:case 36292:return Wr}}var Kr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tr(t.type)}},qr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gr(t.type)}},Jr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Yr=/(\w+)(\])?(\[|\.)?/g;function Xr(e,t){e.seq.push(t),e.map[t.id]=t}function Zr(e,t,n){let r=e.name,i=r.length;for(Yr.lastIndex=0;;){let a=Yr.exec(r),o=Yr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Xr(n,l===void 0?new Kr(s,e,t):new qr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Jr(s),Xr(n,e)),n=e}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Zr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function $r(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ei=37297,ti=0;function ni(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ri=new _;function ii(e){f._getMatrix(ri,f.workingColorSpace,e);let t=`mat3( ${ri.elements.map(e=>e.toFixed(4))} )`;switch(f.getTransfer(e)){case Ge:return[t,`LinearTransferOETF`];case P:return[t,`sRGBTransferOETF`];default:return b(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ai(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ni(e.getShaderSource(t),r)}return i}function oi(e,t){let n=ii(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var si={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ci(e,t){let n=si[t];return n===void 0?(b(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var li=new G;function ui(){return f.getLuminanceCoefficients(li),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${li.x.toFixed(4)}, ${li.y.toFixed(4)}, ${li.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function di(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mi).join(`
`)}function fi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mi(e){return e!==``}function hi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _i=/^[ \t]*#include +<([\w\d./]+)>/gm;function vi(e){return e.replace(_i,yi)}function yi(e,t){let n=cn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vi(n)}var bi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xi(e){return e.replace(bi,Si)}function Si(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ci(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var wi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ti(e){return wi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ei={302:`ENVMAP_MODE_REFRACTION`};function Di(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ei[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Oi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ki(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Oi[e.combine]||`ENVMAP_BLENDING_NONE`}function Ai(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ti(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Di(n),d=ki(n),f=di(n),p=fi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mi).join(`
`),g.length>0&&(g+=`
`)):(h=[Ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mi).join(`
`),g=[Ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:cn.tonemapping_pars_fragment,n.toneMapping===0?``:ci(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,cn.colorspace_pars_fragment,oi(`linearToOutputTexel`,n.outputColorSpace),ui(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mi).join(`
`)),o=vi(o),o=hi(o,n),o=gi(o,n),s=vi(s),s=hi(s,n),s=gi(s,n),o=xi(o),s=xi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,x=$r(i,i.VERTEX_SHADER,v),S=$r(i,i.FRAGMENT_SHADER,y);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=ai(i,x,`vertex`),n=ai(i,S,`fragment`);le(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):b(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new Qr(i,m),T=pi(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ei)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ti++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var ji=0,Mi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ni(e),t.set(e,n)),n}},Ni=class{constructor(e){this.id=ji++,this.code=e,this.usedTimes=0}};function Pi(e){return e===1030||e===37490||e===36285}function Fi(e,t,n,r,i,a){let o=new Ye,s=new Mi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,x),C=p[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision),w!==i.precision&&b(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`));let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0;v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3);let O,k,A,ee;if(C){let e=ln[C];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,ee=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,te=!!i.matcap,ne=!!S,re=ne&&S.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,se=!!i.displacementMap,L=!!i.emissiveMap,R=!!i.metalnessMap,z=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,B=!!i.extensions,Pe=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=re?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Ie={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:f.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:te,envMap:ne,envMapMode:ne&&S.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:I,displacementMap:se,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&Pi(i.normalMap.format),metalnessMap:R,roughnessMap:z,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:L&&m(i.emissiveMap.channel),metalnessMapUv:R&&m(i.metalnessMap.channel),roughnessMapUv:z&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(i.sheenRoughnessMap.channel),specularMapUv:Te&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:De&&m(i.specularIntensityMap.channel),transmissionMapUv:Oe&&m(i.transmissionMap.channel),thicknessMapUv:ke&&m(i.thicknessMap.channel),alphaMapUv:je&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(F||je),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&f.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&f.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:B&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(B&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=ln[t];n=ht.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=u.get(n);return r===void 0?(r=new Ai(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function C(e){s.remove(e)}function w(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function Ii(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Li(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ri(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Li),r.length>1&&r.sort(t||Ri),i.length>1&&i.sort(t||Ri)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Bi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new zi,e.set(t,[i])):n>=r.length?(i=new zi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Vi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new h};break;case`SpotLight`:n={position:new G,direction:new G,color:new h,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new h,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new h,groundColor:new h};break;case`RectAreaLight`:n={color:new h,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Hi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ui=0;function Wi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Gi(e){let t=new Vi,n=Hi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new m,o=new m;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Wi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ui++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ki(e){let t=new Gi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function qi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ki(e),t.set(n,[a])):r>=i.length?(a=new Ki(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ji=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yi=`uniform sampler2D shadow_pass;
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
}`,Xi=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Zi=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Qi=new m,$i=new G,ea=new G;function ta(e,t,n){let r=new ee,a=new Gt,o=new Gt,s=new We,c=new i,l=new ut,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new j({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Ji,fragmentShader:Yi}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute(`position`,new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(g,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,i){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(b(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=S!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){b(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let h=d.getFrameExtents();a.multiply(h),o.copy(d.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/h.x),a.x=o.x*h.x,d.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/h.y),a.y=o.y*h.y,d.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){b(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new u(a.x,a.y,{format:L,type:he,minFilter:rt,magFilter:rt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new te(a.x,a.y,kt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=v,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=x,d.map.depthTexture.magFilter=x}else l.isPointLight?(d.map=new vn(a.x),d.map.depthTexture=new dt(a.x,vt)):(d.map=new u(a.x,a.y),d.map.depthTexture=new te(a.x,a.y,vt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=v,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=rt,d.map.depthTexture.magFilter=rt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=x,d.map.depthTexture.magFilter=x);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,i);let y=d.camera.layers.mask&4294967294?d.camera.layers:i.layers;for(let t=0;t<_;t++){let a=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),$i.setFromMatrixPosition(l.matrixWorld),e.position.copy($i),ea.copy(e.position),ea.add(Xi[t]),e.up.copy(Zi[t]),e.lookAt(ea),e.updateMatrixWorld(),n.makeTranslation(-$i.x,-$i.y,-$i.z),Qi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Qi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}r=d.getFrustum(t),T(n,i,a,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&C(d,i),d.needsUpdate=!1}S=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,d)};function C(n,r){let i=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new u(a.x,a.y,{format:L,type:he}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function na(e,t){function n(){let t=!1,n=new We,r=null,i=new We(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new h(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new We().fromArray(re),oe=new We().fromArray(ie);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function z(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return g!==t&&(e.useProgram(t),g=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0){_===!0&&(R(e.BLEND),_=!1);return}if(_===!1&&(L(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:le(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:le(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:le(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:le(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}return}a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(de[n],de[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function me(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function _e(t){t!==A&&(N&&e.lineWidth(t),A=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(ee!==n||j!==r)&&(ee=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function xe(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Se(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function B(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Fe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new h(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:z,drawBuffers:ce,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,pixelStorei:B,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:Fe,reset:V}}function ra(e,t,n,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Gt,d=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return y?new OffscreenCanvas(e,t):p(`canvas`)}function C(e,t,n){let r=1,i=V(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=S(n,a));let o=t?S(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),b(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&b(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];b(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||b(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ge:f.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,b(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);i.get(e).__ref=t,_.add(t),v.register(e,t,t)}function M(e){let t=i.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function N(e){F(e.target)}function P(e){te(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),re(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&m.delete(e)}function te(e){e.removeEventListener(`dispose`,P),M(e),oe(e)}function ne(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):F(t))}_.clear(),m.clear()}function re(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&g.delete(n)}i.remove(e)}function ae(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=g.get(r);delete a[n.__cacheKey],s.memory.textures--}function oe(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&F(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let I=0;function se(){I=0}function L(){return I}function R(e){I=e}function z(){let e=I;return e>=a.maxTextures&&b(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),I+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,r){let a=i.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)b(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)b(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function de(t,r){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Ce(a,t,r);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r)}function fe(t,r){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Ce(a,t,r);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)}function pe(t,r){let a=i.get(t);if(t.version>0&&a.__version!==t.version){we(a,t,r);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let he={[ye]:e.REPEAT,[Te]:e.CLAMP_TO_EDGE,[me]:e.MIRRORED_REPEAT},ge={[x]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[A]:e.NEAREST_MIPMAP_LINEAR,[rt]:e.LINEAR,[Kt]:e.LINEAR_MIPMAP_NEAREST,[Be]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&b(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=be(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=i.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=f.getPrimaries(f.workingColorSpace),r=s.colorSpace===``?null:f.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=C(s.image,!1,a.maxTextureSize);t=Le(s,t);let i=o.convert(s.format,s.colorSpace),h=o.convert(s.type),g=D(s.internalFormat,i,h,s.normalized,s.colorSpace,s.isVideoTexture);ve(l,s);let _,v=s.mipmaps,y=s.isVideoTexture!==!0,x=p.__version===void 0||u===!0,S=d.dataReady,E=ee(s,t);if(s.isDepthTexture)g=k(s.format===O,s.type),x&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,i,h,null));else if(s.isDataTexture){if(v.length>0){y&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,i,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,i,h,_.data);s.generateMipmaps=!1}else y?(x&&n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height),S&&Se(s,t,i,h)):n.texImage2D(e.TEXTURE_2D,0,g,t.width,t.height,0,i,h,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){y&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,v[0].width,v[0].height,t.depth);for(let a=0,o=v.length;a<o;a++)if(_=v[a],s.format!==1023){if(i!==null){if(y){if(S){if(s.layerUpdates.size>0){let t=r(_.width,_.height,s.format,s.type);for(let r of s.layerUpdates){let o=_.data.subarray(r*t/_.data.BYTES_PER_ELEMENT,(r+1)*t/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,r,_.width,_.height,1,i,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,_.width,_.height,t.depth,i,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,g,_.width,_.height,t.depth,0,_.data,0,0)}else b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,_.width,_.height,t.depth,i,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,g,_.width,_.height,t.depth,0,i,h,_.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{y&&x&&n.texStorage2D(e.TEXTURE_2D,E,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],s.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,i,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,i,h,_.data):i===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,i,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(s.isDataArrayTexture){if(y){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,g,t.width,t.height,t.depth),S){if(s.layerUpdates.size>0){let a=r(t.width,t.height,s.format,s.type);for(let r of s.layerUpdates){let o=t.data.subarray(r*a/t.data.BYTES_PER_ELEMENT,(r+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,t.width,t.height,1,i,h,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,h,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,t.width,t.height,t.depth,0,i,h,t.data)}else if(s.isData3DTexture)y?(x&&n.texStorage3D(e.TEXTURE_3D,E,g,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,h,t.data)):n.texImage3D(e.TEXTURE_3D,0,g,t.width,t.height,t.depth,0,i,h,t.data);else if(s.isFramebufferTexture){if(x){if(y)n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height);else{let r=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,g,r,a,0,i,h,null),r>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&x){let t=V(v[0]);n.texStorage2D(e.TEXTURE_2D,E,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,i,h,_):n.texImage2D(e.TEXTURE_2D,t,g,i,h,_);s.generateMipmaps=!1}else if(y){if(x){let r=V(t);n.texStorage2D(e.TEXTURE_2D,E,g,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,i,h,t)}else n.texImage2D(e.TEXTURE_2D,0,g,i,h,t);w(s)&&s.mipmapsAutoUpdate===!0&&T(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function we(t,r,s){if(r.image.length!==6)return;let c=be(t,r),l=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=f.getPrimaries(f.workingColorSpace),i=r.colorSpace===``?null:f.getPrimaries(r.colorSpace),d=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let p=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=C(r.image[e],!0,a.maxCubemapSize):h[e]=m?r.image[e].image:r.image[e],h[e]=Le(r,h[e]);let g=h[0],_=o.convert(r.format,r.colorSpace),v=o.convert(r.type),y=D(r.internalFormat,_,v,r.normalized,r.colorSpace),x=r.isVideoTexture!==!0,S=u.__version===void 0||c===!0,E=l.dataReady,A=ee(r,g);ve(e.TEXTURE_CUBE_MAP,r);let j;if(r.isDepthTexture){if(y=k(r.format===O,r.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,g.width,g.height);for(let t=0;t<6;t++){j=h[t].mipmaps;for(let i=0;i<j.length;i++){let a=j[i];r.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,_,v,a.data):_===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,a.data)}}}else{if(j=r.mipmaps,x&&S){j.length>0&&A++;let t=V(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){x?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;x?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{x?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<j.length;r++){let i=j[r];x?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}w(r)&&r.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ee(t,r,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=D(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(l,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Fe(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Pe(r)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function De(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=D(a.internalFormat,s,l,a.normalized,a.colorSpace);Fe(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Oe(t,r,a){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(r.depthTexture);s.__renderTarget=r;let l=o?r.depthTexture.image[0]:r.depthTexture.image;(!s.__webglTexture||l.width!==r.width||l.height!==r.height)&&(l.width=r.width,l.height=r.height,r.depthTexture.needsUpdate=!0),o?pe(r.depthTexture,0):ue(r.depthTexture,0);let u=s.__webglTexture,d=Pe(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)Fe(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)Fe(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ke(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Oe(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Oe(r.__webglFramebuffer[0],t,0):Oe(r.__webglFramebuffer,t,0)}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),De(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),De(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(t,n,r){let a=i.get(t);n!==void 0&&Ee(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ke(t)}function je(t){let r=t.texture,a=i.get(t),c=i.get(r);t.addEventListener(`dispose`,P),j(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=r.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Fe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=D(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),De(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)Ee(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else Ee(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(r)?T(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,o),Ee(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),w(o)&&T(c)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,c.__webglTexture),ve(i,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Ee(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else Ee(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);w(r)?T(i):r.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ke(t)}function Me(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),T(t),n.unbindTexture()}}}let Ne=[];function B(t){if(t.samples>0){if(Fe(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=r.length>1;if(d)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ne.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(a.maxSamples,e.samples)}function Fe(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(f.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&b(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):le(`WebGLTextures: Unsupported texture color space:`,n)),t}function V(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=se,this.getTextureUnits=L,this.setTextureUnits=R,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Ae,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Fe,this.dispose=ne}function ia(e,t){function n(n,r=``){let i,a=f.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var aa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oa=`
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

}`,sa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oe(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new j({vertexShader:aa,fragmentShader:oa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new B(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ca=class extends T{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new sa,_={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new Gt,E=null,k=null,A=new D;A.viewport=new We;let ee=new D;ee.viewport=new We;let j=[A,ee],M=new _t,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Jt,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Jt,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Jt,C[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:v,a=y.stencil?$e:vt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new u(f.textureWidth,f.textureHeight,{format:xt,type:Ht,depthTexture:new te(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new u(p.framebufferWidth,p.framebufferHeight,{format:xt,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=ee.near=A.near=t,M.far=ee.far=A.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ie(M,i);for(let e=0;e<a.length;e++)ie(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,M,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_e*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let oe=null;function I(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new D,o.layers.enable(n),o.viewport=new We,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Oe,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let se=new on;se.setAnimationLoop(I),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},la=new m,ua=new _;ua.set(-1,0,0,0,1,0,0,0,1);function da(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,lt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(la.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ua),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function fa(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?b(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):b(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var pa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ma=null;function ha(){return ma===null&&(ma=new de(pa,16,16,L,he),ma.name=`DFG_LUT`,ma.minFilter=rt,ma.magFilter=rt,ma.wrapS=Te,ma.wrapT=Te,ma.generateMipmaps=!1,ma.needsUpdate=!0),ma}var ga=class{constructor(e={}){let{canvas:t=g(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:_=Ht}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let y=_,x=new Set([Nt,fe,ne]),S=new Set([Ht,vt,ze,$e,at,nt]),w=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},D=null,O=null,k=[],A=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,N=!1,P=null,F=null,te=null,re=null;this._outputColorSpace=C;let ie=0,ae=0,I=null,se=-1,L=null,R=new We,z=new We,ce=null,ue=new h(0),de=0,me=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new We(0,0,me,ge),xe=new We(0,0,me,ge),Se=!1,we=new ee,Te=new Le,Ee=!1,De=!1,Oe=new m,ke=new G,Ae=new We,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return I===null?_e:1}let B=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,V,H,U,Re,Ve,He,Ue,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,et,tt,rt,it,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),B===null){let t=`webgl2`;if(B=Pe(t,e),B===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),le(`WebGLRenderer: `+e.message),e}function ct(){Fe=new In(B),Fe.init(),it=new ia(B,Fe),Ie=new gn(B,Fe,e,it),V=new na(B,Fe),Ie.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),F=B.createFramebuffer(),te=B.createFramebuffer(),re=B.createFramebuffer(),H=new zn(B),U=new Ii,Re=new ra(B,Fe,V,U,Ie,it,H),Ve=new Fn(M),He=new sn(B),ot=new mn(B,He),Ue=new Ln(B,He,H,ot),Ge=new Vn(B,Ue,He,ot,H),et=new Bn(B,Ie,Re),Xe=new _n(U),Ke=new Fi(M,Ve,Fe,Ie,ot,Xe),qe=new da(M,U),Je=new Bi,Ye=new qi(Fe),Qe=new pn(M,Ve,V,Ge,v,s),Ze=new ta(M,Ge,Ie),st=new fa(B,H,Ie,V),tt=new hn(B,Fe,H),rt=new Rn(B,Fe,H),H.programs=Ke.programs,M.capabilities=Ie,M.extensions=Fe,M.properties=U,M.renderLists=Je,M.shadowMap=Ze,M.state=V,M.info=H}y!==1009&&(j=new Un(y,t.width,t.height,o,r,i));let W=new ca(M,B);this.xr=W,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(me,ge,!1))},this.getSize=function(e){return e.set(me,ge)},this.setSize=function(e,n,r=!0){if(W.isPresenting){b(`WebGLRenderer: Can't change size while VR device is presenting.`);return}me=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(me*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009){le(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){b(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),V.viewport(R.copy(be).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),V.scissor(z.copy(xe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){V.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=x.has(t)}if(e){let e=I.texture.type,t=S.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,B.clearBufferuiv(B.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferiv(B.COLOR,0,T))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Qe.dispose(),Je.dispose(),Ye.dispose(),Re.dispose(),U.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ke.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,yt),W.removeEventListener(`sessionend`,bt),xt.stop()};function lt(e){e.preventDefault(),oe(`WebGLRenderer: Context Lost.`),N=!0}function ut(){oe(`WebGLRenderer: Context Restored.`),N=!1;let e=H.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ct(),H.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function dt(e){le(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),U.remove(e)}function mt(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=He.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),O=Ye.get(n),O.init(t),A.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),P!==null&&P.updateLights(O.state.lightsArray),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),Ee===!0&&Xe.setGlobalState(this.clippingPlanes,t),P!==null&&Ze.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),O=A.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new on;xt.setAnimationLoop(_t),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){gt=e,W.setAnimationLoop(e),e===null?xt.stop():xt.start()},W.addEventListener(`sessionstart`,yt),W.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){le(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;P!==null&&P.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=j!==null&&(I===null||n)&&j.begin(M,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,I),O=Ye.get(e,A.length),O.init(t),O.state.textureUnits=Re.getTextureUnits(),A.push(O),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Ce,t.reversedDepth),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),D=Je.get(e,k.length),D.init(),k.push(D),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,M.sortObjects)}St(e,t,0,M.sortObjects),D.finish(),P!==null&&P.updateLights(O.state.lightsArray),M.sortObjects===!0&&D.sort(ve,ye),Me=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Me&&Qe.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Xe.beginShadows();let i=O.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Xe.endShadows(),(r&&j.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];wt(n,r,e,a)}Me&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(D,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Me&&Qe.render(e),Ct(D,e,t)}I!==null&&ae===0&&(Re.updateMultisampleRenderTarget(I),Re.updateRenderTargetMipmap(I)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ot.resetDefaultState(),se=-1,L=null,A.pop(),A.length>0?(O=A[A.length-1],Re.setTextureUnits(O.state.textureUnits),Ee===!0&&Xe.setGlobalState(M.clippingPlanes,O.state.camera)):O=null,k.pop(),D=k.length>0?k[k.length-1]:null,P!==null&&P.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ge.update(e),a=e.material;a.visible&&D.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&D.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),Ee===!0&&Xe.setGlobalState(M.clippingPlanes,n),r&&V.viewport(R.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new u(1,1,{generateMipmaps:!0,type:e?he:Ht,minFilter:Be,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:f.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||R;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ue),de=M.getClearAlpha(),de<1&&M.setClearColor(16777215,.5),M.clear(),Me&&Qe.render(n);let d=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),Ee===!0&&Xe.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ue,de),p!==void 0&&(r.viewport=p),M.toneMapping=d}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=je);let r=U.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,M),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),jt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Qr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:f.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(g=M.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=U.get(r),b=O.state.lights;if(Ee===!0&&(De===!0||e!==L)){let t=e===L&&r.id===se;Xe.setState(r,e,t)}let x=!1,S=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Xe.numPlanes||y.numIntersection!==Xe.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===Dt(O.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=r.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?kt(r,t,i,s,g):Ot(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,C,y));let w=!1,T=!1,D=!1,k=C.getUniforms(),A=y.uniforms;if(V.useProgram(C.program)&&(w=!0,T=!0,D=!0),r.id!==se&&(se=r.id,T=!0),w||L!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),L!==e&&(L=e,T=!0,D=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,b.state.sunShadowMap,Re),b.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Re),b.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Re),b.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Re)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,Re),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,Re),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,Re));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,C),(T||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=ha()),T){if(k.setValue(B,`toneMappingExposure`,M.toneMappingExposure),y.needsLights&&Pt(A,D),a&&r.fog===!0&&qe.refreshFogUniforms(A,a),qe.refreshMaterialUniforms(A,r,_e,ge,O.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=E,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}Qr.upload(B,At(y),A,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Qr.upload(B,At(y),A,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,C),st.bind(n,C)}}return C}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),z.copy(e.scissor),ce=e.scissorTest,V.viewport(R),V.scissor(z),V.setScissorTest(ce),se=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),z.copy(e.scissor),ce=e.scissorTest}else R.copy(be).multiplyScalar(_e).floor(),z.copy(xe).multiplyScalar(_e).floor(),ce=Se;if(n!==0&&(r=F),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(R),V.scissor(z),V.setScissorTest(ce),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1};function It(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=I===null?null:U.get(I).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=I===null?null:U.get(I).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pe(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,I=null,V.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=f._getDrawingBufferColorSpace(e),t.unpackColorSpace=f._getUnpackColorSpace()}},_a=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})();function va(e){return e===void 0||e===`alta`?`alta`:`media`}var ya=``+new URL(`logo-locks-branco-Cf9MD2vn.png`,import.meta.url).href;function ba(e,t){if(typeof document>`u`||typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent))return null;try{let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?{canvas:n,ctx:r}:null}catch{return null}}function xa(){let e=new de(new Uint8Array([255,255,255,0]),1,1,xt,Ht);return e.needsUpdate=!0,e}function Sa(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ca(e,t,n,r,i,a){let o=i-n,s=a-r,c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return Math.hypot(e-(n+o*c),t-(r+s*c))}function wa(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Ta(e,t,n,r){let i=new de(e,t,n,xt,Ht);return i.wrapS=ye,i.wrapT=ye,i.magFilter=rt,i.minFilter=Be,i.generateMipmaps=!0,i.anisotropy=4,r&&(i.colorSpace=C),i.needsUpdate=!0,i}function Ea(e,t){let n=(t-.5)*.35,r=((e+Math.abs(n))%1+1)%1,i=(e,n,i,a)=>Sa(e-.04,e+.02,r)*(1-Sa(n-.02,n+.04,r))*Sa(i-.03,i+.01,t)*(1-Sa(a-.01,a+.03,t));return Math.min(1,i(.08,.52,.42,.58)+i(.5,.94,.2,.38)+i(0,.44,.62,.8)+i(.12,.62,.03,.16)+i(.6,1,.84,.97))}function Da(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=Ea(n/128,t/128)+(wa(n,t)-.5)*.04;let t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=e[n*128+(r+1)%128]-e[n*128+(r-1+128)%128],a=e[(n+1)%128*128+r]-e[(n-1+128)%128*128+r],o=-i*5,s=-a*5,c=1,l=Math.hypot(o,s,c);o/=l,s/=l,c/=l;let u=(n*128+r)*4;t[u]=(o*.5+.5)*255,t[u+1]=(s*.5+.5)*255,t[u+2]=(c*.5+.5)*255,t[u+3]=255}return Ta(t,128,128,!1)}function Oa(e,t){let n=(e-.5)*2,r=(t-.5)*2,i=Math.atan2(r,n),a=Math.PI*2/24;for(let[e,t]of[[.79,0],[.855,.33],[.92,.66]]){let o=Math.round((i-t*a)/a)*a+t*a,s=Math.cos(o)*e,c=Math.sin(o)*e;if(Math.hypot(n-s,r-c)<.023)return!0}return!1}function ka(){let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(t*512+n)*4,i=Oa((n+.5)/512,(t+.5)/512)?0:255;e[r]=e[r+1]=e[r+2]=i,e[r+3]=255}return Ta(e,512,512,!1)}function Aa(){let e=new Uint8Array(262144),t=.17,n=.94,r=[];for(let e=0;e<36;e++){let i=e%2,a=e/36*Math.PI*2,o=a+Math.PI/3*(i?1:-1);r.push([Math.cos(a)*t,Math.sin(a)*t,Math.cos(o)*n,Math.sin(o)*n])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let i=((n+.5)/256-.5)*2,a=((t+.5)/256-.5)*2,o=Math.hypot(i,a),s=0;if(o<.19||o>.9299999999999999)s=1;else{let e=1e9;for(let t of r)e=Math.min(e,Ca(i,a,t[0],t[1],t[2],t[3]));s=1-Sa(.006,.016,e)}let c=(t*256+n)*4,l=Math.round(s*255);e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}let i=Ta(e,256,256,!1);return ja(i,e,256),i}function ja(e,t,n){let r=(e,t)=>{let n=0;for(let r=0;r<e.length;r++)e[r]*t>=.5&&n++;return n/e.length},i=new Float32Array(n*n);for(let e=0;e<n*n;e++)i[e]=t[e*4+1]/255;let a=r(i,1),o=[{data:t,width:n,height:n}],s=n;for(;s>1;){let e=s>>1,t=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=n*2*s+r*2;t[n*e+r]=(i[a]+i[a+1]+i[a+s]+i[a+s+1])/4}let n=0,c=8;for(let e=0;e<20;e++){let e=(n+c)/2;r(t,e)<a?n=e:c=e}let l=(n+c)/2,u=new Uint8Array(e*e*4);for(let n=0;n<e*e;n++){let e=Math.round(Math.min(1,t[n]*l)*255);u[n*4]=u[n*4+1]=u[n*4+2]=e,u[n*4+3]=255}o.push({data:u,width:e,height:e}),i=t,s=e}e.mipmaps=o,e.generateMipmaps=!1,e.needsUpdate=!0}function Ma(){let e=new Uint8Array(16384),t=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(e,t)=>wa((e%n+n)%n,(t%n+n)%n),c=a*a*(3-2*a),l=o*o*(3-2*o),u=s(r,i)+(s(r+1,i)-s(r,i))*c;return u+(s(r,i+1)+(s(r+1,i+1)-s(r,i+1))*c-u)*l};for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=t(r/16,n/16,4),a=wa(r*1.7,n*2.3),o=.72+.08*i+.08*a,s=(n*64+r)*4,c=Math.round(Math.min(1,o)*255);e[s]=e[s+1]=e[s+2]=c,e[s+3]=255}return Ta(e,64,64,!1)}function Na(){let e=new Uint8Array(128);for(let t=0;t<32;t++){let n=t>=27,r=t*4;e[r]=n?31:242,e[r+1]=n?74:242,e[r+2]=n?168:238,e[r+3]=255}let t=new de(e,1,32,xt,Ht);return t.wrapS=Te,t.wrapT=Te,t.magFilter=x,t.minFilter=x,t.generateMipmaps=!1,t.colorSpace=C,t.needsUpdate=!0,t}function Pa(){let e=new Uint8Array(4096);for(let t=0;t<16;t++)for(let n=0;n<64;n++){let r=(n+.5)/64,i=(t+.5)/16,a=r*2%1,o=Math.hypot((a-.5)*2.2,(i-.5)*1.1)<.28,s=Math.abs(i-.5)<.36-.08*Math.cos(a*Math.PI*2)?r<.5?92:64:26;o&&(s=150),s+=(wa(n,t)-.5)*10;let c=(t*64+n)*4;e[c]=s,e[c+1]=s*.97,e[c+2]=s*.94,e[c+3]=255}return Ta(e,64,16,!0)}function Fa(){let e=new Uint8Array(32768),t={6:[1,0,1,1,1,1,1],0:[1,1,1,1,1,1,0],4:[0,1,1,0,0,1,1]},n=(e,n,r,i,a,o)=>{let s=t[o],c=(e-r)/a,l=(n-i)/a,u=.16;return[[.15,0,.85,u],[.84,.08,1,.48],[.84,.52,1,.92],[.15,.84,.85,1],[0,.52,u,.92],[0,.08,u,.48],[.15,.5-u/2,.85,.58]].some((e,t)=>s[t]&&c>=e[0]&&c<=e[2]&&l>=e[1]&&l<=e[3])};for(let t=0;t<64;t++)for(let r=0;r<128;r++){let i=63-t,a=0;i<12&&i>3&&r>8&&r<120&&r%5<3&&(a=r<70?1:r<100?.45:0),(n(r,i,34,18,26,`6`)||n(r,i,64,18,26,`0`))&&(a=1),n(r,i,104,24,14,`4`)&&(a=.8),i>52&&i<58&&r>10&&r<60&&r%6<4&&(a=.6);let o=(t*128+r)*4,s=Math.round(a*255);e[o]=s,e[o+1]=s,e[o+2]=s,e[o+3]=255}return Ta(e,128,64,!0)}function Ia(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=(e,t)=>wa((e%n+n)%n+r*17.3,(t%n+n)%n+r*7.1),l=o*o*(3-2*o),u=s*s*(3-2*s),d=c(i,a)+(c(i+1,a)-c(i,a))*l;return d+(c(i,a+1)+(c(i+1,a+1)-c(i,a+1))*l-d)*u}function La(e,t,n){let r=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=e[i*t+(a+1)%t]-e[i*t+(a-1+t)%t],s=e[(i+1)%t*t+a]-e[(i-1+t)%t*t+a],c=-o*n,l=-s*n,u=1,d=Math.hypot(c,l,u);c/=d,l/=d,u/=d;let f=(i*t+a)*4;r[f]=(c*.5+.5)*255,r[f+1]=(l*.5+.5)*255,r[f+2]=(u*.5+.5)*255,r[f+3]=255}return Ta(r,t,t,!1)}function Ra(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=Ia(n/8,t/8,16,1)*.7+Ia(n/4,t/4,32,2)*.3;return La(e,128,1.6)}function za(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=Ia(n/2,t/2,64,3)*.6+wa(n*1.3+5,t*.7+9)*.4;return La(e,128,2.2)}var Ba={bros:{u0:0,v0:.5,u1:1,v1:1},cento60:{u0:0,v0:0,u1:.5,v1:.5}};function Va(){let e=1024,t=ba(e,256);if(!t)return xa();let{canvas:n,ctx:r}=t;r.clearRect(0,0,e,256);let i=r;r.save(),r.setTransform(1,0,-.28,1,e/2,64),r.font=`800 112px "Arial Narrow", "Segoe UI Semibold", "Helvetica Neue", Arial, sans-serif`,i.letterSpacing=`14px`,r.textAlign=`center`,r.textBaseline=`middle`;let a=r.measureText(`BROS`).width;r.scale(Math.min(2.1,930/Math.max(1,a*1.25))*1.25,.8),r.lineJoin=`miter`,r.lineWidth=3,r.strokeStyle=`#ffffff`,r.strokeText(`BROS`,0,4),r.restore(),r.save(),r.setTransform(1,0,-.28,1,e*.25,192),r.font=`700 104px "Arial Narrow", "Segoe UI Semibold", Arial, sans-serif`,i.letterSpacing=`8px`,r.textAlign=`center`,r.textBaseline=`middle`;let o=r.measureText(`160`).width;r.scale(Math.min(1.7,430/Math.max(1,o)),.85),r.lineWidth=3.5,r.strokeStyle=`#ffffff`,r.strokeText(`160`,0,4),r.restore();let s=new Se(n);return s.colorSpace=C,s.anisotropy=8,s.wrapS=Te,s.wrapT=Te,s}function Ha(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=wa(n*1.31+3,t*1.73+11)*.55+Ia(n/3,t/3,43,5)*.3+Ia(n/9,t/9,15,6)*.15;return La(e,128,1.8)}var Ua=`90/90-19 M/C 52P`;function Wa(){let e=1024,t=ba(e,64);if(!t)return xa();let{ctx:n}=t;n.fillStyle=`#000`,n.fillRect(0,0,e,64),n.fillStyle=`#fff`;for(let t of[.1,.17,.22])n.fillRect(0,Math.round(t*64),e,1);n.font=`700 22px Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`;for(let t of[.25,.75])n.fillText(Ua,t*e,32);let r=n.getImageData(0,0,e,64).data,i=new Float32Array(e*64);for(let t=0;t<e*64;t++)i[t]=r[t*4]/255;let a=new Uint8Array(e*64*4);for(let t=0;t<64;t++)for(let n=0;n<e;n++){let r=i[t*e+(n+1)%e]-i[t*e+(n-1+e)%e],o=i[Math.min(63,t+1)*e+n]-i[Math.max(0,t-1)*e+n],s=-r*1.2,c=-o*1.2,l=1,u=Math.hypot(s,c,l);s/=u,c/=u,l/=u;let d=(t*e+n)*4;a[d]=(s*.5+.5)*255,a[d+1]=(c*.5+.5)*255,a[d+2]=(l*.5+.5)*255,a[d+3]=255}let o=Ta(a,e,64,!1);return o.wrapT=Te,o}function Ga(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+.5)/256-.5,i=(t+.5)/256-.5,a=Math.hypot(r,i)*2,o=.45-Sa(.74,.79,a)*(1-Sa(.95,.985,a))*(.25-(.5+.5*Math.sin(a*900+wa(Math.round(a*300),1)*6))*.05),s=(t*256+n)*4,c=Math.round(Math.min(1,Math.max(0,o))*255);e[s]=e[s+1]=e[s+2]=c,e[s+3]=255}let t=Ta(e,256,256,!1);return t.wrapS=Te,t.wrapT=Te,t}var Ka={cravos:Da,furacaoDisco:ka,raios:Aa,corrente:Pa,painel:Fa,fundido:Ma,placa:Na,cascaLaranja:Ra,granulado:za,letreiros:Va,fundidoNormal:Ha,flanco:Wa,rugosidadeDisco:Ga},qa=new Map;function Ja(e){let t=qa.get(e);return t||(t={tex:Ka[e](),usos:0},qa.set(e,t)),t.usos++,t.tex}function Ya(e){let t=qa.get(e);t&&(t.usos--,t.usos<=0&&(t.tex.dispose(),qa.delete(e)))}function Xa(e){let t=(e,t)=>typeof e==`string`?e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toUpperCase().replace(/[^A-Z0-9-]/g,``).slice(0,t):``;return{prefixo:t(e?.prefixo,12),atSap:t(e?.atSap,12),placa:t(e?.placa,8).replace(/-/g,``).slice(0,7)}}var Za=747/209,Qa=`Uso Exclusivo em Serviço`,$a=`Calibri, Carlito, "Segoe UI", sans-serif`;function eo(e,t,n){let r=t/15,i=[],a=4.1*r,o=Math.min(t,a*Za);i.push({tipo:`logo`,x:(t-o)/2,y:0,w:o,h:a});let s=a+.3*r;e.prefixo&&(i.push({tipo:`prefixo`,x:.3*r,y:s,w:t-.6*r,h:2*r,texto:e.prefixo}),s+=2*r+.25*r),e.atSap&&i.push({tipo:`atSap`,x:1.5*r,y:Math.max(s,a+2.55*r),w:t-3*r,h:1.05*r,texto:e.atSap});let c=1.45*r,l=.08*r,u={x:l,y:n-c-l,w:t-l*2,h:c};return i.push({tipo:`caixa`,...u}),i.push({tipo:`textoCaixa`,x:u.x+.4*r,y:u.y+.28*r,w:u.w-.8*r,h:.82*r,texto:Qa}),i}function to(e,t,n,r,i,a,o,s=0){e.save(),e.font=`${o} 100px ${$a}`;let c=e;s&&`letterSpacing`in e&&(c.letterSpacing=`${s*100}px`);let l=e.measureText(t),u=(l.actualBoundingBoxAscent||63)+(l.actualBoundingBoxDescent||0),d=100*a/Math.max(1,u),f=l.width*d/100;f>i&&(d*=i/f),e.font=`${o} ${d}px ${$a}`,s&&`letterSpacing`in e&&(c.letterSpacing=`${s*d}px`);let p=e.measureText(t),m=p.actualBoundingBoxAscent||d*.63,h=p.actualBoundingBoxDescent||0;e.textAlign=`center`,e.textBaseline=`alphabetic`,e.fillText(t,n+i/2+(s?s*d/2:0),r+a/2+(m-h)/2),e.restore()}function no(e,t,n,r,i){e.clearRect(0,0,n,r),e.fillStyle=`#ffffff`,e.strokeStyle=`#ffffff`;let a=n/15;for(let o of eo(t,n,r))if(o.tipo===`logo`)i&&e.drawImage(i,o.x,o.y,o.w,o.h);else if(o.tipo===`prefixo`)to(e,o.texto,o.x,o.y,o.w,o.h,`700`,.06);else if(o.tipo===`atSap`)to(e,o.texto,o.x,o.y,o.w,o.h,`400`,.02);else if(o.tipo===`caixa`){e.lineWidth=.09*a,e.beginPath();let t=.32*a;typeof e.roundRect==`function`?e.roundRect(o.x,o.y,o.w,o.h,t):e.rect(o.x,o.y,o.w,o.h),e.stroke()}else to(e,o.texto,o.x,o.y,o.w,o.h,`400`)}var ro=null,io=!1,ao=new Set;function oo(){if(ro||io||typeof Image>`u`||typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent))return;io=!0;let e=new Image;e.decoding=`async`,e.onload=()=>{ro=e;for(let e of[...ao])e()},e.onerror=()=>{io=!1},e.src=ya}var so=1024,co=Math.round(so*9.5/15);function lo(e){let t=ba(so,co),n=e;if(!t){let e=xa();return{textura:e,atualizar:e=>void(n=e),dispose:()=>e.dispose()}}let r=new Se(t.canvas);r.colorSpace=C,r.anisotropy=8;let i=()=>{no(t.ctx,n,so,co,ro),r.needsUpdate=!0};return i(),ao.add(i),oo(),{textura:r,atualizar(e){n=e,i()},dispose(){ao.delete(i),r.dispose()}}}var uo={largura:200,altura:170,faixa:27};function fo(e){return e?[e.slice(0,3),e.slice(3)]:null}var po=512,mo=Math.round(po*uo.altura/uo.largura);function ho(e,t){let n=po,r=mo,i=n/uo.largura;e.clearRect(0,0,n,r),e.fillStyle=`#f3f3ef`,e.fillRect(0,0,n,r),e.fillStyle=`#1f4aa8`,e.fillRect(0,0,n,uo.faixa*i),e.fillStyle=`#ffffff`,e.font=`700 ${11*i}px "Arial Narrow", "Roboto Condensed", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`BRASIL`,n/2,uo.faixa*i/2+1),e.strokeStyle=`#2a2a2a`,e.lineWidth=2.2*i,e.strokeRect(1.1*i,1.1*i,n-2.2*i,r-2.2*i);let a=fo(t);if(!a)return;e.fillStyle=`#111111`;let o=52*i;e.font=`700 ${o*1.32}px "Arial Narrow", "Roboto Condensed", "Segoe UI", Arial, sans-serif`,e.textBaseline=`alphabetic`;let s=uo.faixa*i+8*i+o,c=s+10*i+o;for(let[t,r]of[[a[0],s],[a[1],c]]){let a=e.measureText(t).width;e.save();let o=n-24*i,s=a>o?o/a:1;e.translate(n/2,r),e.scale(s,1),e.fillText(t,0,0),e.restore()}}function go(e){let t=ba(po,mo);if(!t){let e=Ja(`placa`),t=!1;return{textura:e,atualizar:()=>{},dispose:()=>{t||(t=!0,Ya(`placa`))}}}let n=new Se(t.canvas);n.colorSpace=C,n.anisotropy=8;let r=e=>{ho(t.ctx,e.placa),n.needsUpdate=!0};return r(e),{textura:n,atualizar:r,dispose:()=>n.dispose()}}var _o={esperaDescansoS:2.5,descerDescansoS:.55,deitarS:.7,levantarS:.5,recolherS:.4,rampaFarolS:.45,apagarFarolS:.15,freioMinimoS:.5,limiarFreioMs2:-.9,piscaPeriodoS:.72,piscaLigaS:.25,piscaSoltaS:1.2,raioCurvaFechadaM:22,velocidadeBaixaMs:6},vo=9.81;function yo(e,t,n){return Math.min(n,Math.max(t,e))}function bo(e){let t=yo(e,0,1);return t*t*(3-2*t)}function xo(e){let t={fase:`parada`,tempoNaFase:0,descanso:0,apoio:0,inclinacaoApoioRad:0,condutorPodeDescer:!1,motorLigado:!1,marchaLenta:!1,farol:0,freio:0,pisca:`nenhum`,piscaAceso:!1,aceleracaoMs2:0,curvatura:0,compressaoDianteira:0,compressaoTraseira:0,vibracao:0},n=0,r=null,i=0,a=!1,o=0,s=0,c=0,l=0,u=`nenhum`,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;function x(e,t,n,r,i,a){let o=a,s=Math.max(1,Math.ceil(a*240));o=a/s;for(let a=0;a<s;a++){let a=r*r*(n-e)-2*i*r*t;t+=a*o,e+=t*o}return[e,t]}function S(S,C){let w=yo(Number.isFinite(S.dt)?S.dt:0,0,.25),T=Number.isFinite(S.velocidadeMs)?S.velocidadeMs:0,E=Math.abs(T),D=Number.isFinite(S.inclinacaoRad)?S.inclinacaoRad:0,O=Number.isFinite(S.estercoRad)?S.estercoRad:0,k=S.ligado===!0,A=C===`semSinal`;if(n+=w,w>0){let e=r===null?0:(E-Math.abs(r))/w;(!Number.isFinite(e)||Math.abs(e)>15||A)&&(e=0),t.aceleracaoMs2+=(e-t.aceleracaoMs2)*(1-Math.exp(-w/.18)),r=T}let ee=t.aceleracaoMs2,j=Math.tan(yo(O,-.7,.7))*Math.cos(e.casterRad)/e.entreEixosM,M=E>2?vo*Math.tan(yo(D,-.9,.9))/(E*E):0;w>0&&(t.curvatura+=((Math.abs(j)>=Math.abs(M)?j:M)-t.curvatura)*(1-Math.exp(-w/.25)));let N=k&&(C===`normal`||C===`alerta`);t.motorLigado=k&&!A&&C!==`desligado`,c=N?Math.min(1,c+w/_o.rampaFarolS):C===`desligado`||A?0:Math.max(0,c-w/_o.apagarFarolS),t.farol=N?1-(1-c)**3:c;let P=E<.05;if(!A){!k&&P?i+=w:i=0,i>=_o.esperaDescansoS&&(a=!0),(k||!P)&&(a=!1);let e=E>.5?4:1;a?o<1?o=Math.min(1,o+w/_o.descerDescansoS):s=Math.min(1,s+w/_o.deitarS):s>0?s=Math.max(0,s-w*e/_o.levantarS):o=Math.max(0,o-w*e/_o.recolherS)}t.descanso=bo(o),t.apoio=bo(s),t.inclinacaoApoioRad=t.apoio>0?-e.inclinacaoDescansoRad*t.apoio:0;let F=a?s>=1?`estacionada`:`estacionando`:s>0||o>0?`saindo`:E>=.05?`rodando`:`parada`;F===t.fase?t.tempoNaFase+=w:(t.fase=F,t.tempoNaFase=0),t.condutorPodeDescer=F===`estacionada`,t.marchaLenta=t.motorLigado&&E<.3&&F!==`estacionada`,l=N&&(ee<_o.limiarFreioMs2&&E>.4||E<.15&&ee<-.3)?_o.freioMinimoS:Math.max(0,l-w);let te=+(l>0);te>t.freio?t.freio=Math.min(1,t.freio+w/.05):te<t.freio&&(t.freio=Math.max(0,t.freio-w/.12));let ne=Math.abs(t.curvatura)>1/_o.raioCurvaFechadaM,re=E<_o.velocidadeBaixaMs&&Math.abs(O)>.1;if(N&&E>.3&&(ne||re)){d+=w,f=0;let e=(Math.abs(t.curvatura)>1e-4?t.curvatura:O)>0?`direito`:`esquerdo`;d>=_o.piscaLigaS&&(u=e)}else d=0,f+=w,(f>=_o.piscaSoltaS||!N)&&(u=`nenhum`);let ie=C===`alerta`?`alerta`:u;ie!==`nenhum`&&(t.pisca===`nenhum`?p=0:p+=w),t.pisca=ie,t.piscaAceso=ie!==`nenhum`&&p%_o.piscaPeriodoS<_o.piscaPeriodoS/2;let ae=F===`estacionada`||F===`estacionando`;y=ae||A?0:yo(-ee*.011,-.012,.05),b=ae||A?0:yo(ee*.007,-.008,.03);let oe=A?0:Math.min(E,16)/16*.006,I=.8+E/25;m+=w*I;let se=e=>.6*Math.sin(e*6.5)+.3*Math.sin(e*13.1+1.3)+.1*Math.sin(e*27+.4),L=E>.5?e.entreEixosM/E*I:0;y+=oe*se(m),b+=oe*se(m-L)*.8,w>0&&([h,g]=x(h,g,y,11,.5,w),[_,v]=x(_,v,b,12,.55,w)),t.compressaoDianteira=h,t.compressaoTraseira=_;let R=t.marchaLenta?7e-4:t.motorLigado?15e-5:0;return t.vibracao=R>0?R*(Math.sin(n*2*Math.PI*13.3)+.5*Math.sin(n*2*Math.PI*21.7+.7)):0,t}function C(){return t.pisca!==`nenhum`||t.freio>0||l>0||c>0&&c<1||(a?s<1:s>0||o>0)||!a&&i>0||Math.abs(h-y)>2e-4||Math.abs(_-b)>2e-4||Math.abs(g)>.001||Math.abs(v)>.001}return{passo:S,estado:t,animando:C}}var So=[{chave:`frota`,nome:`Frota Locks (preta, painel prata, grafismo dourado)`,anos:`Frota`,base:`#121315`,baseMetalica:!1,painel:`#9da2a7`,painelMetalico:!0,grafismo:{escuro:`#2b2d30`,acento:`#c9973a`,letreiro:`#8d9196`}},{chave:`vermelho-2021`,nome:`Vermelha 2021–2024`,anos:`2021–2024`,base:`#c3201b`,baseMetalica:!1,painel:`#c3201b`,painelMetalico:!1,grafismo:{escuro:`#232528`,acento:`#ecebe6`,letreiro:`#e4e5e2`}},{chave:`preto-2021`,nome:`Preta 2021–2024`,anos:`2021–2024`,base:`#141517`,baseMetalica:!1,painel:`#141517`,painelMetalico:!1,grafismo:{escuro:`#383b3f`,acento:`#e8772e`,letreiro:`#e8772e`}},{chave:`branco-2021`,nome:`Branca 2021–2024`,anos:`2021–2024`,base:`#e8e8e3`,baseMetalica:!1,painel:`#e8e8e3`,painelMetalico:!1,grafismo:{escuro:`#26282b`,acento:`#c8261c`,letreiro:`#26282b`}},{chave:`vermelho-2025`,nome:`Vermelha 2025–2027`,anos:`2025–2027`,base:`#b81c1a`,baseMetalica:!1,painel:`#b81c1a`,painelMetalico:!1,grafismo:{escuro:`#1c1d20`,acento:`#f0efea`,letreiro:`#f0efea`}},{chave:`preto-2025`,nome:`Preta 2025 e 2027`,anos:`2025, 2027`,base:`#111214`,baseMetalica:!1,painel:`#111214`,painelMetalico:!1,grafismo:{escuro:`#303236`,acento:`#c8261c`,letreiro:`#9ea3a8`}},{chave:`cinza-2025`,nome:`Cinza 2025–2026`,anos:`2025–2026`,base:`#6e7378`,baseMetalica:!0,painel:`#6e7378`,painelMetalico:!0,grafismo:{escuro:`#26282b`,acento:`#bcd43a`,letreiro:`#26282b`}},{chave:`azul-2026`,nome:`Azul 2026`,anos:`2026`,base:`#1f4a94`,baseMetalica:!1,painel:`#1f4a94`,painelMetalico:!1,grafismo:{escuro:`#151b28`,acento:`#eceeee`,letreiro:`#e4e7ea`}},{chave:`verde-2027`,nome:`Verde 2027`,anos:`2027`,base:`#4f6a3f`,baseMetalica:!1,painel:`#4f6a3f`,painelMetalico:!1,grafismo:{escuro:`#22261d`,acento:`#b8925a`,letreiro:`#c9b48a`}},{chave:`vermelho-2015`,nome:`Vermelha 2015–2020`,anos:`2015–2020`,base:`#c8261c`,baseMetalica:!1,painel:`#c8261c`,painelMetalico:!1,grafismo:{escuro:`#1b1c1e`,acento:`#e9e9e6`,letreiro:`#e9e9e6`}},{chave:`preto-2015`,nome:`Preta 2015–2020`,anos:`2015–2020`,base:`#16181a`,baseMetalica:!1,painel:`#16181a`,painelMetalico:!1,grafismo:{escuro:`#3a3d40`,acento:`#9aa0a6`,letreiro:`#c9cdd1`}},{chave:`branco-2016`,nome:`Branca 2016–2019`,anos:`2016–2019`,base:`#ebebe7`,baseMetalica:!1,painel:`#ebebe7`,painelMetalico:!1,grafismo:{escuro:`#1c1d1f`,acento:`#c8261c`,letreiro:`#1c1d1f`}},{chave:`azul-2017`,nome:`Azul 2017–2020`,anos:`2017–2020`,base:`#1d4f9c`,baseMetalica:!1,painel:`#1d4f9c`,painelMetalico:!1,grafismo:{escuro:`#141a26`,acento:`#e9eaea`,letreiro:`#e9eaea`}},{chave:`laranja-2018`,nome:`Laranja 2018`,anos:`2018`,base:`#e0611d`,baseMetalica:!1,painel:`#e0611d`,painelMetalico:!1,grafismo:{escuro:`#1a1b1d`,acento:`#f0efea`,letreiro:`#1a1b1d`}},{chave:`prata`,nome:`Prata (fora do catálogo)`,anos:`Genérica`,base:`#a4a8ad`,baseMetalica:!0,painel:`#a4a8ad`,painelMetalico:!0,grafismo:{escuro:`#2a2c2e`,acento:`#1f2022`,letreiro:`#2a2c2e`}}],Co=So[0],wo=new Map(So.map(e=>[e.chave,e]));function To(e){return e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[–—]/g,`-`).replace(/\s+/g,` `).trim()}var Eo=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;function Do(e){let t=e.trim().toLowerCase();return t.startsWith(`#`)||(t=`#${t}`),t.length===4&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),So.find(e=>e.base===t)||{...Co,chave:`livre`,nome:`Livre`,anos:``,base:t,baseMetalica:!1,painel:t,painelMetalico:!1}}var Oo=[{raiz:/\b(frota|locks)\b/,cor:`frota`},{raiz:/\b(vermelh|red|rubi|bordo)/,cor:`vermelho`},{raiz:/\b(pret|black|negr|ebano)/,cor:`preto`},{raiz:/\b(branc|white|perola)/,cor:`branco`},{raiz:/\b(azul|blue|marinho)/,cor:`azul`},{raiz:/\b(cinz|grafite|chumbo|gray|grey)/,cor:`cinza`},{raiz:/\b(prat|silver|aluminio)/,cor:`prata`},{raiz:/\b(verd|green|oliva)/,cor:`verde`},{raiz:/\b(laranj|orange)/,cor:`laranja`}],ko={frota:`frota`,vermelho:`vermelho-2021`,preto:`preto-2021`,branco:`branco-2021`,azul:`azul-2026`,cinza:`cinza-2025`,prata:`prata`,verde:`verde-2027`,laranja:`laranja-2018`};function Ao(e){let t=e.match(/\b(20[1-3]\d)\b/);return t?Number(t[1]):null}function jo(e,t){let n=e.anos.match(/\d{4}/g)?.map(Number)??[];return n.length===0?!1:/[–-]/.test(e.anos)&&n.length>=2?t>=n[0]&&t<=n[1]:n.includes(t)}function Mo(e){if(typeof e!=`string`)return Co;let t=e.trim();if(!t)return Co;let n=wo.get(t);if(n)return n;if(Eo.test(t))return Do(t);let r=To(t),i=So.find(e=>To(e.nome)===r||e.chave===r);if(i)return i;let a=Oo.find(e=>e.raiz.test(r));if(!a)return Co;let o=Ao(r);if(o!==null){let e=So.find(e=>e.chave.startsWith(`${a.cor}-`)&&jo(e,o));if(e)return e}return wo.get(ko[a.cor])??Co}function No(e){if(typeof e!=`string`||!e.trim())return null;let t=To(e);return So.find(n=>To(n.nome)===t||n.chave===e.trim())??null}function Po(e){let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t.padEnd(6,`0`).slice(0,6),r=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},i=r(parseInt(n.slice(0,2),16)||0),a=r(parseInt(n.slice(2,4),16)||0),o=r(parseInt(n.slice(4,6),16)||0);return .2126*i+.7152*a+.0722*o}function Fo(e){return Po(e)>.18?`#141414`:`#f2f2f0`}function Io(e){if(typeof e!=`string`||!e.trim())return;if(Eo.test(e.trim()))return Do(e).base;let t=To(e);if(!(!Oo.some(e=>e.raiz.test(t))&&!No(e)))return Mo(e).base}var Lo=new H,Ro=new G,zo=new G,Bo=new Ae;function q(e=[0,0,0],t=[0,0,0],n=[1,1,1]){return Lo.setFromEuler(Bo.set(t[0],t[1],t[2],`XYZ`)),new m().compose(Ro.set(e[0],e[1],e[2]),Lo,zo.set(n[0],n[1],n[2]))}function Vo(e,t,n=1){let r=new G(...e),i=new G(...t),a=i.clone().sub(r),o=a.length(),s=new H().setFromUnitVectors(new G(0,1,0),a.normalize());return new m().compose(r.add(i).multiplyScalar(.5),s,new G(n,o,n))}function Ho(e){for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&t!==`uv`&&t!==`aMovel`&&e.deleteAttribute(t);let t=e.attributes.position.count;if(e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute(`uv`,new N(new Float32Array(t*2),2)),e.attributes.aMovel||e.setAttribute(`aMovel`,new N(new Float32Array(t),1)),!e.index){let n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new Wt(n,1))}return e.morphAttributes={},e.clearGroups(),e}function Uo(e){let t=e.index;if(!t)return;let n=t.array;for(let e=0;e<n.length;e+=3){let t=n[e+1];n[e+1]=n[e+2],n[e+2]=t}t.needsUpdate=!0}function Wo(e){let t=Ho(e.clone());return t.applyMatrix4(new m().makeScale(-1,1,1)),Uo(t),t}function Go(e){let t=e.map(e=>Ho(e));if(t.length===1)return t[0];let n=It(t,!1);for(let e of t)e.dispose();if(!n)throw Error(`Falha ao mesclar geometrias da moto`);return n}function Ko(e,t,n=0,r=Math.PI*2){let i=e.map(([e,t])=>new Gt(e<.0015?0:e,t)),a=new Ut(i,t,n,r);return a.rotateZ(-Math.PI/2),a}function qo(e){let t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++)n[e*2]=t.getZ(e),n[e*2+1]=t.getY(e);return e.setAttribute(`uv`,new N(n,2)),e}function Jo(e,t,n,r,i=!1,a=.5){let o=new l(e.map(e=>new G(e[0],e[1],e[2])),i,`catmullrom`,a),s=Math.max(4,Math.round(o.getLength()*n));return new Tt(o,s,t,r,i)}function Yo(e,t){let n=e.length,r=new V,i=[];for(let r=0;r<n;r++){let a=new Gt(e[r][0],e[r][1]),o=new Gt(e[(r-1+n)%n][0],e[(r-1+n)%n][1]),s=new Gt(e[(r+1)%n][0],e[(r+1)%n][1]),c=typeof t==`number`?t:t[r]??0,l=o.clone().sub(a),u=s.clone().sub(a),d=l.length(),f=u.length();l.normalize(),u.normalize();let p=Math.acos(Math.min(1,Math.max(-1,l.dot(u)))),m=c>0&&p>.001&&p<Math.PI-.001?c/Math.tan(p/2):0;m=Math.min(m,d*.48,f*.48),i.push({t1:a.clone().addScaledVector(l,m),p:a,t2:a.clone().addScaledVector(u,m)})}r.moveTo(i[0].t2.x,i[0].t2.y);for(let e=1;e<=n;e++){let t=i[e%n];r.lineTo(t.t1.x,t.t1.y),t.t1.distanceTo(t.t2)>1e-6&&r.quadraticCurveTo(t.p.x,t.p.y,t.t2.x,t.t2.y)}return r}function Xo(e,t,n={}){let r=n.segChanfro===0?0:Math.min(n.chanfro??0,t*.45),i=new Ne(e,{depth:Math.max(1e-4,t-r*2),steps:1,curveSegments:n.curvas??6,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:n.segChanfro??2});return i.translate(0,0,-(t-r*2)/2),i}function Zo(e,t,n={}){let r=Xo(e,t,n);return r.rotateY(-Math.PI/2),r}function Qo(e,t,n={}){let r=Xo(e,t,n);return r.rotateX(Math.PI/2),r}function $o(e,t,n,r,i={}){let a=Math.min(r,e/2.2,t/2.2);return Xo(Yo([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],a),n,{chanfro:Math.min(a,n/3),curvas:i.curvas??3,segChanfro:i.segChanfro??1})}function es(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}function ts(e,t){let n=e.length;if(n===1)return e[0];let r=Math.min(n-2,Math.max(0,Math.floor(t))),i=t-r,a=t=>e[Math.min(n-1,Math.max(0,t))];return es(a(r-1),a(r),a(r+1),a(r+2),i)}function ns(e,t){let n=e.map(e=>e.z),r=n.length,i=n[r-1]>=n[0];if(t<Math.min(n[0],n[r-1])||t>Math.max(n[0],n[r-1]))return null;let a=0,o=r-1;for(let e=0;e<50;e++){let e=(a+o)/2;ts(n,e)<t===i?a=e:o=e}let s=(a+o)/2,c=t=>ts(e.map(t),s);return{z:t,y:c(e=>e.y),x:c(e=>e.x??0),larg:c(e=>e.larg),alt:c(e=>e.alt),altBaixo:c(e=>e.altBaixo??e.alt),exp:Math.max(1.2,c(e=>e.exp??2))}}function rs(e,t,n,r=!0){let i=e.length,a=(i-1)*n,o=t=>e.map(t),s=o(e=>e.z),c=o(e=>e.y),l=o(e=>e.x??0),u=o(e=>e.larg),d=o(e=>e.alt),f=o(e=>e.altBaixo??e.alt),p=o(e=>e.exp??2),m=t,h=s[i-1]>=s[0],g=[],_=[],v=[];for(let e=0;e<=a;e++){let t=e/n,r=ts(s,t),i=ts(c,t),o=ts(l,t),h=Math.max(5e-4,ts(u,t)),y=Math.max(5e-4,ts(d,t)),b=Math.max(5e-4,ts(f,t)),x=Math.max(1.2,ts(p,t)),S=[];for(let t=0;t<=m;t++){let n=-Math.PI/2+t/m*Math.PI*2,s=Math.cos(n),c=Math.sin(n),l=o+Math.sign(s)*Math.abs(s)**(2/x)*h,u=i+Math.sign(c)*Math.abs(c)**(2/x)*(c>=0?y:b);S.push([l,u,r]),g.push(l,u,r),_.push(t/m,e/a)}v.push(S)}let y=[],b=m+1;for(let e=0;e<a;e++)for(let t=0;t<m;t++){let n=e*b+t,r=n+1,i=n+b,a=i+1;h?y.push(n,r,i,r,a,i):y.push(n,i,r,r,i,a)}let x=new $t;if(x.setAttribute(`position`,new N(g,3)),x.setAttribute(`uv`,new N(_,2)),x.setIndex(y),x.computeVertexNormals(),!r)return x;let S=(e,t)=>{let n=[],r=[],i=[],a=[],o=0,s=0;for(let t=0;t<m;t++)o+=e[t][0],s+=e[t][1];o/=m,s/=m;let c=e[0][2];n.push(o,s,c),r.push(.5,.5);for(let t=0;t<m;t++)n.push(e[t][0],e[t][1],c),r.push(.5+(e[t][0]-o),.5+(e[t][1]-s));for(let e=0;e<=m;e++)i.push(0,0,t?1:-1);for(let e=0;e<m;e++){let n=1+e,r=1+(e+1)%m;t?a.push(0,n,r):a.push(0,r,n)}let l=new $t;return l.setAttribute(`position`,new N(n,3)),l.setAttribute(`normal`,new N(i,3)),l.setAttribute(`uv`,new N(r,2)),l.setIndex(a),l};return Go([x,S(v[0],!h),S(v[a],h)])}function is(e,t,n,r,i=0){let a=(e.length-1)*n,o=e.map(e=>e.z),s=e.map(e=>e.y),c=e.map(e=>e.larg),l=e.map(e=>e.abaul??0),u=[],d=[],f=[];for(let e=0;e<=a;e++){let t=e/n;u.push(new G(0,ts(s,t),ts(o,t))),d.push(Math.max(.001,ts(c,t))),f.push(ts(l,t))}let p=[],m=[];for(let e=0;e<=a;e++){let n=u[Math.max(0,e-1)],o=u[Math.min(a,e+1)],s=o.z-n.z,c=o.y-n.y,l=Math.hypot(s,c)||1,h=new G(0,s/l,-c/l),g=[],_=[];for(let n=0;n<=r;n++){let a=-1+2*n/r,o=f[e]*(1-a*a),s=u[e].clone().addScaledVector(h,o);s.x=i+a*d[e],g.push(s),_.push(s.clone().addScaledVector(h,-t))}p.push(g),m.push(_)}let h=(e,t)=>{let n=[],r=[],i=[],a=e[0].length;e.forEach((t,i)=>t.forEach((t,o)=>{n.push(t.x,t.y,t.z),r.push(o/(a-1),i/(e.length-1))}));for(let n=0;n<e.length-1;n++)for(let e=0;e<a-1;e++){let r=n*a+e,o=(n+1)*a+e,s=r+1,c=o+1;t?i.push(r,s,o,o,s,c):i.push(r,o,s,o,c,s)}let o=new $t;return o.setAttribute(`position`,new N(n,3)),o.setAttribute(`uv`,new N(r,2)),o.setIndex(i),o.computeVertexNormals(),o},g=(e,t,n)=>{let r=[],i=[];for(let n=0;n<e.length;n++)r.push(e[n].x,e[n].y,e[n].z,t[n].x,t[n].y,t[n].z);for(let t=0;t<e.length-1;t++){let e=t*2,r=e+1,a=e+2,o=e+3;n?i.push(e,r,a,r,o,a):i.push(e,a,r,r,a,o)}let a=new $t;return a.setAttribute(`position`,new N(r,3)),a.setIndex(i),a.computeVertexNormals(),a},_=g(p.map(e=>e[0]),m.map(e=>e[0]),!0),v=g(p.map(e=>e[r]),m.map(e=>e[r]),!1),y=g(p[0],m[0],!1),b=g(p[a],m[a],!0);return Go([h(p,!1),h(m,!0),_,v,y,b])}function as(e){return e.index?e.index.count/3:e.attributes.position.count/3}function os(e,t,n,r){let i=1e-4,a=(e(t,n+i)-e(t,n-i))/(2*i),o=(e(t+i,n)-e(t-i,n))/(2*i);return r.set(1,-a,-o).normalize()}function ss(e,t,n){let r=n.giroFatias??0,i=Math.cos(r),a=Math.sin(r),o=Yo(e,t).getPoints(n.curvas??6).map(e=>new Gt(e.x*i+e.y*a,-e.x*a+e.y*i)),s=(e,t)=>[e*i-t*a,e*a+t*i],c=1/0,l=-1/0;for(let e of o)c=Math.min(c,e.y),l=Math.max(l,e.y);let u=Math.max(1,n.linhas),d=Math.max(1,n.colunas),f=e=>{let t=1/0,n=-1/0;for(let r=0;r<o.length;r++){let i=o[r],a=o[(r+1)%o.length];if((i.y-e)*(a.y-e)>0||i.y===a.y)continue;let s=i.x+(e-i.y)*(a.x-i.x)/(a.y-i.y);t=Math.min(t,s),n=Math.max(n,s)}return t<=n?[t,n]:[0,0]},p=[],m=[],h=[],g=.0015,_=new G;for(let e=0;e<=u;e++){let t=e/u,r=.5-.5*Math.cos(t*Math.PI),i=c+g+(l-c-g*2)*(.35*t+.65*r),[a,o]=f(i);for(let e=0;e<=d;e++){let[t,r]=s(a+(o-a)*e/d,i);p.push(n.superficie(t,r),r,t),os(n.superficie,t,r,_),m.push(_.x,_.y,_.z),h.push(t,r)}}let v=(u+1)*(d+1);for(let e=0;e<v;e++)p.push(p[e*3]-n.espessura,p[e*3+1],p[e*3+2]),m.push(-m[e*3],-m[e*3+1],-m[e*3+2]),h.push(h[e*2],h[e*2+1]);let y=[],b=(e,t)=>e*(d+1)+t;for(let e=0;e<u;e++)for(let t=0;t<d;t++){let n=b(e,t),r=b(e,t+1),i=b(e+1,t),a=b(e+1,t+1);y.push(n,i,r,r,i,a),y.push(n+v,r+v,i+v,r+v,a+v,i+v)}let x=[];for(let e=0;e<=d;e++)x.push(b(0,e));for(let e=1;e<=u;e++)x.push(b(e,d));for(let e=d-1;e>=0;e--)x.push(b(u,e));for(let e=u-1;e>=1;e--)x.push(b(e,0));let S=x.length,C=[x],w=Math.min(n.raioBorda??.004,n.espessura/2);if(n.espessura>=.003&&w>0){let e=e=>{let t=[],n=new G,r=new G,i=new G;for(let a=0;a<S;a++){let o=x[a],s=x[(a-1+S)%S],c=x[(a+1)%S];n.set(p[o*3],p[o*3+1],p[o*3+2]),r.set(m[o*3],m[o*3+1],m[o*3+2]);let l=p[c*3+2]-p[s*3+2],u=p[c*3+1]-p[s*3+1];i.set(0,-l,u),i.addScaledVector(r,-i.dot(r)),i.lengthSq()<1e-12&&i.set(0,-1,0),i.normalize();let[d,f]=e(a,n,r,i);t.push(p.length/3),p.push(d.x,d.y,d.z),m.push(f.x,f.y,f.z),h.push(h[o*2],h[o*2+1])}C.push(t)},t=new G(1,0,0),r=Math.SQRT1_2;e((e,n,i,a)=>[n.clone().addScaledVector(a,w*r).addScaledVector(t,-w*(1-r)),i.clone().multiplyScalar(r).addScaledVector(a,r).normalize()]),e((e,n,r,i)=>[n.clone().addScaledVector(i,w).addScaledVector(t,-w),i.clone()]),n.espessura>w*2.2&&e((e,r,i,a)=>[r.clone().addScaledVector(a,w).addScaledVector(t,-(n.espessura-w)),a.clone()])}C.push(x.map(e=>e+v));for(let e=0;e<C.length-1;e++){let t=C[e],n=C[e+1];for(let e=0;e<S;e++){let r=(e+1)%S;y.push(t[e],t[r],n[e],t[r],n[r],n[e])}}let T=new $t;return T.setAttribute(`position`,new N(p,3)),T.setAttribute(`normal`,new N(m,3)),T.setAttribute(`uv`,new N(h,2)),T.setIndex(y),T}function cs(e){return(t,n)=>{let r=ns(e,t);if(!r)return 0;let i=n>=r.y?r.alt:r.altBaixo,a=Math.min(1,Math.abs(n-r.y)/Math.max(1e-6,i));return r.x+r.larg*Math.max(0,1-a**+r.exp)**(1/r.exp)}}function ls(e,t){let n=Math.max(1,t.colunas??16),r=Math.max(1,t.linhas??8),i=t.angulo??0,a=t.dx??6e-4,o=-Math.cos(i),s=-Math.sin(i),c=-Math.sin(i),l=Math.cos(i),u=[],d=[],f=[],p=new G;for(let i=0;i<=r;i++){let m=i/r-.5;for(let r=0;r<=n;r++){let i=r/n-.5,h=t.centro[0]+i*t.largura*o+m*t.altura*c,g=t.centro[1]+i*t.largura*s+m*t.altura*l;os(e,h,g,p);let _=e(h,g);u.push(_+p.x*a,g+p.y*a,h+p.z*a),d.push(p.x,p.y,p.z),f.push(i+.5,m+.5)}}let m=[];for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;m.push(r,r+1,i,r+1,i+1,i)}let h=new $t;return h.setAttribute(`position`,new N(u,3)),h.setAttribute(`normal`,new N(d,3)),h.setAttribute(`uv`,new N(f,2)),h.setIndex(m),h}function us(e){let t=Wo(e),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setX(e,1-n.getX(e));return n.needsUpdate=!0,t}function ds(e,t){let n=e.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,t.u0+n.getX(e)*(t.u1-t.u0),t.v0+n.getY(e)*(t.v1-t.v0));return n.needsUpdate=!0,e}function fs(e,t,n){return .5*(e+t+Math.sqrt((e-t)*(e-t)+n*n))}function ps(e){let t=Math.tan(e.rolagem),n=Math.tan(e.guinada),r=e.vinco,i=r?Math.tan(r.angulo):0,a=r?fs(0,0,r.suave):0;return(o,s)=>{let c=Math.min(1,Math.abs((o-e.meio[0])/e.meiaExtensao[0])),l=Math.min(1,Math.abs((s-e.meio[1])/e.meiaExtensao[1])),u=e.x-(s-e.pivo[1])*t+(o-e.pivo[0])*n+e.abaul*(1-c*c)*(1-l*l);if(r){let e=(o-r.a[0])/(r.b[0]-r.a[0]),t=r.a[1]+(r.b[1]-r.a[1])*e;u-=i*(fs(0,t-s,r.suave)-a)}return u}}var ms=.0254;function hs(e,t,n){return n*ms/2+e/1e3*(t/100)}var gs={comprimento:2.067,largura:.81,alturaViseira:1.151,entreEixos:1.356,alturaAssento:.836,vaoLivre:.247,casterGraus:27,trail:.105,pneuDianteiro:{largura:.09,serie:.9,aroPol:19},pneuTraseiro:{largura:.11,serie:.9,aroPol:17},discoDianteiro:.24,discoTraseiro:.22},_s=hs(90,90,19),vs=hs(110,90,17),ys=19*ms/2,bs=17*ms/2,xs=gs.entreEixos/2,Ss={z:xs,y:_s},Cs={z:-xs,y:vs},ws=gs.casterGraus*Math.PI/180,Ts=Math.tan(ws);function Es(e){return Ss.z+gs.trail-e*Ts}function Ds(e){return Ss.z-(e-Ss.y)*Ts}var Os=(Ds(0)-Es(0))*Math.cos(ws),ks={meiaBitola:.098,mesaInferior:.64,mesaSuperior:.86,topoBotija:.34,raioBotija:.024,raioTubo:.0165},As=Ss.y+ks.mesaSuperior*Math.cos(ws),js={y:As,z:Es(As)},Ms={z:-.205,y:.475},Ns={z:-.122,y:.448,raio:.0285},Ps={raio:.077},Fs=.074,Is=.0127,Ls={assento:{x:0,y:.884,z:-.28},manopla:{x:.342,y:1.118,z:.152},pedaleira:{x:.215,y:.372,z:-.15}};function Rs(e){return{id:e.chave,nome:e.nome,hex:e.base,metalica:e.baseMetalica,painel:e.painel,painelMetalico:e.painelMetalico,grafismo:{...e.grafismo}}}So.map(Rs)[0].hex;function zs(e){return Rs(Mo(e))}var Bs={largura:.15,altura:.095,alturaLogo:.041,centro:{z:-.022,y:.89}};function Vs(){let e=[Ns.z,Ns.y],t=Ns.raio,n=[Cs.z,Cs.y],r=Ps.raio,i=e[0]-n[0],a=e[1]-n[1],o=Math.hypot(i,a),s=i/o,c=a/o,l=Math.acos((r-t)/o),u=e=>[Math.cos(e)*s-Math.sin(e)*c,Math.sin(e)*s+Math.cos(e)*c],d=u(l),f=u(-l),p=(e,t,n)=>[e[0]+t*n[0],e[1]+t*n[1]],m=Math.atan2(d[1],d[0]),h=Math.atan2(f[1],f[0]),g=e=>{let t=e;for(;t>0;)t-=Math.PI*2;for(;t<=-Math.PI*2;)t+=Math.PI*2;return t},_=g(h-m),v=g(m-h),y=[],b=(e,t)=>y.push({tipo:`reta`,a:e,b:t,comprimento:Math.hypot(t[0]-e[0],t[1]-e[1])}),x=(e,t,n,r)=>y.push({tipo:`arco`,c:e,r:t,ang0:n,varre:r,comprimento:Math.abs(r)*t});b(p(n,r,d),p(e,t,d)),x(e,t,m,_),b(p(e,t,f),p(n,r,f)),x(n,r,h,v);let S=y.reduce((e,t)=>e+t.comprimento,0),C=Math.round(S/Is);return{comprimento:S,elos:C,passo:S/C,ponto(t){let n=(t%S+S)%S;for(let e of y){if(n<=e.comprimento||e===y[y.length-1]){let t=e.comprimento>0?Math.min(1,n/e.comprimento):0;if(e.tipo===`reta`){let[n,r]=e.a,[i,a]=e.b;return{z:n+(i-n)*t,y:r+(a-r)*t,ang:Math.atan2(a-r,i-n)}}let r=e.ang0+e.varre*t;return{z:e.c[0]+Math.cos(r)*e.r,y:e.c[1]+Math.sin(r)*e.r,ang:Math.atan2(-Math.cos(r),Math.sin(r))}}n-=e.comprimento}return{z:e[0],y:e[1],ang:0}}}}function Hs(e){let t=new Re(.0012,.0095,e+.0042);t.translate(.0062,0,0);let n=new Re(.0012,.0095,e+.0042);n.translate(-.0062,0,0);let r=new W(.0039,.0039,.0112,6,1,!0);return r.rotateZ(Math.PI/2),r.translate(0,0,e/2),Go([t,n,r])}function Us(e,t,n){let r=new H,i=new G(1,0,0),a=new G,o=new G(1,1,1);for(let s=0;s<e.elos;s++){let c=s*e.passo+t,l=e.ponto(c);r.setFromAxisAngle(i,-l.ang),a.set(Fs+(s%2==0?6e-4:-6e-4),l.y,l.z),(n[s]??=new m).compose(a,r,o)}}function Ws(e,t){let n=[],r=[],i=[],a=.0048;for(let[o,s]of[[Fs+.0065,!1],[Fs-.0065,!0]]){let c=n.length/3;for(let i=0;i<=t;i++){let s=i/t*e.comprimento,c=e.ponto(s),l=Math.sin(c.ang),u=-Math.cos(c.ang),d=s/(e.passo*2);n.push(o,c.y+u*a,c.z+l*a,o,c.y-u*a,c.z-l*a),r.push(d,1,d,0)}for(let e=0;e<t;e++){let t=c+e*2;s?i.push(t,t+2,t+1,t+1,t+2,t+3):i.push(t,t+1,t+2,t+1,t+3,t+2)}}let o=new $t;return o.setAttribute(`position`,new N(n,3)),o.setAttribute(`uv`,new N(r,2)),o.setIndex(i),o.computeVertexNormals(),o}var Gs={fixo:0,balanca:1,garfoInferior:2,descanso:3,sanfona:4};function Ks(){return{uMovel:{value:Array.from({length:5},()=>new m)},uRaizInversa:{value:new m},uPoeira:{value:0},uCorPoeira:{value:new h(`#a08a6c`)},uPiscaEsq:{value:1},uPiscaDir:{value:1}}}var qs=`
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
`,Js=`
#ifdef MOTO_MOVEL
	objectNormal = mat3( uMovel[ int( aMovel + 0.5 ) ] ) * objectNormal;
	#ifdef USE_TANGENT
	objectTangent = mat3( uMovel[ int( aMovel + 0.5 ) ] ) * objectTangent;
	#endif
#endif
`,Ys=`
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
`,Xs=`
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
`,Zs=`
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
`,Qs=`
#if defined( MOTO_POEIRA ) && defined( USE_CLEARCOAT )
	material.clearcoat *= 1.0 - mPoeira;
#endif
`,$s=`
#ifdef MOTO_LADO
	totalEmissiveRadiance *= ( vLadoX >= 0.0 ? uPiscaEsq : uPiscaDir );
#endif
`;function ec(e,t,n){let r=`#include <${t}>`;return e.includes(r)?e.replace(r,`${r}\n${n}`):e}function tc(e,t,n){let r={};n.movel&&(r.MOTO_MOVEL=``),n.achatar&&(r.MOTO_ACHATAR=``),n.poeira&&(r.MOTO_POEIRA=``),n.ladoPisca&&(r.MOTO_LADO=``);let i=Object.keys(r).sort().join(`,`);i&&(e.defines={...e.defines??{},...r},e.onBeforeCompile=e=>{Object.assign(e.uniforms,t);let n=ec(e.vertexShader,`common`,qs);n=ec(n,`beginnormal_vertex`,Js),n=ec(n,`begin_vertex`,Ys),e.vertexShader=n;let r=ec(e.fragmentShader,`common`,Xs);r=ec(r,`metalnessmap_fragment`,Zs),r=ec(r,`lights_physical_fragment`,Qs),r=ec(r,`emissivemap_fragment`,$s),e.fragmentShader=r},e.customProgramCacheKey=()=>`motoBros:${i}`,e.needsUpdate=!0)}function nc(e){let t=new i;return t.name=`profundidadeMovel`,tc(t,e,{movel:!0}),t}function rc(e,t,n,r){r&&n.applyMatrix4(r);let i=Wo(n);e.add(t,n),e.add(t,i)}function ic(e,t){return(n,r)=>e(n,r)+t}function ac(e,t,n,r,i,a,o,s=1,c=`ambos`,l=0){let u=ss(r,i,{superficie:a,espessura:o,linhas:Math.max(2,Math.round(t.painelLinhas*s)),colunas:Math.max(2,Math.round(t.painelColunas*s)),curvas:t.alta?6:2,raioBorda:t.alta?void 0:0,giroFatias:l});c===`ambos`?rc(e,n,u):(e.add(n,Wo(u)),u.dispose())}function oc(e,t){let n=(e,n)=>Jo(e,n,t.segTubo,t.radTubo),r=.875,i=1.075;e.add(`quadro`,new W(.027,.027,1,t.segCil),Vo([0,r,Es(r)],[0,i,Es(i)])),e.add(`quadro`,n([[0,.985,.262],[0,.955,.15],[0,.905,0],[0,.84,-.12],[0,.77,-.19]],.024)),e.add(`quadro`,n([[-.088,.77,-.195],[0,.775,-.195],[.088,.77,-.195]],.017)),e.add(`quadro`,n([[0,.91,.33],[0,.8,.36],[0,.66,.345],[0,.58,.33]],.022));let a=[[0,.63,.34],[.035,.52,.325],[.064,.38,.295],[.07,.275,.215],[.07,.252,.08],[.07,.252,-.07],[.074,.29,-.17],[.084,.4,-.215]];e.add(`quadro`,n(a,.0125)),e.add(`quadro`,n(a.map(([e,t,n])=>[-e,t,n]),.0125));let o=Yo([[-.125,.8],[-.255,.78],[-.275,.62],[-.27,.42],[-.215,.37],[-.135,.405],[-.12,.62]],[.03,.04,.03,.05,.04,.03,.03]),s=new Me;s.absarc(Ms.z,Ms.y,.016,0,Math.PI*2,!0),o.holes.push(s),rc(e,`quadro`,Zo(o,.012,{chanfro:.003,segChanfro:t.segChanfro,curvas:t.curvas}),q([.086,0,0]));let c=[[.084,.785,-.215],[.092,.81,-.42],[.082,.85,-.72],[.058,.875,-.93]];e.add(`quadro`,n(c,.013)),e.add(`quadro`,n(c.map(([e,t,n])=>[-e,t,n]),.013));let l=[[.086,.56,-.25],[.09,.7,-.42],[.088,.825,-.6]];e.add(`quadro`,n(l,.012)),e.add(`quadro`,n(l.map(([e,t,n])=>[-e,t,n]),.012)),e.add(`quadro`,n([[-.08,.86,-.76],[.08,.86,-.76]],.01))}var sc=new G(0,Math.cos(.21),Math.sin(.21)),cc=new G(0,.505,.085);function lc(e,t=0){let n=cc.clone().addScaledVector(sc,e);return new m().makeRotationX(.21).setPosition(n.x+t,n.y,n.z)}var uc=.095;function dc(e,t,n){let r=.004,i=Math.SQRT1_2;return[[0,-t-.002],[e*.55,-t-.0012],[e-r,-t],[e-r+r*i,-t+r-r*i],[e,-t+r],[e,-.0055],[e-.0015,-.0052],[e-.0015,-.0038],[e+n,-.0035],[e+n,-4e-4],[0,-4e-4]]}function fc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas},r=Yo([[.2,.47],[.215,.4],[.19,.33],[.12,.27],[0,.257],[-.12,.27],[-.19,.33],[-.205,.42],[-.17,.49],[-.09,.525],[.02,.535],[.12,.522]],[.04,.05,.06,.06,.06,.06,.06,.05,.05,.05,.05,.04]);e.add(`aluminioFundido`,Zo(r,uc*2,{chanfro:.012,segChanfro:t.alta?3:0,curvas:t.alta?14:4}));let i=t.alta?40:10,a={R:.06,z:-.045,y:.43,prof:.034,aba:.012},o={R:.045,z:.03,y:.41,prof:.026,aba:.006};for(let t of[a,o])e.add(`aluminioFundido`,qo(Ko(dc(t.R,t.prof,t.aba),i)),q([-.095,t.y,t.z]));if(t.alta){let t=[],n=new H().setFromUnitVectors(new G(0,1,0),new G(-1,0,0)),r=new H().setFromUnitVectors(new G(0,1,0),new G(1,0,0)),i=new G(1,1,1),s=(e,n,r,a)=>t.push(new m().compose(new G(e,n,r),a,i)),c=(e,t,n,r,i,a,o,c)=>{for(let l=0;l<r;l++){let u=l/r*Math.PI*2+i,d=e+Math.cos(u)*n,f=t+Math.sin(u)*n;c&&Math.hypot(d-c.z,f-c.y)<c.r||s(a,f,d,o)}},l=-.0995;c(a.z,a.y,a.R+.008,10,Math.PI/10,l,n,{z:o.z,y:o.y,r:o.R+.006}),c(o.z,o.y,o.R+.0045,7,-Math.PI/2,l,n,{z:a.z,y:a.y,r:a.R+.004}),c(-.05,.405,.068,8,Math.PI/8,.0995,r);for(let[e,t]of[[.185,.45],[.18,.34],[.1,.285],[-.1,.285],[-.18,.34],[-.165,.475]])s(-.0995,t,e,n),s(.0995,t,e,r);let u=new W(.0045,.0045,.004,6).translate(0,.0025,0),d=new W(.0062,.0062,.001,8,1,!0).translate(0,5e-4,0);e.addInstancias(`aluminio`,Go([u,d]),t,`parafusosMotor`);let f=new W(.012,.012,.014,24);f.rotateZ(Math.PI/2),e.add(`plastico`,f,q([-.125,a.y+.07,a.z-.025]))}let s=qo(Ko(dc(.062,.03,.008),t.alta?36:10));e.add(`aluminioFundido`,Wo(s),q([uc,.405,-.05])),s.dispose(),e.add(`plastico`,Zo(Yo([[-.085,.5],[-.165,.49],[-.17,.4],[-.1,.39]],.02),.02,{chanfro:.005,...n}),q([.105,0,0]));let c=new m().makeRotationX(Math.PI/2);e.add(`metalEscuro`,$o(.15,.11,.2,.02,n),lc(.1).multiply(c));let l=t.aletas;for(let n=0;n<l;n++){let r=l===1?0:n/(l-1),i=.012+r*.178,a=$o(.205-r*.03,.155-r*.02,t.alta?.0035:.008,.026,{curvas:t.alta?4:1,segChanfro:0});a.rotateX(Math.PI/2),e.add(`aluminioFundido`,a,lc(i))}if(e.add(`aluminioFundido`,$o(.17,.14,.05,.025,n),lc(.215).multiply(c)),e.add(`metalEscuro`,$o(.13,.11,.04,.03,n),lc(.258).multiply(c)),t.alta){let n=new W(.012,.014,.06,t.segCil);n.rotateZ(Math.PI/2-.4),e.add(`plastico`,n,lc(.22,.1))}if(t.alta){rc(e,`quadro`,Zo(Yo([[.35,.735],[.35,.655],[.215,.69],[.2,.755]],.012),.004,{chanfro:.0012,segChanfro:1,curvas:4}),q([.058,0,0]));let n=new W(.035,.035,.02,24);n.rotateX(Math.PI/2),e.add(`plastico`,n,q([-.02,.56,.392],[0,-.35,0])),e.add(`plastico`,Jo([[.09,.735,.14],[.08,.78,.1],[.06,.83,.04],[.045,.85,-.01]],.0035,t.segTubo,5)),e.add(`plastico`,$o(.03,.035,.05,.006),q([.045,.85,-.04]))}e.add(t.alta?`aluminio`:`metalEscuro`,Jo([[0,.69,.05],[0,.69,-.02],[0,.675,-.11]],.026,t.segTubo,t.radTubo)),e.add(`plastico`,Jo([[0,.675,-.1],[0,.668,-.16]],.032,t.segTubo,t.radTubo)),e.add(`plastico`,Qo(Yo([[-.085,.215],[.085,.215],[.09,-.12],[-.09,-.12]],.03),.012,{chanfro:.004,...n}),q([0,.248,0]))}var pc=[{z:-.2,y:.872,larg:.05,alt:.022,altBaixo:.06,exp:2.4},{z:-.14,y:.882,larg:.108,alt:.05,altBaixo:.08,exp:2.6},{z:-.05,y:.9,larg:.142,alt:.09,altBaixo:.095,exp:2.8},{z:.06,y:.92,larg:.152,alt:.11,altBaixo:.105,exp:3},{z:.16,y:.93,larg:.132,alt:.1,altBaixo:.1,exp:3},{z:.22,y:.94,larg:.092,alt:.074,altBaixo:.085,exp:2.6},{z:.25,y:.945,larg:.045,alt:.035,altBaixo:.05,exp:2.2}],mc=[[0,.992],[.1,1.006],[.2,1.004],[.3,.984],[.38,.95],[.45,.9],[.472,.858],[.41,.832],[.3,.828],[.2,.84],[.15,.858],[.1,.915],[.04,.975]],hc=ps({x:.168,pivo:[.15,.93],rolagem:.2,guinada:.09,abaul:.012,meio:[.22,.92],meiaExtensao:[.26,.1]}),gc=[[.12,.838],[.36,.818],[.41,.775],[.35,.64],[.28,.556],[.2,.546],[.14,.6],[.06,.7],[-.05,.752],[-.16,.772],[-.172,.8],[0,.818]],_c=ps({x:.165,pivo:[.2,.7],rolagem:-.15,guinada:.08,abaul:.01,meio:[.18,.7],meiaExtensao:[.3,.16]}),vc=[{z:-.07,y:.952,larg:.05,alt:.008,altBaixo:.025,exp:2.6},{z:-.12,y:.922,larg:.1,alt:.018,altBaixo:.055,exp:2.8},{z:-.19,y:.86,larg:.14,alt:.022,altBaixo:.075,exp:2.6},{z:-.3,y:.858,larg:.155,alt:.026,altBaixo:.08,exp:2.6},{z:-.42,y:.872,larg:.152,alt:.03,altBaixo:.08,exp:2.6},{z:-.55,y:.895,larg:.14,alt:.035,altBaixo:.078,exp:2.8},{z:-.68,y:.918,larg:.125,alt:.035,altBaixo:.07,exp:2.8},{z:-.78,y:.94,larg:.11,alt:.03,altBaixo:.06,exp:2.8},{z:-.84,y:.95,larg:.08,alt:.02,altBaixo:.045,exp:2.6}],yc=[[-.27,.775],[-.45,.805],[-.62,.828],[-.8,.872],[-.93,.892],[-.955,.878],[-.9,.855],[-.75,.826],[-.55,.752],[-.35,.672],[-.27,.69]],bc=ps({x:.118,pivo:[-.55,.8],rolagem:.08,guinada:.09,abaul:.01,meio:[-.6,.79],meiaExtensao:[.36,.12]}),xc={largura:.2,altura:.17,y:.69,z:-1.082,inclinacao:.505};function Sc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas};if(e.add(`pinturaPainel`,rs(pc,t.alta?48:t.segLoft,t.alta?8:t.passosLoft)),t.alta){e.add(`aluminio`,Ko([[.038,0],[.036,.004],[.03,.0075],[0,.008]],32).rotateZ(Math.PI/2),q([0,1.026,.11],[.06,0,0]));let t=ls(cs(pc),{centro:[Bs.centro.z,Bs.centro.y],largura:Bs.largura,altura:Bs.altura,dx:8e-4,colunas:24,linhas:14});e.add(`adesivo`,us(t)),e.add(`adesivo`,t)}if(ac(e,t,`pintura`,mc,[.02,.03,.04,.04,.05,.03,.012,.02,.04,.03,.03,.04,.02],hc,.004,t.alta?2:1.2,`ambos`,Math.PI/2),ac(e,t,`pintura`,gc,[.02,.03,.02,.05,.04,.03,.05,.06,.05,.02,.01,.03],_c,.004,1.2),ac(e,t,`plastico`,[[.222,.808],[.352,.79],[.385,.765],[.33,.645],[.275,.585],[.222,.6]],[.004,.01,.01,.03,.02,.006],ic(_c,.0016),.002,.6),t.alta){let n=(t,n)=>{e.add(`grafismoPrata`,ds(us(t),n)),e.add(`grafismoPrata`,ds(t,n))};n(ls(hc,{centro:[.288,.93],largura:.29,altura:.072,angulo:-.39,dx:9e-4,colunas:30,linhas:6}),Ba.bros),n(ls(ic(_c,.0016),{centro:[.29,.766],largura:.1,altura:.04,angulo:-.12,dx:.0012,colunas:12,linhas:4}),Ba.cento60);let r=(n,r,i)=>ac(e,t,r,n,.0025,i,7e-4,.5),i=ic(_c,9e-4);r([[.199,.7],[.213,.7],[.222,.812],[.21,.826]],`grafismoClaro`,i),r([[.21,.829],[.222,.814],[.35,.796],[.362,.81]],`grafismoClaro`,i)}if(e.add(`banco`,rs(vc,t.alta?40:t.segLoft,t.alta?8:t.passosLoft)),t.alta){let n=[];for(let e=-.14;e>=-.8;e-=.04){let t=ns(vc,e);if(!t)continue;let r=t.larg*Math.cos(.42)**(2/t.exp)+7e-4;n.push([r,t.y+t.alt*Math.sin(.42)**(2/t.exp),e])}let r=Jo(n,.0018,t.segTubo,4);e.add(`plastico`,Wo(r)),e.add(`plastico`,r)}ac(e,t,`pintura`,yc,[.04,.08,.08,.04,.012,.012,.03,.08,.06,.02,.02],bc,.004,1.3,`ambos`,Math.PI/2),t.alta&&(ac(e,t,`pinturaPainel`,[[-.745,.846],[-.762,.834],[-.36,.684],[-.345,.7]],.004,ic(bc,9e-4),7e-4,.6,`ambos`,Math.PI/2),ac(e,t,`grafismoClaro`,[[-.7,.852],[-.705,.846],[-.43,.742],[-.425,.748]],.002,ic(bc,.0013),7e-4,.5,`ambos`,Math.PI/2)),ac(e,t,`plastico`,[[-.12,.8],[-.26,.772],[-.36,.692],[-.5,.632],[-.45,.582],[-.28,.582],[-.15,.64]],[.02,.04,.04,.03,.03,.04,.03],ps({x:.108,pivo:[-.3,.69],rolagem:.05,guinada:.04,abaul:.01,meio:[-.3,.69],meiaExtensao:[.2,.11]}),.012,.8),e.add(`plastico`,rs([{z:-.12,y:.7,larg:.035,alt:.05,altBaixo:.06,exp:3},{z:-.17,y:.705,larg:.08,alt:.09,altBaixo:.1,exp:3.6},{z:-.3,y:.72,larg:.1,alt:.1,altBaixo:.12,exp:4},{z:-.5,y:.76,larg:.095,alt:.08,altBaixo:.1,exp:4},{z:-.7,y:.82,larg:.07,alt:.05,altBaixo:.06,exp:3.5}],t.segLoft,t.passosLoft)),e.add(`pintura`,rs([{z:-.6,y:.83,larg:.1,alt:.05,altBaixo:.05,exp:3},{z:-.8,y:.885,larg:.097,alt:.05,altBaixo:.04,exp:3.2},{z:-.95,y:.92,larg:.082,alt:.045,altBaixo:.047,exp:3.2},{z:-1.025,y:.935,larg:.07,alt:.036,altBaixo:.042,exp:2.8},{z:-1.045,y:.938,larg:.05,alt:.022,altBaixo:.026,exp:2.4}],t.alta?28:t.segLoft,t.passosLoft));let r=Yo([[-.108,-.83],[.108,-.83],[.112,-.88],[.1,-1.02],[.07,-1.052],[-.07,-1.052],[-.1,-1.02],[-.112,-.88]],[.02,.02,.03,.03,.02,.02,.03,.03]);for(let e of[-1,1])r.holes.push(Yo([[e*.062,-.855],[e*.09,-.862],[e*.083,-1],[e*.062,-1.008]],.012));r.holes.push(Yo([[-.032,-.88],[.032,-.88],[.032,-1],[-.032,-1]],.01)),e.add(`plasticoTexturizado`,Qo(r,.016,{chanfro:.005,...n}),q([0,.99,0]));for(let n of[-1,1])e.add(`plasticoTexturizado`,Jo([[n*.058,.875,-.93],[n*.07,.94,-.96],[n*.08,.982,-.98]],.011,t.segTubo,t.radTubo)),e.add(`plasticoTexturizado`,Jo([[n*.104,.985,-.86],[n*.112,.962,-.79],[n*.11,.905,-.7],[n*.096,.85,-.66]],.0105,t.segTubo,t.radTubo));if(e.add(`plastico`,$o(.15,.052,.075,.016,n),q([0,.946,-1.012])),t.alta){e.add(`cromado`,$o(.13,.04,.004,.008,{segChanfro:0}),q([0,.946,-1.046]));let n=Yo([[-.065,-.025],[.065,-.025],[.056,.025],[-.056,.025]],.008),r=Yo([[-.065,-.025],[.065,-.025],[.056,.025],[-.056,.025]],.008);r.holes.push(Yo([[-.056,-.018],[.056,-.018],[.049,.018],[-.049,.018]],.005)),n.holes.length=0,e.add(`lanterna`,Xo(r,.006,{chanfro:.004,segChanfro:2,curvas:t.curvas}),q([0,.947,-1.05],[0,Math.PI,0])),e.add(`lanterna`,Cc(.112,.098,.036,12,4,.0028),q([0,.947,-1.054]))}else e.add(`lanterna`,$o(.13,.04,.008,.008,{segChanfro:0}),q([0,.946,-1.05]));e.add(`plastico`,is([{z:-1.12,y:.565,larg:.06,abaul:.012},{z:-1.108,y:.6,larg:.075,abaul:.012},{z:-1.083,y:.66,larg:.11,abaul:.006},{z:-1.04,y:.74,larg:.11,abaul:.006},{z:-1,y:.8,larg:.07,abaul:.036},{z:-.95,y:.89,larg:.05,abaul:.03}],.006,t.passosLoft,t.alta?6:2));let i=$o(xc.largura,xc.altura,.003,.008,{curvas:t.alta?3:1,segChanfro:+!!t.alta}),a=i.attributes.position,o=new Float32Array(a.count*2);for(let e=0;e<a.count;e++)o[e*2]=Math.min(1,Math.max(0,.5-a.getX(e)/xc.largura)),o[e*2+1]=Math.min(1,Math.max(0,a.getY(e)/xc.altura+.5));i.setAttribute(`uv`,new N(o,2)),e.add(`placa`,i,q([0,xc.y,xc.z],[xc.inclinacao,0,0])),t.alta&&(e.add(`plastico`,$o(.036,.014,.014,.004),q([0,.8,-1.012],[xc.inclinacao,0,0])),e.add(`ledFarol`,$o(.026,.005,.004,.0015,{segChanfro:0}),q([0,.794,-1.02],[xc.inclinacao,0,0])),e.add(`refletor`,$o(.05,.022,.005,.005),q([0,.585,-1.126],[xc.inclinacao,0,0])));for(let n of[-1,1])e.add(`plastico`,Jo([[n*.035,.838,-.985],[n*.1,.836,-.995]],.007,t.segTubo,t.radTubo)),Tc(e,t,[n*.104,.836,-.996],[0,0,-1])}function Cc(e,t,n,r,i,a){let o=[],s=(a,o)=>{let s=o/i,c=e+(t-e)*s;return[(a/r-.5)*c,(s-.5)*n,0]};for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=s(t,e),r=s(t+1,e),i=s(t+1,e+1),c=s(t,e+1),l=(t*7+e*3)%5/5-.4,u=[(n[0]+r[0]+i[0]+c[0])/4+l*.002,(n[1]+r[1]+i[1]+c[1])/4,-a*(.8+.4*((t+e)%3/2))];o.push(...n,...u,...r,...r,...u,...i,...i,...u,...c,...c,...u,...n)}let c=new $t;return c.setAttribute(`position`,new N(o,3)),c.computeVertexNormals(),c}function wc(e,t,n,r,i){let a=Xo(Yo([[e/2,0],[0,t/2],[-e/2,0],[0,-t/2]],Math.min(t,e)*.18),Math.max(5e-4,n-r*2),{chanfro:r,segChanfro:2,curvas:i});a.computeBoundingBox();let o=a.boundingBox;return a.translate(0,0,-(o.min.z+o.max.z)/2),a}function Tc(e,t,n,r){let i=new G(...r).normalize(),a=new G(Math.sign(n[0])||1,0,0);a.addScaledVector(i,-a.dot(i)).normalize();let o=new G().crossVectors(i,a).normalize();o.y<0&&o.negate();let s=new m().makeBasis(a,o,new G().crossVectors(a,o)).setPosition(n[0],n[1],n[2]);new G().crossVectors(a,o).dot(i)<0&&s.multiply(new m().makeScale(1,1,-1));let c=s.clone().multiply(q([.024,0,0])),l=new W(.0085,.0095,.012,t.segCil);l.rotateZ(Math.PI/2),e.add(`plastico`,l,s.clone().multiply(q([.004,0,0]))),t.alta?(e.add(`lenteFarol`,wc(.055,.028,.024,.003,4),c),e.add(`pisca`,wc(.03,.014,.012,.002,2),c.clone().multiply(q([-.002,0,-.002]))),e.add(`cromado`,wc(.046,.022,.003,8e-4,2),c.clone().multiply(q([0,0,-.0095])))):e.add(`pisca`,wc(.055,.028,.022,0,1),c)}function Ec(e,t,n,r,i,a){let o={segChanfro:t.segChanfro,curvas:t.curvas},s=q(n,[r,0,0]),c=(e,t,n)=>s.clone().multiply(q([e,t,n]));if(e.add(a,$o(.022,.07,.046,.009,o),c(i*.016,0,.004)),e.add(a,$o(.046,.05,.016,.006,o),c(i*.004,0,.022)),e.add(a,$o(.012,.058,.036,.005,o),c(-i*.011,0,.006)),!t.alta)return;for(let t of[-.017,.017]){let n=new W(.0125,.0135,.004,16);n.rotateZ(Math.PI/2),e.add(a,n,c(i*.0285,t,0))}for(let t of[-.03,.03]){let n=new W(.0045,.0045,.012,6);n.rotateZ(Math.PI/2),e.add(`aluminio`,n,c(i*.024,t,-.016))}let l=new W(.0025,.0025,.05,8);l.rotateZ(Math.PI/2),e.add(`cromado`,l,c(0,0,.03));let u=new W(.003,.0035,.012,8);e.add(`aluminio`,u,c(i*.016,.038,.012))}function Dc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas};e.comMovel(Gs.balanca,()=>{rc(e,`quadro`,Zo(Yo([[-.16,.505],[-.62,.356],[-.708,.337],[-.72,.315],[-.708,.293],[-.62,.284],[-.3,.398],[-.17,.445],[-.152,.475]],[.03,.04,.012,.01,.012,.04,.06,.03,.02]),.03,{chanfro:.011,...n}),q([.098,0,0])),e.add(`quadro`,$o(.17,.05,.05,.012,n),q([0,.46,-.27]));let r=new W(.013,.013,.215,t.segCil);r.rotateZ(Math.PI/2),e.add(`aluminio`,r,q([0,Ms.y,Ms.z]));let i=new W(.009,.009,.24,t.segCil);if(i.rotateZ(Math.PI/2),e.add(`cromado`,i,q([0,Cs.y,Cs.z])),t.alta){for(let t of[-1,1]){e.add(`aluminio`,$o(.012,.03,.045,.004),q([t*.116,Cs.y,Cs.z+.01]));let n=new W(.011,.011,.009,6);n.rotateZ(Math.PI/2),e.add(`cromado`,n,q([t*.127,Cs.y,Cs.z]))}e.add(`plastico`,Zo(Yo([[-.17,.515],[-.36,.452],[-.36,.432],[-.17,.49]],.006),.016,{chanfro:.003,...n}),q([.098,0,0]))}e.add(`quadro`,$o(.06,.03,.12,.01,n),q([0,.385,-.29],[.35,0,0])),Ec(e,t,[-.06,Cs.y+.086,Cs.z+.04],-1.134,-1,`aluminioFundido`),e.add(`quadro`,$o(.006,.05,.11,.012,n),q([-.086,Cs.y+.03,Cs.z+.06],[.35,0,0])),t.alta&&e.add(`plastico`,Jo([[-.08,Cs.y+.12,Cs.z+.05],[-.1,.47,-.5],[-.11,.44,-.3],[-.12,.4,-.2]],.0035,t.segTubo,5));let a=Vs(),o=[];for(let e=0;e<=10;e++){let t=a.ponto(.02+e*.03);o.push([t.z,t.y+.016])}for(let e=10;e>=0;e--){let t=a.ponto(.02+e*.03);o.push([t.z,t.y+.05-e*.0012])}e.add(`plastico`,Zo(Yo(o,.004),.004,n),q([Fs+.008,0,0])),e.add(`plastico`,is([{z:-.66,y:a.ponto(.03).y+.05,larg:.012,abaul:.004},{z:-.36,y:a.ponto(.32).y+.042,larg:.012,abaul:.004}],.003,1,2,Fs))});let r=[0,.43,-.262],i=[0,.735,-.222],a=new W(.022,.022,1,t.segCil,1,!1);e.add(`metalEscuro`,a,Vo([0,.6,-.24],i));let o=new W(.0075,.0075,1,Math.max(6,t.segCil/2),1,!0);if(e.add(`cromado`,o,Vo(r,[0,.62,-.238])),t.alta){let t=7.5,n=[],i=new G(...r).add(new G(0,.035,0)),a=new G(0,.66,-.233);for(let e=0;e<=t*14;e++){let r=e/(t*14),o=i.clone().lerp(a,r),s=r*t*Math.PI*2;n.push([o.x+Math.cos(s)*.03,o.y,o.z+Math.sin(s)*.03])}e.add(`metalEscuro`,Jo(n,.0048,110,6,!1,0))}let s=new W(Ns.raio+.003,Ns.raio+.003,.006,t.alta?14:8);s.rotateZ(Math.PI/2),e.add(`metalEscuro`,s,q([Fs,Ns.y,Ns.z]))}function Oc(e,t){e.add(`metalEscuro`,Jo([[-.01,.7,.195],[-.018,.668,.245],[-.035,.585,.288],[-.07,.42,.275],[-.1,.3,.2],[-.118,.275,.06],[-.13,.285,-.1],[-.138,.35,-.25],[-.15,.48,-.37],[-.163,.585,-.458]],.019,t.segTubo,t.radTubo));{let n=[.205,.668],r=[.29,.52],i=r[0]-n[0],a=r[1]-n[1],o=Math.hypot(i,a),s=[i/o,a/o],c=[-s[1],s[0]],l=(e,t)=>[n[0]+s[0]*e+c[0]*t,n[1]+s[1]*e+c[1]*t],u=Yo([l(0,-.025),l(o,-.025),l(o,.025),l(0,.025)],.012);if(t.alta)for(let e of[.3,.5,.7]){let t=o*e;u.holes.push(Yo([l(t-.004,-.015),l(t+.004,-.015),l(t+.004,.015),l(t-.004,.015)],.0035))}e.add(`plasticoTexturizado`,Zo(u,.004,{chanfro:.0015,segChanfro:t.segChanfro,curvas:t.curvas}),q([-.062,0,0]))}let n=new m().makeTranslation(-.135,.56,-.47).multiply(new m().makeRotationX(.445));e.add(`escapeFosco`,rs([{z:0,y:0,larg:.034,alt:.034,exp:2},{z:-.06,y:0,larg:.05,alt:.05,exp:2},{z:-.3,y:0,larg:.055,alt:.055,exp:2},{z:-.47,y:0,larg:.054,alt:.054,exp:2}],t.alta?36:t.segLoft,t.passosLoft),n);let r=n.clone().multiply(q([0,0,-.47],[0,Math.PI/2,0]));e.add(`aluminio`,Ko([[.056,-.002],[.057,.01],[.05,.045],[.03,.07],[.018,.075],[0,.0755]],t.alta?40:t.segCil),r),e.add(`metalEscuro`,Ko([[.012,.06],[.012,.09],[.0095,.0905],[.009,.075],[0,.075]],t.alta?20:6),r.clone().multiply(q([0,-.012,0])));let i=5*Math.PI/4-1,a=(e,n)=>{let r=new W(e,e,.36,t.alta?30:10,t.alta?3:1,!0,i,2);if(r.rotateX(Math.PI/2),n){let e=r.index.array;for(let t=0;t<e.length;t+=3){let n=e[t+1];e[t+1]=e[t+2],e[t+2]=n}let t=r.attributes.normal;for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return r},o=n.clone().multiply(q([0,0,-.245]));if(e.add(`plasticoTexturizado`,a(.064,!1),o),t.alta){e.add(`plasticoTexturizado`,a(.062,!0),o.clone());let t=new G(-Math.SQRT1_2,Math.SQRT1_2,0),n=new G(0,0,1),r=new G().crossVectors(t,n),i=n.clone().multiplyScalar(Math.cos(.5)).addScaledVector(r,Math.sin(.5)).normalize(),s=new G().crossVectors(i,t).normalize();for(let n of[-.09,0,.09]){let r=$o(.008,.034,.0012,.0038,{segChanfro:0}),a=new m().makeBasis(s,i,t).setPosition(t.clone().multiplyScalar(.0652).add(new G(0,0,n)));e.add(`vao`,r,o.clone().multiply(a))}}t.alta&&e.add(`quadro`,Jo([[-.09,.85,-.76],[-.115,.82,-.79],[-.13,.79,-.8]],.009,t.segTubo,6))}function kc(e,t){let n=Ls.pedaleira;for(let r of[-1,1]){e.add(`quadro`,Jo([[r*.08,n.y+.02,n.z-.02],[r*.14,n.y,n.z],[r*.17,n.y,n.z]],.012,t.segTubo,t.radTubo));let i=Ko([[.001,-.052],[.014,-.05],[.016,-.04],[.016,.04],[.014,.05],[.001,.052]],t.segCil);e.add(`plastico`,i,q([r*n.x,n.y,n.z]).multiply(new m().makeScale(1,1,1.25))),e.add(`aluminio`,Ko([[.001,-.042],[.012,-.04],[.013,.036],[.011,.042],[.001,.043]],t.segCil),q([r*.19,.505,-.37])),e.add(`quadro`,Jo([[r*.09,.62,-.42],[r*.12,.54,-.38],[r*.15,.505,-.37]],.011,t.segTubo,t.radTubo))}t.alta&&(e.add(`quadro`,Jo([[.105,.405,-.07],[.13,.38,0],[.15,.36,.07]],.008,t.segTubo,6)),e.add(`plastico`,Ko([[.001,-.025],[.009,-.024],[.009,.024],[.001,.025]],10),q([.17,.36,.075])),e.add(`quadro`,Jo([[-.1,.36,-.13],[-.15,.34,-.03],[-.17,.335,.05]],.009,t.segTubo,6)),e.add(`quadro`,$o(.05,.03,.012,.006),q([-.175,.338,.06],[-Math.PI/2,0,0])))}var Ac=8*Math.PI/180,jc=(()=>{let e=new G(.1,.3,-.08),t=.3,n=new G(.04,.04,-.28).normalize(),r=-.02,i=Math.tan(Ac),a=e.x,o=e.x+t;for(let n=0;n<60;n++){let n=(a+o)/2;Math.hypot(n-e.x,n*i-e.y,r-e.z)>t?o=n:a=n}let s=new G((a+o)/2,(a+o)/2*i,r).clone().sub(e).normalize();return{pivo:[e.x,e.y,e.z],comprimento:t,recolhido:[n.x,n.y,n.z],apoiado:[s.x,s.y,s.z],inclinacaoRad:Ac}})();function Mc(e,t){if(!t.alta)return;let n=new G(...jc.pivo),r=new G(...jc.recolhido),i=jc.comprimento;e.add(`quadro`,new zt(.012,10,8),q(jc.pivo)),e.comMovel(Gs.descanso,()=>{let a=new G(1,0,0),o=[];for(let e of[0,.35,.7,1]){let t=n.clone().addScaledVector(r,i*e).addScaledVector(a,.006*Math.sin(e*Math.PI));o.push([t.x,t.y,t.z])}e.add(`quadro`,Jo(o,.0105,t.segTubo,8));let s=n.clone().addScaledVector(r,i),c=new H().setFromUnitVectors(new G(0,1,0),r),l=new m().compose(s,c,new G(1,1,1));e.add(`quadro`,$o(.036,.016,.03,.006,{segChanfro:1,curvas:3}),l),e.add(`quadro`,$o(.006,.02,.016,.003,{segChanfro:0}),q([n.x+.012,n.y-.01,n.z-.04]))})}function Nc(e,t){if(!t.alta)return;let n=ps({x:.108,pivo:[-.3,.69],rolagem:.05,guinada:.04,abaul:.01,meio:[-.3,.69],meiaExtensao:[.2,.11]}),r=[{sup:hc,z:.06,y:.965},{sup:hc,z:.4,y:.865},{sup:hc,z:.2,y:.852},{sup:_c,z:.335,y:.775},{sup:_c,z:.19,y:.575},{sup:_c,z:-.13,y:.786},{sup:bc,z:-.33,y:.71},{sup:bc,z:-.88,y:.875},{sup:n,z:-.2,y:.74},{sup:n,z:-.42,y:.618}],i=new G(0,1,0),a=new G,o=new H,s=new G(1,1,1),c=[],l=1e-4;for(let e of r){let t=e.sup(e.z,e.y),n=(e.sup(e.z+l,e.y)-e.sup(e.z-l,e.y))/(2*l),r=(e.sup(e.z,e.y+l)-e.sup(e.z,e.y-l))/(2*l);for(let l of[1,-1])a.set(l,-r,-n).normalize(),o.setFromUnitVectors(i,a),c.push(new m().compose(new G(l*t,e.y,e.z),o,s))}let u=new zt(.006,8,3,0,Math.PI*2,0,Math.PI/2);u.scale(1,.4,1),e.addInstancias(`plastico`,u,c,`rebites`)}function Pc(e,t){oc(e,t),fc(e,t),Sc(e,t),Dc(e,t),Oc(e,t),kc(e,t),Mc(e,t),Nc(e,t)}function Fc(){let e=new G(0,Math.cos(ws),-Math.sin(ws)),t=new G(0,Math.sin(ws),Math.cos(ws));return new m().makeBasis(new G(1,0,0),e,t).setPosition(0,Ss.y,Ss.z)}var Ic={inicio:.338,fim:.6,dobras:17};function Lc(){let e=(Ic.fim-Ic.inicio)/Ic.dobras,t=[new Gt(.0185,Ic.inicio)];for(let n=0;n<Ic.dobras;n++)t.push(new Gt(.02,Ic.inicio+n*e)),t.push(new Gt(.025,Ic.inicio+n*e+e/2));return t.push(new Gt(.02,Ic.fim),new Gt(.0185,Ic.fim)),new Ut(t,16)}function Rc(e,t){let n=Fc(),r=(e,t,r=0)=>n.clone().multiply(q([e,t,r])),i={segChanfro:t.segChanfro,curvas:t.curvas},a=t.alta?`aluminioFundido`:`aluminio`;for(let n of[-1,1]){let i=n*ks.meiaBitola;e.comMovel(Gs.garfoInferior,()=>{let o=ks.raioBotija,s=Ko([[0,-.045],[o+.0045,-.044],[o+.005,-.03],[o+.004,.05],[o-.002,ks.topoBotija-.012],[o-.0045,ks.topoBotija-.006],[o-.0045,ks.topoBotija],[0,ks.topoBotija]],t.segCil+6);if(s.rotateZ(Math.PI/2),e.add(a,s,r(i,0)),e.add(a,$o(.05,.065,.048,.012,{segChanfro:t.alta?2:0,curvas:t.alta?4:1}),r(i,-.012,0)),t.alta){for(let t of[-.026,-.002]){let a=new W(.0055,.0055,.012,6);a.rotateZ(Math.PI/2),e.add(`aluminio`,a,r(i+n*.026,t,-.018))}let a=new W(ks.raioBotija-.004,ks.raioBotija-.003,.008,t.segCil);e.add(`plastico`,a,r(i,ks.topoBotija+.002))}}),e.comMovel(Gs.sanfona,()=>{if(t.alta)e.add(`plastico`,Lc(),r(i,0));else{let n=new W(.023,.023,Ic.fim-Ic.inicio,t.segCil,1,!0);e.add(`plastico`,n,r(i,(Ic.inicio+Ic.fim)/2))}});let o=ks.mesaSuperior+.03-Ic.fim,s=new W(ks.raioTubo,ks.raioTubo,o,t.segCil,1,!0);e.add(`cromado`,s,r(i,Ic.fim+o/2));let c=new W(ks.raioTubo+.001,ks.raioTubo+.002,.018,t.segCil);e.add(`aluminio`,c,r(i,ks.mesaSuperior+.03))}let o=(t,n,a)=>{let o=Yo([[-.13,-.02],[-.045,-.025],[0,-Os-.035],[.045,-.025],[.13,-.02],[.128,.03],[-.128,.03]],[.025,.03,.03,.03,.025,.02,.02]);e.add(a,Qo(o,n,{chanfro:.004,...i}),r(0,t))};o(ks.mesaInferior,.034,`quadro`),o(ks.mesaSuperior,.024,`metalEscuro`);let s=Ss.y-.03,c=Ss.z-.098;e.comMovel(Gs.garfoInferior,()=>{let n=new W(.0085,.0085,.25,t.segCil);n.rotateZ(Math.PI/2),e.add(`cromado`,n,q([0,Ss.y,Ss.z]));let r=new W(.011,.011,.009,6);r.rotateZ(Math.PI/2),e.add(`cromado`,r,q([-ks.meiaBitola-.03,Ss.y,Ss.z])),Ec(e,t,[.054,s,c],2.844,1,t.alta?`aluminioFundido`:`metalEscuro`),e.add(t.alta?`aluminioFundido`:`metalEscuro`,$o(.01,.05,.07,.008,i),q([.09,s+.012,c+.045],[.5,0,0]))}),t.alta&&(e.add(`plastico`,Jo([[.075,s+.03,c+.01],[.118,.52,.52],[.124,.78,.44],[.1,.95,.37],[.02,1.05,.33],[-.1,1.12,.27],[-.19,1.13,.215]],.0042,t.segTubo,6)),e.add(`quadro`,$o(.012,.02,.008,.003),q([.12,.64,.49])))}function zc(e,t){e.add(`pintura`,is([{z:.33,y:.842,larg:.07,abaul:.03},{z:.45,y:.835,larg:.079,abaul:.036},{z:.6,y:.815,larg:.079,abaul:.036},{z:.75,y:.782,larg:.072,abaul:.03},{z:.84,y:.757,larg:.06,abaul:.02},{z:.897,y:.738,larg:.044,abaul:.01}],.0045,t.passosLoft+1,t.alta?14:3))}var Bc={meiaLargura:.066,baixo:.909,cima:1.033,z:.54,inclinacao:.22},Vc=[[-.066,.058],[.066,.058],[.057,-.018],[.028,-.066],[-.028,-.066],[-.057,-.018]];function Hc(e,t=0){return Vc.map(([n,r])=>[n*e,r*e+t])}function Uc(e,t,n,r){let i=[];for(let n=r;n>=0;n--){let a=t*n/r;i.push([e*Math.sqrt(a/t),a])}let a=Ko(i,n,Math.PI/n);return a.rotateY(-Math.PI/2),a}function Wc(e,t,n){let r={segChanfro:n.segChanfro,curvas:n.curvas},i=Bc,a=(i.baixo+i.cima)/2;e.add(`plastico`,rs([{z:.37,y:.978,larg:.058,alt:.065,altBaixo:.08,exp:3},{z:.45,y:.976,larg:.064,alt:.07,altBaixo:.088,exp:3.4},{z:.52,y:a,larg:.064,alt:.068,altBaixo:.068,exp:3.4}],n.segLoft,n.passosLoft));let o=ss([[.36,1.07],[.47,1.09],[.552,1.045],[.558,.93],[.53,.866],[.44,.828],[.37,.872]],[.02,.04,.012,.02,.04,.04,.03],{superficie:ps({x:.094,pivo:[.455,.97],rolagem:-.16,guinada:-.26,abaul:.022,meio:[.455,.97],meiaExtensao:[.1,.12]}),espessura:.004,linhas:n.alta?12:4,colunas:n.alta?6:3,curvas:n.alta?6:2,raioBorda:n.alta?.0015:0});e.add(`pintura`,Wo(o)),e.add(`pintura`,o);let s=e=>new m().makeTranslation(0,a,i.z).multiply(new m().makeRotationX(-i.inclinacao)).multiply(q([0,0,e])),c=(e,t,n)=>{let r=Yo(Hc(e),t);return n&&r.holes.push(Yo(Hc(n.fator),n.raio)),r};if(e.add(`plastico`,Xo(c(1.14,.015,{fator:1.04,raio:.012}),.012,{chanfro:.003,...r}),s(-.006)),n.alta){e.add(`quadro`,Xo(c(1.04,.012,{fator:.97,raio:.01}),.008,{chanfro:.002,...r}),s(-.004));let t=c(.98,.01),i=new Me;i.absellipse(0,-.004,.05,.046,0,Math.PI*2,!0,0),t.holes.push(i),e.add(`plastico`,Xo(t,.002,{curvas:n.curvas}),s(-.012));let a=Uc(1,1,10,6);a.scale(.05,.046,.038),e.add(`refletorFacetado`,a,s(-.05).multiply(q([0,-.004,0]))),e.add(`ledFarol`,new zt(.011,16,12),s(-.03).multiply(q([0,-.004,0]))),e.add(`cromado`,new zt(.0075,12,8,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),s(-.019).multiply(q([0,-.004,0]))),e.add(`lenteFarol`,Xo(c(.99,.01),.003,{chanfro:.0025,segChanfro:2,curvas:n.curvas}),s(-.004))}else e.add(`ledFarol`,Xo(c(.98,.01),.012,{curvas:2}),s(-.012));e.add(`viseira`,is([{z:.372,y:1.146,larg:.072,abaul:.016},{z:.45,y:1.104,larg:.084,abaul:.02},{z:i.z-.005,y:i.cima+.014,larg:.085,abaul:.018}],.004,n.passosLoft+1,n.alta?10:3));let l=.6435,u=new G(0,1.082,.392);e.add(`plastico`,$o(.13,.078,.04,.014,r),new m().makeRotationX(l).setPosition(u));let d=new G(0,Math.sin(l),-Math.cos(l)),f=Xo(Yo([[-.0525,-.0275],[.0525,-.0275],[.0525,.0275],[-.0525,.0275]],.006),.003,{curvas:2}),p=f.attributes.position,h=new Float32Array(p.count*2);for(let e=0;e<p.count;e++)h[e*2]=1-(p.getX(e)+.0525)/.105,h[e*2+1]=(p.getY(e)+.0275)/.055;f.setAttribute(`uv`,new N(h,2)),e.add(`painel`,f,new m().makeRotationX(l).setPosition(u.clone().addScaledVector(d,.0215)));for(let r of[-1,1]){let i=n.alta?e:t;i.add(`plastico`,Jo([[r*.082,.945,.455],[r*.118,.945,.465]],.0055,n.segTubo,n.radTubo)),Tc(i,n,[r*.118,.945,.466],[r*.25,0,1])}}var Gc=[[0,1.128,.246],[.11,1.126,.238],[.21,1.122,.205],[.3,1.119,.162],[.408,1.118,.142]];function Kc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas},r=[...Gc.slice(1).reverse().map(([e,t,n])=>[-e,t,n]),...Gc];e.add(`quadro`,Jo(r,.011,t.segTubo,t.radTubo));for(let t of[-1,1])e.add(`metalEscuro`,$o(.03,.04,.035,.008,n),q([t*.045,1.108,.245]));let i=Ls.manopla,o=new G(Gc[4][0]-Gc[3][0],Gc[4][1]-Gc[3][1],Gc[4][2]-Gc[3][2]).normalize(),s=Math.atan2(-o.z,o.x);for(let n of[-1,1]){let r=Ko([[.001,-.062],[.019,-.06],[.017,-.052],[.0165,.05],[.0175,.058],[.012,.064],[.001,.065]],t.segCil),a=n>0?r:Wo(r);e.add(`plastico`,a,q([n*i.x,i.y,i.z],[0,n*s,0])),n<0&&r.dispose();let o=rs([{z:-.025,y:0,larg:.016,alt:.015,exp:2.4},{z:-.018,y:0,larg:.0225,alt:.021,exp:2.4},{z:.018,y:0,larg:.0225,alt:.021,exp:2.4},{z:.025,y:0,larg:.016,alt:.015,exp:2.4}],t.alta?14:6,t.alta?2:1);o.rotateY(Math.PI/2),e.add(`plastico`,o,q([n*.265,1.124,.18],[0,n*s,0]))}if(t.alta){for(let n of[-1,1]){let r=Qo(Yo([[0,0],[.02,-.012],[.16,.012],[.17,.028],[.16,.03],[.02,.012]],[.004,.006,.01,.006,.006,.004]),.008,{chanfro:.003,segChanfro:2,curvas:t.curvas}),i=n>0?r:Wo(r),a=q([n*.235,1.122,.2],[0,n*s*.6,0]);e.add(`metalEscuro`,i,a),n<0&&r.dispose(),e.add(`metalEscuro`,new zt(.005,8,6).translate(n*.166,0,.026),a.clone())}e.add(`plastico`,$o(.04,.03,.035,.008),q([-.2,1.148,.2])),e.add(`aluminio`,$o(.042,.004,.037,.0015,{segChanfro:0}),q([-.2,1.1645,.2])),e.add(`plastico`,Jo([[.228,1.118,.218],[.19,1.08,.29],[.13,1.02,.35],[.1,.94,.36],[.1,.86,.33]],.0034,t.segTubo,5));for(let n of[0,.009])e.add(`plastico`,Jo([[-.252,1.112,.19+n],[-.2,1.075,.26+n],[-.13,1.02,.32+n],[-.07,.96,.335+n],[-.05,.88,.31+n]],.0028,t.segTubo,5));for(let t of[-1,1])for(let[n,r,i]of[[.012,-.012,.012],[-.004,-.019,.016],[-.016,-.012,.01]])e.add(`metalEscuro`,$o(i,.007,.008,.002,{segChanfro:0}),q([t*.265,1.124+n,.18+r],[0,t*s,0]))}let c=(e,n)=>{let r=new a(0,0,e,n,0,Math.PI*2,!1,0);return new V(r.getPoints(t.alta?28:12))};for(let n of[-1,1]){e.add(`quadro`,Jo([[n*.212,1.135,.2],[n*.222,1.172,.189],[n*.243,1.232,.164],[n*.262,1.27,.145]],.005,t.segTubo,t.radTubo)),t.alta&&e.add(`quadro`,new zt(.0075,10,8),q([n*.222,1.172,.189]));let r=q([n*.29,1.302,.13],[.08,n*-.25,n*-.12]);e.add(`plastico`,Xo(c(.06,.042),.004,{chanfro:t.alta?.002:0,segChanfro:t.alta?2:0,curvas:4}),r.clone().multiply(q([0,0,-.012])));let i=new zt(1,t.alta?22:10,t.alta?7:4,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2),i.scale(.06,.042,.021),e.add(`plastico`,i,r.clone().multiply(q([0,0,-.006]))),t.alta&&e.add(`espelho`,Xo(c(.056,.038),.0015,{curvas:4}),r.clone().multiply(q([0,0,-.0145])))}}function qc(e,t,n){Rc(e,n),zc(e,n),Wc(e,t,n),Kc(e,n)}var Jc={pintura:`pintura`,pinturaPainel:`pinturaPainel`,grafismoPrata:null,adesivo:null,aluminioEscovado:`aluminio`,espelho:null,viseira:`plastico`,refletor:null,plastico:`plastico`,quadro:`plastico`,metalEscuro:`plastico`,aluminio:`aluminio`,aluminioFundido:`aluminio`,cromado:`aluminio`,borracha:`borracha`,borrachaCravo:null,banco:`plastico`,disco:`raiosAlfa`,raiosAlfa:`raiosAlfa`,lenteFarol:null,ledFarol:`ledFarol`,lanterna:`lanterna`,pisca:`pisca`,painel:`plastico`,grafismoEscuro:null,grafismoClaro:null,corrente:null,correnteFita:`correnteFita`,placa:`aluminio`,vao:null,borrachaFlanco:`borracha`,refletorFacetado:null,plasticoTexturizado:`plastico`,escapeFosco:`plastico`,raios:null};function Yc(e,t){return t===`alta`?e:Jc[e]}var Xc={alta:{qualidade:`alta`,alta:!0,segRoda:72,perfilPneu:18,segTubo:40,radTubo:10,segCil:22,segLoft:40,passosLoft:7,segChanfro:3,curvas:8,aletas:14,painelLinhas:20,painelColunas:10},media:{qualidade:`media`,alta:!1,segRoda:22,perfilPneu:8,segTubo:7,radTubo:5,segCil:7,segLoft:12,passosLoft:2,segChanfro:0,curvas:2,aletas:6,painelLinhas:5,painelColunas:4}},Zc=class{partes=new Map;inst=[];qualidade;movel=0;constructor(e){this.qualidade=e}comMovel(e,t){let n=this.movel;this.movel=e;try{t()}finally{this.movel=n}}add(e,t,n){let r=Yc(e,this.qualidade);if(!r){t.dispose();return}n&&t.applyMatrix4(n),Ho(t),this.movel!==0&&t.attributes.aMovel.array.fill(this.movel);let i=this.partes.get(r)??[];i.push(t),this.partes.set(r,i)}addInstancias(e,t,n,r){let i=Yc(e,this.qualidade);if(!i||n.length===0){t.dispose();return}this.inst.push({chave:i,geometria:Ho(t),matrizes:n,nome:r})}fechar(){let e=new Map;for(let[t,n]of this.partes){let r=Go(n);r.computeBoundingBox(),r.computeBoundingSphere(),e.set(t,r)}return this.partes.clear(),{estaticas:e,instancias:this.inst.splice(0)}}};function Qc(e){let t=0;for(let n of e.estaticas.values())t+=as(n);for(let n of e.instancias)t+=as(n.geometria)*n.matrizes.length;return t}function $c(e){let t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=1-2*(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push(new G(Math.cos(o)*a,i,Math.sin(o)*a))}return t}function el(e){if(e.attributes.color)return;let t=e.attributes.position.count,n=new Float32Array(t*3).fill(1);e.setAttribute(`color`,new Wt(n,3))}function tl(e,t,n={}){let r=n.voxel??.008,i=n.alcance??.11,a=n.forca??.85,o=n.minimo??.3,s=new G,c=new G,l=new G,u=new G,d=new G(1/0,1/0,1/0),f=new G(-1/0,-1/0,-1/0),p=(e,t)=>{if(e.instancias)for(let n of e.instancias)t(e.matriz?e.matriz.clone().multiply(n):n);else t(e.matriz??null)};for(let n of[...t,...e]){n.geo.boundingBox||n.geo.computeBoundingBox();let e=n.geo.boundingBox;p(n,t=>{for(let n=0;n<8;n++)s.set(n&1?e.max.x:e.min.x,n&2?e.max.y:e.min.y,n&4?e.max.z:e.min.z),t&&s.applyMatrix4(t),d.min(s),f.max(s)})}if(!Number.isFinite(d.x))return;d.addScalar(-i),f.addScalar(i);let m=r,h=Math.ceil((f.x-d.x)/m),g=Math.ceil((f.y-d.y)/m),v=Math.ceil((f.z-d.z)/m);for(;h*g*v>16e6;)m*=1.25,h=Math.ceil((f.x-d.x)/m),g=Math.ceil((f.y-d.y)/m),v=Math.ceil((f.z-d.z)/m);let y=new Uint8Array(h*g*v),b=1/m,x=(e,t,n)=>{let r=(e-d.x)*b|0,i=(t-d.y)*b|0,a=(n-d.z)*b|0;r<0||i<0||a<0||r>=h||i>=g||a>=v||(y[(a*g+i)*h+r]=1)};for(let e of t){let t=e.geo.attributes.position,n=e.geo.index,r=n?n.count/3:t.count/3;p(e,e=>{for(let i=0;i<r;i++){let r=n?n.getX(i*3):i*3,a=n?n.getX(i*3+1):i*3+1,o=n?n.getX(i*3+2):i*3+2;c.fromBufferAttribute(t,r),l.fromBufferAttribute(t,a),u.fromBufferAttribute(t,o),e&&(c.applyMatrix4(e),l.applyMatrix4(e),u.applyMatrix4(e));let s=Math.max(c.distanceTo(l),l.distanceTo(u),u.distanceTo(c)),d=Math.max(1,Math.ceil(s/(m*.7)));for(let e=0;e<=d;e++)for(let t=0;t<=d-e;t++){let n=e/d,r=t/d;x(c.x+(l.x-c.x)*n+(u.x-c.x)*r,c.y+(l.y-c.y)*n+(u.y-c.y)*r,c.z+(l.z-c.z)*n+(u.z-c.z)*r)}}})}let S=$c((n.raios??14)*2),C=new Float32Array(S.length*3);S.forEach((e,t)=>C.set([e.x,e.y,e.z],t*3));let w=S.length,T=1/m,E=m*1.75,D=m*.85,O=new G,k=new _;for(let t of e){let e=t.geo;el(e);let n=e.attributes.position,r=e.attributes.normal,c=e.attributes.color;t.matriz&&k.getNormalMatrix(t.matriz);for(let e=0;e<n.count;e++){s.fromBufferAttribute(n,e),O.fromBufferAttribute(r,e),t.matriz&&(s.applyMatrix4(t.matriz),O.applyMatrix3(k));let l=O.length();if(l<1e-6)continue;O.divideScalar(l);let u=(s.x-d.x)*T,f=(s.y-d.y)*T,p=(s.z-d.z)*T,m=0,_=0;for(let e=0;e<w;e++){let t=C[e*3],n=C[e*3+1],r=C[e*3+2],a=t*O.x+n*O.y+r*O.z;if(a<=.08)continue;_+=a;let o=(t+O.x*.25)*T,s=(n+O.y*.25)*T,c=(r+O.z*.25)*T;for(let e=E;e<=i;e+=D){let t=u+o*e|0,n=f+s*e|0,r=p+c*e|0;if(t<0||n<0||r<0||t>=h||n>=g||r>=v)break;if(y[(r*g+n)*h+t]===1){let t=e/i;m+=a*(1-t*t);break}}}let b=_>0?m/_:0,x=Math.max(o,1-a*b);c.setXYZ(e,x,x,x)}c.needsUpdate=!0}}var nl={raio:_s,raioAro:ys,largPneu:gs.pneuDianteiro.largura,largAro:.047,xFlange:.034,raioFlange:.055,raioBarril:.045,meioCubo:.066,raioDisco:gs.discoDianteiro/2,xDisco:.054,cubo:`aluminioFundido`,coroa:!1,passosCravo:58},rl={raio:vs,raioAro:bs,largPneu:gs.pneuTraseiro.largura,largAro:.055,xFlange:.038,raioFlange:.06,raioBarril:.048,meioCubo:.074,raioDisco:gs.discoTraseiro/2,xDisco:-.06,cubo:`aluminioFundido`,coroa:!0,passosCravo:54},il=(e,t)=>Math.sign(e)*Math.abs(e)**(2/t);function al(e,t){let n=(e.raio-(t?dl-7e-4:.0012)-e.raioAro)/2,r=e.raioAro+n,i=e.largPneu/2,a=2.7;return{rc:r,meiaAltura:n,meiaLargura:i,e:a,ponto(e){return{r:r+il(Math.sin(e),a)*n,a:i*il(Math.cos(e),a)}},normal(e){let{r:t,a}=this.ponto(e),o=a/i,s=(t-r)/n,c=Math.sign(o)*Math.abs(o)**1.7000000000000002/i,l=Math.sign(s)*Math.abs(s)**1.7000000000000002/n,u=Math.hypot(c,l)||1;return{nr:l/u,na:c/u}}}}function ol(e,t,n){let r=Math.max(0,(t.meiaAltura-.006)/t.meiaAltura),i=Math.asin(Math.min(1,r**(t.e/2))),a=Math.PI+i,o=-i,s=[[e.raioAro-.003,-(e.largAro/2-.004)]];for(let e=0;e<=n;e++){let r=e/n,i=.5-.5*Math.cos(r*Math.PI),c=a+(o-a)*(.15*r+.85*i),{r:l,a:u}=t.ponto(c);s.push([l,u])}return s.push([e.raioAro-.003,e.largAro/2-.004]),s}var sl=.95;function cl(e,t,n){let r=Math.max(0,(t.meiaAltura-.006)/t.meiaAltura),i=Math.asin(Math.min(1,r**(t.e/2))),a=Math.PI+i,o=-i,s=Math.PI/2+sl,c=Math.PI/2-sl,l=[];for(let e=0;e<=n;e++){let t=e/n,r=.5-.5*Math.cos(t*Math.PI);l.push(a+(o-a)*(.15*t+.85*r))}let u=e=>{let{r:n,a:r}=t.ponto(e);return[n,r]},d=[e.raioAro-.003,-(e.largAro/2-.004)],f=[e.raioAro-.003,e.largAro/2-.004],p=[d,...l.filter((e,t)=>e>s&&t%2==0).map(u),u(s)],m=[u(s)],h=Math.max(4,Math.round(n*.5));for(let e=1;e<h;e++)m.push(u(s+(c-s)*e/h));return m.push(u(c)),{flancoEsq:p,banda:m,flancoDir:[u(c),...l.filter((e,t)=>e<c&&t%2==0).map(u),f]}}function ll(e,t){let n=e.raioAro,r=e.largAro/2;return t?[[n-.02,-r+.006],[n-.006,-r-5e-4],[n+.008,-r],[n+.008,-r+.004],[n-.001,-r+.005],[n-.001,-.012],[n-.011,-.006],[n-.011,.006],[n-.001,.012],[n-.001,r-.005],[n+.008,r-.004],[n+.008,r],[n-.006,r+5e-4],[n-.02,r-.006],[n-.023,0],[n-.02,-r+.006]]:[[n-.021,-r+.004],[n+.007,-r],[n+.007,r],[n-.021,r-.004],[n-.023,0],[n-.021,-r+.004]]}function ul(e){let t=e.xFlange,n=e.raioFlange,r=e.raioBarril,i=e.meioCubo;return[[.009,-i],[.02,-i],[.026,-i+.006],[r-.008,-t-.016],[n-.006,-t-.005],[n,-t-.002],[n,-t+.003],[r,-t+.009],[r-.002,0],[r,t-.009],[n,t-.003],[n,t+.002],[n-.006,t+.005],[r-.008,t+.016],[.026,i-.006],[.02,i],[.009,i]]}var dl=.0065;function fl(e,t,n){let r=(n,r)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([e,t])=>[e*n,r,t*n]),i=r(1,0),a=r(.93,n-.001),o=r(.85,n),s=[],c=(e,t,n,r)=>s.push(...e,...t,...n,...e,...n,...r);c(o[0],o[3],o[2],o[1]);for(let e=0;e<4;e++){let t=(e+1)%4;c(i[e],a[e],a[t],i[t]),c(a[e],o[e],o[t],a[t])}let l=new $t;l.setAttribute(`position`,new N(s,3));let u=Ke(l,1e-7);l.dispose();let d=mt(u,Math.PI/5);return u.dispose(),d}var pl=[{g:Math.PI/2+.18,du:.25,lx:.028,lz:.016,yaw:.55},{g:Math.PI/2-.18,du:.25,lx:.028,lz:.016,yaw:-.55},{g:Math.PI/2+.75,du:.75,lx:.022,lz:.02,yaw:.2},{g:Math.PI/2-.75,du:.75,lx:.022,lz:.02,yaw:-.2},{g:Math.PI/2+1.05,du:.3,lx:.011,lz:.013,yaw:0},{g:Math.PI/2-1.05,du:.3,lx:.011,lz:.013,yaw:0}];function ml(e,t){let n=Math.sin(e*127.1+t*311.7+17.13)*43758.5453;return n-Math.floor(n)}function hl(e,t){let n=fl(1,1,dl),r=[],i=new G(1,0,0),a=new G,o=new G,s=new G,c=new m,l=new m,u=new m;for(let n=0;n<e.passosCravo;n++)for(let[d,f]of pl.entries()){let p=ml(n,d),m=ml(d+7,n+3),h=ml(n+11,d*5+1),g=(n+f.du)/e.passosCravo*Math.PI*2,{r:_,a:v}=t.ponto(f.g),{nr:y,na:b}=t.normal(f.g),x=new G(0,Math.cos(g),Math.sin(g));o.copy(x).multiplyScalar(y).addScaledVector(i,b).normalize(),s.set(0,-Math.sin(g),Math.cos(g)),a.crossVectors(o,s).normalize();let S=x.clone().multiplyScalar(_).addScaledVector(i,v).addScaledVector(o,-8e-4);c.makeBasis(a,o,s).setPosition(S),l.makeRotationY(f.yaw+(h-.5)*.12),u.makeScale(f.lx*(1+(p-.5)*.16),.9+.1*h,f.lz*(1+(m-.5)*.16)),r.push(c.clone().multiply(l).multiply(u))}return{geometria:n,matrizes:r}}function gl(e){let t=[],n=e.raioAro-.02;for(let r=0;r<36;r++){let i=r%2==0?1:-1,a=r/36*Math.PI*2,o=a+(Math.floor(r/2)%2==0?1:-1)*(Math.PI/3);t.push({cubo:new G(i*e.xFlange,Math.cos(a)*(e.raioFlange-.004),Math.sin(a)*(e.raioFlange-.004)),aro:new G(i*.005,Math.cos(o)*n,Math.sin(o)*n)})}return t}function _l(e){let t=new W(.0019,.0019,e,5,1,!0);t.translate(0,e/2,0);let n=new W(.0031,.0031,.014,5,1,!0);n.translate(0,e-.006,0);let r=new W(.0034,.0034,.004,5,1,!0);return r.translate(0,.001,0),Go([t,n,r])}function vl(e,t){let n=t.alta?72:36,r=new V;for(let t=0;t<=n;t++){let i=t/n*Math.PI*2;t===0?r.moveTo(Math.cos(i)*e,Math.sin(i)*e):r.lineTo(Math.cos(i)*e,Math.sin(i)*e)}let i=new Me;i.absarc(0,0,e-.031,0,Math.PI*2,!0),r.holes.push(i);let a=Xo(r,.0045,{curvas:t.alta?48:16}),o=a.attributes.position,s=new Float32Array(o.count*2);for(let t=0;t<o.count;t++)s[t*2]=o.getX(t)/(e*2)+.5,s[t*2+1]=o.getY(t)/(e*2)+.5;return a.setAttribute(`uv`,new N(s,2)),a.rotateY(-Math.PI/2),a}function yl(e,t){let n=new V;n.absarc(0,0,e-.026,0,Math.PI*2,!1);let r=new Me;r.absarc(0,0,.022,0,Math.PI*2,!0),n.holes.push(r);let i=.05,a=e-.034;for(let e=0;e<5;e++){let t=e/5*Math.PI*2+Math.PI/5,r=.42,o=Yo([[Math.cos(t-r*.55)*i,Math.sin(t-r*.55)*i],[Math.cos(t-r)*a,Math.sin(t-r)*a],[Math.cos(t+r)*a,Math.sin(t+r)*a],[Math.cos(t+r*.55)*i,Math.sin(t+r*.55)*i]],.008);n.holes.push(o)}let o=Xo(n,.005,{curvas:t.alta?12:4});return o.rotateY(-Math.PI/2),o}function bl(e){let t=Ps.raio,n=t+.0045,r=t-.0055,i=new V,a=Math.PI*2/38,o=!0;for(let e=0;e<38;e++){let t=e*a,s=[[r,t+.08*a],[n,t+.36*a],[n,t+.64*a],[r,t+.92*a]];for(let[e,t]of s)o?(i.moveTo(Math.cos(t)*e,Math.sin(t)*e),o=!1):i.lineTo(Math.cos(t)*e,Math.sin(t)*e)}let s=new Me;s.absarc(0,0,.034,0,Math.PI*2,!0),i.holes.push(s);for(let e=0;e<6;e++){let n=e/6*Math.PI*2,r=.043,a=t-.017,o=[[Math.cos(n-.2)*r,Math.sin(n-.2)*r],[Math.cos(n-.36)*a,Math.sin(n-.36)*a],[Math.cos(n+.36)*a,Math.sin(n+.36)*a],[Math.cos(n+.2)*r,Math.sin(n+.2)*r]];i.holes.push(Yo(o,.006))}let c=Xo(i,.0045,{curvas:e.alta?12:4});return c.rotateY(-Math.PI/2),c}function xl(e,t,n){let r=al(n,t.alta);if(t.alta){let i=cl(n,r,t.perfilPneu);e.add(`borracha`,Ko(i.banda,t.segRoda)),e.add(`borrachaFlanco`,Ko(i.flancoEsq,t.segRoda));let a=Ko(i.flancoDir,t.segRoda),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,1-o.getY(e));e.add(`borrachaFlanco`,a);let s=hl(n,r);e.addInstancias(`borrachaCravo`,s.geometria,s.matrizes,`cravos`)}else e.add(`borracha`,Ko(ol(n,r,t.perfilPneu),t.segRoda));if(t.alta){e.add(`aluminioEscovado`,Ko(ll(n,!0),t.segRoda)),e.add(n.cubo,Ko(ul(n),Math.round(t.segRoda/2)));for(let r of[-1,1]){let i=new W(.0125,.0125,.012,t.segCil);i.rotateZ(Math.PI/2),e.add(`cromado`,i,q([r*(n.meioCubo+.004),0,0]))}let r=new W(.004,.004,.025,8);e.add(`cromado`,r,q([0,n.raioAro-.031,0])),e.add(`metalEscuro`,new W(.0045,.0045,.008,8),q([0,n.raioAro-.046,0]));let i=gl(n),a=i[0].cubo.distanceTo(i[0].aro),o=new H,s=new G(1,1,1),c=new G(0,1,0),l=i.map(e=>(o.setFromUnitVectors(c,e.aro.clone().sub(e.cubo).normalize()),new m().compose(e.cubo,o,s)));e.addInstancias(`raios`,_l(a),l,`raios`);let u=new qt(n.raioAro-.012,48);u.rotateY(Math.PI/2),e.add(`raiosAlfa`,u),e.add(`disco`,vl(n.raioDisco,t),q([n.xDisco,0,0])),e.add(`metalEscuro`,yl(n.raioDisco,t),q([n.xDisco-Math.sign(n.xDisco)*.002,0,0])),n.coroa&&e.add(`metalEscuro`,bl(t),q([.07,0,0]))}else{let r=Ko(ll(n,!1),t.segRoda),i=Ko(ul(n).filter((e,t)=>t%2==0),8);for(let e of[r,i]){let t=e.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,.5,.5)}e.add(`raiosAlfa`,r),e.add(`raiosAlfa`,i);let a=new qt(n.raioAro-.012,t.segRoda);a.rotateY(Math.PI/2),e.add(`raiosAlfa`,a);let s=new o(n.raioDisco-.031,n.raioDisco,t.segRoda,1),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,.5,.5);s.rotateY(Math.PI/2),e.add(`disco`,s,q([n.xDisco,0,0]))}}function Sl(e){let t=Xc[e],n=new Zc(e),r=new Zc(e),i=new Zc(e),a=new Zc(e);Pc(n,t),qc(r,n,t),xl(i,t,nl),xl(a,t,rl);let o=Vs(),s=n.fechar(),c=r.fechar(),l=i.fechar(),u=a.fechar(),d=t.alta?Hs(o.passo):void 0,f=t.alta?void 0:Ws(o,48);Cl(e,{corpo:s,direcao:c,rodaDianteira:l,rodaTraseira:u},o,d,f);let p=0,m=new Set;for(let e of[s,c,l,u]){p+=Qc(e);for(let t of e.estaticas.keys())m.add(t);for(let t of e.instancias)m.add(t.chave)}return d&&(p+=as(d)*o.elos,m.add(`corrente`)),f&&(p+=as(f),m.add(`correnteFita`)),{qualidade:e,corpo:s,direcao:c,rodaDianteira:l,rodaTraseira:u,caminho:o,elo:d,fita:f,triangulos:p,chaves:m}}function Cl(e,t,n,r,i){let a=e===`alta`?{voxel:.0075,raios:14}:{voxel:.012,raios:10},o=(e,t)=>[...[...e.estaticas.values()].map(e=>({geo:e,matriz:t})),...e.instancias.map(e=>({geo:e.geometria,matriz:t,instancias:e.matrizes}))],s=new m().makeTranslation(0,Ss.y,Ss.z),c=new m().makeTranslation(0,Cs.y,Cs.z),l=[];r&&Us(n,0,l);let u=[...o(t.corpo),...o(t.direcao),...o(t.rodaDianteira,s),...o(t.rodaTraseira,c),...r?[{geo:r,instancias:l}]:[],...i?[{geo:i}]:[]],d=new Set([`raiosAlfa`,`disco`]),f=(e,t)=>[...e.estaticas.entries()].filter(([e])=>!d.has(e)).map(([,e])=>({geo:e,matriz:t}));tl([...f(t.corpo),...f(t.direcao)],u,a),tl(f(t.rodaDianteira),o(t.rodaDianteira),{...a,alcance:.07,forca:.7}),tl(f(t.rodaTraseira),o(t.rodaTraseira),{...a,alcance:.07,forca:.7});for(let e of Object.values(t)){for(let t of e.instancias)el(t.geometria);for(let t of e.estaticas.values())el(t)}Tl(t.corpo),r&&el(r),i&&el(i)}var wl=new Set([`aluminioFundido`,`metalEscuro`,`quadro`,`aluminio`,`plastico`]);function Tl(e){for(let[t,n]of e.estaticas){if(!wl.has(t))continue;let e=n.attributes.position,r=n.attributes.color;if(r){for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),a=e.getZ(t);if(i<.55||i>.9||a<-.25||a>.4||Math.abs(n)>.12)continue;let o=Math.max(.125,r.getX(t)**2);r.setXYZ(t,o,o,o)}r.needsUpdate=!0}}}function El(e){for(let t of[e.corpo,e.direcao,e.rodaDianteira,e.rodaTraseira]){for(let e of t.estaticas.values())e.dispose();for(let e of t.instancias)e.geometria.dispose()}e.elo?.dispose(),e.fita?.dispose()}var Dl=new Map;function Ol(e){let t=Dl.get(e);return t||(t={geo:Sl(e),usos:0},Dl.set(e,t)),t.usos++,t.geo}function kl(e){let t=Dl.get(e);!t||t.usos<=0||(t.usos--,t.usos===0&&El(t.geo))}var Al=new Set([`pintura`,`pinturaPainel`,`plastico`,`plasticoTexturizado`,`quadro`,`metalEscuro`,`aluminio`,`aluminioFundido`,`escapeFosco`,`borracha`,`borrachaFlanco`,`borrachaCravo`,`raios`,`raiosAlfa`,`corrente`,`correnteFita`]),jl=new Set([`borracha`,`borrachaFlanco`,`borrachaCravo`]),Ml={farol:8,farolMedia:1.6,lanterna:1.4,freio:5.5,painel:1.1,pisca:3.2};function Nl(e,t,n){let r=e===`alta`,i=zs(t),a=[],o=e=>(a.push(e),Ja(e)),s=new Map,c,l=()=>{if(!r)return{};let e=o(`cascaLaranja`);return e.repeat.set(44,44),{clearcoatNormalMap:e,clearcoatNormalScale:new Gt(.014,.014)}},u=new I({name:`pintura`,color:new h(i.hex),metalness:i.metalica?.55:.02,roughness:i.metalica?.32:.3,clearcoat:1,clearcoatRoughness:.035,...l()});s.set(`pintura`,u);let d;n.has(`pinturaPainel`)&&(d=new I({name:`pinturaPainel`,color:new h(i.painel),metalness:i.painelMetalico?.5:.02,roughness:i.painelMetalico?.34:.3,clearcoat:1,clearcoatRoughness:.045,...l()}),s.set(`pinturaPainel`,d));let f={plastico:()=>{if(!r)return new z({color:`#1b1c1d`,roughness:.62,metalness:0});let e=o(`granulado`);return e.repeat.set(26,26),new z({color:`#1b1c1d`,roughness:.6,metalness:0,normalMap:e,normalScale:new Gt(.16,.16)})},quadro:()=>new I({color:`#0e0f10`,roughness:.45,metalness:.25,clearcoat:.3,clearcoatRoughness:.3}),plasticoTexturizado:()=>{if(!r)return new z({color:`#141414`,roughness:.62,metalness:0});let e=o(`granulado`);return e.repeat.set(40,40),new z({color:`#141414`,roughness:.6,metalness:0,normalMap:e,normalScale:new Gt(.25,.25)})},escapeFosco:()=>new z({color:`#161616`,roughness:.55,metalness:.4}),raios:()=>new z({color:`#b4b7bb`,roughness:.3,metalness:1}),refletorFacetado:()=>new z({color:`#f2f3f5`,roughness:.06,metalness:1,flatShading:!0}),metalEscuro:()=>new z({color:`#2b2d30`,roughness:.44,metalness:.7}),aluminio:()=>r?new z({color:`#c4c7cb`,roughness:.3,metalness:1}):new z({color:`#c4c7cb`,roughness:.42,metalness:.6}),aluminioEscovado:()=>new I({color:`#aeb2b7`,roughness:.34,metalness:1,anisotropy:.6,anisotropyRotation:0}),aluminioFundido:()=>{let e=o(`fundido`);if(e.repeat.set(12,12),!r)return new z({color:`#9ea2a6`,roughness:.55,metalness:.7,roughnessMap:e});let t=o(`fundidoNormal`);return t.repeat.set(18,18),new z({color:`#9ea2a6`,roughness:.55,metalness:.85,roughnessMap:e,normalMap:t,normalScale:new Gt(.35,.35)})},cromado:()=>new z({color:`#f2f3f5`,roughness:.05,metalness:1}),espelho:()=>new z({color:`#dfe6ee`,roughness:0,metalness:1,envMapIntensity:1.2}),viseira:()=>new z({color:`#141516`,roughness:.5,metalness:0,side:2}),refletor:()=>new I({color:`#8c0d0a`,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.05}),borracha:()=>{let e=o(`cravos`);return e.repeat.set(56,1),new z({color:`#1a1a1a`,roughness:.82,metalness:0,normalMap:e,normalScale:r?new Gt(.5,.5):new Gt(1,1)})},borrachaFlanco:()=>{let e=o(`flanco`),t=(e.image?.width??0)>1;return new z({color:`#252525`,roughness:.9,metalness:0,...t?{normalMap:e,normalScale:new Gt(.3,.3)}:{}})},borrachaCravo:()=>new z({color:`#202020`,roughness:.75,metalness:0}),banco:()=>new I({color:`#1a1b1d`,roughness:.74,metalness:0,sheen:.25,sheenRoughness:.6,sheenColor:new h(`#3c3c3c`),...r?{normalMap:o(`granulado`),normalScale:new Gt(.22,.22)}:{}}),disco:()=>r?new I({color:`#b6b9bd`,roughness:1,metalness:1,roughnessMap:o(`rugosidadeDisco`),anisotropy:.8,anisotropyRotation:Math.PI/2,alphaMap:o(`furacaoDisco`),alphaTest:.5,side:2}):new z({color:`#babdc1`,roughness:.28,metalness:1,alphaMap:o(`furacaoDisco`),alphaTest:.5,side:2}),raiosAlfa:()=>new z({color:`#c9ccd0`,roughness:.4,metalness:.55,alphaMap:o(`raios`),alphaTest:.5,side:2}),lenteFarol:()=>new I({color:`#dfe4ea`,roughness:.02,metalness:0,transparent:!0,opacity:.09,ior:1.49,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1}),ledFarol:()=>new z({color:`#dfe5ec`,roughness:.2,metalness:.3,emissive:`#eef4ff`,emissiveIntensity:0}),lanterna:()=>new I({color:`#7a0808`,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.04,emissive:`#ff1208`,emissiveIntensity:0,flatShading:r}),pisca:()=>new I({color:`#d08a2a`,roughness:.25,metalness:0,clearcoat:1,emissive:`#ff8c00`,emissiveIntensity:0}),placa:()=>new z({color:`#d8d8d3`,roughness:.6,metalness:0}),vao:()=>new z({color:`#040404`,roughness:1,metalness:0,envMapIntensity:.1}),painel:()=>new z({color:`#07090b`,roughness:.12,metalness:.2,emissive:`#d4eaff`,emissiveMap:o(`painel`),emissiveIntensity:0}),grafismoEscuro:()=>new z({color:i.grafismo.escuro,roughness:.38,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),grafismoClaro:()=>new I({color:i.grafismo.acento,roughness:.3,metalness:.35,clearcoat:1,clearcoatRoughness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),grafismoPrata:()=>new I({color:i.grafismo.letreiro,map:o(`letreiros`),transparent:!0,alphaTest:.05,depthWrite:!1,roughness:.32,metalness:.45,clearcoat:1,clearcoatRoughness:.05,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),adesivo:()=>new z({color:Fo(i.painel),transparent:!0,depthWrite:!1,roughness:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),corrente:()=>new z({color:`#3a3c40`,roughness:.3,metalness:.85}),correnteFita:()=>(c=o(`corrente`).clone(),c.needsUpdate=!0,new z({map:c,roughness:.5,metalness:.7}))};for(let e of n){if(s.has(e))continue;let t=f[e];if(!t)continue;let n=t();n.name=e,s.set(e,n)}for(let e of s.values())e.vertexColors=!0;let p=Ks();for(let[e,t]of s)tc(t,p,{movel:!0,achatar:jl.has(e),poeira:Al.has(e),ladoPisca:e===`pisca`});let m=nc(p);return{porChave:s,pintura:u,painel:d,correnteMapa:c,uniformes:p,profundidadeMovel:m,aplicarCor:e=>{let t=zs(e);u.color.set(t.hex),u.metalness=t.metalica?.55:.02,u.roughness=t.metalica?.32:.3,d&&(d.color.set(t.painel),d.metalness=t.painelMetalico?.5:.02,d.roughness=t.painelMetalico?.34:.3);let n=[[`grafismoClaro`,t.grafismo.acento],[`grafismoEscuro`,t.grafismo.escuro],[`grafismoPrata`,t.grafismo.letreiro],[`adesivo`,Fo(t.painel)]];for(let[e,t]of n)s.get(e)?.color.set(t)},dispose(){for(let e of s.values())e.dispose();m.dispose(),s.clear(),c?.dispose();for(let e of a)Ya(e);a.length=0}}}var Pl=.9,Fl=.65,Il={entra:28,sai:22},Ll={x:0,y:0,z:Cs.z-.04},Rl=.45;function zl(e){return e.pontoPoeira instanceof an}function Bl(e,t,n,r,i,a){for(let[o,s]of e.estaticas){let e=t.porChave.get(o);if(!e)continue;let c=new ue(s,e);c.name=o,c.castShadow=o!==`lenteFarol`,c.receiveShadow=r,a&&(c.customDepthMaterial=t.profundidadeMovel),n.add(c),i.push(c)}for(let a of e.instancias){let e=t.porChave.get(a.chave);if(!e)continue;let o=new Ft(a.geometria,e,a.matrizes.length);a.matrizes.forEach((e,t)=>o.setMatrixAt(t,e)),o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),o.name=a.nome,o.castShadow=!0,o.receiveShadow=r,n.add(o),i.push(o)}}function Vl(e,t,n,r){let i=new an;return i.name=e,i.position.set(t,n,r),i}var Hl=null;function Ul(){if(!Hl){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.min(1,Math.hypot((n+.5)/32-.5,(t+.5)/32-.5)*2);e[(t*32+n)*4+3]=Math.round((1-r)**1.6*255)}let t=new de(e,32,32,xt);t.magFilter=rt,t.minFilter=rt,t.needsUpdate=!0,Hl={tex:t,usos:0}}return Hl.usos++,Hl.tex}function Wl(){Hl&&(Hl.usos--,Hl.usos<=0&&(Hl.tex.dispose(),Hl=null))}function Gl(e={}){let t=va(e.qualidade),n=Ol(t),r=Mo(e.cor),i=Nl(t,r.chave===`livre`?r.base:r.chave,n.chaves),a=i.uniformes,o=t===`alta`,s=[],c=Xa(e.identificacao),l=i.porChave.get(`adesivo`),u=l?lo(c):null;l&&u&&(l.map=u.textura,l.needsUpdate=!0);let d=i.porChave.get(`placa`),f=d?go(c):null;d&&f&&(d.map=f.textura,d.needsUpdate=!0);let p=i.porChave.get(`raiosAlfa`);o&&p&&(p.color.set(`#6f7276`),p.roughness=.35,p.metalness=.8,p.alphaToCoverage=!0);let g=new U;g.name=`motoBros`,g.userData.qualidade=t,g.userData.triangulos=n.triangulos;let _=new U;_.name=`apoio`,g.add(_);let v=new U;v.name=`rolagem`,_.add(v);let y=new U;y.name=`chassi`,v.add(y);let b=new U;b.name=`corpo`,y.add(b),Bl(n.corpo,i,b,o,s,!0);let x=new U;x.name=`balanca`,y.add(x);let S=new U;S.name=`rodaTraseira`,S.position.set(0,Cs.y,Cs.z);let C=new U;C.name=`giroTraseira`,S.add(C),x.add(S),Bl(n.rodaTraseira,i,C,o,s,!1);let w=new G(0,js.y,js.z),T=new U;T.name=`direcaoBase`,T.position.copy(w),T.rotation.x=-ws;let E=new U;E.name=`direcaoGiro`;let D=new U;D.name=`direcaoConteudo`,D.rotation.x=ws,D.position.copy(w.clone().applyAxisAngle(new G(1,0,0),ws).negate()),T.add(E),E.add(D),y.add(T),Bl(n.direcao,i,D,o,s,!0);let O=new U;O.name=`garfoInferior`,D.add(O);let k=new U;k.name=`rodaDianteira`,k.position.set(0,Ss.y,Ss.z);let A=new U;A.name=`giroDianteira`,k.add(A),O.add(k),Bl(n.rodaDianteira,i,A,o,s,!1);let ee=[],j=[];for(let e of[A,C]){if(!o)continue;let t=e.getObjectByName(`raiosAlfa`);t&&(t.visible=!1,t.castShadow=!1,ee.push(t));for(let t of[`raios`,`cravos`]){let n=e.getObjectByName(t);n&&j.push(n)}}let M=null,N=[];if(n.elo){let e=i.porChave.get(`corrente`);M=new Ft(n.elo,e,n.caminho.elos),M.name=`corrente`,Us(n.caminho,0,N),N.forEach((e,t)=>M.setMatrixAt(t,e)),M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),M.castShadow=!0,x.add(M),s.push(M)}else if(n.fita){let e=new ue(n.fita,i.porChave.get(`correnteFita`));e.name=`corrente`,e.castShadow=!0,x.add(e),s.push(e)}let P=Ls,F={assento:Vl(`encaixeAssento`,P.assento.x,P.assento.y,P.assento.z),guidaoEsquerdo:Vl(`encaixeGuidaoEsquerdo`,P.manopla.x,P.manopla.y,P.manopla.z),guidaoDireito:Vl(`encaixeGuidaoDireito`,-P.manopla.x,P.manopla.y,P.manopla.z),pedaleiraEsquerda:Vl(`encaixePedaleiraEsquerda`,P.pedaleira.x,P.pedaleira.y,P.pedaleira.z),pedaleiraDireita:Vl(`encaixePedaleiraDireita`,-P.pedaleira.x,P.pedaleira.y,P.pedaleira.z)};y.add(F.assento,F.pedaleiraEsquerda,F.pedaleiraDireita),D.add(F.guidaoEsquerdo,F.guidaoDireito);let te=Vl(`pontoPoeira`,Ll.x,Ll.y,Ll.z);te.userData={larguraPneuM:gs.pneuTraseiro.largura,raioRodaM:vs},v.add(te);let ne=null;if(o){let e=e=>new B(.11,.24).rotateX(-Math.PI/2).translate(0,.0015,e),t=It([e(Cs.z),e(Ss.z)]),n=new pt({color:`#000000`,map:Ul(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});n.name=`sombraPneus`,ne=new ue(t,n),ne.name=`sombraPneus`,ne.castShadow=!1,ne.receiveShadow=!1,ne.renderOrder=-1,g.add(ne)}let re=new m().set(NaN,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ie=()=>{re.equals(g.matrixWorld)||(re.copy(g.matrixWorld),a.uRaizInversa.value.copy(g.matrixWorld).invert())};for(let e of s)e.onBeforeRender=ie;let ae=`normal`,oe=0,I=0,se=0,L=!1,R=!1,z=xo({entreEixosM:gs.entreEixos,casterRad:ws,inclinacaoDescansoRad:jc.inclinacaoRad});g.userData.animacao=z.estado;let ce=new pt({colorWrite:!1});ce.name=`profundidadeSemSinal`;let le=new Map(s.map(e=>[e,e.castShadow])),de=[];function fe(e){if(e&&de.length===0)for(let e of s){if(!(e instanceof ue)||!e.parent||!e.visible||me.get(e.material)?.transparente)continue;let t;if(e instanceof Ft){let n=new Ft(e.geometry,ce,e.count);n.instanceMatrix=e.instanceMatrix,n.boundingSphere=e.boundingSphere,t=n}else t=new ue(e.geometry,ce);t.name=`profundidade`,t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.renderOrder=0,t.castShadow=!1,t.receiveShadow=!1,e.parent.add(t),de.push(t)}else if(!e&&de.length){for(let e of de)e.removeFromParent();de=[]}for(let t of s)t.renderOrder=+!!e,t.castShadow=e?!1:le.get(t)??!0;ne&&(ne.visible=!e)}let pe=[...i.porChave.values()].filter(e=>`color`in e),me=new Map;for(let e of pe)me.set(e,{cor:e.color.clone(),emissivo:`emissive`in e?e.emissive.clone():void 0,opacidade:e.opacity,transparente:e.transparent,gravaProfundidade:e.depthWrite});let he=e=>i.porChave.get(e);function ge(){let e=z.estado,t=he(`ledFarol`);t&&(t.emissiveIntensity=(o?Ml.farol:Ml.farolMedia)*e.farol);let n=he(`lanterna`);n&&(n.emissiveIntensity=Ml.lanterna*e.farol+Ml.freio*e.freio);let r=he(`painel`);r&&(r.emissiveIntensity=Ml.painel*Math.min(1,e.farol*1.6));let i=he(`pisca`);i&&(i.emissiveIntensity=e.piscaAceso?Ml.pisca:0,a.uPiscaEsq.value=+(e.pisca===`alerta`||e.pisca===`esquerdo`),a.uPiscaDir.value=+(e.pisca===`alerta`||e.pisca===`direito`))}function _e(){let e=ae===`semSinal`,t=new h;for(let n of pe){let r=me.get(n),i=r.cor;if(e){let e=i.r*.2126+i.g*.7152+i.b*.0722;t.setRGB(e,e,e),n.color.copy(i).lerp(t,.85).lerp(new h(.55,.55,.55),.15),n.transparent=!0,n.opacity=r.opacidade*.55,n.depthWrite=!1}else n.color.copy(i),n.transparent=r.transparente,n.opacity=r.opacidade,n.depthWrite=r.gravaProfundidade;n.needsUpdate=!0}fe(e),ge()}_e();let ve=gs.entreEixos,ye=Fc(),be=new G(0,Math.cos(ws),-Math.sin(ws)),xe=new G(0,Ms.y,Ms.z),Se=new G(...jc.pivo),Ce=new H().setFromUnitVectors(new G(...jc.recolhido),new G(...jc.apoiado)),we=new H,Te=new H,Ee=new m,De=new m,Oe=new G(1,1,1),ke=new G,Ae=0;function je(){let e=z.estado,t=e.compressaoDianteira,n=e.compressaoTraseira,r=-(t+n)/2+e.vibracao,i=(t-n)/ve;y.position.y=r,y.rotation.x=i;let o=Math.cos(i),s=Math.sin(i),c=Ss.y,l=Ss.z,u=be.y*o-be.z*s,d=(_s-r-c*o+l*s)/u;d=Math.min(.09,Math.max(-.03,d)),O.position.copy(be).multiplyScalar(d),a.uMovel.value[Gs.garfoInferior].makeTranslation(O.position.x,O.position.y,O.position.z);let f=Ic.fim-Ic.inicio,p=Math.max(.3,(f-d)/f);Ee.makeTranslation(0,Ic.fim,0).multiply(De.makeScale(1,p,1)).multiply(new m().makeTranslation(0,-Ic.fim,0)),a.uMovel.value[Gs.sanfona].copy(ye).multiply(Ee).multiply(De.copy(ye).invert());let h=Cs.y-xe.y,g=Cs.z-xe.z,v=e=>{let t=xe.y+h*Math.cos(e)-g*Math.sin(e),n=xe.z+h*Math.sin(e)+g*Math.cos(e);return r+t*o-n*s-vs};for(let e=0;e<3;e++){let e=v(Ae),t=(v(Ae+1e-4)-e)/1e-4;if(Math.abs(t)<1e-9)break;Ae-=e/t}Ae=Math.min(.2,Math.max(-.2,Number.isFinite(Ae)?Ae:0)),x.rotation.x=Ae,x.position.copy(xe).sub(xe.clone().applyAxisAngle(new G(1,0,0),Ae)),x.updateMatrix(),a.uMovel.value[Gs.balanca].copy(x.matrix),we.copy(Te).slerp(Ce,e.descanso),Ee.compose(ke,we,Oe),a.uMovel.value[Gs.descanso].makeTranslation(Se.x,Se.y,Se.z).multiply(Ee).multiply(De.makeTranslation(-Se.x,-Se.y,-Se.z)),_.rotation.z=e.inclinacaoApoioRad}return je(),{raiz:g,comprimentoM:gs.comprimento,encaixes:F,pontoPoeira:te,animar(e){let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25),r=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;if(r!==0&&t>0){let e=Math.PI*2;oe=(oe+r/_s*t)%e,I=(I+r/vs*t)%e,A.rotation.x=oe,C.rotation.x=I}let a=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,o=Number.isFinite(e.estercoRad)?e.estercoRad:0;if(v.rotation.z=Math.min(Pl,Math.max(-.9,a)),E.rotation.y=-Math.min(Fl,Math.max(-.65,o)),r!==0&&t>0){if(se=(se+r/vs*Ps.raio*t)%n.caminho.comprimento,M){Us(n.caminho,se,N);for(let e=0;e<N.length;e++)M.setMatrixAt(e,N[e]);M.instanceMatrix.needsUpdate=!0}i.correnteMapa&&(i.correnteMapa.offset.x=-(se/(n.caminho.passo*2))%1)}z.passo({velocidadeMs:r,inclinacaoRad:a,estercoRad:o,dt:t,ligado:e.ligado===!0},ae),je(),ge()},definirCor(e){if(typeof e!=`string`)return;let t=Mo(e);r=t,i.aplicarCor(t.chave===`livre`?t.base:t.chave);for(let e of pe)me.get(e)?.cor.copy(e.color);_e()},pintura(){return r.chave},definirSujeira(e){a.uPoeira.value=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0},definirDistanciaCamera(e){if(!o||!Number.isFinite(e))return;let t=R?e>Il.sai:e>Il.entra;if(t!==R){R=t;for(let e of ee)e.visible=R;for(let e of j)e.visible=!R}},estadoAnimacao(){return z.estado},animando(){return z.animando()},definirIdentificacao(e){L||(c=Xa(e),u?.atualizar(c),f?.atualizar(c))},identificacao(){return{...c}},definirEstado(e){e!==ae&&(ae=e,_e())},dispose(){if(!L){L=!0,fe(!1),ce.dispose();for(let e of s)e instanceof Ft&&e.dispose();ne&&(ne.geometry.dispose(),ne.material.dispose(),Wl()),g.removeFromParent(),g.clear(),u?.dispose(),f?.dispose(),i.dispose(),kl(t)}}}}function Kl(e){let t=new Map,n=new Map,r=e.clone();return ql(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ql(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ql(e.children[r],t.children[r],n)}var Jl=class extends Qt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new tu(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new fu(e)}),this.register(function(e){return new pu(e)}),this.register(function(e){return new mu(e)}),this.register(function(e){return new au(e)}),this.register(function(e){return new ou(e)}),this.register(function(e){return new su(e)}),this.register(function(e){return new cu(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new lu(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new du(e)}),this.register(function(e){return new uu(e)}),this.register(function(e){return new Ql(e)}),this.register(function(e){return new hu(e,Zl.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new hu(e,Zl.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new gu(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=we.extractUrlBase(e);a=we.resolveURL(t,this.path)}else a=we.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new S(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===_u){try{a[Zl.KHR_BINARY_GLTF]=new bu(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Zl.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Ku(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Zl.KHR_MATERIALS_UNLIT:a[t]=new $l;break;case Zl.KHR_DRACO_MESH_COMPRESSION:a[t]=new xu(i,this.dracoLoader);break;case Zl.KHR_TEXTURE_TRANSFORM:a[t]=new Su;break;case Zl.KHR_MESH_QUANTIZATION:a[t]=new Cu;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Yl(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Xl(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Zl={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ql=class{constructor(e){this.parser=e,this.name=Zl.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new h(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],en);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ve(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new w(s),o.distance=c;break;case`spot`:o=new St(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ru(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},$l=class{constructor(){this.name=Zl.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let r=[];e.color=new h(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],en),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,C))}return Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Gt(e,e)}return Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new h(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,C)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new h().setRGB(i[0],i[1],i[2],en),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_IOR}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},lu=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new h().setRGB(i[0],i[1],i[2],en),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,C)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=Zl.EXT_MATERIALS_BUMP}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Zl.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xl(this.parser,e,this.name)===null?null:I}extendMaterialParams(e,t){let n=Xl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=Zl.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},pu=class{constructor(e){this.parser=e,this.name=Zl.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},mu=class{constructor(e){this.parser=e,this.name=Zl.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},hu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},gu=class{constructor(e){this.name=Zl.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Du.TRIANGLES&&e.mode!==Du.TRIANGLE_STRIP&&e.mode!==Du.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new m,n=new G,a=new H,s=new G(1,1,1),c=new Ft(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Bt(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new $t,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Bt(t.array,t.itemSize,t.normalized))}an.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},_u=`glTF`,vu=12,yu={JSON:1313821514,BIN:5130562},bu=class{constructor(e){this.name=Zl.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vu),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_u)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-vu,i=new DataView(e,vu),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===yu.JSON){let r=new Uint8Array(e,vu+a,t);this.content=n.decode(r)}else if(r===yu.BIN){let n=vu+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},xu=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Zl.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Mu[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Mu[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Ou[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,en,n)})})}},Su=class{constructor(){this.name=Zl.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cu=class{constructor(){this.name=Zl.KHR_MESH_QUANTIZATION}},wu=class extends Rt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Tu=new H,Eu=class extends wu{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Tu.fromArray(i).normalize().toArray(i),i}},Du={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ou={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ku={9728:x,9729:rt,9984:ie,9985:Kt,9986:A,9987:Be},Au={33071:Te,33648:me,10497:ye},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mu={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Nu={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Pu={CUBICSPLINE:void 0,LINEAR:gt,STEP:Je},Fu={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Iu(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new z({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Lu(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ru(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function zu(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Bu(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Vu(e){let t,n=e.extensions&&e.extensions[Zl.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Hu(n.attributes):e.indices+`:`+Hu(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Hu(e.targets[n]);return t}function Hu(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Uu(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Wu(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Gu=new m,Ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yl,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ct(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ze(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new S(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Lu(i,a,r),Ru(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Zl.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(we.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=ju[r.type],t=Ou[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Wt(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=ju[r.type],o=Ou[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ue(f,u/s),t.cache.add(n,c)),p=new Et(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Wt(f,a,d);if(r.sparse!==void 0){let t=ju.SCALAR,n=Ou[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ku[n.magFilter]||1006,t.minFilter=ku[n.minFilter]||1008,t.wrapS=Au[n.wrapS]||1e3,t.wrapT=Au[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Pt(e);t.needsUpdate=!0,n(t)}),t.load(we.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Ru(e,a),e.userData.mimeType=a.mimeType||Wu(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Zl.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Zl.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Zl.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new jt,Yt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ot,Yt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return z}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Zl.KHR_MATERIALS_UNLIT]){let e=r[Zl.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new h(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],en),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,C)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Fu.OPAQUE;if(l===Fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Fu.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Gt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==pt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==pt){let e=i.emissiveFactor;o.emissive=new h().setRGB(e[0],e[1],e[2],en)}return i.emissiveTexture!==void 0&&a!==pt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,C)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ru(n,i),t.associations.set(n,{materials:e}),i.extensions&&Lu(r,n,i),n})}createUniqueName(e){let t=M.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Zl.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Ju(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Vu(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Zl.KHR_DRACO_MESH_COMPRESSION]?i(o):Ju(new $t,o,t),o.mode===Du.TRIANGLE_STRIP?e=e.then(e=>Vt(e,1)):o.mode===Du.TRIANGLE_FAN&&(e=e.then(e=>Vt(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let n=this,r=this.json,i=this.extensions,a=r.meshes[e],o=a.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?Iu(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(n.loadGeometries(o)),Promise.all(s).then(async function(r){let s=r.slice(0,r.length-1),c=r[r.length-1],l=[];for(let r=0,u=c.length;r<u;r++){let u=c[r],d=o[r],f,p=s[r];if(d.mode===Du.TRIANGLES||d.mode===Du.TRIANGLE_STRIP||d.mode===Du.TRIANGLE_FAN||d.mode===void 0){let e=a.isSkinnedMesh===!0,n=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&n===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&n?new t(u,p):new ue(u,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===Du.LINES)f=new ot(u,p);else if(d.mode===Du.LINE_STRIP)f=new et(u,p);else if(d.mode===Du.LINE_LOOP)f=new yt(u,p);else if(d.mode===Du.POINTS)f=new F(u,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&Bu(f,a),f.name=n.createUniqueName(a.name||`mesh_`+e),Ru(f,a),d.extensions&&Lu(i,f,d),n.assignFinalMaterial(f),l.push(f)}for(let t=0,r=l.length;t<r;t++)n.associations.set(l[t],{meshes:e,primitives:t});if(l.length===1)return a.extensions&&Lu(i,l[0],a),l[0];let u=new U;a.extensions&&Lu(i,u,a),n.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new D(De.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new c(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ru(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new m;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ge(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Qe(i,void 0,l);return Ru(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Gu)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new it:t.length>1?new U:t.length===1?t[0]:new an,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ru(o,i),i.extensions&&Lu(n,o,i),i.matrix!==void 0){let e=new m;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new U;n.name&&(i.name=r.createUniqueName(n.name)),Ru(i,n),n.extensions&&Lu(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Kl(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Yt||e instanceof Pt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Nu[i.path]===Nu.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Nu[i.path]){case Nu.weights:l=xe;break;case Nu.rotation:l=Ie;break;case Nu.translation:case Nu.scale:l=Zt;break;default:switch(n.itemSize){case 1:l=xe;break;default:l=Zt}}let u=r.interpolation===void 0?gt:Pu[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Nu[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Uu(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ie?Eu:wu)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qu(e,t,n){let r=t.attributes,i=new tt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=Uu(Ou[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Uu(Ou[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Xe;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Ju(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Mu[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return f.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${f.workingColorSpace}" not supported.`),Ru(e,t),qu(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:zu(e,t.targets,n)})}var Yu={raiz:`motoBros`,direcao:`direcao`,garfoDeslizante:`garfoDeslizante`,rodaDianteira:`rodaDianteira`,rodaTraseira:`rodaTraseira`,balanca:`balanca`,descanso:`descanso`,encaixeAssento:`encaixeAssento`,encaixeGuidaoEsquerdo:`encaixeGuidaoEsquerdo`,encaixeGuidaoDireito:`encaixeGuidaoDireito`,encaixePedaleiraEsquerda:`encaixePedaleiraEsquerda`,encaixePedaleiraDireita:`encaixePedaleiraDireita`,pontoPoeira:`pontoPoeira`},Xu={pintura:`pintura`,painel:`painel`,grafismo:`grafismo`,letreiro:`letreiro`,adesivo:`adesivo`,farol:`farol`,lanterna:`lanterna`,luzFreio:`luzFreio`,piscaDianteiroEsq:`piscaDianteiroEsq`,piscaDianteiroDir:`piscaDianteiroDir`,piscaTraseiroEsq:`piscaTraseiroEsq`,piscaTraseiroDir:`piscaTraseiroDir`,painelInstrumentos:`painelInstrumentos`,placa:`placa`},Zu=[`borracha`,`borrachaCravo`,`borrachaFlancoD`,`borrachaFlancoT`],Qu=[`pintura`,`plasticoPreto`,`quadro`,`aluminioFundido`,`borracha`,`borrachaCravo`,`borrachaFlancoD`,`borrachaFlancoT`,`escapeFosco`,`metalEscuro`];function $u(e,t=ed()){return`${t.endsWith(`/`)?t:t+`/`}modelos/moto/moto-bros-${e}.glb`}function ed(){try{return`./`}catch{return`/`}}function td(e){let t=e.material;return t?Array.isArray(t)?t:[t]:[]}function nd(e){let t=new Map,n=new Map;e.traverse(e=>{e.name&&!t.has(e.name)&&t.set(e.name,e);for(let t of td(e)){let e=n.get(t.name)??[];e.includes(t)||e.push(t),n.set(t.name,e)}});let r={},i=[];for(let n of Object.keys(Yu)){let a=Yu[n],o=e.name===a?e:t.get(a);o?r[n]=o:i.push(`nó `+a)}for(let e of Object.keys(Xu))n.has(Xu[e])||i.push(`material `+Xu[e]);return{nos:r,materiais:n,faltando:i}}function rd(e){let t=new Map;return e.traverse(e=>{let n=e;if(!n.material)return;let r=e=>{let n=t.get(e);return n||(n=e.clone(),n.name=e.name,t.set(e,n)),n};n.material=Array.isArray(n.material)?n.material.map(r):r(n.material)}),[...t.values()]}var id={garfoMin:-.03,garfoMax:.09,balanca:.2};function ad(e,t,n=0,r=0){let i=gs.entreEixos,a=e=>Number.isFinite(e)?e:0;e=a(e),t=a(t);let o=-(e+t)/2+a(n),s=(e-t)/i,c=Math.cos(s),l=Math.sin(s),u=Math.cos(ws),d=-Math.sin(ws),f=u*c-d*l,p=(_s-o-Ss.y*c+Ss.z*l)/f;p=Math.min(id.garfoMax,Math.max(id.garfoMin,Number.isFinite(p)?p:0));let m=Cs.y-Ms.y,h=Cs.z-Ms.z,g=e=>{let t=Ms.y+m*Math.cos(e)-h*Math.sin(e),n=Ms.z+m*Math.sin(e)+h*Math.cos(e);return o+t*c-n*l-vs},_=a(r);for(let e=0;e<4;e++){let e=g(_),t=(g(_+1e-4)-e)/1e-4;if(Math.abs(t)<1e-9)break;_-=e/t}let v=id.balanca;return _=Math.min(v,Math.max(-v,Number.isFinite(_)?_:0)),{chassiY:o,chassiRotX:s,garfo:p,balanca:_}}var od=.9,sd=.65,cd=8*Math.PI/180,ld={entra:28,sai:22},ud={farol:2.4,farolMedia:1.2,lanterna:1.4,freio:5.5,painel:1.1,pisca:3.2};function dd(){let e=new G(.1,.3,-.08),t=.3,n=new G(.04,.04,-.28).normalize(),r=-.02,i=Math.tan(cd),a=e.x,o=e.x+t;for(let n=0;n<60;n++){let n=(a+o)/2;Math.hypot(n-e.x,n*i-e.y,r-e.z)>t?o=n:a=n}let s=(a+o)/2;return{recolhido:n,apoiado:new G(s,s*i,r).sub(e).normalize()}}var fd=null;function pd(){if(!fd){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.min(1,Math.hypot((n+.5)/32-.5,(t+.5)/32-.5)*2);e[(t*32+n)*4+3]=Math.round((1-r)**1.6*255)}let t=new de(e,32,32,xt);t.magFilter=rt,t.minFilter=rt,t.needsUpdate=!0,fd={tex:t,usos:0}}return fd.usos++,fd.tex}function md(){fd&&(fd.usos--,fd.usos<=0&&(fd.tex.dispose(),fd=null))}function hd(e,t,n,r){if(!n&&!r)return;let i=e;i.onBeforeCompile=e=>{e.uniforms.uPoeira=t.uPoeira,e.uniforms.uRaizInversa=t.uRaizInversa,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
varying float vAlturaRaiz;`)},i.customProgramCacheKey=()=>`motoBlender:${+!!n}${+!!r}`,e.needsUpdate=!0}function gd(e){return`color`in e&&e.color instanceof h}function _d(e,t={}){let n=va(t.qualidade),r=n===`alta`,i=rd(e),a=nd(e),o=a.nos,s=e=>(a.materiais.get(e)??[]).filter(gd),c=new U;c.name=`motoBlender`,c.userData.qualidade=n,c.userData.origem=`blender`,a.faltando.length&&(c.userData.faltando=a.faltando);let l=new U;l.name=`apoio`;let u=new U;u.name=`rolagem`;let d=new U;d.name=`chassi`,c.add(l),l.add(u),u.add(d),e.position.set(0,0,0),e.quaternion.identity(),d.add(e);let f=e=>{let t=new U;return t.name=e,t},p=o.pontoPoeira??f(`pontoPoeira`);o.pontoPoeira||p.position.set(0,0,Cs.z-.04),u.add(p),p.userData={larguraPneuM:gs.pneuTraseiro.largura,raioRodaM:vs};let g={assento:o.encaixeAssento??f(`encaixeAssento`),guidaoEsquerdo:o.encaixeGuidaoEsquerdo??f(`encaixeGuidaoEsquerdo`),guidaoDireito:o.encaixeGuidaoDireito??f(`encaixeGuidaoDireito`),pedaleiraEsquerda:o.encaixePedaleiraEsquerda??f(`encaixePedaleiraEsquerda`),pedaleiraDireita:o.encaixePedaleiraDireita??f(`encaixePedaleiraDireita`)},_=new Map;for(let e of[o.direcao,o.garfoDeslizante,o.rodaDianteira,o.rodaTraseira,o.balanca,o.descanso])e&&_.set(e,{q:e.quaternion.clone(),p:e.position.clone()});let v={uPoeira:{value:0},uRaizInversa:{value:new m}},y=new m().set(NaN,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),b=()=>{y.equals(c.matrixWorld)||(y.copy(c.matrixWorld),v.uRaizInversa.value.copy(c.matrixWorld).invert())},x=[];e.traverse(e=>{if(e.isMesh){let t=e;t.castShadow=!0,t.receiveShadow=r,t.onBeforeRender=b,x.push(t)}});let S=x.filter(e=>e.material.name===`raiosAlfa`),C=r&&S.length?x.filter(e=>[`raios`,`borrachaCravo`].includes(e.material.name)):[];if(r)for(let e of S)e.visible=!1,e.castShadow=!1;let w=!1,T=new Set(Zu),E=new Set(Qu);for(let e of i)hd(e,v,E.has(e.name),r&&T.has(e.name));for(let e of[Xu.adesivo,Xu.letreiro,`lenteFarol`,`lentePisca`])for(let t of a.materiais.get(e)??[])t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2;let D=Xa(t.identificacao),O=[],k=(e,t)=>{let n=s(e);if(!n.length)return null;let r=t(D);r.textura.flipY=!1,r.textura.needsUpdate=!0;for(let e of n)e.map=r.textura,e.needsUpdate=!0;return O.push(r),r},A=k(Xu.adesivo,lo),ee=k(Xu.placa,go);ee&&(ee.textura.center.set(.5,.5),ee.textura.rotation=Math.PI);for(let e of s(Xu.placa))e.color.set(`#ffffff`);for(let e of s(Xu.painelInstrumentos))e.emissiveMap=e.map,e.emissive.set(`#ffffff`),e.needsUpdate=!0;let j={[Xu.farol]:`#fff6e8`,[Xu.lanterna]:`#ff1a10`,[Xu.luzFreio]:`#ff2010`,[Xu.piscaDianteiroEsq]:`#ff9a18`,[Xu.piscaDianteiroDir]:`#ff9a18`,[Xu.piscaTraseiroEsq]:`#ff9a18`,[Xu.piscaTraseiroDir]:`#ff9a18`};for(let[e,t]of Object.entries(j))for(let n of s(e))n.emissive.set(t);let M=null;if(r){let e=e=>new B(.11,.24).rotateX(-Math.PI/2).translate(0,.0015,e),t=It([e(Cs.z),e(Ss.z)]),n=new pt({color:`#000000`,map:pd(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});n.name=`sombraPneus`,M=new ue(t,n),M.name=`sombraPneus`,M.renderOrder=-1,c.add(M)}let N=`normal`,P=Mo(t.cor),F=0,te=0,ne=0,re=!1,ie=xo({entreEixosM:gs.entreEixos,casterRad:ws,inclinacaoDescansoRad:cd});c.userData.animacao=ie.estado;let ae=new Map,oe=i.filter(gd),I=()=>{for(let e of oe)ae.set(e,{cor:e.color.clone(),opacidade:e.opacity,transparente:e.transparent,gravaProfundidade:e.depthWrite})};function se(e){for(let t of s(Xu.pintura))t.color.set(e.base),t.metalness=e.baseMetalica?.55:0,t.roughness=e.baseMetalica?.3:.32;for(let t of s(Xu.painel))t.color.set(e.painel),t.metalness=e.painelMetalico?.75:.02,t.roughness=e.painelMetalico?.34:.3;for(let t of s(Xu.grafismo))t.color.set(e.grafismo.acento);for(let t of s(Xu.letreiro))t.color.set(e.grafismo.letreiro);for(let t of s(Xu.adesivo))t.color.set(Fo(e.painel))}let L=new pt({colorWrite:!1});L.name=`profundidadeSemSinal`;let R=[];function z(e){if(e&&R.length===0)for(let e of x){if(!e.parent||!e.visible)continue;let t=e.material;if(ae.get(t)?.transparente)continue;let n=new ue(e.geometry,L);n.name=`profundidade`,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.renderOrder=0,e.parent.add(n),R.push(n)}else if(!e&&R.length){for(let e of R)e.removeFromParent();R=[]}for(let t of x)t.renderOrder=+!!e,t.castShadow=!e&&!S.includes(t);M&&(M.visible=!e)}let ce=e=>s(e);function le(){let e=ie.estado,t=(r?ud.farol:ud.farolMedia)*e.farol;for(let e of ce(Xu.farol))e.emissiveIntensity=t;for(let t of ce(Xu.lanterna))t.emissiveIntensity=ud.lanterna*e.farol;for(let t of ce(Xu.luzFreio))t.emissiveIntensity=ud.lanterna*.5*e.farol+ud.freio*e.freio;for(let t of ce(Xu.painelInstrumentos))t.emissiveIntensity=ud.painel*Math.min(1,e.farol*1.6);let n=e.piscaAceso&&(e.pisca===`esquerdo`||e.pisca===`alerta`),i=e.piscaAceso&&(e.pisca===`direito`||e.pisca===`alerta`);for(let e of[Xu.piscaDianteiroEsq,Xu.piscaTraseiroEsq])for(let t of ce(e))t.emissiveIntensity=n?ud.pisca:0;for(let e of[Xu.piscaDianteiroDir,Xu.piscaTraseiroDir])for(let t of ce(e))t.emissiveIntensity=i?ud.pisca:0}function de(){let e=N===`semSinal`,t=new h;for(let n of oe){let r=ae.get(n);if(r){if(e){let e=r.cor.r*.2126+r.cor.g*.7152+r.cor.b*.0722;t.setRGB(e,e,e),n.color.copy(r.cor).lerp(t,.85).lerp(new h(.55,.55,.55),.15),n.transparent=!0,n.opacity=r.opacidade*.55,n.depthWrite=!1}else n.color.copy(r.cor),n.transparent=r.transparente,n.opacity=r.opacidade,n.depthWrite=r.gravaProfundidade;n.needsUpdate=!0}}z(e),le()}se(P),I(),de();let{recolhido:fe,apoiado:pe}=dd(),me=new H().setFromUnitVectors(fe,pe),he=new H,ge=new H,_e=new H,ve=new G(1,0,0),ye=new G(0,1,0),be=(e,t,n)=>{if(!e)return;let r=_.get(e);e.quaternion.copy(r.q).multiply(ge.setFromAxisAngle(t,n))};function xe(){let e=ie.estado,t=ad(e.compressaoDianteira,e.compressaoTraseira,e.vibracao,ne);if(ne=t.balanca,d.position.y=t.chassiY,d.rotation.x=t.chassiRotX,o.garfoDeslizante){let e=_.get(o.garfoDeslizante);o.garfoDeslizante.position.copy(e.p).addScaledVector(ye,t.garfo)}be(o.balanca,ve,ne),o.descanso&&(he.copy(_e).slerp(me,e.descanso),o.descanso.quaternion.copy(_.get(o.descanso).q).multiply(he)),l.rotation.z=e.inclinacaoApoioRad}return xe(),{raiz:c,comprimentoM:gs.comprimento,encaixes:g,pontoPoeira:p,animar(e){if(re)return;let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25),n=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;if(n!==0&&t>0){let e=Math.PI*2;F=(F+n/_s*t)%e,te=(te+n/vs*t)%e,be(o.rodaDianteira,ve,F),be(o.rodaTraseira,ve,te)}let r=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,i=Number.isFinite(e.estercoRad)?e.estercoRad:0;u.rotation.z=Math.min(od,Math.max(-.9,r)),be(o.direcao,ye,-Math.min(sd,Math.max(-.65,i))),ie.passo({velocidadeMs:n,inclinacaoRad:r,estercoRad:i,dt:t,ligado:e.ligado===!0},N),xe(),le()},definirCor(e){typeof e!=`string`||re||(P=Mo(e),se(P),I(),de())},pintura(){return P.chave},definirEstado(e){e===N||re||(N=e,de())},definirIdentificacao(e){re||(D=Xa(e),A?.atualizar(D),ee?.atualizar(D))},identificacao(){return{...D}},definirSujeira(e){v.uPoeira.value=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0},definirDistanciaCamera(e){if(!r||!S.length||!Number.isFinite(e))return;let t=w?e>ld.sai:e>ld.entra;if(t!==w){w=t;for(let e of S)e.visible=w;for(let e of C)e.visible=!w}},estadoAnimacao(){return ie.estado},animando(){return ie.animando()},dispose(){if(!re){re=!0,z(!1),L.dispose(),M&&(M.geometry.dispose(),M.material.dispose(),md());for(let e of O)e.dispose();for(let e of i)e.dispose();c.removeFromParent(),c.clear()}}}}var vd=new Map;function yd(e=`alta`,t=$u(e)){let n=vd.get(t);if(!n){let e=new Jl;e.setMeshoptDecoder(_a),n=e.loadAsync(t).then(e=>{let t=e.scene.getObjectByName(`motoBros`)??e.scene;return t.removeFromParent(),t}),n.catch(()=>vd.delete(t)),vd.set(t,n)}return n}async function bd(e={},t){let n=va(e.qualidade);return _d((await yd(n,t??$u(n))).clone(!0),e)}function xd(e){let t=new U;t.name=`motoVazia`;let n=(e,n,r)=>{let i=new U;return i.position.set(e,n,r),t.add(i),i},{assento:r,manopla:i,pedaleira:a}=Ls,o={fase:`parada`},s=Xa(e.identificacao);return{raiz:t,comprimentoM:st.moto,encaixes:{assento:n(r.x,r.y,r.z),guidaoEsquerdo:n(i.x,i.y,i.z),guidaoDireito:n(-i.x,i.y,i.z),pedaleiraEsquerda:n(a.x,a.y,a.z),pedaleiraDireita:n(-a.x,a.y,a.z)},pontoPoeira:n(0,0,Cs.z),animar:()=>{},definirCor:()=>{},definirEstado:()=>{},definirIdentificacao:e=>{s=Xa(e)},identificacao:()=>s,pintura:()=>``,definirSujeira:()=>{},definirDistanciaCamera:()=>{},estadoAnimacao:()=>o,animando:()=>!1,dispose:()=>{t.removeFromParent()}}}function Sd(e={},t=e=>bd(e)){let n=new U;n.name=`motoComReserva`;let r=e.reserva===!1,i=r?xd(e):Gl(e),a=`codigo`;n.add(i.raiz);let o=e.cor,s=`normal`,c=e.identificacao,l=0,u=!1,d=(e,t)=>{let n=new U;return n.name=e,t.add(n),n},f={assento:d(`encaixeAssento`,i.encaixes.assento),guidaoEsquerdo:d(`encaixeGuidaoEsquerdo`,i.encaixes.guidaoEsquerdo),guidaoDireito:d(`encaixeGuidaoDireito`,i.encaixes.guidaoDireito),pedaleiraEsquerda:d(`encaixePedaleiraEsquerda`,i.encaixes.pedaleiraEsquerda),pedaleiraDireita:d(`encaixePedaleiraDireita`,i.encaixes.pedaleiraDireita)},p=d(`pontoPoeira`,i.pontoPoeira);p.userData={...i.pontoPoeira.userData};let m=(e,t=`blender`)=>{o!==void 0&&e.definirCor(o),c&&e.definirIdentificacao(c),e.definirEstado(s),e.definirSujeira(l);for(let t of Object.keys(f))e.encaixes[t].add(f[t]);e.pontoPoeira.add(p),p.userData={...e.pontoPoeira.userData};let r=i;i=e,a=t,n.add(e.raiz),r.dispose()},h=t(e).then(e=>u?(e.dispose(),!1):(m(e),!0),t=>(typeof console<`u`&&console.warn(`[motoBlender] GLB não carregou; fica a moto em código.`,t),r&&!u&&m(Gl(e),`codigo`),!1));return{raiz:n,comprimentoM:i.comprimentoM,encaixes:f,pontoPoeira:p,pronto:h,origem:()=>a,animar:e=>i.animar(e),definirCor(e){o=e,i.definirCor(e)},definirEstado(e){s=e,i.definirEstado(e)},definirIdentificacao(e){c=e,i.definirIdentificacao(e)},identificacao:()=>i?i.identificacao():Xa(c),pintura:()=>i.pintura(),definirSujeira(e){l=e,i.definirSujeira(e)},definirDistanciaCamera:e=>i.definirDistanciaCamera(e),estadoAnimacao:()=>i.estadoAnimacao(),animando:()=>i.animando(),dispose(){u||(u=!0,i.dispose(),n.removeFromParent(),n.clear())}}}var Cd=e=>Sd(e),wd=Math.PI/180;function Td(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Ed(e,t,n,r){return e+(t-e)*(1-Math.exp(-r/Math.max(1e-4,n)))}var Dd=class{x=0;v=0;w;z;constructor(e,t){this.w=e,this.z=t}passo(e,t){let n=t;for(;n>1e-6;){let t=Math.min(n,1/120);this.v+=(this.w*this.w*(e-this.x)-2*this.z*this.w*this.v)*t,this.x+=this.v*t,n-=t}return this.x}};function Od(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function kd(){let e=0,t=0,n=!0,r=new Dd(7,.55),i=new Dd(7,.55),a=new Dd(11,.32),o=1.2,s=0,c={inclina:0,avanco:0,solavanco:0,respiraFundo:0,giroTronco:0,olharEmVolta:0,acenoPainel:0,aceleracao:0,passo(l,u,d,f,p,m){if(l<=0)return;let h=Math.max(0,Number.isFinite(u)?Math.abs(u):0);n&&=(e=t=h,!1),e=Ed(e,h,.12,l);let g=(e-t)/l;t=e,c.aceleracao=Ed(c.aceleracao,g,.25,l);let _=Td(.5,2.5,c.aceleracao),v=Td(.8,3.5,-c.aceleracao);c.inclina=r.passo((7*_+9*v)*wd,l),c.avanco=i.passo(.024*v-.006*_,l);let y=Math.min(1.2,h/16);m>=o&&(s++,o=m+1.3+Od(s)*2.2,y>.05&&(a.v+=(.08+.12*Od(s+77))*y));let b=(Math.sin(m*Math.PI*2*7.3)*.5+Math.sin(m*Math.PI*2*11.1+1.7)*.3+Math.sin(m*Math.PI*2*4.1+.4)*.2)*.0013*y;c.solavanco=a.passo(0,l)+b;let x=Td(3.5,5.5,f),S=(Math.sin(m*.7)*.6+Math.sin(m*.31+2)*.4)*.55*x;c.olharEmVolta=Ed(c.olharEmVolta,S,.6,l),c.giroTronco=Ed(c.giroTronco,S*.22,.8,l),c.respiraFundo=Ed(c.respiraFundo,x*1.6*Math.sin(m*Math.PI*2*.2),.3,l);let C=m%3.2,w=p===`alerta`?Math.exp(-(((C-.6)/.32)**2)):0;c.acenoPainel=Ed(c.acenoPainel,.3*w,.1,l)}};return c}var J={bacia:0,lombar:1,peito:2,pescoco:3,cabeca:4,bracoE:5,antebracoE:6,maoE:7,bracoD:8,antebracoD:9,maoD:10,coxaE:11,canelaE:12,peE:13,coxaD:14,canelaD:15,peD:16,viseira:17},Ad=[`bacia`,`lombar`,`peito`,`pescoco`,`cabeca`,`bracoE`,`antebracoE`,`maoE`,`bracoD`,`antebracoD`,`maoD`,`coxaE`,`canelaE`,`peE`,`coxaD`,`canelaD`,`peD`,`viseira`],jd=Ad.length,Md=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15,4],Nd=[0,1,2,3,4,8,9,10,5,6,7,14,15,16,11,12,13,17],Pd=.3,Fd=.255,Id=.425,Ld=.415,Rd=.185,zd=.088,Bd={centro:[0,.065,.015],a:.132,b:.135,bBaixo:.16,frente:.152,tras:.17,queixeira:.028,borda:-60,janela:{phi:66,psiCentro:-8,psi:22},pivo:{phi:100,psi:-1},botao:{phi:114,psi:-21},aberturaMax:62,foto:{mPorPx:885e-6,cx:220,cy:207}};function Vd(e,t){let n=Math.cos(t)*Math.sin(e),r=Math.sin(t),i=Math.cos(t)*Math.cos(e),a=Bd,o=i>=0?a.frente:a.tras,s=r>=0?a.b:a.bBaixo,c=Math.min(1,Math.max(0,-r/.6)),l=2+.75*c*c*(3-2*c);return(Math.abs(n/a.a)**l+Math.abs(r/s)**l+Math.abs(i/o)**l)**(-1/l)}function Hd(){let e=Bd.pivo.phi*Math.PI/180,t=Bd.pivo.psi*Math.PI/180,n=Vd(e,t);return[0,Bd.centro[1]+n*Math.sin(t),Bd.centro[2]+n*Math.cos(t)*Math.cos(e)]}var Ud=[[0,0,0],[0,.1,0],[0,.2,0],[0,.23,-.01],[0,.14,.015],[Rd,.19,0],[0,Pd,0],[0,Fd,0],[-.185,.19,0],[0,Pd,0],[0,Fd,0],[zd,0,0],[0,Id,0],[0,Ld,0],[-.088,0,0],[0,Id,0],[0,Ld,0],Hd()],Wd=[0,.065,-.03],Gd=[0,.115,-.105],Kd=[0,.115,-.121],qd={bacia:[0,.095,.03],inclinacaoBacia:6,inclinacaoLombar:3,inclinacaoPeito:2,inclinacaoPescoco:-4,olharParaBaixo:3,manoplaEsquerda:[.342,.28,.432],pedaleiraEsquerda:[.215,-.466,.13]},Jd=[.35,-.75,-.45],Yd=[.15,.25,1],Xd={bicoParaBaixo:4,bicoParaFora:6},Zd={paraFora:.12,paraFrente:.07,bicoParaBaixo:28,bicoParaFora:12,baciaParaOLado:.05,baciaDesce:.02,rolagemBaciaGraus:-6,velocidadeParado:.3,segundosAtePorOPe:.6,velocidadeRecolhe:.5},Qd=.945,$d={faixa:{laranja:.022,cinza:.026},faixaTronco:.23,faixaManga:.15,logo:{largura:.058,proporcao:747/209,altura:.385,lateral:.09},punho:.033},ef={mescla:`#a7a8aa`,marinho:`#1c2539`,laranja:`#ff7414`,refletivo:`#c8ccd0`,logo:`#0e0e0e`,pele:`#a8765a`,luva:`#141414`,couro:`#111111`,borracha:`#0c0c0c`,rigido:`#161618`,viseira:`#14171c`,tira:`#17181a`,capacete:`#121214`},tf=Math.PI/180;function nf(){return{p:Array.from({length:jd},()=>new G),q:Array.from({length:jd},()=>new H)}}var rf=e=>new G(e[0],e[1],e[2]),af=Ud.map(rf),of=rf(Wd),sf=new m,cf=new G,lf=new G,uf=new G;function df(e,t,n){return lf.copy(t).normalize(),cf.copy(e).addScaledVector(lf,-e.dot(lf)),cf.lengthSq()<1e-12&&(cf.set(1,0,0).addScaledVector(lf,-lf.x),cf.lengthSq()<1e-8&&cf.set(0,0,1).addScaledVector(lf,-lf.z)),cf.normalize(),uf.crossVectors(cf,lf),sf.makeBasis(cf,lf,uf),n.setFromRotationMatrix(sf)}function ff(e,t,n=new H){return n.setFromAxisAngle(e,t*tf)}var pf=new G(1,0,0),mf=new G(0,1,0),hf=new G(0,0,1),gf=new G,_f=new G;function vf(e,t,n,r,i,a){gf.subVectors(t,e);let o=gf.length();o<1e-9?(gf.set(0,-1,0),o=1e-9):gf.divideScalar(o);let s=n+r-1e-6,c=Math.abs(n-r)+1e-6;a.esticado=o>s,o=Math.min(s,Math.max(c,o));let l=Math.min(1,Math.max(-1,(n*n+o*o-r*r)/(2*n*o))),u=Math.sqrt(1-l*l);return _f.copy(i).addScaledVector(gf,-i.dot(gf)),_f.lengthSq()<1e-10&&(_f.set(0,0,1).addScaledVector(gf,-gf.z),_f.lengthSq()<1e-8&&_f.set(1,0,0).addScaledVector(gf,-gf.x)),_f.normalize(),a.meio.copy(e).addScaledVector(gf,n*l).addScaledVector(_f,n*u),a.fim.copy(e).addScaledVector(gf,o),a.n.crossVectors(_f,gf).normalize(),a}function yf(){let e=()=>({pegada:new G,eixo:new G(1,0,0),polo:new G,extensao:0}),t=()=>({ponto:new G,orientacao:new H,marco:new G,polo:new G});return{baciaP:new G,baciaQ:new H,lombarQ:new H,peitoQ:new H,pescocoQ:new H,cabecaQ:new H,aberturaViseira:0,maos:[e(),e()],pes:[t(),t()]}}var bf=new H,xf={meio:new G,fim:new G,n:new G,esticado:!1},Sf=new G,Cf=new G,wf=new G,Tf=new G,Ef=new G,Df=new G;function Of(e,t,n){let r=Md[t];e.p[t].copy(af[t]).applyQuaternion(e.q[r]).add(e.p[r]),e.q[t].multiplyQuaternions(e.q[r],n)}var kf={esquerda:0,direita:0,pernaEsquerda:0};function Af(e,t){t.p[J.bacia].copy(e.baciaP),t.q[J.bacia].copy(e.baciaQ),Of(t,J.lombar,e.lombarQ),Of(t,J.peito,e.peitoQ),Of(t,J.pescoco,e.pescocoQ),t.p[J.cabeca].copy(af[J.cabeca]).applyQuaternion(t.q[J.pescoco]).add(t.p[J.pescoco]),t.q[J.cabeca].copy(e.cabecaQ),t.p[J.viseira].copy(af[J.viseira]).applyQuaternion(t.q[J.cabeca]).add(t.p[J.cabeca]),t.q[J.viseira].copy(t.q[J.cabeca]).multiply(bf.setFromAxisAngle(pf,-e.aberturaViseira));let n=[[J.bracoE,J.antebracoE,J.maoE],[J.bracoD,J.antebracoD,J.maoD]];for(let r=0;r<2;r++){let[i,a,o]=n[r],s=e.maos[r],c=t.p[i].copy(af[i]).applyQuaternion(t.q[J.peito]).add(t.p[J.peito]);wf.copy(s.eixo).negate(),Sf.subVectors(s.pegada,c),Sf.addScaledVector(wf,-Sf.dot(wf)).normalize(),Cf.crossVectors(wf,Sf);let l=s.extensao*tf;Tf.copy(Sf).multiplyScalar(Math.cos(l)).addScaledVector(Cf,Math.sin(l)),df(wf,Tf,t.q[o]),Ef.copy(of).applyQuaternion(t.q[o]).negate().add(s.pegada),vf(c,Ef,Pd,Fd,s.polo,xf),df(xf.n,Df.subVectors(xf.meio,c),t.q[i]),t.p[a].copy(xf.meio),df(xf.n,Df.subVectors(xf.fim,xf.meio),t.q[a]),t.p[o].copy(xf.fim);let u=Ef.distanceTo(xf.fim);r===0?kf.esquerda=u:kf.direita=u}let r=[[J.coxaE,J.canelaE,J.peE],[J.coxaD,J.canelaD,J.peD]];for(let n=0;n<2;n++){let[i,a,o]=r[n],s=e.pes[n],c=t.p[i].copy(af[i]).applyQuaternion(t.q[J.bacia]).add(t.p[J.bacia]);t.q[o].copy(s.orientacao),Ef.copy(s.marco).applyQuaternion(s.orientacao).negate().add(s.ponto),vf(c,Ef,Id,Ld,s.polo,xf),df(xf.n,Df.subVectors(xf.meio,c),t.q[i]),t.p[a].copy(xf.meio),df(xf.n,Df.subVectors(xf.fim,xf.meio),t.q[a]),t.p[o].copy(xf.fim),n===0&&(kf.pernaEsquerda=Ef.distanceTo(xf.fim))}return t}var jf=new H;function Mf(e,t){for(let n=0;n<jd;n++){let r=Md[n];r<0?t[n].copy(e.q[n]):t[n].copy(jf.copy(e.q[r]).invert()).multiply(e.q[n])}}function Nf(e,t,n,r,i,a){let o=new G().copy(e).addScaledVector(t,-e.dot(t)).normalize();o.applyAxisAngle(t,n*i*tf);let s=new G().crossVectors(o,t).normalize();return df(s,o.clone().applyAxisAngle(s,-r*tf),a)}function Pf(e=yf()){let t=qd;e.baciaP.set(t.bacia[0],t.bacia[1],t.bacia[2]),ff(pf,t.inclinacaoBacia,e.baciaQ),ff(pf,t.inclinacaoLombar,e.lombarQ),ff(pf,t.inclinacaoPeito,e.peitoQ),ff(pf,t.inclinacaoPescoco,e.pescocoQ),ff(pf,t.olharParaBaixo,e.cabecaQ);let n=t.manoplaEsquerda,r=t.pedaleiraEsquerda;for(let t=0;t<2;t++){let i=t===0?1:-1,a=e.maos[t];a.pegada.set(i*n[0],n[1],n[2]),a.eixo.set(1,0,0),a.polo.set(i*Jd[0],Jd[1],Jd[2]),a.extensao=20;let o=e.pes[t];o.ponto.set(i*r[0],r[1],r[2]),Nf(hf,mf,i,Xd.bicoParaBaixo,Xd.bicoParaFora,o.orientacao),o.marco.set(Kd[0],Kd[1],Kd[2]),o.polo.set(i*Yd[0],Yd[1],Yd[2])}return e}function Ff(e=yf()){e.baciaP.set(0,Qd,0),e.baciaQ.identity(),e.lombarQ.identity(),e.peitoQ.identity(),e.pescocoQ.identity(),e.cabecaQ.identity();for(let t=0;t<2;t++){let n=t===0?1:-1,r=e.maos[t];r.pegada.set(n*.215,Qd-.115,.03),r.eixo.set(0,0,-n),r.polo.set(n*.2,0,-1),r.extensao=0;let i=e.pes[t];i.ponto.set(n*.1,0,Gd[1]),Nf(hf,mf,n,0,7,i.orientacao),i.marco.set(Gd[0],Gd[1],Gd[2]),i.polo.set(n*.1,0,1)}return e}var If=null;function Lf(){if(!If){let e=Af(Pf(),nf()),t=new G(1,1,1);If={pose:e,inversas:e.p.map((n,r)=>new m().compose(n,e.q[r],t).invert())}}return If}function Rf(e,t=1){let n=new h(e);return[n.r*t,n.g*t,n.b*t]}function zf(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Bf(e,t){let n=e/t;return Math.exp(-n*n)}function Vf(e,t,n){return n<=1e-4?[e,e,0]:n>=.9999?[t,t,0]:[e,t,n]}var Hf=class e{pos=[];nor=[];uv=[];uvd=[];dob=[];cor=[];si=[];sw=[];ind=[];get vertices(){return this.pos.length/3}get triangulos(){return this.ind.length/3}vert(e,t,n,r,i,a,o=0,s=0,c=0){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.uv.push(n,r),this.uvd.push(o,s),this.dob.push(c),this.cor.push(a[0],a[1],a[2]),this.si.push(i[0],i[1],0,0);let l=i[0]===i[1]?0:i[2];return this.sw.push(1-l,l,0,0),this.vertices-1}tri(e,t,n){this.ind.push(e,t,n)}anexar(e){let t=this.vertices,n=(e,t)=>{for(let n=0;n<t.length;n++)e.push(t[n])};n(this.pos,e.pos),n(this.nor,e.nor),n(this.uv,e.uv),n(this.uvd,e.uvd),n(this.dob,e.dob),n(this.cor,e.cor),n(this.si,e.si),n(this.sw,e.sw);for(let n of e.ind)this.ind.push(n+t)}espelhada(){let t=new e;t.pos=this.pos.map((e,t)=>t%3==0?-e:e),t.nor=this.nor.map((e,t)=>t%3==0?-e:e),t.uv=this.uv.slice(),t.uvd=this.uvd.slice(),t.dob=this.dob.slice(),t.cor=this.cor.slice(),t.si=this.si.map((e,t)=>t%4<2?Nd[e]:e),t.sw=this.sw.slice();for(let e=0;e<this.ind.length;e+=3)t.ind.push(this.ind[e],this.ind[e+2],this.ind[e+1]);return t}comEspelho(){let t=new e;return t.anexar(this),t.anexar(this.espelhada()),t}geometria(){let e=new $t;return e.setAttribute(`position`,new N(this.pos,3)),e.setAttribute(`normal`,new N(this.nor,3)),e.setAttribute(`uv`,new N(this.uv,2)),e.setAttribute(`uvDobra`,new N(this.uvd,2)),e.setAttribute(`dobra`,new N(this.dob,1)),e.setAttribute(`color`,new N(this.cor,3)),e.setAttribute(`skinIndex`,new Lt(this.si,4)),e.setAttribute(`skinWeight`,new N(this.sw,4)),e.setIndex(this.ind),e.computeBoundingBox(),e.computeBoundingSphere(),e}},Uf=new G,Wf=new G,Gf=new G,Kf=new G;function qf(e,t,n,r,i={}){let a=t.length,o=t[0].length,s=[],c=0;for(let e=0;e<a;e++){let r=[];for(let s=0;s<o;s++){let l=n?(s+1)%o:Math.min(o-1,s+1),u=n?(s-1+o)%o:Math.max(0,s-1);Uf.subVectors(t[e][l].p,t[e][u].p);let d=Math.min(a-1,e+1),f=Math.max(0,e-1);if(Wf.subVectors(t[d][s].p,t[f][s].p),Gf.crossVectors(Wf,Uf),Gf.lengthSq()<1e-18){let n=e===0?1:e-1;Uf.subVectors(t[n][l].p,t[n][u].p),Gf.crossVectors(Wf,Uf)}Gf.normalize();let p=i.centros?i.centros[e]:i.centro;p&&(c+=Kf.subVectors(t[e][s].p,p).dot(Gf)>=0?1:-1),r.push(Gf.clone())}s.push(r)}let l=i.inverter?c>=0:c<0,u=e.vertices,d=n?o+1:o;for(let c=0;c<a;c++)for(let a=0;a<d;a++){let u=a%o,d=t[c][u],f=s[c][u];l&&f.negate();let p=n&&a===o?i.uFechamento??1:d.u;e.vert(d.p,f,p,d.v,d.osso,d.cor??r,d.ud??0,d.vd??0,d.dobra??0),l&&f.negate()}for(let t=0;t<a-1;t++)for(let n=0;n<d-1;n++){if(i.pular?.(t,n))continue;let r=u+t*d+n,a=r+1,o=r+d,s=o+1;l?(e.tri(r,a,o),e.tri(a,s,o)):(e.tri(r,o,a),e.tri(a,o,s))}}function Jf(e,t){return Math.sign(e)*Math.abs(e)**+t}var Yf=class{caminho;secao;osso;sIni;sFim;q={c:new G,t:new G,ex:new G,ey:new G};constructor(e,t,n,r,i){this.caminho=e,this.secao=t,this.osso=n,this.sIni=r,this.sFim=i}ponto(e,t,n,r){let i=this.caminho(e,this.q),a=this.secao(e),o=2/a.e,s=Math.cos(t),c=Math.sin(t),l=(a.rx+n)*Jf(s,o),u=((c>=0?a.ryP:a.ryN)+n)*Jf(c,o);return r.copy(i.c).addScaledVector(i.ex,l).addScaledVector(i.ey,u)}normal(e,t,n){let r=.002,i=this.ponto(e,t+r,0,new G),a=this.ponto(e,t-r,0,new G),o=this.ponto(Math.min(this.sFim,e+r),t,0,new G),s=this.ponto(Math.max(this.sIni,e-r),t,0,new G);Uf.subVectors(i,a),Wf.subVectors(o,s),n.crossVectors(Wf,Uf).normalize();let c=this.caminho(e,this.q);return n.dot(Kf.subVectors(i,c.c))<0&&n.negate(),n}pontoNormal(e,t,n,r){this.ponto(e,t,0,r);let i=this.normal(e,t,new G);return r.addScaledVector(i,n)}anguloVoltadoPara(e,t){let n=this.caminho(e,this.q);return Math.atan2(t.dot(n.ey),t.dot(n.ex))}perimetro(e){let t=0,n=new G,r=new G;this.ponto(e,0,0,r);for(let i=1;i<=48;i++)this.ponto(e,i/48*Math.PI*2,0,n),t+=n.distanceTo(r),r.copy(n);return t}};function Xf(e,t,n){let r=n.thIni!==void 0&&n.thFim!==void 0,i=n.volta,a=r?i+1:i,o=n.thIni??0,s=r?(n.thFim-o)/i:Math.PI*2/i,c=t.perimetro((n.passos[0]+n.passos[n.passos.length-1])/2),l=r?c*Math.abs(n.thFim-o)/(Math.PI*2):c,u=n.escalaDobra??.12,d=n.desloc??0,f=[],p=[],m={c:new G,t:new G,ex:new G,ey:new G},h=n.osso??(e=>t.osso(e)),g=(e,r,c)=>{let f=[];t.caminho(e,m);let g=m.c.clone(),_=m.t.clone();for(let p=0;p<a;p++){let a=o+p*s,m=n.relevo?n.relevo(e,a):0,v=t.ponto(e,a,d+m,new G);r!==1&&v.sub(g).multiplyScalar(r).add(g),c!==0&&v.addScaledVector(_,c);let y=p/i*l;f.push({p:v,u:y,v:e+c,osso:h(e),ud:y/u,vd:e/u,dobra:n.dobra?Math.min(1,Math.max(0,n.dobra(e,a))):0})}return p.push(g.clone().addScaledVector(_,c)),f},_=(e,t,n)=>{let r=[];for(let i=1;i<=5;i++){let a=i/5*(Math.PI/2)*.985;r.push(g(e,Math.cos(a),n*t*Math.sin(a)))}return r};if(n.tampaIni!==void 0&&!r){let e=_(n.passos[0],n.tampaIni,-1).reverse(),t=p.splice(0).reverse();f.push(...e),p.push(...t)}for(let e of n.passos)f.push(g(e,1,0));n.tampaFim!==void 0&&!r&&f.push(..._(n.passos[n.passos.length-1],n.tampaFim,1)),qf(e,f,!r,n.cor,{uFechamento:l,centros:p})}function Zf(e,t,n){let r=Math.max(1,Math.ceil(Math.abs(t-e)/n));return Array.from({length:r+1},(n,i)=>e+(t-e)*i/r)}function Qf(...e){let t=e.flat().sort((e,t)=>e-t),n=[];for(let e of t)(!n.length||e-n[n.length-1]>1e-5)&&n.push(e);return n}function $f(e,t,n,r,i){let a=new G().subVectors(t,e),o=a.length();a.divideScalar(o);let s=new G().subVectors(n,t),c=s.length();s.divideScalar(c);let l=Math.min(r,o*.45,c*.45),u=t.clone().addScaledVector(a,-l),d=t.clone().addScaledVector(s,l),f=[0],p=(e,n)=>{let r=(1-e)*(1-e),i=2*(1-e)*e,a=e*e;return n.set(0,0,0).addScaledVector(u,r).addScaledVector(t,i).addScaledVector(d,a)},m=new G,h=new G;p(0,h);for(let e=1;e<=32;e++)p(e/32,m),f.push(f[e-1]+m.distanceTo(h)),h.copy(m);let g=f[32],_=o-l,v=_+g,y=v+(c-l),b=i.clone().normalize();return{caminho:(n,r)=>{if(n<=_)r.c.copy(e).addScaledVector(a,n),r.t.copy(a);else if(n>=v)r.c.copy(d).addScaledVector(s,n-v),r.t.copy(s);else{let e=n-_,i=1;for(;i<32&&f[i]<e;)i++;let a=(i-1+(e-f[i-1])/Math.max(1e-9,f[i]-f[i-1]))/32;p(a,r.c),r.t.subVectors(t,u).multiplyScalar(2*(1-a)).addScaledVector(new G().subVectors(d,t),2*a).normalize()}return r.ex.copy(b).addScaledVector(r.t,-b.dot(r.t)).normalize(),r.ey.crossVectors(r.ex,r.t).normalize(),r},total:y,sJunta:_+g/2,sCantoIni:_,sCantoFim:v}}function ep(e){return t=>{let n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let r=0;for(;r<n-2&&e[r+1][0]<t;)r++;let i=e[r][0],a=e[r+1][0],o=(t-i)/(a-i),s=e[Math.max(0,r-1)][1],c=e[r][1],l=e[r+1][1],u=e[Math.min(n-1,r+2)][1],d=o*o,f=d*o;return .5*(2*c+(-s+l)*o+(2*s-5*c+4*l-u)*d+(-s+3*c-3*l+u)*f)}}function tp(e){let t=ep(e.map(e=>[e[0],e[1]])),n=ep(e.map(e=>[e[0],e[2]])),r=ep(e.map(e=>[e[0],e[3]])),i=ep(e.map(e=>[e[0],e[4]]));return e=>({rx:t(e),ryP:n(e),ryN:r(e),e:i(e)})}function np(e,t,n,r,i,a,o=!1){let s=t.length,c=t.map((e,n)=>{let r=t[o?(n+1)%s:Math.min(s-1,n+1)],i=t[o?(n-1+s)%s:Math.max(0,n-1)];return new G().subVectors(r,i).normalize()}),l=Math.abs(c[0].y)<.9?new G(0,1,0):new G(1,0,0),u=[],d=[],f=0,p=o?s+1:s;for(let e=0;e<p;e++){let a=e%s;e>0&&(f+=t[a].distanceTo(t[(e-1)%s]));let o=c[a],p=l.clone().addScaledVector(o,-l.dot(o)).normalize();l=p.clone();let m=new G().crossVectors(o,p),h=[];for(let e=0;e<r;e++){let o=e/r*Math.PI*2;h.push({p:t[a].clone().addScaledVector(p,Math.cos(o)*n).addScaledVector(m,Math.sin(o)*n),u:e/r*n*Math.PI*2,v:f,osso:i(a)})}u.push(h),d.push(t[a])}qf(e,u,!0,a,{uFechamento:n*Math.PI*2,centros:d})}function rp(e,t,n,r,i,a){let o=t.length,s=t.map((e,n)=>new G().subVectors(t[Math.min(o-1,n+1)],t[Math.max(0,n-1)]).normalize()),c=Math.abs(s[0].y)<.9?new G(0,1,0):new G(1,0,0),l=[],u=[],d=0;for(let e=0;e<o;e++){e>0&&(d+=t[e].distanceTo(t[e-1]));let a=s[e],o=c.clone().addScaledVector(a,-c.dot(a)).normalize();c=o.clone();let f=new G().crossVectors(a,o),p=[];for(let a=0;a<r;a++){let s=a/r*Math.PI*2;p.push({p:t[e].clone().addScaledVector(o,Math.cos(s)*n[e]).addScaledVector(f,Math.sin(s)*n[e]),u:a/r*n[e]*Math.PI*2,v:d,osso:i(e)})}l.push(p),u.push(t[e])}qf(e,l,!0,a,{uFechamento:n[0]*Math.PI*2,centros:u})}function ip(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<=a;e++){let s=-Math.PI/2+e/a*Math.PI,l=[];for(let c=0;c<i;c++){let u=c/i*Math.PI*2,d=t.clone().addScaledVector(n[0],Math.cos(s)*Math.cos(u)*r[0]).addScaledVector(n[2],Math.cos(s)*Math.sin(u)*r[2]).addScaledVector(n[1],Math.sin(s)*r[1]);l.push({p:d,u:c/i*.1,v:e/a*.1,osso:o})}c.push(l)}qf(e,c,!0,s,{uFechamento:.1,centro:t})}function ap(e,t,n,r,i,a,o,s,c=4){let l=2/c,u=[];for(let e=0;e<=a;e++){let s=-Math.PI/2+e/a*Math.PI,c=[];for(let u=0;u<i;u++){let d=u/i*Math.PI*2,f=Jf(Math.cos(s),l),p=t.clone().addScaledVector(n[0],f*Jf(Math.cos(d),l)*r[0]).addScaledVector(n[2],f*Jf(Math.sin(d),l)*r[2]).addScaledVector(n[1],Jf(Math.sin(s),l)*r[1]);c.push({p,u:u/i*.1,v:e/a*.1,osso:o})}u.push(c)}qf(e,u,!0,s,{uFechamento:.1,centro:t})}function op(e,t,n,r,i,a,o,s){let c=n.clone().normalize(),l=new G(1,0,0);Math.abs(c.x)>.9&&l.set(0,1,0),l.addScaledVector(c,-l.dot(c)).normalize();let u=new G().crossVectors(c,l),d=i/2,f=Math.min(r*.25,i*.45);qf(e,[[r*.02,d],[r*.55,d],[r-f,d],[r-f*.3,d-f*.3],[r,d-f],[r,-d+f*.5],[r-f*.5,-d],[r*.02,-d]].map(([e,n])=>{let i=[];for(let s=0;s<a;s++){let d=s/a*Math.PI*2;i.push({p:t.clone().addScaledVector(l,Math.cos(d)*e).addScaledVector(u,Math.sin(d)*e).addScaledVector(c,n),u:.5+.5*Math.cos(d)*(e/r),v:.5+.5*Math.sin(d)*(e/r),osso:o})}return i}),!0,s,{centro:t,uFechamento:1})}function sp(e){return e<.12?Vf(J.bacia,J.lombar,zf(-.02,.12,e)):e<.42?Vf(J.lombar,J.peito,zf(.14,.32,e)):Vf(J.peito,J.pescoco,zf(.53,.6,e))}function cp(){let{pose:e}=Lf(),t=new G(0,1,0).applyQuaternion(e.q[J.bacia]),n=[e.p[J.bacia].clone().addScaledVector(t,-.2),e.p[J.bacia].clone(),e.p[J.lombar].clone(),e.p[J.peito].clone(),e.p[J.pescoco].clone(),e.p[J.cabeca].clone()],r=[-.2];for(let e=1;e<n.length;e++)r.push(r[e-1]+n[e].distanceTo(n[e-1]));let i=(e,t)=>{let i=0;for(;i<n.length-2&&r[i+1]<e;)i++;let a=(e-r[i])/(r[i+1]-r[i]);return t.copy(n[i]).lerp(n[i+1],a)},a=new G,o=new G,s=new G(1,0,0);return(e,t)=>(i(e,t.c),i(e+.05,a),i(e-.05,o),t.t.subVectors(a,o).normalize(),t.ex.copy(s).addScaledVector(t.t,-s.dot(t.t)).normalize(),t.ey.crossVectors(t.ex,t.t).normalize(),t)}function lp(e,t,n,r,i,a){let{pose:o}=Lf(),s=o.p[e],c=o.p[t],l=o.p[n],u=$f(s,c,l,r,new G(1,0,0).applyQuaternion(o.q[e])),d=new G().subVectors(c,s).normalize(),f=new G().subVectors(l,c).normalize(),p=new G().subVectors(d,f).normalize();return{forma:new Yf(u.caminho,tp(i(u.sJunta,u.total)),a(u.sJunta,u.total),-.08,u.total+.05),sJunta:u.sJunta,total:u.total,convexo:p,concavo:p.clone().negate(),u1:d,u2:f}}var up=null;function dp(){if(up)return up;let{pose:e}=Lf(),t=cp(),n=new Yf(t,tp([[-.1,.13,.05,.085,3],[-.085,.165,.082,.118,2.7],[-.05,.181,.098,.13,2.4],[0,.181,.104,.122,2.3],[.06,.171,.101,.11,2.3],[.12,.161,.097,.1,2.3],[.17,.155,.095,.097,2.3]]),sp,-.1,.17),r=new Yf(t,tp([[0,.187,.115,.129,2.4],[.05,.181,.112,.119,2.4],[.12,.17,.108,.108,2.4],[.18,.167,.11,.104,2.5],[.25,.173,.118,.104,2.6],[.33,.18,.125,.108,2.7],[.4,.182,.121,.11,2.7],[.455,.176,.107,.104,2.6],[.495,.158,.09,.092,2.5],[.525,.118,.073,.078,2.3],[.548,.079,.063,.065,2.1],[.57,.066,.058,.058,2]]),sp,0,.57),i=lp(J.bracoE,J.antebracoE,J.maoE,.075,(e,t)=>[[-.02,.057,.056,.056,2.1],[.04,.058,.058,.056,2.1],[.12,.054,.053,.052,2],[.2,.05,.049,.049,2],[e-.03,.047,.047,.047,2],[e+.03,.047,.047,.047,2],[e+.1,.045,.044,.044,2],[e+.17,.04,.038,.038,2],[t-.035,.036,.034,.034,2],[t,.033,.031,.031,2]],(e,t)=>n=>n<.05?Vf(J.peito,J.bracoE,zf(-.07,.05,n)):n<e+.09?Vf(J.bracoE,J.antebracoE,zf(e-.07,e+.07,n)):n<t-.02?[J.antebracoE,J.antebracoE,0]:Vf(J.antebracoE,J.maoE,zf(t-.02,t+.03,n))),a=lp(J.coxaE,J.canelaE,J.peE,.09,(e,t)=>[[-.03,.09,.088,.088,2.1],[.05,.09,.089,.09,2.1],[.15,.084,.083,.084,2.1],[.28,.072,.07,.07,2],[e-.05,.063,.061,.061,2],[e+.04,.061,.06,.059,2],[e+.14,.058,.062,.055,2],[t-.22,.05,.051,.048,2],[t-.14,.041,.041,.04,2],[t,.036,.036,.036,2]],(e,t)=>n=>n<.07?Vf(J.bacia,J.coxaE,zf(-.06,.07,n)):n<e+.09?Vf(J.coxaE,J.canelaE,zf(e-.07,e+.07,n)):n<t-.03?[J.canelaE,J.canelaE,0]:Vf(J.canelaE,J.peE,zf(t-.03,t+.03,n))),o=e.p[J.pescoco],s=e.p[J.cabeca].clone().addScaledVector(new G(0,1,0).applyQuaternion(e.q[J.cabeca]),.05),c=new G().subVectors(s,o),l=c.length();c.normalize();let u=new G(1,0,0),d=new Yf((e,t)=>(t.c.copy(o).addScaledVector(c,e),t.t.copy(c),t.ex.copy(u).addScaledVector(c,-u.dot(c)).normalize(),t.ey.crossVectors(t.ex,t.t),t),tp([[-.05,.06,.062,.062,2],[.06,.053,.057,.058,2],[l,.05,.055,.056,2]]),e=>Vf(J.pescoco,J.cabeca,zf(.04,.14,e)),-.05,l),f=t=>({p:e.p[t].clone(),q:e.q[t].clone()});return up={camisa:r,calca:n,braco:i,perna:a,pescoco:d,mao:f(J.maoE),pe:f(J.peE),cabeca:f(J.cabeca),canela:f(J.canelaE)},up}function fp(e,t,n,r,i=new G){return i.set(t,n,r).applyQuaternion(e.q).add(e.p)}var pp={alta:{alta:!0,volta:26,voltaTronco:44,passo:.02,voltaFina:6},media:{alta:!1,volta:8,voltaTronco:12,passo:.075,voltaFina:4}},mp=class{detalhe;centro=new Map;esquerda=new Map;constructor(e){this.detalhe=e}c(e){let t=this.centro.get(e);return t||this.centro.set(e,t=new Hf),t}e(e){let t=this.esquerda.get(e);return t||this.esquerda.set(e,t=new Hf),t}cor(e){return this.detalhe.alta&&e!==`rigido`&&e!==`colete`&&e!==`borracha`?[1,1,1]:hp[e]}},hp={camisa:Rf(ef.mescla,.62),calca:Rf(ef.marinho),faixaLaranja:Rf(ef.laranja),faixaRefletiva:Rf(ef.refletivo),logo:Rf(ef.logo),pele:Rf(ef.pele),mao:[1,1,1],coturno:Rf(ef.couro),borracha:Rf(ef.borracha),casco:[1,1,1],rigido:Rf(ef.rigido),viseira:Rf(ef.viseira),tiras:Rf(ef.tira),colete:Rf(ef.rigido),coleteTiras:Rf(ef.tira),tecido:[1,1,1]},gp={c:new G,t:new G,ex:new G,ey:new G};function _p(e,t,n,r=new G){let i=e.caminho(t,gp);return r.copy(i.ex).multiplyScalar(Math.cos(n)).addScaledVector(i.ey,Math.sin(n))}function vp(e,t,n){let r=e.secao(t),i=Math.max(-1,Math.min(1,n/r.rx));return Math.acos(Math.sign(i)*Math.abs(i)**(r.e/2))}function yp(e,t){let n=e.detalhe;Xf(e.c(`calca`),t.calca,{volta:n.voltaTronco,passos:Zf(-.1,.17,n.passo),cor:e.cor(`calca`),tampaIni:0,dobra:(e,t)=>Bf(e-.03,.05)*Math.max(0,Math.sin(t))*.9+Bf(e+.06,.04)*Math.max(0,Math.sin(t))*.5});let r=$d.faixaTronco,i=($d.faixa.laranja*2+$d.faixa.cinza)/2;Xf(e.c(`camisa`),t.camisa,{volta:n.voltaTronco,passos:Qf(Zf(0,.57,n.passo),n.alta?[r-i,r+i]:[]),cor:e.cor(`camisa`),dobra:(e,t)=>Bf(e-.15,.05)*Math.max(0,Math.sin(t))*.75+Bf(e-.43,.04)*Math.max(0,Math.abs(Math.cos(t))-.55)*1.2+Bf(e-.1,.05)*Math.max(0,-Math.sin(t))*.35}),bp(e,t.camisa,r,n.voltaTronco,.0012)}function bp(e,t,n,r,i){let{laranja:a,cinza:o}=$d.faixa,s=a+o/2,c=[[n-s,n-o/2,`faixaLaranja`],[n-o/2,n+o/2,`faixaRefletiva`],[n+o/2,n+s,`faixaLaranja`]];for(let[n,a,o]of c)Xf(t===dp().camisa?e.c(o):e.e(o),t,{volta:r,passos:e.detalhe.alta?[n,(n+a)/2,a]:[n,a],cor:e.cor(o),desloc:i})}function xp(e,t){let n=t.camisa,r=e.cor(`camisa`),i=.22,a=.548,o=[],s=[];for(let e=0;e<=34;e++){let t=Math.PI/2+i+e/34*(Math.PI*2-2*i),r=Math.max(0,Math.sin(t)),c=.584-r*r*.008,l=.522-.034*r**3,u=[];for(let e=0;e<=3;e++)u.push([a+(c-a)*e/3,.001]);u.push([c+.0025,.0035]);let d=e=>.0048+.0032*Math.min(1,Math.max(0,(e-.53)/.03));for(let e=0;e<=5;e++){let t=c-(c-l)*e/5;u.push([t,d(t)+.0012])}for(let e=5;e>=1;e--){let t=c-(c-l)*e/5;u.push([t,d(t)-.0012])}for(let e=3;e>=0;e--)u.push([a+(c-a)*e/3-(e===3?.002:0),.0034]);let f=[],p=[],m=0,h=null;u.forEach(([r,i])=>{let a=n.pontoNormal(r,t,i,new G);h&&(m+=a.distanceTo(h)),h=a,f.push({p:a,u:e/34*.45,v:m,osso:sp(r)}),p.push(new Gt(i*20,r))}),o.push(f),s.push(p)}let c=e.c(`camisa`);qf(c,o,!0,r,{uFechamento:.45});for(let[e,t]of[[0,1],[34,-1]]){let n=s[e],i=Fe.triangulateShape(n,[]),a=o[e],l=new G().subVectors(o[Math.min(34,e+1)][0].p,o[Math.max(0,e-1)][0].p).normalize().multiplyScalar(-t),u=a.map(e=>c.vert(e.p,l,e.u,e.v,e.osso,r));for(let[e,t,n]of i){let r=a[e].p;new G().subVectors(a[t].p,r).cross(new G().subVectors(a[n].p,r)).dot(l)>=0?c.tri(u[e],u[t],u[n]):c.tri(u[e],u[n],u[t])}}}function Sp(e,t){let n=t.camisa,r=e.cor(`camisa`),i=[];for(let e=0;e<=8;e++){let t=.43+e/8*(.556-.43),r=[];for(let e=0;e<=3;e++){let i=-.0165+e/3*.033,a=vp(n,t,i),o=e===0||e===3?6e-4:.0019;r.push({p:n.pontoNormal(t,a,o,new G),u:i+.0165,v:t,osso:sp(t)})}i.push(r)}qf(e.c(`camisa`),i,!1,r,{centro:n.ponto(.5,Math.PI/2,-.05,new G)});for(let t of[.522,.478]){let i=Math.PI/2,a=n.normal(t,i,new G),o=n.pontoNormal(t,i,.0034,new G),s=new G(1,0,0),c=new G().crossVectors(a,s).normalize();ip(e.c(`camisa`),o,[s,a,c],[.0056,.0017,.0056],12,4,sp(t),r)}}function Cp(e,t){let n=t.camisa,r=$d.logo,i=r.largura/r.proporcao,a=r.altura-i/2,o=r.lateral-r.largura/2,s=[];for(let e=0;e<=4;e++){let t=a+e/4*i,c=[];for(let i=0;i<=16;i++){let a=vp(n,t,o+i/16*r.largura);c.push({p:n.pontoNormal(t,a,9e-4,new G),u:i/16,v:e/4,osso:sp(t)})}s.push(c)}qf(e.c(`logo`),s,!1,e.cor(`logo`),{centro:n.ponto(r.altura,Math.PI/2,-.08,new G)})}function wp(e,t,n){let r=new G;return(i,a)=>(_p(e.forma,i,a,r),Bf(i-e.sJunta,t)*(n+(1-n)*Math.max(0,r.dot(e.concavo))))}function Tp(e,t){let n=e.detalhe,r=t.braco,i=$d.faixaManga,a=($d.faixa.laranja*2+$d.faixa.cinza)/2,o=wp(r,.065,.25);Xf(e.e(`camisa`),r.forma,{volta:n.volta,passos:Qf(Zf(-.02,r.total-.028,n.passo),n.alta?[i-a,i+a]:[]),cor:e.cor(`camisa`),tampaIni:.05,dobra:(e,t)=>o(e,t)+Bf(e-.02,.05)*.25}),bp(e,r.forma,i,n.volta,.0012),n.alta&&Xf(e.e(`camisa`),r.forma,{volta:56,passos:Zf(r.total-$d.punho,r.total+.002,.009),cor:e.cor(`camisa`),desloc:.0024,relevo:(e,t)=>7e-4*Math.cos(t*28)*zf(r.total-$d.punho,r.total-$d.punho+.006,e)*(1-zf(r.total-.006,r.total,e))})}function Ep(e,t){let n=e.detalhe,r=t.perna,i=wp(r,.075,.2),a=new G(0,1,0),o=new G;Xf(e.e(`calca`),r.forma,{volta:n.volta,passos:Zf(-.03,r.total,n.passo),cor:e.cor(`calca`),tampaIni:.05,dobra:(e,t)=>(_p(r.forma,e,t,o),i(e,t)+Bf(e-.05,.06)*Math.max(0,o.dot(a))*.9+Bf(e-(r.total-.21),.04)*.55)})}function Dp(e,t){let n=e.detalhe;Xf(e.c(`pele`),t.pescoco,{volta:Math.max(10,Math.round(n.volta*.6)),passos:Zf(-.05,t.pescoco.sFim,.03),cor:e.cor(`pele`)})}function Op(e){let t=dp();yp(e,t),Tp(e,t),Ep(e,t),e.detalhe.alta&&(xp(e,t),Sp(e,t),Cp(e,t),Dp(e,t))}var kp=[.95,.5],Ap=Rf(`#1c1c1e`),jp=Rf(`#45484c`),Mp=Rf(`#202123`);function Np(e,t,n,r){return Math.min(t*r,(1-t)*r,(1-Math.abs(e))*(n/2))}function Pp(e,t,n){return n*(1-zf(t*.65,t*1.05,e))*zf(0,t*.25,e)}function Fp(e,t,n,r,i,a,o,s){let c=s.cor??e.cor(t),l=[],u=[],d=[],f=new G,p=0;for(let t=0;t<=o;t++){let n=t/o,m=[],h=[],g=[];for(let t=0;t<=a;t++){let o=t/a*2-1,{s:l,th:u,d}=i.onde(o,n),_=r.pontoNormal(l,u,d,new G),[v,y]=i.uv?i.uv(o,n):kp,b=i.osso(l);m.push({p:_,u:v,v:y,osso:b}),s.espuma&&h.push({p:r.pontoNormal(l,u,d-.0045,new G),u:kp[0],v:kp[1],osso:b,cor:e.detalhe.alta?Ap:c}),g.push(r.pontoNormal(l,u,s.afastamentoBorda??.003,new G)),f.add(r.ponto(l,u,-.03,new G)),p++}l.push(m),u.push(h),d.push(g)}if(f.divideScalar(p),qf(n,l,!1,c,{centro:f}),s.espuma&&qf(n,u,!1,c,{centro:f}),!s.borda)return;let m=[];for(let e=0;e<=a;e++)m.push([0,e,1,e]);for(let e=1;e<=o;e++)m.push([e,a,e,a-1]);for(let e=a-1;e>=0;e--)m.push([o,e,o-1,e]);for(let e=o-1;e>=1;e--)m.push([e,0,e,1]);let h=[[],[],[],[]],g=new G;for(let[e,t,n,r]of m){let i=l[e][t],a=d[e][t];g.subVectors(i.p,l[n][r].p).normalize(),[i.p.clone(),i.p.clone().lerp(a,.3).addScaledVector(g,.0016),i.p.clone().lerp(a,.7).addScaledVector(g,.0012),a.clone()].forEach((e,t)=>h[t].push({p:e,u:kp[0],v:kp[1],osso:i.osso}))}qf(n,h,!0,c,{centro:f,uFechamento:kp[0]})}function Ip(e,t,n,r,i,a,o,s=.0042){let c=n.normal(r,i,new G);op(t,n.pontoNormal(r,i,a,new G),c,s,.0024,e.detalhe.alta?14:6,o,e.detalhe.alta?jp:e.cor(`rigido`))}function Lp(e,t,n,r,i,a,o,s){let c=e=>s?s.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,s[0]):e,l=c(n),u=Math.max(c(n+r),l+.008),d=s?[l,...s.filter(e=>e>l+1e-6&&e<u-1e-6),u]:[n,n+r/2,n+r];if(Xf(e.e(`tiras`),t,{volta:e.detalhe.volta,passos:d,cor:e.cor(`tiras`),desloc:i,osso:o,tampaIni:.003,tampaFim:.003}),!e.detalhe.alta)return;let f=n+r/2,p=t.normal(f,a,new G),m=t.pontoNormal(f,a+.18,i+.0022,new G),h=t.caminho(f,{c:new G,t:new G,ex:new G,ey:new G}),g=new G().crossVectors(p,h.t).normalize();ap(e.e(`tiras`),m,[g,p,h.t.clone()],[.026,.0018,r*.46],12,4,o(f),Mp,4)}function Rp(e,t){let n=e.detalhe.alta,r=t.camisa,i=(e,t,n,r)=>zf(0,1,Math.min(t/n,(1-t)/n,(1-Math.abs(e))/r,1)),a=1.22;Fp(e,`colete`,e.c(`colete`),r,{onde(e,t){let n=Math.abs(e),r=.279+.03*n**1.6,o=r+t*(.506+.036*zf(.1,.5,n)-.012*zf(.75,1,n)-r),s=e*.2,c=t*.24,l=.017;l+=Pp(Np(e,t,.4,.24),.014,.0042),l+=.008*Math.exp(-((s/.018)**2))*zf(.1,.4,t),l+=.01*Math.exp(-(((Math.abs(s)-.085)/.05)**2+((c-.15)/.06)**2));let u=Math.abs(Math.abs(s)*.9-(c-.13));return c>.13&&c<.2&&Math.abs(s)<.07&&(l+=.0028*(1-zf(.004,.008,u))),l-=.0028*Math.exp(-(((c-.115)/.006)**2))*(1-zf(.1,.16,Math.abs(s))),l-=.006*(1-i(e,t,.05,.035)),{s:o,th:Math.PI/2+e*a,d:l}},uv:(e,t)=>[.1+(e+1)/2*.39,t],osso:sp},n?40:8,n?30:5,{espuma:n,borda:n}),Fp(e,`colete`,e.c(`colete`),r,{onde(e,t){let n=.305+.02*e*e,r=n+t*(.53+.008*(1-e*e)-n),a=.013+.005*Math.exp(-((e/.1)**2))+.004*Math.exp(-(((Math.abs(e)-.5)/.2)**2)-((t-.5)/.35)**2);return a+=Pp(Np(e,t,.33,.22),.013,.0038),a-=.005*(1-i(e,t,.06,.05)),{s:r,th:-Math.PI/2-e*1,d:a}},uv:(e,t)=>[.1+(e+1)/2*.39,t],osso:sp},n?30:6,n?20:4,{espuma:n,borda:n});let o=t.braco,s=new G(.55,.85,.05).normalize(),c=o.forma.anguloVoltadoPara(.03,s),l=Vf(J.peito,J.bracoE,.6),u=Vf(J.peito,J.bracoE,.9);for(let[t,r,a,s,d]of[[-.03,.08,1.35,l,.0135],[.062,.14,1.12,u,.0105]])Fp(e,`colete`,e.e(`colete`),o.forma,{onde(e,n){let o=t+n*(r-t),s=d+.006*Math.exp(-((e/.5)**2)-((n-.45)/.4)**2);return s+=Pp(Np(e,n,a*.12,r-t),.008,.0026),s-=.005*(1-i(e,n,.1,.08)),{s:o,th:c+e*a,d:s}},osso:()=>s},n?20:5,n?12:3,{espuma:!1,borda:n});if(!n)return;for(let t of[-1,1])Ip(e,e.e(`colete`),o.forma,.072,c+t*.85,.0175,u);Ip(e,e.e(`colete`),o.forma,.072,c,.0195,u),Xf(e.e(`coleteTiras`),r,{volta:14,passos:[.293,.311,.329],thIni:-Math.PI/2+1-.06,thFim:Math.PI/2-a+.06,cor:e.cor(`coleteTiras`),desloc:.0035});let d=.02,f=r.pontoNormal(.311,d,.0064,new G),p=r.normal(.311,d,new G),m=new G(0,1,0),h=new G().crossVectors(m,p).normalize();ap(e.e(`colete`),f,[h,p,m],[.019,.0034,.015],14,5,sp(.311),e.cor(`colete`),4),Ip(e,e.e(`colete`),r,.3,Math.PI/2-a+.08,.0175,sp(.3)),Ip(e,e.e(`colete`),r,.52,Math.PI/2-a*.55,.019,sp(.52))}function zp(e,t){let n=e.detalhe,r=n.alta,i=t.braco,a=i.sJunta,o=i.forma.anguloVoltadoPara(a,i.convexo),s=Zf(-.02,i.total-.028,n.passo),c=(e,t)=>s.reduce((n,r)=>(t<0?r<=e:r>=e)&&Math.abs(r-e)<Math.abs(n-e)?r:n,t<0?-1:9),l=(e,t)=>s.filter(n=>n>=c(e,-1)-1e-6&&n<=c(t,1)+1e-6),u=e=>i.forma.osso(e);if(Xf(e.e(`tiras`),i.forma,{volta:n.volta,passos:r?l(a-.085,a+.15):[a-.085,a+.15],cor:e.cor(`tiras`),desloc:.0055,tampaIni:.005,tampaFim:.005}),Fp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a-.065+t*.125,r=.012+.008*Math.exp(-((e/.55)**2)-((t-.42)/.3)**2);return r+=Pp(Np(e,t,.15,.125),.007,.0022),r-=.005*(1-zf(0,1,Math.min(t/.1,(1-t)/.1,(1-Math.abs(e))/.1,1))),{s:n,th:o+e*1.1,d:r}},uv:(e,t)=>[.755+(e+1)/2*.14,t*.5],osso:u},r?16:5,r?12:3,{espuma:r,borda:r,afastamentoBorda:.006}),Fp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a+.035+t*.105,r=.0095+.0028*Math.exp(-((e/.2)**2));return r+=Pp(Np(e,t,.11,.105),.006,.002),r-=.004*(1-zf(0,1,Math.min(t/.1,(1-t)/.1,(1-Math.abs(e))/.1,1))),{s:n,th:o+e*.92,d:r}},uv:(e,t)=>[.755+(e+1)/2*.14,.5+t*.5],osso:u},r?12:4,r?10:3,{espuma:r,borda:r,afastamentoBorda:.006}),!r)return;for(let t of[-1,1])Ip(e,e.e(`rigido`),i.forma,a+.045,o+t*.82,.0155,u(a+.045));let d=new G(1,0,0);for(let t of[a-.082,a+.122])Lp(e,i.forma,t,.022,.0085,i.forma.anguloVoltadoPara(t,d),u,s)}function Bp(e,t){let n=e.detalhe,r=n.alta,i=t.perna,a=i.sJunta,o=e=>e<a-.03?Vf(J.coxaE,J.canelaE,zf(a-.075,a-.03,e)):[J.canelaE,J.canelaE,0],s=e=>i.forma.anguloVoltadoPara(e,i.convexo),c=Zf(-.03,i.total,n.passo);if(r&&Fp(e,`tiras`,e.e(`tiras`),i.forma,{onde(e,t){let n=a-.095+t*.32,r=1.42-.3*zf(.35,.9,t),i=.0065+.0035*Math.exp(-((e/.7)**2));return i-=.004*(1-zf(0,1,Math.min(t/.05,(1-t)/.05,(1-Math.abs(e))/.06,1))),{s:n,th:s(n)+e*r,d:i}},osso:o},18,22,{espuma:!1,borda:!0,afastamentoBorda:.002,cor:e.cor(`tiras`)}),Fp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a-.075+t*.15,r=.0135+.0075*Math.exp(-((e/.65)**2)-((t-.5)/.32)**2);return r+=Pp(Np(e,t,.15,.15),.008,.0025),r-=.005*(1-zf(0,1,Math.min(t/.08,(1-t)/.08,(1-Math.abs(e))/.08,1))),{s:n,th:s(n)+e*1.15,d:r}},uv:(e,t)=>[.505+(e+1)/2*.24,t*.5],osso:o},r?18:5,r?16:4,{espuma:r,borda:r,afastamentoBorda:.008}),Fp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a+.05+t*.165,r=1.02-.12*t,i=.0105+.0036*Math.exp(-((e/.16)**2));return i+=Pp(Np(e,t,.13,.165),.007,.0022),i-=.0045*(1-zf(0,1,Math.min(t/.07,(1-t)/.07,(1-Math.abs(e))/.08,1))),{s:n,th:s(n)+e*r,d:i}},uv:(e,t)=>[.505+(e+1)/2*.24,.5+t*.5],osso:o},r?14:4,r?16:4,{espuma:r,borda:r,afastamentoBorda:.0065}),!r)return;for(let t of[-1,1])Ip(e,e.e(`rigido`),i.forma,a+.06,s(a+.06)+t*.92,.0165,o(a+.06));let l=new G(1,0,0),u=e=>i.forma.anguloVoltadoPara(e,l);Lp(e,i.forma,a-.128,.028,.0062,u(a-.11),o,c),Lp(e,i.forma,a+.115,.028,.0062,u(a+.13),o,c),Lp(e,i.forma,a+.19,.024,.0062,u(a+.2),o,c)}function Vp(e){let t=dp();Rp(e,t),zp(e,t),Bp(e,t)}var Hp=Math.PI/180;function Up(e,t){let n=e.detalhe,r=t.cabeca,i=[J.cabeca,J.cabeca,0],a=[J.viseira,J.viseira,0],o=Bd,s=new G(o.centro[0],o.centro[1],o.centro[2]),c=(e,t,n=new G)=>n.set(Math.cos(t)*Math.sin(e),Math.sin(t),Math.cos(t)*Math.cos(e)),l=(e,t)=>Vd(e,t)+o.queixeira*zf(.3,.92,Math.cos(e))*zf(-.2,-.7,Math.sin(t)),u=e=>o.borda*Hp,d=(e,t,n)=>c(e,t).multiplyScalar(l(e,t)+n).add(s),f=e=>fp(r,e.x,e.y,e.z),p=f(s),m=e=>e.clone().applyQuaternion(r.q),h=(e,t)=>[(e+Math.PI)/(Math.PI*2),(t+Math.PI/2)/Math.PI],g={phi:o.janela.phi*Hp,psiC:o.janela.psiCentro*Hp,psi:o.janela.psi*Hp},_=(e,t)=>(e/g.phi)**4+((t-g.psiC)/g.psi)**4,v=(e,t=1)=>{let n=Math.cos(e),r=Math.sin(e),i=(n**4+r**4)**-.25;return[i*n*g.phi*t,g.psiC+i*r*g.psi*t]},y=n.alta?88:16,b=n.alta?36:7,x=[],S=[];for(let e=0;e<=b;e++){let t=[],r=[],a=e/b;for(let e=0;e<y;e++){let o=-Math.PI+e/y*Math.PI*2,s=u(o)+a**.92*(90*Hp-u(o)),c=n.alta&&_(o,s)<1;if(c){let e=o/g.phi,t=(s-g.psiC)/g.psi,n=(e**4+t**4)**-.25;o=n*e*g.phi,s=g.psiC+n*t*g.psi}r.push(c);let[l,p]=h(o,s);t.push({p:f(d(o,s,0)),u:e===0?0:l,v:p,osso:i})}S.push(t),x.push(r)}if(qf(e.c(`casco`),S,!0,e.cor(`casco`),{centro:p,uFechamento:1,pular:(e,t)=>{let n=(t+1)%y;return x[e][t]&&x[e][n]&&x[e+1][t]&&x[e+1][n]}}),!n.alta){let t=[];for(let e=0;e<=2;e++){let n=[];for(let t=0;t<12;t++){let[r,a]=v(t/12*Math.PI*2,e===0?.02:e/2);n.push({p:f(d(r,a,.003)),u:0,v:0,osso:i})}t.push(n)}qf(e.c(`viseira`),t,!0,e.cor(`viseira`),{centro:p});return}let C=Rf(`#1d1d1e`),w=Rf(`#24190f`),T=e.cor(`borracha`),E=(e,t,n)=>-.16*l(e,t)-.012*(1-n*n),D=[];for(let e=0;e<=5;e++){let t=e===0?.02:e/5,n=[];for(let e=0;e<40;e++){let[r,a]=v(e/40*Math.PI*2,t*1.04),o=zf(.62,.95,t);n.push({p:f(d(r,a,E(r,a,t))),u:0,v:0,osso:i,cor:[w[0]+(C[0]-w[0])*o,w[1]+(C[1]-w[1])*o,w[2]+(C[2]-w[2])*o]})}D.push(n)}qf(e.c(`borracha`),D,!0,T,{centro:p});let O=[0,.5,1].map(e=>{let t=[];for(let n=0;n<40;n++){let[r,a]=v(n/40*Math.PI*2,1+.04*e);t.push({p:f(d(r,a,-.002+e*E(r,a,1))),u:0,v:0,osso:i,cor:C})}return t});qf(e.c(`borracha`),O,!0,T,{centro:f(d(0,g.psiC,-.06)),inverter:!0});let k=[];for(let e=0;e<48;e++){let[t,n]=v(e/48*Math.PI*2);k.push(f(d(t,n,.001)))}np(e.c(`borracha`),k,.0056,n.voltaFina,()=>i,T,!0);let A=[[13,-5e-4],[12,.0035],[10,.0068],[6.5,.0088],[3,.0082],[.8,.0052],[-.6,8e-4],[-1.2,-.0045],[-.8,-.009]].map(([e,t])=>{let n=[];for(let r=0;r<72;r++){let a=r/72*Math.PI*2;n.push({p:f(d(a,u(a)+e*Hp,t)),u:r/72*.95,v:e*.0026,osso:i})}return n});qf(e.c(`borracha`),A,!0,T,{centro:p,uFechamento:.95});let ee=[];for(let e=0;e<=4;e++){let t=[];for(let n=0;n<48;n++){let r=n/48*Math.PI*2,a=u(r)+e/4*26*Hp;t.push({p:f(d(r,a,-.012-e/4*.01)),u:0,v:0,osso:i,cor:C})}ee.push(t)}qf(e.c(`borracha`),ee,!0,T,{centro:p,inverter:!0});let j=(o.pivo.phi-1)*Hp,M=e=>(32-26*zf(30,o.pivo.phi,Math.abs(e)/Hp))*Hp,N=e=>(-34+26*zf(28,o.pivo.phi,Math.abs(e)/Hp)-2.6*Math.exp(-((e/(7*Hp))**2)))*Hp,P=[];for(let e=0;e<=8;e++){let t=[];for(let n=0;n<=44;n++){let r=-j+n/44*2*j,i=N(r)+e/8*(M(r)-N(r));t.push({p:f(d(r,i,.0058)),u:n/44,v:e/8,osso:a})}P.push(t)}qf(e.c(`viseira`),P,!1,[1,1,1],{centro:p});let F=[[-2.6,.0062],[-2.2,.0098],[0,.0112],[.5,.0066]].map(([e,t])=>{let n=e===-2.6?-8.6:e===-2.2?-8.1:e,r=[];for(let e=0;e<=44;e++){let i=-j+2*Hp+e/44*2*(j-2*Hp),o=1+.4*(1-zf(.25,.9,Math.abs(i)/j)),s=M(i)+(n<0?n*o:n)*Hp,c=f(d(i,s,t));r.push({p:c,u:e/44*.42,v:(n+8.6)*.0026,osso:a})}return r});qf(e.c(`borracha`),F,!1,T,{centro:p});let te=(t,n,r,i,a,o,s)=>{let l=m(c(t,n));op(e.c(`rigido`),f(d(t,n,o)),l,r,i,24,s,a)};for(let t of[1,-1])te(t*o.pivo.phi*Hp,o.pivo.psi*Hp,.0195,.0042,e.cor(`rigido`),.0095,a),te(t*o.pivo.phi*Hp,o.pivo.psi*Hp,.005,.0018,Rf(`#3c3f43`),.0125,a),te(t*o.botao.phi*Hp,o.botao.psi*Hp,.0068,.0042,Rf(`#d0201c`),.0012,i)}function Wp(e,t){let n=e.detalhe,r=t.pe,i=[J.peE,J.peE,0],a=new G(1,0,0).applyQuaternion(r.q),o=new G(0,1,0).applyQuaternion(r.q),s=new G(0,0,1).applyQuaternion(r.q),c=-.077,l=[[-.075,.02],[-.06,.045],[-.03,.056],[0,.056],[.04,.042],[.09,.014],[.14,-.006],[.185,-.02],[.215,-.031],[.235,-.041]],u=[.027,.036,.04,.041,.044,.049,.051,.047,.04,.031],d=l.map(([e,t],n)=>{let r=(t-c)/2;return[e,u[n],r,r,2.5]}),f=e=>{let t=0;for(;t<l.length-2&&l[t+1][0]<e;)t++;let n=Math.min(1,Math.max(0,(e-l[t][0])/(l[t+1][0]-l[t][0])));return(l[t][1]+(l[t+1][1]-l[t][1])*n+c)/2},p=e=>(t,n)=>(fp(r,0,t,e(t),n.c),n.t.copy(o),n.ex.copy(a),n.ey.copy(s),n),m=new Yf(p(f),tp(d),()=>i,-.075,.235);Xf(e.e(`coturno`),m,{volta:n.alta?20:8,passos:Zf(-.075,.235,n.alta?.016:.08),cor:e.cor(`coturno`),tampaIni:.006,tampaFim:.01});let h=e=>zf(-.005,.02,e)*(1-zf(.06,.085,e)),g=new Yf(p(e=>-.0915+.0035*h(e)),e=>{let t=m.secao(Math.min(.235,Math.max(-.075,e))),n=.0145-.0035*h(e);return{rx:t.rx+.0045,ryP:n,ryN:n,e:5}},()=>i,-.08,.24);Xf(e.e(`borracha`),g,{volta:n.alta?20:8,passos:Zf(-.078,.238,n.alta?.016:.1),cor:e.cor(`borracha`),tampaIni:.004,tampaFim:.006});let _=t.canela,v=new G(0,-1,0).applyQuaternion(_.q),y=new G(1,0,0).applyQuaternion(_.q),b=r.p,x=new Yf((e,t)=>(t.c.copy(b).addScaledVector(v,e),t.t.copy(v),t.ex.copy(y).addScaledVector(v,-y.dot(v)).normalize(),t.ey.crossVectors(t.ex,t.t).normalize(),t),tp([[-.03,.041,.05,.05,2.2],[.02,.042,.049,.053,2.2],[.08,.043,.047,.055,2.2],[.14,.047,.05,.057,2.2],[.19,.051,.054,.06,2.2],[.205,.052,.055,.061,2.2]]),e=>e<.08?Vf(J.peE,J.canelaE,zf(-.01,.08,e)):[J.canelaE,J.canelaE,0],-.03,.205);if(Xf(e.e(`coturno`),x,{volta:n.alta?24:8,passos:Zf(-.03,.205,n.alta?.02:.12),cor:e.cor(`coturno`)}),!n.alta)return;let S=[];for(let e=0;e<28;e++)S.push(x.ponto(.2,e/28*Math.PI*2,.0022,new G));np(e.e(`coturno`),S,.0062,n.voltaFina,()=>[J.canelaE,J.canelaE,0],e.cor(`coturno`),!0);let C=[],w=Math.PI/2;for(let e of[.085,.055,.025]){let t=.36;C.push({l:m.pontoNormal(e,w-t,.0018,new G),r:m.pontoNormal(e,w+t,.0018,new G),nl:m.normal(e,w-t,new G),nr:m.normal(e,w+t,new G),osso:i})}for(let e of[.02,.055,.09,.125,.16,.19]){let t=.34;C.push({l:x.pontoNormal(e,w-t,.002,new G),r:x.pontoNormal(e,w+t,.002,new G),nl:x.normal(e,w-t,new G),nr:x.normal(e,w+t,new G),osso:x.osso(e)})}let T=(t,n,r,i,a)=>{let o=t.clone().add(n).multiplyScalar(.5).addScaledVector(r.clone().add(i).normalize(),.0028);np(e.e(`tiras`),[t,o,n],.0021,5,()=>a,e.cor(`tiras`))},E=(t,n,r)=>{let i=Math.abs(n.dot(o))<.8?o:s,a=new G().crossVectors(n,i).normalize(),c=new G().crossVectors(a,n).normalize();ip(e.e(`rigido`),t.clone().addScaledVector(n,-6e-4),[a,n,c],[.0042,.0014,.0042],6,2,r,e.cor(`rigido`))};T(C[0].l,C[0].r,C[0].nl,C[0].nr,C[0].osso);for(let e=0;e<C.length;e++){let t=C[e];if(E(t.l,t.nl,t.osso),E(t.r,t.nr,t.osso),e+1<C.length){let n=C[e+1];T(t.l,n.r,t.nl,n.nr,t.osso),T(t.r,n.l,t.nr,n.nl,t.osso)}}}function Gp(e,t){let n=e.detalhe,r=t.mao,i=[J.maoE,J.maoE,0],a=new G(1,0,0).applyQuaternion(r.q),o=new G(0,1,0).applyQuaternion(r.q),s=new G(0,0,1).applyQuaternion(r.q),c=e=>.003*zf(-.01,.04,e),l=new Yf((e,t)=>(fp(r,0,e,c(e),t.c),t.t.copy(o),t.ex.copy(a),t.ey.copy(s),t),tp([[-.035,.032,.026,.026,2.2],[-.012,.03,.023,.022,2.2],[.015,.037,.019,.017,2.4],[.045,.042,.017,.015,2.6],[.07,.043,.016,.0145,2.6],[.08,.041,.015,.014,2.6]]),e=>e<0?Vf(J.antebracoE,J.maoE,zf(-.04,-.005,e)):i,-.035,.08);Xf(e.e(`mao`),l,{volta:n.alta?18:8,passos:Zf(-.035,.08,n.alta?.013:.06),cor:e.cor(`mao`),tampaFim:.008});let u=(e,t,n)=>fp(r,e,t,n);if(!n.alta){ip(e.e(`mao`),u(0,.07,-.03),[a,s,o],[.042,.03,.026],8,4,i,e.cor(`mao`));return}let d=.0305,f=(e,t)=>u(e,.065+d*Math.sin(t*Hp),-.03+d*Math.cos(t*Hp)),p=Rf(`#2a2a2c`),m=[{x:.027,r:.0093,falanges:[.042,.025,.019]},{x:.009,r:.0097,falanges:[.046,.028,.02]},{x:-.0095,r:.0092,falanges:[.044,.026,.019]},{x:-.027,r:.0082,falanges:[.034,.02,.017]}];for(let t of m){let n=[],r=10;n.push({p:f(t.x,r),ang:r});for(let e of t.falanges)r+=e/d*(180/Math.PI),n.push({p:f(t.x*(1-.04*n.length),r),ang:r});let c=[u(t.x,.058,-.002)],l=[t.r];for(let e=0;e<n.length-1;e++){let r=n[e].p,i=n[e+1].p,a=1-.06*e;for(let e of[0,.25,.5,.75])c.push(r.clone().lerp(i,e)),l.push(t.r*a*(e===0?1.07:e===.5?.97:1))}c.push(n[n.length-1].p.clone()),l.push(t.r*.86),rp(e.e(`mao`),c,l,9,()=>i,e.cor(`mao`)),ip(e.e(`mao`),c[c.length-1],[a,o,s],[t.r*.86,t.r*.86,t.r*.86],9,4,i,e.cor(`mao`));for(let r=0;r<2;r++){let a=n[r].p,o=n[r+1].p,s=a.clone().lerp(o,.5),c=new G().subVectors(o,a).normalize(),l=u(t.x,.065,-.03),d=s.clone().sub(l);d.addScaledVector(c,-d.dot(c)).normalize();let f=new G().crossVectors(c,d).normalize(),m=a.distanceTo(o);ap(e.e(`rigido`),s.clone().addScaledVector(d,t.r*.92),[f,d,c],[t.r*.62,.0022,m*.32],10,4,i,p,3)}}let h=[u(.034,.008,-.004),u(.041,.03,-.024),u(.044,.048,-.056),u(.034,.068,-.059),u(.022,.08,-.055)];rp(e.e(`mao`),h,[.0112,.0108,.0104,.0098,.0092],9,()=>i,e.cor(`mao`)),ip(e.e(`mao`),h[h.length-1],[a,o,s],[.0092,.0092,.0092],9,4,i,e.cor(`mao`)),ap(e.e(`rigido`),u(0,.064,.0172),[a,s,o],[.037,.0032,.0075],16,5,i,p,3);for(let t of m)ap(e.e(`rigido`),u(t.x,.071,.0145),[a,s,o],[.0072,.0042,.0075],10,5,i,p,2.6);ap(e.e(`mao`),u(0,.032,.0185),[a,s,o],[.03,.0028,.018],14,5,i,e.cor(`mao`),3),ap(e.e(`mao`),u(0,.007,.0232),[a,s,o],[.03,.0026,.0085],12,4,i,e.cor(`mao`),4),ap(e.e(`rigido`),u(.032,.007,.019),[s,a,o],[.0035,.0055,.0075],8,4,i,p,3)}function Kp(e){let t=dp();Up(e,t),Wp(e,t),Gp(e,t),Vp(e)}var qp={camisa:`tecido`,calca:`tecido`,faixaLaranja:`tecido`,faixaRefletiva:`tecido`,logo:null,pele:null,mao:`mao`,coturno:`rigido`,borracha:`rigido`,casco:`casco`,rigido:`rigido`,viseira:`rigido`,tiras:`rigido`,colete:`colete`,coleteTiras:null,tecido:`tecido`},Jp=[`camisa`,`calca`,`tecido`,`faixaLaranja`,`faixaRefletiva`,`logo`,`pele`,`mao`,`coturno`,`borracha`,`casco`,`rigido`,`colete`,`tiras`,`coleteTiras`,`viseira`];function Yp(e){let t=new mp(pp[e]);Op(t),Kp(t);let n=new Map,r=t=>{let r=e===`alta`?t:qp[t];if(!r)return null;let i=n.get(r);return i||n.set(r,i=new Hf),i},i=[];for(let[e,n]of t.centro)i.push({papel:e,peca:n});for(let[e,n]of t.esquerda)i.push({papel:e,peca:n}),i.push({papel:e,peca:n.espelhada()});e===`alta`&&tm(i);for(let e of i)r(e.papel)?.anexar(e.peca);let a=new Map,o=0,s=0;for(let e of Jp){let t=n.get(e);if(!t||t.triangulos===0)continue;let r=t.geometria();r.name=`condutor:${e}`,a.set(e,r),o+=t.triangulos,(e===`colete`||e===`coleteTiras`)&&(s+=t.triangulos)}return{qualidade:e,porPapel:a,triangulos:o,triangulosColete:s}}var Xp=new Map;function Zp(e){let t=Xp.get(e);return t||(t={geo:Yp(e),usos:0},Xp.set(e,t)),t.usos++,t.geo}function Qp(e){let t=Xp.get(e);if(t&&(t.usos--,t.usos<=0)){for(let e of t.geo.porPapel.values())e.dispose();Xp.delete(e)}}var $p=new Set([`camisa`,`calca`,`faixaLaranja`,`faixaRefletiva`,`logo`,`pele`,`mao`,`coturno`,`tiras`,`coleteTiras`]),em=new Set([`faixaLaranja`,`faixaRefletiva`,`logo`,`viseira`]);function tm(e){let t=.03,n=.04,r=new Map,i=(e,n,r)=>`${Math.floor(e/t)},${Math.floor(n/t)},${Math.floor(r/t)}`;e.forEach((e,t)=>{if(em.has(e.papel))return;let n=e.peca.pos;for(let e=0;e<n.length;e+=3){let a=i(n[e],n[e+1],n[e+2]),o=r.get(a);o||r.set(a,o=[]),o.push({g:t,x:n[e],y:n[e+1],z:n[e+2]})}}),e.forEach((e,i)=>{if(!$p.has(e.papel))return;let{pos:a,cor:o}=e.peca;for(let e=0;e<a.length;e+=3){let s=a[e],c=a[e+1],l=a[e+2],u=Math.floor(s/t),d=Math.floor(c/t),f=Math.floor(l/t),p=n*n;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let a=r.get(`${u+e},${d+t},${f+n}`);if(a)for(let e of a){if(e.g===i)continue;let t=(e.x-s)**2+(e.y-c)**2+(e.z-l)**2;t<p&&(p=t)}}let m=Math.min(1,Math.max(0,(Math.sqrt(p)-.003)/.037)),h=.45+.55*m*m*(3-2*m);o[e]*=h,o[e+1]*=h,o[e+2]*=h}})}function nm(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function rm(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function im(e,t,n,r,i=!0){let a=new de(e,t,n,xt,Ht);return a.wrapS=a.wrapT=i?ye:Te,a.magFilter=rt,a.minFilter=Be,a.generateMipmaps=!0,a.anisotropy=8,r&&(a.colorSpace=C),a.needsUpdate=!0,a}function am(e,t,n,r,i=!0){let a=new Uint8Array(t*n*4),o=(r,a)=>i?e[(a+n)%n*t+(r+t)%t]:e[Math.min(n-1,Math.max(0,a))*t+Math.min(t-1,Math.max(0,r))];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=-(o(n+1,e)-o(n-1,e))*r,s=-(o(n,e+1)-o(n,e-1))*r,c=Math.hypot(i,s,1),l=(e*t+n)*4;a[l]=(i/c*.5+.5)*255,a[l+1]=(s/c*.5+.5)*255,a[l+2]=(1/c*.5+.5)*255,a[l+3]=255}return a}function om(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.floor(t/16),i=n+r%2*8,a=i%16/16-.5,o=t%16/16-.5,s=1-rm(.28,.48,Math.abs(a)*1.1+Math.abs(o)*.9);s+=.18*Math.abs(Math.sin(i/16*Math.PI*4+Math.abs(o)*3)),e[t*128+n]=s}return im(am(e,128,128,2.2),128,128,!1)}function sm(){let e=nm(9198),t=new Float32Array(65536);for(let n=0;n<5200;n++){let n=Math.floor(e()*256),r=Math.floor(e()*256),i=3+Math.floor(e()*10),a=(e()<.5?-1:1)*(8+e()*22);for(let e=0;e<i;e++){let o=Math.sin(e/i*Math.PI);t[r*256+(n+e)%256]+=a*o}}let n=new Uint8Array(262144);for(let r=0;r<65536;r++){let i=152+t[r]+(e()-.5)*9;n[r*4]=Math.max(0,Math.min(255,i-1)),n[r*4+1]=Math.max(0,Math.min(255,i)),n[r*4+2]=Math.max(0,Math.min(255,i+2)),n[r*4+3]=255}return im(n,256,256,!0)}function cm(){let e=nm(42),t=new Float32Array(4096);for(let n=0;n<64;n++)for(let r=0;r<64;r++)t[n*64+r]=.5+.5*Math.sin((r+n)/8*Math.PI*2)+(e()-.5)*.25;return im(am(t,64,64,1.4),64,64,!1)}function lm(){let e=nm(7),t=[];for(let n=0;n<220;n++)t.push([e()*128,e()*128]);let n=new Float32Array(16384);for(let r=0;r<128;r++)for(let i=0;i<128;i++){let a=1e9,o=1e9;for(let[e,n]of t){let t=Math.abs(i-e),s=Math.abs(r-n);t>64&&(t=128-t),s>64&&(s=128-s);let c=t*t+s*s;c<a?(o=a,a=c):c<o&&(o=c)}n[r*128+i]=rm(0,3.2,Math.sqrt(o)-Math.sqrt(a))+(e()-.5)*.15}return im(am(n,128,128,1.1),128,128,!1)}function um(){let e=new Float32Array(4096);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.abs(Math.sin(n/4*Math.PI)),i=Math.abs(Math.sin(t/4*Math.PI)),a=(Math.floor(n/4)+Math.floor(t/4))%2==0;e[t*64+n]=a?r*.8+.2:i*.8+.2}return im(am(e,64,64,1.6),64,64,!1)}function dm(){let e=nm(58),t=new Float32Array(4096),n=58*Math.PI/180;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=i*Math.cos(n)+r*Math.sin(n);t[r*64+i]=Math.abs(Math.sin(a/3.2*Math.PI))**.6+(e()-.5)*.12}return im(am(t,64,64,1.8),64,64,!1)}function fm(){let e=nm(15292),t=new Uint8Array(16384);for(let n=0;n<4096;n++){let r=175+e()*80;t[n*4]=t[n*4+1]=t[n*4+2]=r,t[n*4+3]=255}for(let n=0;n<420;n++){let n=Math.floor(e()*64),r=(Math.floor(e()*64)*64+n)*4;t[r]=t[r+1]=t[r+2]=60+e()*40}return im(t,64,64,!1)}function pm(){let e=new Float32Array(16384),t=Math.PI*2;for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=r/128,a=n/128,o=Math.sin(t*(3*a+.22*Math.sin(t*(i+.3*Math.sin(t*a))))),s=Math.sin(t*(5*a+.35*Math.sin(t*2*i)+.1)),c=Math.sin(t*(2*i+.5*Math.sin(t*2*a)));e[n*128+r]=(.5+.5*o)**1.6*.75+(.5+.5*s)**2*.35+c*.08}return im(am(e,128,128,7),128,128,!1)}function mm(e,t,n,r,i,a,o){let s=Math.cos(o),c=Math.sin(o),l=(e-n)*s+(t-r)*c,u=-(e-n)*c+(t-r)*s,d=Math.max(0,Math.abs(l)-(i-a)/2);return Math.hypot(d,u)-a/2}function hm(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.sqrt(3)/2;return Math.max(r*a+i*.5,i)-n*a}function gm(e,t,n,r){let i=Math.sqrt(3)/2*n,a=Math.round(t/i),o=1;for(let s of[a-1,a,a+1]){let a=(s%2+2)%2*(n/2),c=Math.round((e-a)/n);for(let l of[c-1,c,c+1])o=Math.min(o,hm(e-(l*n+a),t-s*i,r))}return o}function _m(e,t){if(e>=.1&&e<.495){let n=((e-.1)/.39*2-1)*.2,r=t*.24,i=Math.abs(n),a=1;i>.026&&i<.13-.25*Math.max(0,r-.1)&&r>.024&&r<.142&&(a=Math.min(a,gm(i,r,.0078,.0026)));for(let e=0;e<3;e++)a=Math.min(a,mm(i,r,.112+e*.021,.152+e*.012,.03,.0068,1.05));return a=Math.min(a,mm(i,r,.032,.17,.04,.006,Math.PI/2-.25)),a}if(e>=.5&&e<.75){let n=(e-.505)/.24*2-1;if(t<.5){let e=n*.075,r=t*.3;return Math.abs(n)>.72||r<.022||r>.128?1:gm(e,r,.0135,.0047)}let r=n*.065,i=(t-.5)*.33,a=1;for(let e of[-.03,.03])for(let t=0;t<4;t++)a=Math.min(a,mm(r,i,e,.03+t*.03,.02,.0058,Math.PI/2));return a}if(e>=.75&&e<.9){let n=(e-.755)/.14*2-1,r=n*.075;if(Math.abs(n)>.7)return 1;let i=.0165;if(t<.5){let e=t*.25;if(e<.02||e>.105)return 1;let n=Math.round(r/i),a=Math.abs(n)%2*i*.5,o=Math.round((e-a)/i);return Math.hypot(r-n*i,e-o*i-a)-.0034}let a=(t-.5)*.21;if(a<.02||a>.085||Math.abs(r)<.012)return 1;let o=Math.round(r/i),s=Math.round(a/i);return Math.hypot(r-o*i,a-s*i)-.003}return 1}var vm=[{x0:180,y0:92,x1:410,y1:172,w:32,curva:12},{x0:210,y0:140,x1:412,y1:228,w:32,curva:8},{x0:250,y0:270,x1:412,y1:240,w:30,curva:-14},{x0:215,y0:104,x1:362,y1:112,w:14,curva:-4}],ym=[{x0:168,y0:78,x1:400,y1:150,w:26,curva:14},{x0:198,y0:125,x1:410,y1:205,w:30,curva:10},{x0:262,y0:286,x1:408,y1:262,w:30,curva:-16},{x0:160,y0:62,x1:330,y1:62,w:16,curva:-6},{x0:232,y0:160,x1:300,y1:150,w:14,curva:-4}],bm=[{x0:188,y0:100,x1:305,y1:98,w:12,curva:-5},{x0:298,y0:82,x1:352,y1:100,w:9,curva:-3},{x0:338,y0:122,x1:378,y1:130,w:6,curva:0},{x0:378,y0:164,x1:404,y1:178,w:6,curva:0},{x0:380,y0:236,x1:406,y1:250,w:6,curva:0}],xm=[{cx:318,cy:194,meioComp:30,meioLarg:16,angGraus:-10},{cx:318,cy:252,meioComp:18,meioLarg:7,angGraus:-6},{cx:210,cy:163,meioComp:22,meioLarg:8,angGraus:-4}];function Sm(e){let t=(e.x0+e.x1)/2,n=(e.y0+e.y1)/2,r=e.x1-e.x0,i=e.y1-e.y0,a=Math.hypot(r,i)||1,o=t+-i/a*e.curva*2,s=n+r/a*e.curva*2,c=[];for(let t=0;t<=20;t++){let n=t/20,r=(1-n)*(1-n),i=2*(1-n)*n,a=n*n;c.push([r*e.x0+i*o+a*e.x1,r*e.y0+i*s+a*e.y1])}let l=c.map(e=>e[0]),u=c.map(e=>e[1]),d=e.w/2+2;return{pts:c,w:e.w,caixa:[Math.min(...l)-d,Math.min(...u)-d,Math.max(...l)+d,Math.max(...u)+d]}}function Cm(e,t,n){let[r,i,a,o]=n.caixa;if(e<r||e>a||t<i||t>o)return 0;let s=1e9,c=0,l=n.pts.length-1;for(let r=0;r<l;r++){let[i,a]=n.pts[r],[o,u]=n.pts[r+1],d=o-i,f=u-a,p=Math.max(0,Math.min(1,((e-i)*d+(t-a)*f)/(d*d+f*f||1))),m=Math.hypot(e-i-d*p,t-a-f*p);m<s&&(s=m,c=(r+p)/l)}let u=n.w/2*(1-c)**.75;return 1-rm(u-.7,u+.7,s)}function wm(e,t,n){let r=n.angGraus*Math.PI/180,i=(e-n.cx)*Math.cos(r)+(t-n.cy)*Math.sin(r),a=-(e-n.cx)*Math.sin(r)+(t-n.cy)*Math.cos(r),o=Math.max(0,Math.abs(i)-(n.meioComp-n.meioLarg)),s=n.meioLarg*(i<0?1:1-.25*Math.min(1,i/n.meioComp));return 1-rm(s-.7,s+.7,Math.hypot(o,a))}var Tm=vm.map(Sm),Em=ym.map(Sm),Dm=bm.map(Sm);function Om(e,t){let n=Math.PI/180,r=Math.sin(t*n),i=Math.cos(t*n)*Math.cos(e*n),a=Vd(e*n,t*n),o=Bd.foto;return[o.cx-a*i/o.mPorPx,o.cy-a*r/o.mPorPx]}var km={grafite:[62,64,68],prata:[150,153,158],vermelho:[200,26,26],gota:[214,215,212]},Am=[0,0,0,0];function jm(e,t){let[n,r]=Om(e,t),i=0,a=0,o=0,s=0,c=(e,t)=>{t<=0||(i+=(e[0]-i)*t,a+=(e[1]-a)*t,o+=(e[2]-o)*t,s+=(1-s)*t)};if(n>150&&r>40&&r<305){for(let e of Tm)c(km.grafite,Cm(n,r,e));for(let e of Em)c(km.prata,Cm(n,r,e));for(let e of Dm)c(km.vermelho,Cm(n,r,e));for(let e of xm)c(km.gota,wm(n,r,e))}return Am[0]=i,Am[1]=a,Am[2]=o,Am[3]=s*255,Am}function Mm(){let e=1024,t=new Uint8Array(e*512*4);for(let n=0;n<512;n++){let r=(n+.5)/512*180-90;if(!(r<-72))for(let i=e/2;i<e;i++){let a=jm((i+.5)/e*360-180,r);if(a[3]<=0)continue;let o=1023-i;for(let r of[i,o]){let i=(n*e+r)*4;t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3]}}}let n=im(t,e,512,!0,!1);return n.wrapS=ye,n}function Nm(){let e=1024,t=new Uint8Array(e*512*4);for(let n=0;n<512;n++)for(let r=0;r<e;r++){let i=_m((r+.5)/e,(n+.5)/512),a=Math.round(rm(-6e-4,6e-4,i)*255),o=(n*e+r)*4;t[o]=t[o+1]=t[o+2]=a,t[o+3]=255}return im(t,e,512,!1,!1)}var Pm={piquet:om,mescla:sm,sarja:cm,couro:lm,trama:um,bordado:dm,contas:fm,dobras:pm,furacao:Nm,grafismo:Mm},Fm=new Map;function Im(e){let t=Fm.get(e);t||(t=Pm[e](),Fm.set(e,t));let n=t.clone();return n.needsUpdate=!0,n}function Lm(e){if(typeof document>`u`)return null;let t=Math.max(8,Math.round(512*e.height/e.width)),n=document.createElement(`canvas`);n.width=512,n.height=t;let r=null;try{r=n.getContext(`2d`)}catch{r=null}if(!r)return null;r.drawImage(e,0,0,512,t);let i=r.getImageData(0,0,512,t).data,a=new Float32Array(512*t);for(let e=0;e<t;e++)for(let n=0;n<512;n++)a[(t-1-e)*512+n]=i[(e*512+n)*4+3]/255;let o=(e,n)=>{let r=new Float32Array(512*t),i=new Float32Array(512*t);for(let i=0;i<t;i++)for(let t=0;t<512;t++){let a=0;for(let r=-n;r<=n;r++)a+=e[i*512+Math.min(511,Math.max(0,t+r))];r[i*512+t]=a/(2*n+1)}for(let e=0;e<t;e++)for(let a=0;a<512;a++){let o=0;for(let i=-n;i<=n;i++)o+=r[Math.min(t-1,Math.max(0,e+i))*512+a];i[e*512+a]=o/(2*n+1)}return i},s=o(o(a,2),2),c=new Float32Array(512*t),l=58*Math.PI/180;for(let e=0;e<t;e++)for(let t=0;t<512;t++){let n=t*Math.cos(l)+e*Math.sin(l),r=Math.abs(Math.sin(n/2.6*Math.PI))**.7*.22;c[e*512+t]=Math.sqrt(s[e*512+t])+r*a[e*512+t]}return im(am(c,512,t,2.4,!1),512,t,!1,!1)}var Rm=``+new URL(`logo-locks-preto-SrD-3Wbw.png`,import.meta.url).href,zm={piquet:.012,mescla:.06,sarja:.009,couro:.03,trama:.006,bordado:.004,contas:.008};function Bm(e,t,n){e.onBeforeCompile=e=>{e.uniforms.mapaDobras={value:t},e.uniforms.forcaDobras={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
#endif`)},e.customProgramCacheKey=()=>`condutorDobras`}function Vm(e){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#ifdef USE_MAP
  vec4 grafismo = texture2D( map, vMapUv );
  diffuseColor.rgb = mix( diffuseColor.rgb, grafismo.rgb, grafismo.a );
#endif`)},e.customProgramCacheKey=()=>`condutorCascoGrafismo`}function Hm(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float raspao = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 );
diffuseColor.a = mix( diffuseColor.a, 0.85, raspao );
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`condutorViseira`,e}function Um(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.freqGrao={value:t},a.uniforms.forcaGrao={value:n},a.uniforms.variaGrao={value:r},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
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
}`)},e.customProgramCacheKey=()=>`${a}|grao`}function Wm(e,t){return e.repeat.set(1/t,1/t),e}function Gm(e){let t=[],n=!0,r=(e,n)=>{let r=Im(e);return n&&Wm(r,n),t.push(r),r},i=new Map,a=[],o=(e,t)=>(e.name=`condutor:${t}`,a.push(e),e),s,c;if(e===`alta`){let e=r(`dobras`),a=o(new I({color:`#d2d2d2`,vertexColors:!0,map:r(`mescla`,zm.mescla),normalMap:r(`piquet`,zm.piquet),normalScale:new Gt(.6,.6),roughness:.88,sheen:.22,sheenRoughness:.6,sheenColor:new h(`#7c7c7c`)}),`camisa`);Bm(a,e,.6);let l=o(new I({color:ef.marinho,vertexColors:!0,normalMap:r(`sarja`,zm.sarja),normalScale:new Gt(.45,.45),roughness:.82,sheen:.45,sheenRoughness:.6,sheenColor:new h(`#5a6a8c`)}),`calca`);Bm(l,e,.9);let u=r(`trama`,zm.trama);i.set(`camisa`,a),i.set(`calca`,l),i.set(`faixaLaranja`,o(new I({color:ef.laranja,vertexColors:!0,roughness:.72,normalMap:u,normalScale:new Gt(.25,.25),emissive:`#ff5a00`,emissiveIntensity:.09,sheen:.3,sheenColor:new h(`#ffb070`)}),`faixaLaranja`)),i.set(`faixaRefletiva`,o(new I({color:ef.refletivo,vertexColors:!0,metalness:.6,roughness:.34,roughnessMap:r(`contas`,zm.contas),clearcoat:.35,clearcoatRoughness:.25,envMapIntensity:1.25}),`faixaRefletiva`));let d=o(new I({color:ef.logo,roughness:.48,sheen:.5,sheenRoughness:.4,sheenColor:new h(`#555555`),alphaTest:.45,normalMap:r(`bordado`,zm.bordado),normalScale:new Gt(.6,.6),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),`logo`);Km(d,()=>n,e=>t.push(e)),i.set(`logo`,d),c=o(new I({color:ef.pele,vertexColors:!0,roughness:.55,sheen:.25,sheenColor:new h(`#f0c0a0`)}),`pele`),i.set(`pele`,c),s=o(new I({color:ef.luva,vertexColors:!0,roughness:.62,normalMap:u,normalScale:new Gt(.3,.3),sheen:.4,sheenColor:new h(`#3a3a3a`)}),`luva`),i.set(`coturno`,o(new I({color:ef.couro,vertexColors:!0,roughness:.46,normalMap:r(`couro`,zm.couro),normalScale:new Gt(.5,.5),clearcoat:.3,clearcoatRoughness:.42}),`coturno`)),i.set(`borracha`,o(new z({color:`#ffffff`,vertexColors:!0,roughness:.88,metalness:0,normalMap:r(`couro`,.012),normalScale:new Gt(.6,.6)}),`borracha`));let f=o(new I({color:`#ffffff`,vertexColors:!0,roughness:.4,metalness:0,clearcoat:.35,clearcoatRoughness:.3,alphaMap:r(`furacao`),alphaTest:.5}),`rigido`);Um(f,900,4e-5,.12),i.set(`rigido`,f),i.set(`colete`,f),i.set(`viseira`,o(Hm(new I({color:`#f4f7fa`,roughness:.02,metalness:0,transparent:!0,opacity:.16,clearcoat:1,clearcoatRoughness:.01,specularIntensity:1,envMapIntensity:1.6,depthWrite:!1})),`viseira`));let p=o(new z({color:ef.tira,vertexColors:!0,roughness:.86,metalness:0,normalMap:u,normalScale:new Gt(.5,.5)}),`tiras`);i.set(`tiras`,p),i.set(`coleteTiras`,p)}else{i.set(`tecido`,o(new z({vertexColors:!0,roughness:.85,metalness:0}),`tecido`));let e=o(new z({vertexColors:!0,roughness:.45,metalness:0}),`rigido`);i.set(`rigido`,e),i.set(`colete`,e),s=o(new z({color:ef.luva,roughness:.65}),`luva`),c=o(new z({color:ef.pele,roughness:.6}),`pele`)}let l=o(new z({color:`#a3a9b0`,roughness:.7,metalness:0,transparent:!0,opacity:.42,depthWrite:!1}),`fantasma`),u=o(new pt({colorWrite:!1}),`profundidade`),d=null,f=new Map;return{kit:{qualidade:e,porPapel:i,luva:s,pele:c,fantasma:l,profundidade:u,casco(t,n=!0){let i=new h(t).getHexString()+(n?`:g`:``),a=f.get(i);if(!a){let o=`#${new h(t).getHexString()}`,s;if(e===`alta`){let e=new I({color:o,roughness:.56,metalness:0,clearcoat:.22,clearcoatRoughness:.5});n&&(d??=r(`grafismo`),e.map=d,Vm(e)),Um(e,700,3e-5,.12),s=e}else s=new z({color:o,roughness:.55,metalness:0});s.name=`condutor:casco${i}`,a={m:s,usos:0},f.set(i,a)}return a.usos++,a.m},liberarCasco(e,t=!0){let n=new h(e).getHexString()+(t?`:g`:``),r=f.get(n);r&&(r.usos--,r.usos<=0&&(r.m.dispose(),f.delete(n)))}},usos:0,dispose(){n=!1;for(let e of a)e.dispose();for(let e of t)e.dispose();for(let e of f.values())e.m.dispose();f.clear(),i.clear()}}}function Km(e,t,n){if(e.visible=!1,typeof window>`u`||typeof Image>`u`||/jsdom/i.test(navigator.userAgent))return;let r=new Image;r.decoding=`async`,r.onload=()=>{if(!t())return;let i=new Pt(r);i.colorSpace=C,i.minFilter=Be,i.anisotropy=8,i.needsUpdate=!0,n(i),e.map=i;let a=Lm(r);a&&(n(a),e.normalMap=a,e.normalScale.set(1,1)),e.visible=!0,e.needsUpdate=!0},r.src=Rm}var qm=new Map;function Jm(e){let t=qm.get(e);return t||(t=Gm(e),qm.set(e,t)),t.usos++,t.kit}function Ym(e){let t=qm.get(e);t&&(t.usos--,t.usos<=0&&(t.dispose(),qm.delete(e)))}var Xm=Math.PI/180,Zm=.9,Qm=.65;function $m(e,t){return Math.min(t,Math.max(-t,Number.isFinite(e)?e:0))}function eh(e){let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)}var th=new Xe(new G(0,.45,.05),1.5);function nh(e={}){let n=va(e.qualidade),r=Zp(n),i=Jm(n),a=e.corCapacete??ef.capacete,o=e.grafismoCapacete??!0,s=i.casco(a,o),c=e.luvas??!0,l=e.colete??!0,u=+!!e.viseiraAberta,d=u,f=!1,p=new U;p.name=`condutor`,p.userData.qualidade=n;let h=Ad.map(e=>{let t=new it;return t.name=`osso:${e}`,t});for(let e=0;e<jd;e++){let t=Ud[e];h[e].position.set(t[0],t[1],t[2]),Md[e]<0?p.add(h[e]):h[Md[e]].add(h[e])}let{inversas:g}=Lf(),_=new ge(h,g.map(e=>e.clone())),v=new Map,y=new m;for(let[e,a]of r.porPapel){let r=e===`casco`?s:e===`mao`?c?i.luva:i.pele:i.porPapel.get(e);if(!r)continue;let o=new t(a,r);o.name=`condutor:${e}`,o.bind(_,y),o.boundingSphere=th.clone(),o.castShadow=e!==`viseira`,o.receiveShadow=n===`alta`,e===`viseira`&&(o.renderOrder=2),(e===`colete`||e===`coleteTiras`)&&(o.visible=l),p.add(o),v.set(e,o)}let b=(e,t,n)=>{let r=new U;return r.name=e,r.position.set(n[0],n[1],n[2]),h[t].add(r),r},x={pegadaEsquerda:b(`pegadaEsquerda`,J.maoE,Wd),pegadaDireita:b(`pegadaDireita`,J.maoD,Wd),apoioPeEsquerdo:b(`apoioPeEsquerdo`,J.peE,Kd),apoioPeDireito:b(`apoioPeDireito`,J.peD,Kd),solaEsquerda:b(`solaEsquerda`,J.peE,Gd),solaDireita:b(`solaDireita`,J.peD,Gd),topoCranio:b(`topoCranio`,J.cabeca,[0,.165,0])},S=yf(),C=nf(),w=Array.from({length:jd},()=>new H);function T(){Mf(C,w);for(let e=0;e<jd;e++)h[e].quaternion.copy(w[e]);h[J.bacia].position.copy(C.p[J.bacia])}function E(){Ff(S),S.aberturaViseira=d*Bd.aberturaMax*Xm,Af(S,C),T()}E();let D=null,O=0,k=0,A=0,ee=0,j=0,M=0,N=0,P=0,F=kd(),te=`normal`,ne=new m,re=new H,ie=new H,ae=new H,oe=new H,I=new H,se=new H,L=new H,R=new G,z=new G,ce=new G,le=new G,ue=new G,de=new G,fe=new G,pe=new G,me=new G,he=new G,_e=new G,ve=new G,ye=new G,be=new G,xe=new G,Se=new G;function Ce(e,t){return t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ne)}function we(e){let t=D,n=t.encaixes;t.raiz.updateWorldMatrix(!0,!0),ne.copy(p.matrixWorld).invert(),p.matrixWorld.decompose(Se,re,xe),t.raiz.matrixWorld.decompose(Se,ie,xe),ae.copy(re).invert().multiply(ie),Ce(n.guidaoEsquerdo,R),Ce(n.guidaoDireito,z),Ce(n.pedaleiraEsquerda,ce),Ce(n.pedaleiraDireita,le),ue.subVectors(R,z).normalize(),n.pedaleiraEsquerda.matrixWorld.decompose(Se,oe,xe),I.copy(re).invert().multiply(oe),de.copy(hf).applyQuaternion(I),fe.copy(mf).applyQuaternion(I),pe.copy(hf).applyQuaternion(ae),me.copy(mf).applyQuaternion(ae);let r=$m(e.inclinacaoRad,Zm),i=$m(e.estercoRad,Qm),a=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0,o=Math.min(1,a/12),s=eh(ee),c=Math.sin(O*Math.PI*2*.24)*.5,l=Math.sin(O*Math.PI*2*.37+.6)*(.5+.7*o),u=(Math.sin(O*23.1)*.6+Math.sin(O*37.7+1.3)*.4)*.0018*o,f=qd.bacia,m=()=>{S.baciaP.set(f[0]+Zd.baciaParaOLado*s+P*.55,f[1]-Zd.baciaDesce*s-P*.8+u+F.solavanco*.6,f[2]+F.avanco),S.baciaQ.setFromAxisAngle(pf,qd.inclinacaoBacia*Xm).multiply(oe.setFromAxisAngle(hf,(Zd.rolagemBaciaGraus*s+l*.4)*Xm));let e=-.3*i+N;S.lombarQ.setFromAxisAngle(pf,(qd.inclinacaoLombar+1.5*o+c*.4+F.respiraFundo*.5)*Xm+M*.6+F.inclina*.6-F.solavanco*1.5).multiply(oe.setFromAxisAngle(mf,e*.4+F.giroTronco)).multiply(I.setFromAxisAngle(hf,.05*r-Zd.rolagemBaciaGraus*Xm*.6*s)),S.peitoQ.setFromAxisAngle(pf,(qd.inclinacaoPeito+c*.3-F.respiraFundo*.6)*Xm+M*.4+F.inclina*.4).multiply(oe.setFromAxisAngle(mf,e*.6)).multiply(I.setFromAxisAngle(hf,(-Zd.rolagemBaciaGraus*.4*s-l*.3)*Xm)),S.pescocoQ.setFromAxisAngle(pf,qd.inclinacaoPescoco*Xm)};m(),S.aberturaViseira=d*Bd.aberturaMax*Xm;let h=-$m(.5*i+.3*r,.5)+F.olharEmVolta;S.cabecaQ.setFromAxisAngle(mf,h).multiply(oe.setFromAxisAngle(hf,-.45*r)).multiply(I.setFromAxisAngle(pf,(qd.olharParaBaixo+c*.5)*Xm+F.acenoPainel-F.inclina*.7+F.solavanco*1.2));for(let e=0;e<2;e++){let t=e===0?1:-1,n=S.maos[e];n.pegada.copy(e===0?R:z),n.eixo.copy(ue),n.polo.set(t*Jd[0],Jd[1],Jd[2]),n.extensao=20}let g=S.pes[1];g.ponto.copy(le),Nf(de,fe,-1,Xd.bicoParaBaixo,Xd.bicoParaFora,g.orientacao),g.marco.set(Kd[0],Kd[1],Kd[2]),g.polo.set(-Yd[0],Yd[1],Yd[2]),Nf(de,fe,1,Xd.bicoParaBaixo,Xd.bicoParaFora,se),ve.set(Kd[0],Kd[1],Kd[2]).applyQuaternion(se).negate().add(ce);let _=S.pes[0];s>5e-4?(n.pedaleiraEsquerda.getWorldPosition(he),t.raiz.worldToLocal(he),_e.set(he.x+Math.sign(he.x||1)*Zd.paraFora,0,he.z+Zd.paraFrente),t.raiz.localToWorld(_e).applyMatrix4(ne),Nf(pe,me,1,Zd.bicoParaBaixo,Zd.bicoParaFora,L),ye.set(Gd[0],Gd[1],Gd[2]).applyQuaternion(L).negate().add(_e),be.copy(me).cross(pe).normalize(),_.ponto.copy(ve).lerp(ye,s).addScaledVector(be,.06*Math.sin(Math.PI*s)),_.orientacao.copy(se).slerp(L,s)):(_.ponto.copy(ve),_.orientacao.copy(se)),_.marco.set(0,0,0),_.polo.set(Yd[0]+.15*s,Yd[1]-.15*s,Yd[2]),Af(S,C);for(let e=0;e<5;e++){let e=kf.esquerda+kf.direita,t=s>5e-4?kf.pernaEsquerda:0;if(e<3e-4&&t<3e-4)break;M=Math.min(.35,M+e*1.6),N=$m(N+(kf.direita-kf.esquerda)*2.2,.5),P=Math.min(.06,P+t*1.1),m(),Af(S,C)}T()}function Te(e){let t=Math.exp(-e*1.5);M*=t,N*=t,P*=t}let Ee=[],De=new Map;function Oe(e){if(e&&Ee.length===0)for(let[e,n]of v){De.set(n,n.material);let r=new t(n.geometry,i.profundidade);r.name=`condutor:profundidade:${e}`,r.bind(_,y),r.boundingSphere=th.clone(),r.visible=n.visible,r.renderOrder=0,p.add(r),Ee.push(r),n.material=i.fantasma,n.renderOrder=1,n.castShadow=!1}else if(!e&&Ee.length){for(let e of Ee)e.removeFromParent();Ee=[];for(let[e,t]of v)t.material=De.get(t)??t.material,t.renderOrder=e===`viseira`?2:0,t.castShadow=e!==`viseira`;De.clear()}}function ke(e,t){Ee.length?De.set(e,t):e.material=t}return{raiz:p,qualidade:n,marcadores:x,get triangulos(){return l?r.triangulos:r.triangulos-r.triangulosColete},get peNoChao(){return ee},montarNa(e){if(!e.encaixes)throw Error(`Este modelo de veículo não tem encaixes para o condutor.`);D=e,e.encaixes.assento.add(p),p.position.set(0,0,0),p.quaternion.identity(),p.scale.set(1,1,1),we({velocidadeMs:1,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!1})},desmontar(){p.removeFromParent(),D=null,ee=j=A=0,k=0,E()},animar(e){if(f)return;let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25);if(O+=t,d!==u&&(d+=(u-d)*(1-Math.exp(-t*9)),Math.abs(d-u)<.002&&(d=u),D||E()),!D)return;let n=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0;n<Zd.velocidadeParado?k+=t:k=0,k>Zd.segundosAtePorOPe&&(A=1),n>Zd.velocidadeRecolhe&&(A=0);let r=6.5,i=t;for(;i>1e-6;){let e=Math.min(i,1/120);j+=(r*r*(A-ee)-2*r*j)*e,ee+=j*e,ee<0?(ee=0,j=0):ee>1&&(ee=1,j=0),i-=e}Te(t),F.passo(t,n,Number.isFinite(e.estercoRad)?e.estercoRad:0,k,te,O),we(e)},definirCorCapacete(e,t){if(f)return;let n=t??o,r=i.casco(e,n);i.liberarCasco(a,o),a=e,o=n,s=r;let c=v.get(`casco`);c&&ke(c,r)},definirLuvas(e){c=e;let t=v.get(`mao`);t&&ke(t,c?i.luva:i.pele)},definirEstado(e){f||e===te||(te=e,Oe(e===`semSinal`))},definirViseira(e){u=+!!e},definirColete(e){l=e;for(let t of[`colete`,`coleteTiras`]){let n=v.get(t);n&&(n.visible=e)}for(let t of Ee)(t.name.endsWith(`:colete`)||t.name.endsWith(`:coleteTiras`))&&(t.visible=e)},dispose(){if(!f){f=!0,Oe(!1),p.removeFromParent();for(let e of v.values())e.removeFromParent();v.clear(),_.dispose(),p.clear(),i.liberarCasco(a,o),Ym(n),Qp(n),D=null}}}}var rh={alta:`./modelos/condutor/condutor-alta.glb`,media:`./modelos/condutor/condutor-media.glb`},ih={pilotando:`pilotando`,parado:`parado_pe_no_chao`,olhar:`olhar_em_volta`,arrancada:`arrancada`,frenagem:`frenagem`,curvaEsquerda:`curva_esquerda`,curvaDireita:`curva_direita`,buraco:`buraco`,descer:`descer`,emPe:`em_pe`},ah=Object.values(ih),oh={quadril:`quadril`,coluna:`coluna`,peito:`peito`,pescoco:`pescoco`,cabeca:`cabeca`,viseira:`viseira`};function sh(e,t){return`${e}_${t}`}var ch={pegada:e=>`pegada_${e}`,apoioPe:e=>`apoio_pe_${e}`,sola:e=>`sola_${e}`,topoCranio:`topo_cranio`},lh={corpo:`corpo`,colete:`colete`,protecoes:`protecoes`,capacete:`capacete`,viseira:`viseira_lente`},uh={casco:`capacete_casco`,viseira:`viseira`},dh=.3,fh=.3,ph=-.884,mh=[.65,-.3,-.6],hh=[.18,.25,1],gh=.5,_h={velocidadeParado:.3,velocidadeRecolhe:.5,segundosAtePorOPe:.6,segundosAteOlhar:4,segundosAteDescer:3,aceleracao:.5,desaceleracao:.8,velocidadeMontar:1},vh={paraFora:.12,paraFrente:.07},yh={descer:2.5,buraco:.7},bh=new Map;function xh(e){return rh[e]}function Sh(){let e=new Jl;return e.setMeshoptDecoder(_a),e}function Ch(e){let t=bh.get(e);if(!t){let n={usos:0,promessa:Promise.resolve(null)};n.promessa=Sh().loadAsync(xh(e)).then(e=>(n.gltf=e,e)).catch(t=>{throw bh.get(e)===n&&bh.delete(e),t instanceof Error?t:Error(String(t))}),bh.set(e,n),t=n}let n=t;n.usos++;let r=!1;return{promessa:n.promessa,liberar(){r||(r=!0,n.usos--,n.usos<=0&&(bh.get(e)===n&&bh.delete(e),n.gltf&&Eh(n.gltf)))}}}function wh(e){return Kl(e.scene)}function Th(e){let t=e.geometry;return Math.round((t.index?t.index.count:t.attributes.position?.count??0)/3)}function Eh(e){let t=new Set;e.scene.traverse(e=>{let n=e;if(!n.isMesh)return;n.geometry.dispose();let r=n.material;for(let e of Array.isArray(r)?r:[r])t.add(e)});for(let e of t){for(let t of Object.values(e))t&&t.isTexture&&t.dispose();e.dispose()}}var Dh=.25;function Oh(e,t,n){return Math.min(n,Math.max(t,e))}function kh(e,t,n){let r=Oh((n-e)/(t-e),0,1);return r*r*(3-2*r)}function Ah(e){let t=Oh(e,0,1);return t*t*t*(t*(t*6-15)+10)}function jh(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Mh(e,t,n,r,i=3){let a=e+(t-e)*(1-Math.exp(-r/Math.max(1e-4,n))),o=i*r;return e+Oh(a-e,-o,o)}function Nh(){let e={};for(let t of ah)e[t]=0;return e}function Ph(e={}){let t=e.buracoAutomatico??!0,n=Math.max(.2,e.duracaoDescerS??yh.descer),r=Math.max(.2,e.duracaoBuracoS??yh.buraco),i={pesos:Nh(),progressoDescer:0,progressoBuraco:0,emPe:0,ik:{maoE:1,maoD:1,peD:1,peEPedal:1,peEChao:0},fase:`sentado`,dominante:ih.pilotando,aceleracao:0,tempoParado:0};i.pesos[ih.pilotando]=1;let a=0,o=!0,s=0,c=0,l=0,u=0,d=0,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=!1,S=-1,C=6,w=0,T=!1;function E(e){let E=Oh(Number.isFinite(e.dt)?e.dt:0,0,Dh),D=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0,O=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,k=Number.isFinite(e.estercoRad)?e.estercoRad:0;if(E<=0)return i;a+=E,o&&=(s=c=D,!1),s+=(D-s)*(1-Math.exp(-E/.12));let A=(s-c)/E;c=s,l+=(A-l)*(1-Math.exp(-E/.25)),D<_h.velocidadeParado?f=!0:D>_h.velocidadeRecolhe&&(f=!1),f?u+=E:u=0,(e.estado===`desligado`||!e.ligado)&&f?d+=E:d=0,x=(e.fase===void 0?d>_h.segundosAteDescer:e.fase===`estacionada`||e.condutorPodeDescer===!0)&&D<_h.velocidadeMontar,b=x?Math.min(1,b+E/n):Math.max(0,b-E/n);let ee=+(b>0&&b<1),j=+(b>=1);v=Mh(v,ee,.12,E,4),y=Mh(y,j,.12,E,4);let M=v+y;M>1&&(v/=M,y/=M);let N=Oh(1-v-y,0,1);p=Mh(p,f&&u>_h.segundosAtePorOPe?1:0,.25,E),m=Mh(m,f&&u>_h.segundosAteOlhar?1:0,.5,E),h=Mh(h,kh(_h.aceleracao,2.5,l),.15,E),g=Mh(g,kh(_h.desaceleracao,3.5,-l),.15,E);let P=Math.abs(O/.3)>=Math.abs(k/.45)?O/.3:k/.45;_=Mh(_,Oh(P,-1,1),.2,E);let F=1-p,te=Math.max(0,-_),ne=Math.max(0,_),re=h,ie=g,ae=re+ie+te+ne;if(ae>.9){let e=.9/ae;re*=e,ie*=e,te*=e,ne*=e}let oe=1-re-ie-te-ne;S>=0&&(S+=E,S>=r&&(S=-1));let I=N>.95&&b===0;if(t&&I&&D>4&&p<.2&&S<0&&a>=C){S=0,w++;let e=Oh(D/12,.4,1.5);C=a+(4+jh(w)*6)/e}T&&(T=!1,I&&S<0&&(S=0));let se=S<0?0:Oh(S/r,0,1),L=.7*(S<0?0:kh(0,.4,se)*(1-kh(.5,1,se)))*N,R=N-L,z=i.pesos;z[ih.pilotando]=R*F*oe,z[ih.arrancada]=R*F*re,z[ih.frenagem]=R*F*ie,z[ih.curvaEsquerda]=R*F*te,z[ih.curvaDireita]=R*F*ne,z[ih.parado]=R*p*(1-m),z[ih.olhar]=R*p*m,z[ih.buraco]=L,z[ih.descer]=v,z[ih.emPe]=y;let ce=ih.pilotando;for(let e of ah){let t=z[e];Number.isFinite(t)||(z[e]=0),z[e]>z[ce]&&(ce=e)}return i.dominante=ce,i.progressoDescer=b,i.progressoBuraco=se,i.emPe=Ah(b),i.ik.maoE=N,i.ik.maoD=N,i.ik.peD=N,i.ik.peEChao=N*p,i.ik.peEPedal=N*(1-p),i.fase=b>=1?`em_pe`:b<=0?`sentado`:x?`descendo`:`montando`,i.aceleracao=l,i.tempoParado=u,i}return{passo:E,solavanco(){T=!0},definirDuracoes(e,t){e>.2&&(n=e),t>.2&&(r=t)},saida:i}}function Fh(){return{meio:new G,fim:new G,normal:new G(1,0,0),esticado:!1,dobrado:!1}}var Ih=new G,Lh=new G,Rh=new G,zh=new G,Bh=new G,Vh=1e-5;function Hh(e,t){let n=Math.abs(e.x),r=Math.abs(e.y),i=Math.abs(e.z);return n<=r&&n<=i?Bh.set(1,0,0):r<=i?Bh.set(0,1,0):Bh.set(0,0,1),t.crossVectors(e,Bh).normalize()}function Uh(e,t,n,r,i,a=Fh()){let o=Math.max(1e-6,r),s=Math.max(1e-6,i);Ih.subVectors(t,e);let c=Ih.length();c>1e-7&&Number.isFinite(c)?Lh.copy(Ih).divideScalar(c):Lh.set(0,-1,0);let l=Math.abs(o-s)+Vh,u=o+s-Vh,d=Math.min(u,Math.max(l,Number.isFinite(c)?c:u));a.esticado=c>u,a.dobrado=c<l,Rh.subVectors(n,e),zh.copy(Rh).addScaledVector(Lh,-Rh.dot(Lh)),zh.lengthSq()<1e-10?Hh(Lh,zh):zh.normalize();let f=(o*o-s*s+d*d)/(2*d),p=Math.sqrt(Math.max(0,o*o-f*f));return a.meio.copy(e).addScaledVector(Lh,f).addScaledVector(zh,p),a.fim.copy(e).addScaledVector(Lh,d),a.normal.crossVectors(Lh,zh).negate().normalize(),a}var Wh=new G,Gh=new G,Kh=new G,qh=new m,Jh=new H,Yh=new H;function Xh(e,t,n=new H){return Gh.copy(e),Gh.lengthSq()<1e-12&&Gh.set(0,1,0),Gh.normalize(),Wh.copy(t).addScaledVector(Gh,-t.dot(Gh)),Wh.lengthSq()<1e-10?Hh(Gh,Wh):Wh.normalize(),Kh.crossVectors(Wh,Gh),qh.makeBasis(Wh,Gh,Kh),n.setFromRotationMatrix(qh)}function Zh(e,t,n,r,i,a){return Xh(e,t,Jh),a&&Jh.multiply(a),i&&i.copy(Jh),Yh.copy(n).invert(),r.copy(Yh).multiply(Jh)}function Qh(e,t,n,r=new H){return Xh(e,t,Jh),r.copy(Jh).invert().multiply(n)}var $h=Math.PI/180,eg=new G(1,0,0),tg=class{osso;base=new H;escrito=new H;constructor(e){this.osso=e,this.base.copy(e.quaternion),this.escrito.copy(e.quaternion)}ler(){return this.osso.quaternion.equals(this.escrito)||this.base.copy(this.osso.quaternion),this.base}escrever(e){this.osso.quaternion.copy(e),this.escrito.copy(e)}},ng=[`rodando`,`parada`,`estacionando`,`estacionada`,`saindo`];function rg(e){let t=e,n=typeof t.estadoAnimacao==`function`?t.estadoAnimacao():e.raiz.userData.animacao;if(!n||typeof n!=`object`)return{};let r=n;return{fase:ng.find(e=>e===r.fase),condutorPodeDescer:typeof r.condutorPodeDescer==`boolean`?r.condutorPodeDescer:void 0}}var ig=`
#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  diffuseColor.rgb = mix( uCorBase, sampledDiffuseColor.rgb, sampledDiffuseColor.a * uGrafismo );
#else
  diffuseColor.rgb = uCorBase;
#endif
`;function ag(e={}){let n=va(e.qualidade),r=new U;r.name=`condutor`,r.userData.qualidade=n;let i=!1,a=e.colete??!0,o=+!!e.viseiraAberta,s=o,c=`normal`,l=null,u=null,f=null,p=0,g=0,_={value:new h(e.corCapacete??`#121214`)},v={value:e.grafismoCapacete??!0?1:0},y=Ph(),b=new G,x=new H,S=!1,C=null,w=new an,T=new m,E=new m,D=new m,O=new m,k=new m,A=new G,ee=new H,j=new G,M=new H,N=new G,P=new H,F=new G,te=new H,ne=new G,re=new G,ie=new G,ae=new G,oe=new H,I=new H,se=new H,L=new H,R=new H,ce=new H,le=new H,ue=new G,de=new G,fe=new H,pe=new G,me=new H,he=Fh(),ge=Ch(n);function _e(e){let t=wh(e);t.name=`condutor:${n}`,r.add(t),r.updateMatrixWorld(!0);let i=new Map,o=[];t.traverse(e=>{e.isBone&&i.set(e.name,e);let t=e;t.isSkinnedMesh&&(o.push(t),t.frustumCulled=!1,t.castShadow=t.name!==lh.viseira,t.receiveShadow=n===`alta`,t.name===lh.viseira&&(t.renderOrder=2),t.name===lh.colete&&(t.visible=a))});let s=null;for(let e of o){let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>e.name===uh.casco?(s??=ve(e),s):e);e.material=Array.isArray(e.material)?t:t[0]}let c=[...i.values()].map(e=>({osso:e,p:e.position.clone(),q:e.quaternion.clone(),s:e.scale.clone()})),l=e=>t.getObjectByName(e)??void 0,u={pegadaEsquerda:l(ch.pegada(`E`)),pegadaDireita:l(ch.pegada(`D`)),apoioPeEsquerdo:l(ch.apoioPe(`E`)),apoioPeDireito:l(ch.apoioPe(`D`)),solaEsquerda:l(ch.sola(`E`)),solaDireita:l(ch.sola(`D`)),topoCranio:l(ch.topoCranio)},f=new Dt(t),p={},m={};for(let t of ah){let n=e.animations.find(e=>e.name===t);if(!n)continue;let r=f.clipAction(n);r.setLoop(d,1/0),r.play(),r.setEffectiveWeight(0),(t===ih.descer||t===ih.buraco)&&(r.paused=!0),p[t]=r,m[t]=n.duration}let h=e=>{let t=i.get(e);return t?new tg(t):null},g={objeto:t,mixer:f,acoes:p,duracao:m,malhas:o,repouso:c,membros:null,cabeca:h(oh.cabeca),viseira:h(oh.viseira),marcadores:u,casco:s};return g.membros=ye(g,i),g}function ve(e){let t=e.clone();return t.name=uh.casco,t.transparent=!1,t.alphaTest=0,t.depthWrite=!0,t.onBeforeCompile=e=>{e.uniforms.uCorBase=_,e.uniforms.uGrafismo=v,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uCorBase;
uniform float uGrafismo;`).replace(`#include <map_fragment>`,ig)},t.customProgramCacheKey=()=>`condutor-blender-casco-v1`,t}function ye(e,t){r.updateMatrixWorld(!0);let n=new m().copy(r.matrixWorld).invert(),i=new H;r.matrixWorld.decompose(A,ee,j),i.copy(ee).invert();let a=e=>new G().setFromMatrixPosition(e.matrixWorld).applyMatrix4(n),o=e=>{let t=new H;return e.matrixWorld.decompose(A,t,j),t.premultiply(i)},s=(n,r)=>{let[i,s,c]=n===`braco`?[`braco`,`antebraco`,`mao`]:[`coxa`,`canela`,`pe`],l=t.get(sh(i,r)),u=t.get(sh(s,r)),d=t.get(sh(c,r)),f=e.marcadores[n===`braco`?r===`E`?`pegadaEsquerda`:`pegadaDireita`:r===`E`?`apoioPeEsquerdo`:`apoioPeDireito`];if(!l||!u||!d||!f||!l.parent)return null;let p=a(l),h=a(u),g=a(d),_=new G().subVectors(h,p),v=new G().subVectors(g,h),y=_.length(),b=v.length();if(y<1e-4||b<1e-4)return null;let x=_.clone().normalize(),S=v.clone().normalize(),C=new G().crossVectors(x,S),w=o(l);C.lengthSq()<1e-6&&C.copy(eg).applyQuaternion(w),C.normalize();let T=Qh(x,C,w),E=Qh(S,C,o(u)),D=new m().copy(d.matrixWorld).invert(),O=e=>{let t=new m().multiplyMatrices(D,e.matrixWorld),n=new G,r=new H;return t.decompose(n,r,new G),{p:n,q:r}},k=O(f),A=n===`perna`?e.marcadores[r===`E`?`solaEsquerda`:`solaDireita`]:void 0;return{lado:r===`E`?1:-1,sup:new tg(l),inf:new tg(u),fim:new tg(d),paiSup:l.parent,l1:y,l2:b,corrSup:T,corrInf:E,marcPos:k.p,marcQuat:k.q,marcador:f,solaPos:A?O(A).p:new G,rel:new m}},c=s(`braco`,`E`),l=s(`braco`,`D`),u=s(`perna`,`E`),d=s(`perna`,`D`);return!c||!l||!u||!d?(console.warn(`[condutorBlender] ossos ou marcadores do GLB incompletos: o IK fica desligado e só os clipes tocam.`),null):{bracoE:c,bracoD:l,pernaE:u,pernaD:d}}function be(e){for(let t of e.repouso)t.osso.position.copy(t.p),t.osso.quaternion.copy(t.q),t.osso.scale.copy(t.s)}function xe(e){e.raiz.updateWorldMatrix(!0,!0),E.copy(e.raiz.matrixWorld).invert(),T.multiplyMatrices(E,e.encaixes.assento.matrixWorld),T.decompose(b,x,j),S=!0,r.position.copy(b),r.quaternion.copy(x),r.scale.set(1,1,1)}function Se(e,t){if(!t.membros)return;be(t),r.position.copy(b),r.quaternion.copy(x),r.updateMatrixWorld(!0),D.copy(r.matrixWorld).invert();let n=e.encaixes,i=(e,t)=>{O.multiplyMatrices(D,t.matrixWorld),k.multiplyMatrices(D,e.marcador.matrixWorld),e.rel.copy(O).invert().multiply(k)};i(t.membros.bracoE,n.guidaoEsquerdo),i(t.membros.bracoD,n.guidaoDireito),i(t.membros.pernaE,n.pedaleiraEsquerda),i(t.membros.pernaD,n.pedaleiraDireita),C=e}let Ce=ge.promessa.then(e=>{if(i)return;let t=_e(e);u=t,y.definirDuracoes(t.duracao.descer??0,t.duracao.buraco??0),l&&S&&Se(l,t),c===`semSinal`&&Oe(!0)},e=>{throw f=e instanceof Error?e:Error(String(e)),f});Ce.catch(()=>void 0);let we=[],Te=new Map,Ee=null,De=null;function Oe(e){if(u){if(e&&we.length===0){Ee??=new pt({colorWrite:!1,depthWrite:!0}),De??=new z({color:`#9db4bd`,roughness:.7,metalness:0,transparent:!0,opacity:.4,depthWrite:!1});for(let e of u.malhas){Te.set(e,e.material);let n=new t(e.geometry,Ee);n.name=`profundidade:${e.name}`,n.bind(e.skeleton,e.bindMatrix),n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.frustumCulled=!1,n.visible=e.visible,n.renderOrder=0,e.parent?.add(n),we.push({irma:n,origem:e}),e.material=De,e.renderOrder=1,e.castShadow=!1}}else if(!e&&we.length){for(let{irma:e}of we)e.removeFromParent();we=[];for(let e of u.malhas)e.material=Te.get(e)??e.material,e.renderOrder=e.name===lh.viseira?2:0,e.castShadow=e.name!==lh.viseira;Te.clear()}}}function ke(){for(let{irma:e,origem:t}of we)e.visible=t.visible}function Ae(e,t){return t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(D)}function je(e,t){return e.matrixWorld.decompose(ue,t,j),t.premultiply(M)}function Me(e,t,n,r){O.multiplyMatrices(D,t.matrixWorld),k.multiplyMatrices(O,e.rel),k.decompose(N,P,j),r.copy(P).multiply(le.copy(e.marcQuat).invert()),n.copy(N).sub(ue.copy(e.marcPos).applyQuaternion(r))}function Ne(e,t,n,r,i){let a=Math.min(1,i);a>.002&&(Ae(e.sup.osso,ne),re.set(e.lado*r[0],r[1],r[2]).multiplyScalar(gh).add(ne),Uh(ne,t,re,e.l1,e.l2,he),ie.subVectors(he.meio,ne).normalize(),ae.subVectors(he.fim,he.meio).normalize(),je(e.paiSup,oe),Zh(ie,he.normal,oe,I,R,e.corrSup),Zh(ae,he.normal,R,se,ce,e.corrInf),L.copy(ce).invert().multiply(n),e.sup.escrever(le.copy(e.sup.ler()).slerp(I,a)),e.inf.escrever(le.copy(e.inf.ler()).slerp(se,a)),e.fim.escrever(le.copy(e.fim.ler()).slerp(L,a)))}function B(e,t,n){let i=t.membros;if(!i||C!==e||n.ik.maoE+n.ik.peD+n.ik.peEPedal+n.ik.peEChao<.002)return;let a=e.encaixes;D.copy(r.matrixWorld).invert(),r.matrixWorld.decompose(ue,ee,j),M.copy(ee).invert(),Me(i.bracoE,a.guidaoEsquerdo,F,te),Ne(i.bracoE,F,te,mh,n.ik.maoE),Me(i.bracoD,a.guidaoDireito,F,te),Ne(i.bracoD,F,te,mh,n.ik.maoD),Me(i.pernaD,a.pedaleiraDireita,F,te),Ne(i.pernaD,F,te,hh,n.ik.peD);let o=n.ik.peEPedal,s=n.ik.peEChao,c=o+s;if(c>.002){let t=i.pernaE;Me(t,a.pedaleiraEsquerda,de,fe);let n=s/c,r=de,o=fe;n>.001&&(ue.setFromMatrixPosition(a.pedaleiraEsquerda.matrixWorld),e.raiz.worldToLocal(ue),ue.set(ue.x+Math.sign(ue.x||1)*vh.paraFora,0,ue.z+vh.paraFrente),e.raiz.localToWorld(ue).applyMatrix4(D),je(t.fim.osso,me),pe.copy(ue).sub(ue.copy(t.solaPos).applyQuaternion(me)),r=de.lerpVectors(de,pe,n),o=fe.slerp(me,n)),Ne(t,r,o,hh,c)}}function Pe(e){let t=u,n=0;for(let r of ah)t.acoes[r]&&(n+=e.pesos[r]);let r=n>1e-6?1/n:0;for(let n of ah){let i=t.acoes[n];i&&(i.setEffectiveWeight(e.pesos[n]*r),n===ih.descer?i.time=e.progressoDescer*(t.duracao.descer??0):n===ih.buraco&&(i.time=e.progressoBuraco*(t.duracao.buraco??0)))}}function Fe(e,t){e.raiz.updateWorldMatrix(!0,!0),E.copy(e.raiz.matrixWorld).invert(),T.multiplyMatrices(E,e.encaixes.assento.matrixWorld),T.decompose(A,ee,j),S&&t>0&&(A.lerp(b,t),ee.slerp(x,t)),r.position.copy(A),r.quaternion.copy(ee),r.scale.set(1,1,1)}function Ie(e,t,n){s!==o&&(s+=(o-s)*(1-Math.exp(-t/(dh/3))),Math.abs(s-o)<.002&&(s=o)),e.viseira&&(le.setFromAxisAngle(eg,-1*s*60*$h),e.viseira.escrever(e.viseira.ler().clone().multiply(le)));let r=p%3.2,i=c===`alerta`?Math.exp(-(((r-.6)/.32)**2)):0;g+=(fh*i*n-g)*(1-Math.exp(-t/.1)),e.cabeca&&Math.abs(g)>1e-4&&(le.setFromAxisAngle(eg,1*g),e.cabeca.escrever(e.cabeca.ler().clone().multiply(le)))}function Le(e){if(i||!u)return;let t=u,n=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25);if(p+=n,!l||!l.encaixes){for(let e of ah)t.acoes[e]?.setEffectiveWeight(+(e===ih.emPe||!t.acoes[ih.emPe]&&e===ih.pilotando));t.mixer.update(n),Ie(t,n,0);return}let a=rg(l),o=y.passo({velocidadeMs:e.velocidadeMs,inclinacaoRad:e.inclinacaoRad,estercoRad:e.estercoRad,dt:n,ligado:e.ligado,estado:c,fase:a.fase,condutorPodeDescer:a.condutorPodeDescer});Pe(o),Fe(l,o.emPe),t.mixer.update(n),r.updateMatrixWorld(!0),B(l,t,o),Ie(t,n,o.ik.maoE),r.updateMatrixWorld(!0)}let V=e=>u?.marcadores[e]??w;return{raiz:r,qualidade:n,marcadores:{get pegadaEsquerda(){return V(`pegadaEsquerda`)},get pegadaDireita(){return V(`pegadaDireita`)},get apoioPeEsquerdo(){return V(`apoioPeEsquerdo`)},get apoioPeDireito(){return V(`apoioPeDireito`)},get solaEsquerda(){return V(`solaEsquerda`)},get solaDireita(){return V(`solaDireita`)},get topoCranio(){return V(`topoCranio`)}},pronto:Ce,get erro(){return f},get carregado(){return u!==null},get triangulos(){let e=0;for(let t of u?.malhas??[])t.visible&&(e+=Th(t));return e},get peNoChao(){let e=y.saida.ik,t=e.peEChao+e.peEPedal;return t>.001?e.peEChao/t:0},montarNa(e){if(!e.encaixes)throw Error(`Este modelo de veículo não tem encaixes para o condutor.`);l=e,e.raiz.add(r),xe(e),u&&Se(e,u)},desmontar(){r.removeFromParent(),l=null,C=null,r.position.set(0,-ph,0),r.quaternion.identity()},animar:Le,definirCorCapacete(e,t){i||(_.value.set(e),t!==void 0&&(v.value=+!!t))},definirLuvas(){},definirColete(e){a=e;for(let t of u?.malhas??[])t.name===lh.colete&&(t.visible=e);ke()},definirViseira(e){o=+!!e},definirEstado(e){i||e===c||(c=e,Oe(e===`semSinal`))},solavanco(){y.solavanco()},diagnostico(){let e=y.saida;return{dominante:e.dominante,pesos:e.pesos,fase:e.fase,emPe:e.emPe,ik:e.ik,aceleracao:e.aceleracao}},dispose(){if(!i){if(i=!0,Oe(!1),Ee?.dispose(),De?.dispose(),r.removeFromParent(),u){u.mixer.stopAllAction(),u.mixer.uncacheRoot(u.objeto);for(let e of u.malhas)e.skeleton.dispose();u.casco?.dispose(),r.remove(u.objeto),u=null}r.clear(),l=null,C=null,ge.liberar()}}}}function og(e){let t=e|0;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),(t^t>>>16)>>>0}function sg(e,t){return og(Math.imul(e|0,668265261)^og(t))/4294967296}function cg(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function lg(e){let t=og(e^2654435769),n=()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return{proximo:n,entre:(e,t)=>e+(t-e)*n(),chance:e=>n()<e,sinal:()=>n()<.5?-1:1}}var ug=class{semente;i=NaN;a=0;b=0;c=0;d=0;constructor(e){this.semente=e}ler(e){let t=Math.floor(e);t!==this.i&&(this.i=t,this.a=sg(t-1,this.semente),this.b=sg(t,this.semente),this.c=sg(t+1,this.semente),this.d=sg(t+2,this.semente));let n=e-t,r=n*n,i=r*n;return((this.a*(1-3*n+3*r-i)+this.b*(4-6*r+3*i)+this.c*(1+3*n+3*r-3*i)+this.d*i)/6*2-1)*1.55}},dg=class{grave;agudo;constructor(e){this.grave=new ug(e),this.agudo=new ug(e+101)}ler(e){return .72*this.grave.ler(e)+.28*this.agudo.ler(e*2.37+11.3)}},Y=Math.PI/180,fg=9.81;function X(e,t,n){return e<t?t:e>n?n:e}function pg(e,t){return Number.isFinite(e)?e:t}function mg(e,t,n){return e+(t-e)*n}function Z(e,t,n){return X((e-t)/(n-t),0,1)}function Q(e){let t=X(e,0,1);return t*t*(3-2*t)}function hg(e){let t=X(e,0,1);return t*t*t*(t*(6*t-15)+10)}function gg(e,t,n,r,i){return Q(Z(e,t,n))*(1-Q(Z(e,r,i)))}function _g(e,t){return t*Math.tanh(e/t)}function vg(e,t){let n=e/t;return n>30?e:n<-30?0:t*Math.log1p(Math.exp(n))}function yg(e,t){return t>0?1-Math.exp(-e/t):1}var bg=class{x;v=0;constructor(e=0){this.x=e}passo(e,t,n,r,i=0){return this.v+=(t*t*(e-this.x)-2*n*t*this.v+i)*r,this.x+=this.v*r,this.x}ir(e){this.x=e,this.v=0}},xg=.055,Sg=class{u;taxa=0;constructor(e=0){this.u=e}passo(e,t,n){let r=e===0?0:e/Math.max(.05,t-xg);return this.taxa+=(r-this.taxa)*yg(n,xg),this.u+=this.taxa*n,this.u>=1?(this.u=1,this.taxa>0&&(this.taxa=0)):this.u<=0&&(this.u=0,this.taxa<0&&(this.taxa=0)),this.u}ir(e){this.u=e,this.taxa=0}},Cg={velocidadeMs:45,aceleracao:4.5,frenagem:8.5,inclinacaoRad:48*Y,taxaInclinacao:1.5,estercoRad:40*Y,curvatura:.35},wg={ganho:.042,maximoRad:1.5*Y,deMs:4,ateMs:8};function Tg(e,t,n){let r=e.velocidadeFisicaMs,i=typeof r==`number`&&Number.isFinite(r)?r:pg(e.velocidadeMs,t.velocidade);return n.velocidade=X(Math.abs(i),0,Cg.velocidadeMs),n.inclinacao=X(pg(e.inclinacaoRad,t.inclinacao),-Cg.inclinacaoRad,Cg.inclinacaoRad),n.esterco=X(pg(e.estercoRad,t.esterco),-Cg.estercoRad,Cg.estercoRad),n}var Eg=class{vDados=0;v=0;a=0;distancia=0;inclinacao=0;taxaInclinacao=0;esterco=0;contraesterco=0;curvatura=0;curvaturaAntecipada=0;entreEixos;ritmo=25;inclPossivel=0;rastro=new bg;inclRapida=new bg;inclLenta=new bg;estercoMola=new bg;curvaMola=new bg;contra=new bg;constructor(e){this.entreEixos=e}iniciar(e){this.vDados=e.velocidade,this.v=e.velocidade,this.a=0,this.rastro.ir(e.velocidade),this.inclPossivel=e.inclinacao,this.inclRapida.ir(e.inclinacao),this.inclLenta.ir(e.inclinacao),this.estercoMola.ir(e.esterco),this.curvaMola.ir(this.curvaturaBruta(e.inclinacao,e.esterco)),this.contra.ir(0),this.inclinacao=e.inclinacao,this.taxaInclinacao=0,this.esterco=e.esterco,this.contraesterco=0,this.curvatura=this.curvaMola.x,this.curvaturaAntecipada=this.curvaMola.x}curvaturaBruta(e,t){let n=fg*Math.tan(e)/Math.max(4,this.v*this.v);return _g(mg(Math.tan(X(t/.6,-.9,.9))/this.entreEixos,n,Q(Z(this.v,2,5)))*Q(this.v/.6),Cg.curvatura)}passo(e,t){this.vDados+=(e.velocidade-this.vDados)*yg(t,.035),this.vDados<.001&&e.velocidade===0&&(this.vDados=0),this.distancia+=this.vDados*t;let n=this.vDados-this.v,r=1+Math.max(0,Math.abs(n)-6)/5;this.v+=X(n,-Cg.frenagem*r*t,Cg.aceleracao*r*t);let i=this.v<.02&&this.rastro.v<-.2;this.ritmo+=((i?42:25)-this.ritmo)*yg(t,i?.02:.15),this.rastro.passo(this.v,this.ritmo,.95,t),this.a=_g(this.rastro.v,10.5);let a=Cg.taxaInclinacao*t;this.inclPossivel+=X(e.inclinacao-this.inclPossivel,-a,a),this.inclRapida.passo(this.inclPossivel,26,1,t),this.inclLenta.passo(this.inclPossivel,13,1,t),this.inclinacao=this.inclLenta.x,this.taxaInclinacao=this.inclLenta.v,this.esterco=this.estercoMola.passo(e.esterco,20,1,t);let o=-_g(this.inclRapida.v*wg.ganho,wg.maximoRad)*Q(Z(this.v,wg.deMs,wg.ateMs));this.contraesterco=this.contra.passo(o,45,1,t),this.curvaMola.passo(this.curvaturaBruta(this.inclRapida.x,this.estercoMola.x),13,1,t),this.curvatura=this.curvaMola.x,this.curvaturaAntecipada=_g(this.curvaMola.x+.5*this.curvaMola.v,Cg.curvatura)}},Dg={troncoHz:1.9,troncoZeta:.5,cedeFreio:.0315,bracosSeguram:.33,cedePiso:.0019,cedeAceleracao:.0105,contrapesoMs:20/3.6,acompanhaMs:35/3.6,parteContrapeso:.4,cabecaCompensa:.71,ventoMs:[17.8,22.5],aliviaMs:25/3.6},Og=class{s={troncoArfagemRad:0,troncoRolagemRad:0,troncoGuinadaRad:0,baciaLateralM:0,baciaVerticalM:0,baciaFrenteM:0,olharGuinadaRad:0,olharArfagemRad:0,cabecaRolagemRad:0,cabecaBalancoRad:0,respiracao:0,pesoLateral:0,apertoJoelhoE:0,apertoJoelhoD:0,dedosEmbreagem:0,dedosFreio:0,preparaCambio:0,maoNaCoxa:0,alivioM:0,relaxamento:0};sorteio;ruidoAr;ruidoArfagem;ruidoRolagem;saidaRad;ventoRad;quadrilPe;arfagem=new bg;postura=new bg;rolagem=new bg;guinada=new bg;lateral=new bg;frente=new bg;balanco=new bg;rolCabeca=new bg;joelhoE=new bg;joelhoD=new bg;alivio=new bg;braco=0;faseAr=0;amplitudeAr=1;pesoDe=0;pesoPara=0;pesoT=1;pesoDuracao=1.2;pesoFica=4;relax=0;constructor(e,t){this.sorteio=e,this.ruidoAr=new dg(t+41),this.ruidoArfagem=new dg(t+51),this.ruidoRolagem=new dg(t+61),this.saidaRad=e.entre(4.6,6.4)*Y,this.ventoRad=e.entre(2.2,3.8)*Y,this.quadrilPe=e.entre(.026,.044),this.faseAr=e.proximo(),this.pesoFica=e.entre(2,9)}iniciar(e){let t=1-e.foraDaMoto;this.lateral.ir(this.alvoLateral(e)*t),this.rolagem.ir(this.alvoRolagem(e)*t),this.rolCabeca.ir(e.inclinacaoCurva*(1-Dg.cabecaCompensa));let n=this.ventoRad*Q(Z(e.v,Dg.ventoMs[0],Dg.ventoMs[1]));this.postura.ir(n),this.arfagem.ir(n);let r=this.s;r.troncoArfagemRad=this.arfagem.x,r.troncoRolagemRad=this.rolagem.x,r.baciaLateralM=this.lateral.x,r.cabecaRolagemRad=this.rolCabeca.x}alvoLateral(e){let t=Q(Z(e.v,Dg.contrapesoMs,Dg.acompanhaMs)),n=_g(e.inclinacaoCurva*mg(-.035,.035,t),.014);return-this.quadrilPe*e.peEsquerdoNoChao*(1-e.peDireitoNoChao*.75)+.024*e.peDireitoNoChao*(1-e.peEsquerdoNoChao*.8)+n+this.s.pesoLateral*.012}alvoRolagem(e){let t=Q(Z(e.v,Dg.contrapesoMs,Dg.acompanhaMs)),n=e.inclinacaoCurva,r=n+_g(n*.17,4*Y);return mg(Dg.parteContrapeso*n,r,t)+.3*e.inclinacaoPernas+.3*e.inclinacaoDescanso+this.s.pesoLateral*1.1*Y*(1-Z(e.v,.5,4)*.7)}passoAr(e,t){let n=this.faseAr;this.faseAr+=(.25+.05*X(this.ruidoAr.ler(e*.06),-1,1))*t,Math.floor(this.faseAr)!==Math.floor(n)&&(this.amplitudeAr=this.sorteio.entre(.86,1.06));let r=this.faseAr-Math.floor(this.faseAr),i=(r<.4?hg(r/.4):1-hg(Z(r,.4,.88)))*2*this.amplitudeAr-1;this.s.respiracao+=(i-this.s.respiracao)*yg(t,.08)}passoPeso(e,t){let n=this.sorteio;if(this.pesoT<1?this.pesoT=Math.min(1,this.pesoT+t/this.pesoDuracao):this.pesoFica-=t,this.pesoT>=1&&this.pesoFica<=0){this.pesoDe=this.pesoPara;let t=e.v>1?.45:1,r=this.pesoPara===0?n.sinal():-Math.sign(this.pesoPara);this.pesoPara=n.chance(.22)?0:r*n.entre(.45,1)*t,this.pesoT=0,this.pesoDuracao=n.entre(.95,1.7),this.pesoFica=n.entre(6,14)-this.pesoDuracao}this.s.pesoLateral=mg(this.pesoDe,this.pesoPara,hg(this.pesoT))}passo(e,t){let n=this.s;this.passoAr(e.tempo,t),this.passoPeso(e,t);let r=e.fase===`parado`&&e.tempoNaFase>8&&e.marcha===0;this.relax+=(+!!r-this.relax)*yg(t,r?1.3:.3),n.relaxamento=this.relax;let i=1-e.foraDaMoto,a=e.fase===`saindo`||e.largada<1.6?Q(Z(e.a,.1,1.2))*Q(Z(e.largada,2.4,1.2)):0,o=this.saidaRad*a*(1-.15*this.relax)+1.1*Y*Z(e.a,.6,3)*(1-a)+this.ventoRad*Q(Z(e.v,Dg.ventoMs[0],Dg.ventoMs[1]))-2*Y*this.relax;this.postura.passo(o,6.5,1,t);let s=_g(-e.a*(e.a<0?Dg.cedeFreio:Dg.cedeAceleracao),15*Y);this.braco+=(Math.max(0,s)*Dg.bracosSeguram-this.braco)*yg(t,.2);let c=s-this.braco+_g(e.aceleracaoVertical*Dg.cedePiso,2.2*Y)*(1-.6*Z(this.s.alivioM,0,.03)),l=.28*Y*this.ruidoArfagem.ler(e.tempo*.33),u=2*Math.PI*Dg.troncoHz;this.arfagem.passo((this.postura.x+c+l)*i,u,Dg.troncoZeta,t),n.troncoArfagemRad=this.arfagem.x,n.troncoRolagemRad=this.rolagem.passo(this.alvoRolagem(e)*i+.25*Y*this.ruidoRolagem.ler(e.tempo*.27),2*Math.PI*1.6,.78,t);let d=.34*(Math.max(0,Math.abs(e.olharGuinada)-15*Y)*Math.sign(e.olharGuinada))+.22*X(e.esterco,-.5,.5)+_g(e.curvaturaAntecipada*.9,5*Y);n.troncoGuinadaRad=this.guinada.passo(d,6.2,.95,t),n.baciaLateralM=this.lateral.passo(this.alvoLateral(e)*i,2*Math.PI*1.5,.9,t),n.baciaFrenteM=this.frente.passo((.015*Z(-e.a,1.5,6)-.015*Z(e.a,1,4))*i,2*Math.PI*1.7,.8,t),n.baciaVerticalM=X(e.relativoBanco,-.022,.07);let f=e.v>Dg.aliviaMs&&e.impacto>.017&&(e.fase===`rodando`||e.fase===`saindo`);n.alivioM=Math.max(0,this.alivio.passo(f?mg(.022,.05,Z(e.impacto,.017,.045)):0,f?12:8,1,t)),n.cabecaRolagemRad=this.rolCabeca.passo(e.inclinacaoCurva-_g(e.inclinacaoCurva*Dg.cabecaCompensa,40*Y),14,1,t),n.cabecaBalancoRad=this.balanco.passo((_g(-e.a*.0075,4*Y)-_g(e.aceleracaoVertical*9e-4,1*Y))*i,2*Math.PI*2.5,.45,t);let p=Q(Z(-e.a,.9,5)),m=e.inclinacaoCurva,h=Q(Z(e.v,4,9)),g=.16*Z(e.v,2,14),_=Q(Z(Math.abs(m),5*Y,22*Y))*h*.75;n.apertoJoelhoE=X(this.joelhoE.passo(Math.min(1,g+p+(m>0?_:0)),11,.9,t),0,1.1),n.apertoJoelhoD=X(this.joelhoD.passo(Math.min(1,g+p+(m<0?_:0)),11,.9,t),0,1.1),n.maoNaCoxa=hg(e.mao)}},kg={duracaoS:[2.75,3.3],pesoEsquerda:[0,.2],soltaPeDireito:.09,cruzaPeDireito:[.28,.47],pousaPeDireito:.63,soltaMaoDireita:.67,soltaMaoEsquerda:.76,passoEsquerdo:[.79,.95]},Ag={duracaoS:[3.1,3.6],passoEsquerdo:[.02,.17],pegaManoplaEsquerda:.22,pegaManoplaDireita:.31,soltaPeDireito:.33,cruzaPeDireito:[.47,.63],pousaPeDireito:.86,senta:.76},jg={descer:kg.soltaMaoEsquerda+.035,montar:Ag.pegaManoplaEsquerda+.015};function Mg(e,t){return e===`descer`?1-Q(Z(t,.05,.3)):e===`montar`?Q(Z(t,Ag.senta-.08,Ag.senta+.08)):1}function Ng(e,t){return e===`descer`?hg(Z(t,.1,kg.pousaPeDireito)):e===`montar`?1-hg(Z(t,Ag.soltaPeDireito,Ag.senta)):0}var Pg={esperaDescansoS:2.5,esperaLigadoS:.35,neutroS:[7.2,9],pePedaleiraS:.7,apoiarS:1.05,levantarS:1,guidaoS:.95,maoNaCoxaS:.95},Fg={saiMs:1.2,tocaMs:.2,soltaM:[.06,.08],soltaMs:.3,soltaLimiteM:.1,passoM:.13,arrastoMaximoM:.12},Ig=.05,Lg=.35,Rg=class{de;para;percurso=new Sg;versao=0;constructor(e){this.de=e,this.para=e}ir(e){this.de=e,this.para=e,this.percurso.ir(0),this.versao++}get em(){return this.de===this.para||this.percurso.u<=0?this.de:this.percurso.u>=1?this.para:null}avanco(e){return this.em===e?1:this.para===e?this.percurso.u:this.de===e?1-this.percurso.u:0}passo(e,t,n,r=!1){let i=this.em;if(i!==null){if(i===e)return!0;this.de=i,this.para=e,this.percurso.ir(0),this.versao++}return r?(this.percurso.passo(0,t,n),!1):(this.para===e?this.percurso.passo(1,t,n):this.de===e?this.percurso.passo(-1,t,n):this.percurso.passo(this.percurso.u>.5?1:-1,t*.75,n),this.em===e)}},zg=class{fase=`parado`;tempoNaFase=0;peE=new Rg(`chao`);peD=new Rg(`pedaleira`);descanso=new Sg;apoio=new Sg;guidao=new Sg;corpo=new Sg;mao=new Sg;toque=new Sg;coreografia=`nenhuma`;versaoCoreografia=0;andando=!1;inclinacaoPernas=0;pedeNeutro=!1;sorteio;molaPernas=new bg;tDesligado=0;tLigado=0;tParadoDados=0;arrasto=0;soltou=!1;soltaM=.07;duracaoPe=.62;inclinacaoParado=3*Y;duracaoCorpo=3;tNeutro=8;etapaNeutro=0;tEtapa=0;tMao=10;maoFica=0;constructor(e){this.sorteio=e,this.sortearParada()}sortearParada(){let e=this.sorteio;this.soltaM=e.entre(Fg.soltaM[0],Fg.soltaM[1]),this.duracaoPe=e.entre(.56,.7),this.inclinacaoParado=e.entre(2.2,3.8)*Y,this.tNeutro=e.entre(Pg.neutroS[0],Pg.neutroS[1]),this.tMao=e.entre(3,9)}mudar(e){e!==this.fase&&(e===`parado`&&this.fase===`parando`&&(this.arrasto=0),this.fase=e,this.tempoNaFase=0,(e===`parado`||e===`parando`)&&this.sortearParada(),e===`saindo`&&(this.soltou=this.peE.em!==`chao`),e!==`parado`&&(this.etapaNeutro=0))}comecarCoreografia(e){this.coreografia=e,this.corpo.ir(0),this.versaoCoreografia++;let t=e===`descer`?kg.duracaoS:Ag.duracaoS;this.duracaoCorpo=this.sorteio.entre(t[0],t[1])}iniciar(e,t){this.tempoNaFase=0,this.descanso.ir(0),this.apoio.ir(0),this.guidao.ir(0),this.corpo.ir(0),this.mao.ir(0),this.toque.ir(0),this.coreografia=`nenhuma`,this.versaoCoreografia++,this.etapaNeutro=0,this.tDesligado=0,this.tLigado=0,this.arrasto=0,this.andando=e>.14,this.sortearParada(),e>.5?(this.fase=`rodando`,this.peE.ir(`pedaleira`),this.peD.ir(`pedaleira`),this.molaPernas.ir(0)):t?(this.fase=`parado`,this.peE.ir(`chao`),this.peD.ir(`pedaleira`),this.molaPernas.ir(-this.inclinacaoParado)):(this.fase=`emPe`,this.peE.ir(`chao`),this.peD.ir(`pedaleira`),this.descanso.ir(1),this.apoio.ir(1),this.guidao.ir(1),this.coreografia=`descer`,this.corpo.ir(1),this.tDesligado=Pg.esperaDescansoS,this.molaPernas.ir(0)),this.inclinacaoPernas=this.molaPernas.x}get foraDaMoto(){return Ng(this.coreografia,this.corpo.u)}get carga(){return Mg(this.coreografia,this.corpo.u)*(1-Lg*hg(this.apoio.u))}get naMoto(){return this.coreografia===`nenhuma`}get progressoFase(){switch(this.fase){case`parando`:return this.peE.avanco(`chao`);case`saindo`:return this.soltou?this.peE.avanco(`pedaleira`):0;case`baixandoDescanso`:return X(.25*this.peD.avanco(`chao`)+.2*(this.descanso.u>0?1:this.peE.avanco(`descanso`))+.55*this.descanso.u,0,1);case`recolhendoDescanso`:return X(.25*(this.descanso.u<1?1:this.peE.avanco(`descanso`))+.75*(1-this.descanso.u),0,1);case`apoiandoMoto`:return this.apoio.u;case`levantandoMoto`:return 1-this.apoio.u;case`descendo`:return this.corpo.u;case`montando`:return this.coreografia===`descer`?1-this.corpo.u:this.corpo.u;default:return 0}}passo(e,t){this.tempoNaFase+=t,this.pedeNeutro=!1,this.andando=e.vDados>(this.andando?.06:.14);let n=this.andando;this.tDesligado=e.ligado||e.semSinal?0:this.tDesligado+t,this.tLigado=e.ligado?this.tLigado+t:0,this.tParadoDados=n?0:this.tParadoDados+t,this.arrasto=this.peE.em===`chao`?this.arrasto+e.vDados*t:0,this.fase===`parado`&&e.vDados<.12&&this.arrasto>Fg.passoM&&(this.arrasto=0);let r=n||this.tLigado>=Pg.esperaLigadoS,i=!n&&this.tDesligado>=Pg.esperaDescansoS,a=1+2*Q(Z(e.vDados,.6,5)),o=e.vDados>1.2,s=0,c=4.4;switch(this.fase){case`rodando`:{this.peD.passo(`pedaleira`,.55,t);let n=e.a<-.3?(e.v-Fg.tocaMs)/-e.a:99,r=e.v<Fg.saiMs&&e.a<.15,i=e.v<3.6&&e.a<-1.2&&n<.52;(r||i)&&!(e.peOcupado&&n>.2)&&this.mudar(`parando`);break}case`parando`:{this.peD.passo(`pedaleira`,.55,t);let r=this.peE.avanco(`chao`),i=e.a<-.2?Math.max(0,e.v-Fg.tocaMs)/-e.a:99,a=e.v+Math.min(0,e.a)*.2,o=e.v*e.v/(2*Math.max(.05,-e.a)),c=r>.7&&(a>.36||o>Fg.arrastoMaximoM&&e.v>.16),l=(1-r)/Math.max(.02,i),u=i<90?1/X(l,1/.95,1/.4):this.duracaoPe;this.peE.passo(`chao`,u,t,c);let d=this.peE.em===`chao`;s=-this.inclinacaoParado*Q(Z(r,.75,1)),e.v>1.75&&e.a>.1||e.vDados>.9&&e.a>.5||this.arrasto>Fg.arrastoMaximoM?this.mudar(`saindo`):d&&e.v<.06&&!n&&this.mudar(`parado`);break}case`parado`:s=this.passoParado(e,i,t);break;case`saindo`:if(!this.soltou){s=-this.inclinacaoParado*(1-Q(Z(e.vDados,.15,.9)));let t=this.arrasto+e.vDados*Ig;t>=this.soltaM&&e.vDados>=Fg.soltaMs||t>=Fg.soltaLimiteM?this.soltou=!0:this.tParadoDados>.3&&e.v<.08&&this.mudar(`parado`)}if(this.peD.em!==`pedaleira`&&this.peD.passo(`pedaleira`,mg(.55,.42,Z(e.v,1,5)),t),this.soltou){c=6;let n=this.peE.passo(`pedaleira`,Pg.pePedaleiraS/(1+.5*Z(e.v,3,8)),t);n&&this.peD.em===`pedaleira`?this.mudar(`rodando`):!n&&e.v<.95&&e.a<-.4&&this.mudar(`parando`)}break;case`baixandoDescanso`:if(s=this.descanso.u>=1?-1.2*Y:1.3*Y*Q(Z(this.peD.avanco(`chao`),.5,1)),r){this.mudar(`recolhendoDescanso`);break}if(!this.peD.passo(`chao`,.72,t))break;if(this.descanso.u<1){if(this.molaPernas.x>-.3*Y||this.descanso.u>0){let e=this.prepararToque(0,t);this.peE.passo(`descanso`,.55,t)&&e&&this.descanso.passo(1,.62,t)}}else this.peE.passo(`chao`,.5,t)&&this.mudar(`apoiandoMoto`);break;case`apoiandoMoto`:{if(s=-1.2*Y*(1-hg(this.apoio.u)),r){this.mudar(`levantandoMoto`);break}let e=this.apoio.passo(1,Pg.apoiarS,t)>=1,n=this.apoio.u>.08&&this.peD.passo(`pedaleira`,.78,t);e&&n&&this.tempoNaFase>Pg.apoiarS+.3&&(this.comecarCoreografia(`descer`),this.mudar(`descendo`));break}case`descendo`:if(r&&this.corpo.u<.44){this.mudar(`montando`);break}this.corpo.passo(1,r?this.duracaoCorpo/(1.5*a):this.duracaoCorpo,t)>=1&&this.mudar(`emPe`);break;case`emPe`:r&&(this.comecarCoreografia(`montar`),this.mudar(`montando`));break;case`montando`:{let r=!n&&!e.ligado&&this.tDesligado>.8&&!e.semSinal;if(this.coreografia===`descer`){if(r){this.mudar(`descendo`);break}this.corpo.passo(-1,this.duracaoCorpo/(1.15*a),t)<=0&&this.terminarCoreografia(`levantandoMoto`)}else{let e=r&&this.corpo.u<.35;this.corpo.passo(e?-1:1,this.duracaoCorpo/a,t),e&&this.corpo.u<=0?this.mudar(`emPe`):this.corpo.u>=1&&this.terminarCoreografia(`levantandoMoto`)}n&&this.desapoiar(.85/a,t);break}case`levantandoMoto`:{if(i){this.mudar(`apoiandoMoto`);break}s=.9*Y*hg(1-this.apoio.u),this.desapoiar(Pg.levantarS/a,t);let e=n?this.peD.passo(`pedaleira`,.5,t):this.apoio.u<.6&&this.peD.passo(`chao`,.62,t);this.apoio.u<=0&&this.guidao.u<=.02&&e&&this.mudar(`recolhendoDescanso`);break}case`recolhendoDescanso`:if(s=.9*Y,i){this.mudar(`baixandoDescanso`);break}if(o)this.descanso.passo(-1,.4,t);else if(this.descanso.u>0){let e=this.prepararToque(1,t);this.peE.passo(`descanso`,.46/a,t)&&e&&this.descanso.passo(-1,.52/a,t)}this.descanso.u<=0&&(n?this.mudar(`saindo`):this.peE.passo(`chao`,.46,t)&&this.mudar(`parado`))}this.fase===`emPe`||this.coreografia===`descer`&&this.corpo.u>jg.descer||this.coreografia===`montar`&&this.corpo.u<jg.montar?this.guidao.passo(1,Pg.guidaoS,t):this.guidao.passo(-1,Pg.guidaoS*.85/a,t),(this.fase!==`parado`||n)&&this.mao.passo(-1,.36,t),this.inclinacaoPernas=this.molaPernas.passo(s,c,1,t)}terminarCoreografia(e){this.coreografia=`nenhuma`,this.versaoCoreografia++,this.corpo.ir(0),this.mudar(e)}prepararToque(e,t){return this.peE.avanco(`descanso`)<=0?this.toque.ir(e):this.toque.passo(e===1?1:-1,.42,t),this.toque.u===e}desapoiar(e,t){this.apoio.passo(-1,e,t)}passoParado(e,t,n){let r=-this.inclinacaoParado;if(this.andando)return this.mudar(`saindo`),r;let i=this.sorteio;return this.tEtapa+=n,this.etapaNeutro===0?this.peE.em===`chao`?this.peD.em===`pedaleira`?e.ligado&&e.marcha===1&&this.tempoNaFase>this.tNeutro&&this.etapa(1):this.peD.passo(`pedaleira`,.6,n,this.molaPernas.x>-.9*Y):this.peE.passo(`chao`,.5,n):!e.ligado||e.semSinal?this.peE.passo(`chao`,.45,n)?this.etapa(0):r=2*Y:this.etapaNeutro===1?(this.peD.avanco(`chao`)>.6&&(r=2.1*Y),this.peD.passo(`chao`,.68,n)&&this.molaPernas.x>.6*Y&&this.etapa(2)):this.etapaNeutro===2?(r=2.1*Y,this.peE.passo(`pedaleira`,.62,n)&&this.tEtapa>.75&&(this.pedeNeutro=!0,this.etapa(3))):this.etapaNeutro===3&&(r=2.1*Y,this.tEtapa>.55&&this.peE.passo(`chao`,.62,n)&&this.etapa(0)),this.tMao-=n,e.ligado&&!e.semSinal&&e.marcha===0&&this.etapaNeutro===0?this.maoFica>0?(this.mao.passo(1,Pg.maoNaCoxaS,n)>=1&&(this.maoFica-=n),this.maoFica<=0&&(this.tMao=i.entre(9,22))):(this.mao.passo(-1,Pg.maoNaCoxaS,n),this.tMao<=0&&this.mao.u<=0&&(i.chance(.7)?this.maoFica=i.entre(3,6):this.tMao=i.entre(6,14))):(this.mao.passo(-1,.6,n),this.maoFica=0,this.tMao=Math.max(this.tMao,2)),t&&this.etapaNeutro===0&&this.peE.em===`chao`&&this.mao.u<=0&&this.mudar(`baixandoDescanso`),r}etapa(e){this.etapaNeutro=e,this.tEtapa=0}get guidaoEstacionado(){return hg(this.guidao.u)}static noChao(e){let t=hg(e.percurso.u),n=+(e.de===`chao`),r=+(e.para===`chao`);return e.de===e.para?n:mg(n,r,t)}},Bg={movimentoS:[.25,.45],pausaS:[.7,2.2],retrovisorS:[8,20],painelS:[14,34],alertaS:[2.6,3.4],limiteRad:78*Y},Vg=.07,Hg=class{guinada=0;arfagem=5*Y;sorteio;alvo=`estrada`;alvoG=0;alvoA=5*Y;deG=0;deA=5*Y;embaloG=0;embaloA=0;desde=1;t=1;duracao=.3;fica=1;ateRetrovisor=10;atePainel=20;ateAlerta=1;faseAnterior=`parado`;olhouChao=!1;lado=1;estradaG=0;estradaPossivel=0;filtroEstrada=new bg;filtroG=new bg;filtroA=new bg(5*Y);constructor(e){this.sorteio=e,this.ateRetrovisor=e.entre(3,Bg.retrovisorS[1]),this.atePainel=e.entre(6,Bg.painelS[1]),this.lado=e.sinal()}passoEstrada(e,t){let n=X(e.v*1.7,5,38),r=_g(e.curvaturaAntecipada*n*.95,56*Y),i=3.4*t;this.estradaPossivel+=X(r-this.estradaPossivel,-i,i),this.estradaG=this.filtroEstrada.passo(this.estradaPossivel,16,1,t)}estradaA(e){return mg(9,4,Z(e.v,2,14))*Y}olhar(e,t,n,r,i){this.deG=this.filtroG.x,this.deA=this.filtroA.x,this.embaloG=this.filtroG.v*Vg,this.embaloA=this.filtroA.v*Vg,this.desde=0,this.alvo=e,this.alvoG=t,this.alvoA=n;let a=t+(e===`estrada`?this.estradaG:0),o=n+(e===`estrada`?this.estradaA(i):0),s=Math.hypot(a-this.deG,o-this.deA);this.duracao=mg(Bg.movimentoS[0],Bg.movimentoS[1],Z(s,4*Y,62*Y))*this.sorteio.entre(.94,1.06),this.t=0,this.fica=r}sortearAndando(e){let t=this.sorteio,n=Math.abs(e.curvaturaAntecipada)<.02;if(this.ateRetrovisor<=0&&n&&e.v>2.5)this.ateRetrovisor=t.entre(Bg.retrovisorS[0],Bg.retrovisorS[1]),this.lado=t.chance(.7)?-this.lado:this.lado,this.olhar(`fixo`,this.lado*t.entre(27,33)*Y,t.entre(6,10)*Y,t.entre(.36,.6),e);else if(this.atePainel<=0&&n)this.atePainel=t.entre(Bg.painelS[0],Bg.painelS[1]),this.olhar(`fixo`,t.entre(-2,2)*Y,t.entre(25,30)*Y,t.entre(.32,.5),e);else{let n=mg(1,.5,Z(Math.abs(e.curvaturaAntecipada),0,.05));this.olhar(`estrada`,t.entre(-5.5,5.5)*n*Y,t.entre(-1.5,3)*Y,t.entre(.9,Bg.pausaS[1]),e)}}sortearParado(e){let t=this.sorteio,n=t.proximo(),r=t.entre(Bg.pausaS[0],Bg.pausaS[1]);n<.3?this.olhar(`fixo`,t.entre(-9,9)*Y,t.entre(1,7)*Y,r,e):n<.72?(this.lado=t.chance(.75)?-this.lado:this.lado,this.olhar(`fixo`,this.lado*t.entre(22,62)*Y,t.entre(-1,7)*Y,r,e)):n<.84?this.olhar(`fixo`,t.sinal()*t.entre(28,34)*Y,t.entre(8,12)*Y,t.entre(.7,1.2),e):this.olhar(`fixo`,t.entre(-4,4)*Y,t.entre(24,32)*Y,t.entre(.7,1.5),e)}sortearEmPe(e){let t=this.sorteio,n=t.proximo(),r=t.entre(Bg.pausaS[0]+.2,Bg.pausaS[1]);n<.28?this.olhar(`fixo`,t.entre(-22,2)*Y,t.entre(0,7)*Y,r,e):n<.48?this.olhar(`fixo`,t.entre(38,62)*Y,t.entre(18,30)*Y,r,e):n<.86?(this.lado=t.chance(.75)?-this.lado:this.lado,this.olhar(`fixo`,(this.lado*t.entre(18,52)-8)*Y,t.entre(-3,7)*Y,r,e)):this.olhar(`fixo`,t.entre(-20,8)*Y,t.entre(18,30)*Y,t.entre(.8,1.6),e)}passo(e,t){let n=this.sorteio;this.t=Math.min(1,this.t+t/this.duracao),this.desde+=t,this.passoEstrada(e,t),this.t>=1&&(this.fica-=t),this.ateRetrovisor-=t,this.atePainel-=t,this.ateAlerta-=t;let r=e.fase!==this.faseAnterior;this.faseAnterior=e.fase;let i=e.fase,a=e.progressoCoreografia;i!==`parando`&&i!==`parado`&&(this.olhouChao=!1),e.semSinal?(this.alvo!==`estrada`||this.alvoG!==0)&&this.olhar(`estrada`,0,0,99,e):i===`parando`&&!this.olhouChao&&e.peAteChao>.12?(this.olhouChao=!0,n.chance(.6)&&this.olhar(`fixo`,n.entre(-30,-20)*Y,n.entre(24,32)*Y,n.entre(.25,.45),e)):i===`baixandoDescanso`||i===`recolhendoDescanso`?(r||this.fica<=0&&this.t>=1)&&this.olhar(`fixo`,n.entre(-44,-34)*Y,n.entre(36,46)*Y,n.entre(.9,1.6),e):i===`apoiandoMoto`||i===`levantandoMoto`?r?this.olhar(`fixo`,n.entre(-14,-4)*Y,n.entre(16,24)*Y,.9,e):this.fica<=0&&this.t>=1&&this.olhar(`fixo`,n.entre(-30,0)*Y,n.entre(8,26)*Y,n.entre(.6,1.1),e):i===`descendo`||i===`montando`?(r||this.fica<=0&&this.t>=1)&&(i===`descendo`?a<.2?this.olhar(`fixo`,n.entre(-34,-24)*Y,n.entre(36,44)*Y,.35,e):a<.6?this.olhar(`fixo`,n.entre(-12,2)*Y,n.entre(22,30)*Y,.5,e):a<.8?this.olhar(`fixo`,n.entre(4,14)*Y,n.entre(24,32)*Y,.3,e):this.olhar(`fixo`,n.entre(-24,-10)*Y,n.entre(4,10)*Y,.6,e):a<.3?this.olhar(`fixo`,n.entre(14,26)*Y,n.entre(30,38)*Y,.5,e):a<.7?this.olhar(`fixo`,n.entre(-4,10)*Y,n.entre(24,32)*Y,.5,e):this.olhar(`fixo`,n.entre(-6,6)*Y,n.entre(12,22)*Y,.5,e)):e.alerta&&this.ateAlerta<=0&&this.t>=1?(this.ateAlerta=n.entre(Bg.alertaS[0],Bg.alertaS[1]),i===`emPe`?this.olhar(`fixo`,n.entre(40,50)*Y,n.entre(24,30)*Y,n.entre(.6,.9),e):this.olhar(`fixo`,0,n.entre(25,30)*Y,n.entre(.45,.8),e)):i===`rodando`||i===`saindo`||i===`parando`?r&&i===`saindo`||this.alvo===`fixo`&&e.v>3&&this.fica>.7?this.olhar(`estrada`,0,0,n.entre(.8,1.6),e):this.fica<=0&&this.t>=1&&this.sortearAndando(e):this.fica<=0&&this.t>=1&&(i===`emPe`?this.sortearEmPe(e):this.sortearParado(e));let o=hg(this.t),s=1-Math.exp(-this.desde/Vg),c=this.alvoG+(this.alvo===`estrada`?this.estradaG:0),l=this.alvoA+(this.alvo===`estrada`?this.estradaA(e):0);this.guinada=this.filtroG.passo(_g(mg(this.deG+this.embaloG*s,c,o),Bg.limiteRad*1.4),34,1,t),this.arfagem=this.filtroA.passo(mg(this.deA+this.embaloA*s,l,o),34,1,t)}},Ug=[{onda:5.2,amplitude:.0062},{onda:2.1,amplitude:.0034},{onda:.82,amplitude:.0013},{onda:.36,amplitude:45e-5}],Wg=.36,Gg=.3,Kg=2.6;function qg(e,t,n=1){if(e<1||sg(e*5+1,t)>=Wg*n)return null;let r=sg(e*5+2,t),i=sg(e*5+3,t),a=r<.5?`buraco`:r<.82?`lombada`:`costela`,o=a===`buraco`?mg(.32,.55,i):a===`lombada`?mg(.45,.9,i):mg(1.8,3,i),s=sg(e*5+4,t),c=a===`buraco`?-mg(.018,.042,s):a===`lombada`?mg(.022,.05,s):mg(.006,.011,s);return{tipo:a,centro:(e+mg(.15,.85,sg(e*5+5,t)))*46,meio:o,altura:c}}function Jg(e,t){let n=Math.abs(t-e.centro)/e.meio;if(n>=1)return 0;if(e.tipo===`costela`){let r=(t-e.centro)/.62;return e.altura*hg((1-n)*2.2)*Math.sin(2*Math.PI*r)}return e.altura*hg(Z(n,1,.12))}var Yg=class{rugosidade=1;obstaculos=1;semente;leitores;decididos=new Map;constructor(e){this.semente=e,this.leitores=[0,1,2].map(()=>({numero:NaN,perto:[null,null,null],camadas:Ug.map((t,n)=>new ug(e+17*(n+1))),qualidade:new ug(e+7)}))}carregar(e,t){if(t!==e.numero){e.numero=t;for(let n=0;n<3;n++)e.perto[n]=this.obstaculo(t-1+n);if(this.decididos.size>24)for(let e of this.decididos.keys())e<t-6&&this.decididos.delete(e)}}obstaculo(e){let t=this.decididos.get(e);return t===void 0&&(t=qg(e,this.semente,this.obstaculos),this.decididos.set(e,t)),t}presenca(e){return Q(Z(e,Gg,Kg))}altura(e,t=2){let n=this.leitores[t],r=0;for(let t=0;t<Ug.length;t++)r+=Ug[t].amplitude*n.camadas[t].ler(e/(Ug[t].onda*.5));r*=mg(.55,1.35,.5+.5*X(n.qualidade.ler(e/38),-1,1))*this.rugosidade,this.carregar(n,Math.floor(e/46));for(let t=0;t<3;t++){let i=n.perto[t];i&&(r+=Jg(i,e))}return r}impactoAFrente(e,t){let n=this.leitores[1];this.carregar(n,Math.floor(e/46));let r=0;for(let i=0;i<3;i++){let a=n.perto[i];if(!a)continue;let o=a.centro-a.meio,s=a.centro+a.meio;o<e+t&&s>e&&(r=Math.max(r,a.tipo===`costela`?a.altura*2.2:Math.abs(a.altura)))}return r}},Xg={massaChassi:112,massaPiloto:60,massaRodaD:13,massaRodaT:16,inerciaArfagem:27,alturaCentroM:.63,parteTraseira:.56,bancoAtrasM:.2,molaD:6900,molaT:17200,progressaoD:2.2,progressaoT:2.8,compressaoD:430,retornoD:900,compressaoT:820,retornoT:1750,molaPneu:135e3,amortecimentoPneu:420,forcaMaximaPneu:9e3,batente:26e6,folgaBatenteM:.02,batenteMaximo:7e3,sagD:.29,sagT:.3,subidaMaximaPiso:4,arfagemLivre:.17,molaArfagem:26e3,amortecimentoArfagem:900,hzBanco:3,zetaBanco:.5,hzPernas:1.7,zetaPernas:.75,antiAfundamento:.5},Zg=4,Qg=class{y=0;vy=0;ang=0;w=0;yD=0;vD=0;yT=0;vT=0;yP=0;vP=0;aceleracaoVertical=0;compressaoD=0;compressaoT=0;contatoD=!0;contatoT=!0;cursoD;cursoT;frente;tras;sagD;sagT;pesoD;pesoT;massaTotal;entreEixos;pisoDAnt=0;pisoTAnt=0;constructor(e,t,n){let r=Xg;this.entreEixos=e,this.cursoD=t,this.cursoT=n,this.frente=e*r.parteTraseira,this.tras=e-this.frente,this.sagD=t*r.sagD,this.sagT=n*r.sagT;let i=r.massaChassi+r.massaPiloto;this.massaTotal=i+r.massaRodaD+r.massaRodaT,this.pesoD=(i*(1-r.parteTraseira)+r.massaRodaD)*fg,this.pesoT=(i*r.parteTraseira+r.massaRodaT)*fg}get centroZ(){return this.entreEixos/2-this.frente}get alturaNaOrigem(){return this.y+this.centroZ*this.ang}get alturaBanco(){return this.y+Xg.bancoAtrasM*this.ang}get relativoBanco(){return this.yP-this.alturaBanco}iniciar(e){if(this.y=this.vy=this.ang=this.w=0,this.yD=this.vD=this.yT=this.vT=0,this.yP=this.vP=0,this.pisoDAnt=this.pisoTAnt=0,this.compressaoD=this.compressaoT=0,e<1){let t={pisoD:0,pisoT:0,aceleracao:0,carga:e,alivio:0,apoio:1-e};for(let e=0;e<960;e++)this.passo(t,1/240)}}forca(e,t,n){let r=Xg,i=n?r.molaD:r.molaT,a=n?r.progressaoD:r.progressaoT,o=t>0?n?r.compressaoD:r.compressaoT:n?r.retornoD:r.retornoT,s=n?this.sagD:this.sagT,c=n?this.cursoD:this.cursoT,l=i*e*(1+a*Math.max(0,e))+o*t/(1+Math.abs(t)*.9),u=c-s-r.folgaBatenteM;e>u&&(l+=Math.min(r.batenteMaximo,r.batente*(e-u)*(e-u)+45e3*(e-u)*X(t,0,3)));let d=-s+r.folgaBatenteM;return e<d&&(l-=Math.min(r.batenteMaximo,r.batente*(d-e)*(d-e)-45e3*(d-e)*X(t,-3,0))),l}segurarCurso(e){let t=Xg,n=e?-this.frente:this.tras,r=e?this.sagD:this.sagT,i=e?this.cursoD:this.cursoT,a=1/(e?t.massaRodaD:t.massaRodaT),o=a+1/t.massaChassi+n*n/t.inerciaArfagem,s=(e?this.yD:this.yT)-(this.y+n*this.ang),c=s>i-r?s-(i-r):s<-r?s+r:0;if(c===0)return;let l=(e?this.vD:this.vT)-(this.vy+n*this.w),u=c/o,d=l*c>0?l/o:0;e?(this.yD-=u*a,this.vD-=d*a):(this.yT-=u*a,this.vT-=d*a),this.y+=u/t.massaChassi,this.vy+=d/t.massaChassi,this.ang+=u*n/t.inerciaArfagem,this.w+=d*n/t.inerciaArfagem}passo(e,t){let n=Xg,r=t/Zg,i=n.subidaMaximaPiso*t,a=this.pisoDAnt+X(e.pisoD-this.pisoDAnt,-i,i),o=this.pisoTAnt+X(e.pisoT-this.pisoTAnt,-i,i),s=(a-this.pisoDAnt)/t,c=(o-this.pisoTAnt)/t,l=X(e.carga,0,1),u=Z(e.alivio,0,.03),d=n.hzBanco+(n.hzPernas-n.hzBanco)*u,f=n.zetaBanco+(n.zetaPernas-n.zetaBanco)*u,p=n.massaPiloto*(2*Math.PI*d)**2,m=2*f*Math.sqrt(p*n.massaPiloto),h=e.aceleracao,g=-this.massaTotal*h*n.alturaCentroM*(h>0?1-n.antiAfundamento:1),_=n.massaPiloto*fg*(1-l),v=Q(e.apoio)*(1-l)*60,y=0;for(let t=0;t<Zg;t++){let i=(t+1)/Zg,u=this.pisoDAnt+(a-this.pisoDAnt)*i,d=this.pisoTAnt+(o-this.pisoTAnt)*i,f=this.yD-(this.y-this.frente*this.ang),h=this.yT-(this.y+this.tras*this.ang),b=this.vD-(this.vy-this.frente*this.w),x=this.vT-(this.vy+this.tras*this.w),S=this.forca(f,b,!0),C=this.forca(h,x,!1),w=this.y+n.bancoAtrasM*this.ang,T=this.vy+n.bancoAtrasM*this.w,E=(p*(w+e.alivio-this.yP)+m*(T-this.vP))*l,D=-n.massaPiloto*fg*l;E=D+vg(E-D,25);let O=n.molaPneu*(u-this.yD)+n.amortecimentoPneu*(s-this.vD),k=n.molaPneu*(d-this.yT)+n.amortecimentoPneu*(c-this.vT);this.contatoD=O>-this.pesoD,this.contatoT=k>-this.pesoT,O=X(O,-this.pesoD,n.forcaMaximaPneu),k=X(k,-this.pesoT,n.forcaMaximaPneu);let A=Math.abs(this.ang)-n.arfagemLivre,ee=A>0?-Math.sign(this.ang)*n.molaArfagem*A-n.amortecimentoArfagem*this.w:0,j=(S+C-E+_+v)/n.massaChassi,M=(-this.frente*S+this.tras*C-n.bancoAtrasM*(E-_)+g+ee)/n.inerciaArfagem;y+=j,this.vy+=j*r,this.w+=M*r,this.vD+=(O-S)/n.massaRodaD*r,this.vT+=(k-C)/n.massaRodaT*r,this.vP+=E/n.massaPiloto*r,this.y+=this.vy*r,this.ang+=this.w*r,this.yD+=this.vD*r,this.yT+=this.vT*r,this.yP+=this.vP*r,this.segurarCurso(!0),this.segurarCurso(!1)}if(l<1){let e=(1-l)*Math.min(1,t*30);this.yP+=(this.alturaBanco-this.yP)*e,this.vP+=(this.vy-this.vP)*e}this.aceleracaoVertical+=(y/Zg-this.aceleracaoVertical)*Math.min(1,t*60),this.pisoDAnt=a,this.pisoTAnt=o,this.compressaoD=X(this.yD-(this.y-this.frente*this.ang),-this.sagD,this.cursoD-this.sagD),this.compressaoT=X(this.yT-(this.y+this.tras*this.ang),-this.sagT,this.cursoT-this.sagT)}},$g=[15,28,42,58],e_=[10,22,34,48],t_=70*Math.PI/180,n_={referenciaS:.48,fecha:[0,.13],puxa:[.04,.16],pe:[.13,.2,.225,.32],engata:.2,solta:[.23,.43],abre:[.31,.48]},r_={subir:.44,reduzir:.46},i_=.2,a_=1.2,o_={vai:.5,volta:.52},s_=[0,290,185,136,108,91],c_=1400,l_=2,u_=.8,d_=.55,f_=class{marcha=0;rpm=0;acelerador=0;embreagem=0;freioDianteiro=0;freioTraseiro=0;cambio=0;prepara=0;dedosEmbreagem=0;dedosFreio=0;tranco=0;largada=99;sorteio;ruidoPunho;ruidoMotor;etapa=`livre`;sentido=1;tEtapa=0;duracao=n_.referenciaS;descanso=0;desvio=0;aNaTroca=0;clique=99;segura=.1;soltura=new Sg(1);baseAcelerador=new bg;mAcelerador=new bg;mEmbreagem=new bg;mFreioD=new bg;mFreioT=new bg;mCambio=new bg;mPrepara=new bg;mTranco=new bg;dedosE=new Sg;dedosF=new Sg;constructor(e,t){this.sorteio=e,this.ruidoPunho=new ug(t+3),this.ruidoMotor=new ug(t+5),this.sortearDesvio(),this.segura=e.entre(.04,.16)}iniciar(e,t){let n=e*3.6,r=1;for(let e=0;e<$g.length;e++)n>($g[e]+e_[e])/2&&(r=e+2);this.marcha=r,this.soltura.ir(+(e>l_||!t)),this.embreagem=e>l_||!t?0:1,this.mEmbreagem.ir(this.embreagem),this.dedosE.ir(this.embreagem),this.dedosEmbreagem=this.embreagem,this.rpm=t?this.rpmEngatada(e):0,this.etapa=`livre`,this.largada=99;let i=t&&e>1?this.demanda(e,0):0;this.baseAcelerador.ir(i),this.mAcelerador.ir(i),this.acelerador=i}get peOcupado(){return this.etapa===`trocando`?this.tEtapa<this.duracao*.6:this.etapa===`preparando`||this.clique<.32}get trocando(){return this.etapa===`trocando`}cliqueNeutro(){this.marcha===1&&this.clique>.4&&(this.clique=0)}sortearDesvio(){this.desvio=this.sorteio.entre(-1.2,1.4)}rpmEngatada(e){return Math.max(c_,e*3.6*s_[this.marcha])}demanda(e,t){let n=.15+.0022*e*e,r=Math.max(0,t+n);return X(.055+.05*r+.0035*e*r,0,.62)*Z(t,-.5,-.12)}passo(e,t){let n=e.motorLigado&&e.naMoto,r=e.andando||e.v>.4;this.descanso=Math.max(0,this.descanso-t),this.clique+=t,this.clique-t<.15&&this.clique>=.15&&this.marcha===1&&(this.marcha=0);let i=e.a<-2.5&&this.marcha===2?mg(.56,1.02,Z(e.a,-2.5,-5)):.56,a=(e.v+X(e.a,-6,4)*i)*3.6,o=this.marcha>=1&&this.marcha<5&&e.a>-.25&&a>$g[this.marcha-1]+this.desvio&&this.soltura.u>=1,s=e.a<-.3?e.v/-e.a:1/0,c=this.marcha>1&&s>a_&&a<e_[this.marcha-2]+this.desvio*.7;if(this.etapa===`livre`&&this.descanso<=0&&r&&e.peEsquerdoNaPedaleira&&e.naMoto&&e.maoEsquerdaNaManopla&&(o||c)&&(this.etapa=`preparando`,this.sentido=c?-1:1,this.tEtapa=0),this.etapa===`preparando`){this.tEtapa+=t;let n=this.sentido>0?r_.subir:r_.reduzir,r=this.sentido>0?o:c;!e.peEsquerdoNaPedaleira||!r&&this.tEtapa<n*.5&&p_(a,this.marcha,this.sentido)?(this.etapa=`livre`,this.descanso=.3):this.tEtapa>=n&&(this.etapa=`trocando`,this.tEtapa=0,this.duracao=this.sentido<0&&e.a<-4?this.sorteio.entre(.4,.43):this.sorteio.entre(.41,.54),this.aNaTroca=e.a)}let l=1,u=0,d=0,f=0;if(this.etapa===`trocando`){let n=this.duracao/n_.referenciaS,r=this.tEtapa/n;this.tEtapa+=t;let i=this.tEtapa/n;if(r<n_.engata&&i>=n_.engata&&(this.marcha=X(this.marcha+this.sentido,1,5)),l=1-Q(Z(i,n_.fecha[0],n_.fecha[1]))+Q(Z(i,n_.abre[0],n_.abre[1])),u=Q(Z(i,n_.puxa[0],n_.puxa[1]))-this.volta(Z(i,n_.solta[0],n_.solta[1])),d=this.sentido*gg(i,n_.pe[0],n_.pe[1],n_.pe[2],n_.pe[3]),this.sentido>0){let e=X(this.aNaTroca+.5,.5,2.6);f=-.85*e*gg(i,.03,.11,.3,.42)+.35*e*gg(i,.38,.44,.45,.5)}else f=.25*gg(i,.04,.12,.16,.26)-.75*gg(i,.27,.36,.4,.5);if(i>=n_.referenciaS){this.etapa=`livre`;let t=this.sentido>0;this.sortearDesvio(),this.descanso=t?this.sorteio.entre(.7,1.1):e.a<-2.5?.05:this.sorteio.entre(.25,.5),!t&&e.a<-2.5&&s>1&&this.marcha>1&&e.peEsquerdoNaPedaleira&&a<e_[this.marcha-2]&&(this.etapa=`preparando`,this.tEtapa=r_.reduzir*.6)}}this.clique<.34&&(d+=.5*gg(this.clique,.02,.14,.17,.3)),this.cambio=X(this.mCambio.passo(d,75,1,t),-1,1);let p=this.etapa===`preparando`&&this.tEtapa>=(this.sentido>0?r_.subir:r_.reduzir)-i_||this.etapa===`trocando`&&this.tEtapa<this.duracao*.68?this.sentido:+(this.clique<.25);this.prepara=X(this.mPrepara.passo(p,p===0?19:21,1,t),-1,1),!r&&this.marcha>1&&this.soltura.u<=0&&(this.marcha=1),!e.naMoto&&!e.motorLigado&&!r&&(this.marcha=1);let m=e.andando&&!e.parando,h=e.naMoto&&e.maoEsquerdaNaManopla,g=!1;n&&h&&(this.marcha===0?g=m:r?e.v+X(e.a,-6,0)*.45<l_&&(g=e.parando||e.a<-.35&&this.largada>1.5):g=!0,this.marcha===0&&g&&this.soltura.u<=.02&&(this.marcha=1)),!g&&this.soltura.u<1&&e.naMoto&&r&&this.marcha>0&&n&&(this.largada>90||this.soltura.u<=0)&&(this.largada=0),this.largada+=t,this.soltura.passo(g?-1:1,g?.2:n&&r?u_:.9,t);let _=1-this.perfilSoltura(this.soltura.u);this.embreagem=X(this.mEmbreagem.passo(Math.max(_,u),80,1,t),0,1);let v=0;if(n&&r&&this.marcha>0&&!e.parando&&(v=this.demanda(e.v,e.a)+.012*this.ruidoPunho.ler(e.tempo*.8)*Z(e.a,-.3,0),this.largada<1.4&&e.a>.1)){let t=mg(.25,.47,Z(e.a,.6,3.6));v=Math.max(v,t*gg(this.largada,-.1,.15,.95,1.4))}this.baseAcelerador.passo(v,v<this.baseAcelerador.x?15:9,1,t),this.acelerador=X(this.mAcelerador.passo(Math.max(0,this.baseAcelerador.x)*l,80,1,t),0,1);let y=r?Math.max(0,-e.a-d_):0,b=mg(.45,.75,Z(y,.3,6)),x=X(1.35*b*y/6.5,0,1),S=X(2.4*(1-b)*y/6.5,0,1);!r&&e.naMoto&&e.motorLigado&&(S=.34,x=this.segura),e.peDireitoNoPedal||(S=0),e.naMoto||(x=0);let C=e.naMoto&&(y>.08||e.v<5&&e.a<-.15||!r&&e.motorLigado);this.dedosF.passo(C?1:-1,C?o_.vai:o_.volta,t),this.dedosFreio=this.dedosF.u,this.freioDianteiro=X(this.mFreioD.passo(x*Q(Z(this.dedosF.u,.7,1)),x>this.mFreioD.x?24:18,1,t),0,1),this.freioTraseiro=X(this.mFreioT.passo(S,S>this.mFreioT.x?20:14,1,t),0,1);let w=h&&(this.etapa!==`livre`||this.soltura.u<.98||n&&e.v<3&&this.marcha>0||g);this.dedosE.passo(w?1:-1,w?o_.vai:o_.volta,t),this.dedosEmbreagem=this.dedosE.u;let T=c_+this.acelerador*3800,E=mg(this.marcha>0?this.rpmEngatada(e.v):T,T,Q(this.embreagem*1.15));E+=28*this.ruidoMotor.ler(e.tempo*1.7),e.motorLigado||(E=0),this.rpm+=(E-this.rpm)*yg(t,e.motorLigado?.09:.32),!e.motorLigado&&this.rpm<5&&(this.rpm=0),this.tranco=this.mTranco.passo(f,42,.9,t)}volta(e){return .45*Q(e*1.7)+.55*Q(Z(e,.3,1))}perfilSoltura(e){return .4*Q(e*2.6)+.6*hg(Z(e,.22,1))}};function p_(e,t,n){return n>0?t>=5||e<$g[t-1]-4:t<=1||e>e_[t-2]+4}var m_=1/240,h_=.25,g_=-25*Y,__=.35,v_=class{cin;piso;susp;trans;fases;olhar;corpo;tempo=0;pisoD=0;pisoT=0;inclinacao=0;taxa=0;esterco=0;aTotal=0;jerk=0;motorLigado=!1;rugosidadeAlvo=1;descansoRad=0;op;ruidos;apoioMola=new bg;eFases={vDados:0,v:0,a:0,ligado:!1,semSinal:!1,peOcupado:!1,marcha:0};eTrans={tempo:0,v:0,a:0,motorLigado:!1,andando:!1,parando:!1,naMoto:!0,peEsquerdoNaPedaleira:!1,peDireitoNoPedal:!0,maoEsquerdaNaManopla:!0};eSusp={pisoD:0,pisoT:0,aceleracao:0,carga:1,alivio:0,apoio:0};eOlhar={fase:`parado`,tempoNaFase:0,v:0,curvaturaAntecipada:0,alerta:!1,semSinal:!1,peAteChao:0,progressoCoreografia:0};eCorpo={tempo:0,fase:`parado`,tempoNaFase:0,v:0,a:0,inclinacaoCurva:0,inclinacaoPernas:0,inclinacaoDescanso:0,curvaturaAntecipada:0,esterco:0,largada:99,olharGuinada:0,aceleracaoVertical:0,relativoBanco:0,impacto:0,peEsquerdoNoChao:0,peDireitoNoChao:0,foraDaMoto:0,mao:0,marcha:0,motorLigado:!1};constructor(e,t){this.op=e,this.ruidos=[71,72,73,74].map(e=>new dg(t+e)),this.cin=new Eg(e.entreEixosM),this.piso=new Yg(t),this.susp=new Qg(e.entreEixosM,e.cursoDianteiroM,e.cursoTraseiroM),this.trans=new f_(lg(t+1),t),this.fases=new zg(lg(t+2)),this.olhar=new Hg(lg(t+3)),this.corpo=new Og(lg(t+4),t),this.cin.distancia=lg(t+5).entre(0,30)}iniciar(e,t,n){this.cin.iniciar(e),this.motorLigado=t,this.fases.iniciar(e.velocidade,n),this.trans.iniciar(e.velocidade,t),this.susp.iniciar(this.fases.carga),this.apoioMola.ir(hg(this.fases.apoio.u)),this.atualizarAngulos(0),this.prepararCorpo(),this.corpo.iniciar(this.eCorpo),this.completarCorpo()}completarCorpo(){let e=this.corpo.s;e.olharGuinadaRad=this.olhar.guinada,e.olharArfagemRad=this.olhar.arfagem,e.dedosEmbreagem=this.trans.dedosEmbreagem,e.dedosFreio=this.trans.dedosFreio,e.preparaCambio=this.trans.prepara}atualizarAngulos(e){let t=this.fases,n=this.cin;e>0&&this.apoioMola.passo(hg(t.apoio.u),17,.56,e);let r=X(this.apoioMola.x,-.05,1.08);if(this.descansoRad=this.op.inclinacaoDescansoRad,this.op.limiteDescanso&&t.apoio.u>0){let e=this.op.limiteDescanso(this.susp.alturaNaOrigem,this.susp.ang);Number.isFinite(e)&&(this.descansoRad=X(e,0,25*Y))}let i=this.piso.presenca(n.v)*Math.min(2,this.piso.rugosidade),a=n.inclinacao*(1-X(r,0,1))+t.inclinacaoPernas-this.descansoRad*r+.4*Y*i*this.ruidos[2].ler(n.distancia/8);e>0&&(this.taxa+=((a-this.inclinacao)/e-this.taxa)*yg(e,.02)),this.inclinacao=a;let o=Q(Z(n.v,.15,.7))*(1-Q(Z(n.v,2.4,5))),s=(1-Q(Z(n.v,0,.5)))*(1-r),c=1.15*Y*o*this.ruidos[0].ler(this.tempo*1.25)+.8*Y*s*this.ruidos[1].ler(this.tempo*.11)+.38*Y*i*this.ruidos[3].ler(n.distancia/2.6);this.esterco=n.esterco+n.contraesterco+c+g_*t.guidaoEstacionado}prepararCorpo(){let e=this.fases,t=this.eCorpo,n=this.cin;t.tempo=this.tempo,t.fase=e.fase,t.tempoNaFase=e.tempoNaFase,t.v=n.v,t.a=this.aTotal,t.inclinacaoCurva=n.inclinacao*(1-X(this.apoioMola.x,0,1)),t.inclinacaoPernas=e.inclinacaoPernas,t.inclinacaoDescanso=-this.descansoRad*this.apoioMola.x,t.curvaturaAntecipada=n.curvaturaAntecipada,t.esterco=this.esterco,t.largada=this.trans.largada,t.olharGuinada=this.olhar.guinada,t.aceleracaoVertical=this.susp.aceleracaoVertical,t.relativoBanco=this.susp.relativoBanco,t.peEsquerdoNoChao=zg.noChao(e.peE),t.peDireitoNoChao=zg.noChao(e.peD),t.foraDaMoto=e.foraDaMoto,t.mao=e.mao.u,t.marcha=this.trans.marcha,t.motorLigado=this.motorLigado}passo(e,t,n,r){this.tempo+=r,this.motorLigado=t;let i=this.cin,a=this.fases,o=this.trans,s=n===`semSinal`;i.passo(e,r),this.piso.rugosidade+=(this.rugosidadeAlvo-this.piso.rugosidade)*yg(r,.8);let c=this.eFases;c.vDados=i.vDados,c.v=i.v,c.a=i.a,c.ligado=t,c.semSinal=s,c.peOcupado=o.peOcupado,c.marcha=o.marcha,a.passo(c,r),a.pedeNeutro&&o.cliqueNeutro();let l=this.eTrans;l.tempo=this.tempo,l.v=i.v,l.a=i.a,l.motorLigado=t,l.andando=a.andando,l.parando=a.fase===`parando`,l.naMoto=a.naMoto&&a.fase!==`apoiandoMoto`&&a.fase!==`levantandoMoto`,l.peEsquerdoNaPedaleira=a.peE.em===`pedaleira`,l.peDireitoNoPedal=a.peD.em===`pedaleira`,l.maoEsquerdaNaManopla=a.mao.u<=.02,o.passo(l,r);let u=this.aTotal;this.aTotal=i.a+o.tranco*Q(Z(i.v,.5,2)),this.jerk+=((this.aTotal-u)/r-this.jerk)*yg(r,.018);let d=this.op.entreEixosM/2,f=this.piso.presenca(i.v);this.pisoD=f>0?f*this.piso.altura(i.distancia+d,0):0,this.pisoT=f>0?f*this.piso.altura(i.distancia-d,1):0;let p=this.eSusp;p.pisoD=this.pisoD,p.pisoT=this.pisoT,p.aceleracao=this.aTotal,p.carga=a.carga,p.alivio=this.corpo.s.alivioM,p.apoio=X(this.apoioMola.x,0,1),this.susp.passo(p,r),this.atualizarAngulos(r);let m=this.eOlhar;m.fase=a.fase,m.tempoNaFase=a.tempoNaFase,m.v=i.v,m.curvaturaAntecipada=i.curvaturaAntecipada,m.alerta=n===`alerta`,m.semSinal=s,m.peAteChao=a.peE.avanco(`chao`),m.progressoCoreografia=a.corpo.u,this.olhar.passo(m,r),this.prepararCorpo(),this.eCorpo.impacto=i.v>5?this.piso.impactoAFrente(i.distancia-d,d*2+i.v*.5):0,this.corpo.passo(this.eCorpo,r),this.completarCorpo()}};function y_(){let e=()=>({preso:!1,x:0,z:0,giro:0,passo:0,deX:0,deZ:0,deGiro:0});return{raiz:{valida:!1,x:0,y:0,z:0,giro:0,escala:1,tempo:0},peEsquerdo:e(),peDireito:e()}}function b_(e){let t=e=>({de:e,para:e,u:0});return{tempo:0,fase:`parado`,tempoNaFase:0,progressoFase:0,motorLigado:!1,rpm:0,velocidadeMs:0,aceleracaoLongitudinal:0,aceleracaoLateral:0,trancoLongitudinal:0,curvatura:0,inclinacaoRad:0,taxaInclinacaoRad:0,estercoRad:0,comandos:{acelerador:0,embreagem:0,freioDianteiro:0,freioTraseiro:0,cambio:0,marcha:0},piso:{dianteira:0,traseira:0},suspensao:{dianteira:0,traseira:0},corpo:{verticalM:0,arfagemRad:0,aceleracaoVertical:0},peEsquerdoNoChao:1,peDireitoNoChao:0,descanso:0,apoio:0,foraDaMoto:0,semente:e,distanciaM:0,alturaPisoEm:()=>0,pes:{esquerdo:t(`chao`),direito:t(`pedaleira`)},coreografia:`nenhuma`,progressoCoreografia:0,toqueDescanso:0,cargaPiloto:1,piloto:{troncoArfagemRad:0,troncoRolagemRad:0,troncoGuinadaRad:0,baciaLateralM:0,baciaVerticalM:0,baciaFrenteM:0,olharGuinadaRad:0,olharArfagemRad:5*Y,cabecaRolagemRad:0,cabecaBalancoRad:0,respiracao:0,pesoLateral:0,apertoJoelhoE:0,apertoJoelhoD:0,dedosEmbreagem:0,dedosFreio:0,preparaCambio:0,maoNaCoxa:0,alivioM:0,relaxamento:0},ajustes:{rugosidade:1,obstaculos:1},memoriaPiloto:y_()}}var x_=Object.keys(b_(0).piloto),S_=34+x_.length;function C_(){return{fase:`parado`,progressoFase:0,marcha:0,motorLigado:!1,deE:`chao`,paraE:`chao`,versaoE:0,deD:`pedaleira`,paraD:`pedaleira`,versaoD:0,coreografia:`nenhuma`,versaoC:0}}function w_(e,t){let n=e.fases;t.fase=n.fase,t.progressoFase=n.progressoFase,t.marcha=e.trans.marcha,t.motorLigado=e.motorLigado,t.deE=n.peE.de,t.paraE=n.peE.para,t.versaoE=n.peE.versao,t.deD=n.peD.de,t.paraD=n.peD.para,t.versaoD=n.peD.versao,t.coreografia=n.coreografia,t.versaoC=n.versaoCoreografia}function T_(e,t){let n=e.cin,r=e.trans,i=e.susp,a=e.fases,o=0;t[o++]=e.tempo,t[o++]=a.tempoNaFase,t[o++]=r.rpm,t[o++]=n.v,t[o++]=e.aTotal,t[o++]=n.v*n.v*n.curvatura,t[o++]=e.jerk,t[o++]=n.curvatura,t[o++]=e.inclinacao,t[o++]=e.taxa,t[o++]=e.esterco,t[o++]=r.acelerador,t[o++]=r.embreagem,t[o++]=r.freioDianteiro,t[o++]=r.freioTraseiro,t[o++]=r.cambio,t[o++]=e.pisoD,t[o++]=e.pisoT,t[o++]=i.compressaoD,t[o++]=i.compressaoT,t[o++]=i.alturaNaOrigem,t[o++]=i.ang,t[o++]=i.aceleracaoVertical,t[o++]=zg.noChao(a.peE),t[o++]=zg.noChao(a.peD),t[o++]=hg(a.descanso.u),t[o++]=a.foraDaMoto,t[o++]=n.distancia,t[o++]=a.carga,t[o++]=a.peE.percurso.u,t[o++]=a.peD.percurso.u,t[o++]=a.corpo.u;for(let n of x_)t[o++]=e.corpo.s[n];t[o++]=hg(a.apoio.u),t[o++]=a.toque.u}var E_=e=>{let t=Math.trunc(pg(e.semente??1,1)),n={entreEixosM:X(pg(e.entreEixosM,1.356),.5,4),cursoDianteiroM:X(pg(e.cursoDianteiroM,.18),.04,.4),cursoTraseiroM:X(pg(e.cursoTraseiroM,.15),.04,.4),inclinacaoDescansoRad:X(Math.abs(pg(e.inclinacaoDescansoRad,10*Y)),0,20*Y),limiteDescanso:e.limiteDescanso,semente:t},r=b_(t),i=new Float64Array(S_),a=new Float64Array(S_),o={velocidade:0,inclinacao:0,esterco:0},s={velocidade:0,inclinacao:0,esterco:0},c={velocidade:0,inclinacao:0,esterco:0},l=new v_(n,t),u=!1,d=0,f=C_(),p=C_();r.alturaPisoEm=e=>{let t=l.piso.presenca(r.velocidadeMs);return t>0?t*l.piso.altura(r.distanciaM+pg(e,0)):0};let m=0,h=1;function g(){let e=i[m];return e+(a[m++]-e)*h}function _(e){return e?g():i[m++]}function v(e){let t=e>=1?p:f;m=0,h=e,r.tempo=g();let n=g();r.tempoNaFase=p.fase===f.fase?n:i[1],r.rpm=g(),r.velocidadeMs=g(),r.aceleracaoLongitudinal=g(),r.aceleracaoLateral=g(),r.trancoLongitudinal=g(),r.curvatura=g(),r.inclinacaoRad=g(),r.taxaInclinacaoRad=g(),r.estercoRad=g();let a=r.comandos;a.acelerador=g(),a.embreagem=g(),a.freioDianteiro=g(),a.freioTraseiro=g(),a.cambio=g(),a.marcha=t.marcha,r.piso.dianteira=g(),r.piso.traseira=g(),r.suspensao.dianteira=g(),r.suspensao.traseira=g(),r.corpo.verticalM=g(),r.corpo.arfagemRad=g(),r.corpo.aceleracaoVertical=g(),r.peEsquerdoNoChao=g(),r.peDireitoNoChao=g(),r.descanso=g(),r.foraDaMoto=g(),r.distanciaM=g(),r.cargaPiloto=g();let o=r.pes,s=e>=1;o.esquerdo.de=t.deE,o.esquerdo.para=t.paraE,o.esquerdo.u=_(s||p.versaoE===f.versaoE),o.direito.de=t.deD,o.direito.para=t.paraD,o.direito.u=_(s||p.versaoD===f.versaoD),r.coreografia=t.coreografia,r.progressoCoreografia=_(s||p.versaoC===f.versaoC);for(let e of x_)r.piloto[e]=g();r.apoio=g(),r.toqueDescanso=g(),r.fase=t.fase,r.progressoFase=t.progressoFase,r.motorLigado=t.motorLigado}function y(e,t){l.iniciar(s,e,t),T_(l,a),w_(l,p),i.set(a),w_(l,f),d=0,o.velocidade=s.velocidade,o.inclinacao=s.inclinacao,o.esterco=s.esterco,v(1)}return{estado:r,passo(e,t){let n=e.ligado===!0&&t!==`semSinal`&&t!==`desligado`;if(!u&&!Number.isFinite(e.velocidadeMs))return;Tg(e,o,s);let m=l.fases.fase,h=u&&l.tempo<__&&(m===`parado`||m===`emPe`)&&s.velocidade>2.5;(!u||h)&&(u=!0,y(n,e.ligado===!0&&t!==`desligado`));let g=X(pg(e.dt,0),0,h_);if(!(g>0))return;l.rugosidadeAlvo=X(pg(r.ajustes.rugosidade,1),0,6),l.piso.obstaculos=X(pg(r.ajustes.obstaculos,1),0,3),l.tempo===0&&(l.piso.rugosidade=l.rugosidadeAlvo);let _=d;d+=g;let b=Math.floor(d/m_+1e-9);d=Math.max(0,d-b*m_);for(let e=1;e<=b;e++){let r=X((e*m_-_)/g,0,1);c.velocidade=mg(o.velocidade,s.velocidade,r),c.inclinacao=mg(o.inclinacao,s.inclinacao,r),c.esterco=mg(o.esterco,s.esterco,r),e===b&&(b>1?T_(l,i):i.set(a),w_(l,f)),l.passo(c,n,t,m_)}b>0&&(T_(l,a),w_(l,p)),o.velocidade=s.velocidade,o.inclinacao=s.inclinacao,o.esterco=s.esterco,v(d/m_)},reiniciar(){let e={...r.ajustes};l=new v_(n,t),u=!1,d=0,i.fill(0),a.fill(0);let o=b_(t),{alturaPisoEm:s}=r;Object.assign(r,o,{alturaPisoEm:s,ajustes:e})}}},D_=.3,O_=1.15,k_=`
#ifdef USE_MAP
  // o alfa do mapa só marca as lentes: a moto continua opaca
  diffuseColor.a = opacity;
#endif
`,A_=`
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
`,j_=`
#ifdef USE_LUZES_MOTO
  vLuz = _luz;
#endif
`,M_=`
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
`,N_=`
#if defined( USE_LUZES_MOTO ) && defined( USE_MAP )
  {
    // só a luz é cortada: a lente nunca fica mais escura que apagada
    vec3 semLuz = outgoingLight - emissaoDaLente;
    float picoSem = max( max( semLuz.r, semLuz.g ), semLuz.b );
    float pico = max( max( outgoingLight.r, outgoingLight.g ), outgoingLight.b );
    float teto = max( ${O_.toFixed(3)}, picoSem );
    float k = pico > teto ? clamp( ( teto - picoSem ) / max( pico - picoSem, 1e-4 ), 0.0, 1.0 ) : 1.0;
    outgoingLight = semLuz + k * emissaoDaLente;
  }
#endif
`,P_={farol:1,lanterna:.5,freio:1.4,pisca:1.6},F_=class extends z{isMaterialMoto=!0;defaultAttributeValues={_luz:[0,0,0,1]};pintura={corPintura:{value:new h(1,1,1)},corLetra:{value:new h(1,1,1)},usarPintura:{value:0},brilhoBase:{value:D_},artE:{value:new We(2,2,-1,-1)},artD:{value:new We(2,2,-1,-1)}};luzes={luzFarol:{value:0},luzLanterna:{value:0},luzPiscaE:{value:0},luzPiscaD:{value:0}};get comLuzes(){return this.defines?.USE_LUZES_MOTO!==void 0}ligarLuzes(){this.defines={...this.defines,USE_LUZES_MOTO:``}}acender(e,t,n,r){let i=this.luzes;i.luzFarol.value=e,i.luzLanterna.value=t,i.luzPiscaE.value=n,i.luzPiscaD.value=r}constructor(e){super(e),this.onBeforeCompile=e=>{Object.assign(e.uniforms,this.pintura,this.luzes),e.vertexShader=e.vertexShader.replace(`void main() {`,`#ifdef USE_LUZES_MOTO
attribute vec4 _luz;
varying vec4 vLuz;
#endif
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+j_),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`#ifdef USE_LUZES_MOTO
varying vec4 vLuz;
uniform float luzFarol;
uniform float luzLanterna;
uniform float luzPiscaE;
uniform float luzPiscaD;
#endif
void main() {`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+M_).replace(`#include <opaque_fragment>`,N_+`#include <opaque_fragment>`).replace(`uniform vec3 diffuse;`,`uniform vec3 diffuse;
uniform vec3 corPintura;
uniform vec3 corLetra;
uniform float usarPintura;
uniform float brilhoBase;
uniform vec4 artE;
uniform vec4 artD;`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+k_+A_)}}customProgramCacheKey(){return`moto-pintura-2`}copy(e){super.copy(e);let t=e.pintura;return t&&(this.pintura.corPintura.value.copy(t.corPintura.value),this.pintura.corLetra.value.copy(t.corLetra.value),this.pintura.usarPintura.value=t.usarPintura.value,this.pintura.brilhoBase.value=t.brilhoBase.value,this.pintura.artE.value.copy(t.artE.value),this.pintura.artD.value.copy(t.artD.value)),this}definirPintura(e){let t=!!e&&/^#?[0-9a-f]{6}$/i.test(e);if(this.pintura.usarPintura.value=+!!t,!t){this.color.setRGB(1,1,1);return}let n=this.pintura.corPintura.value.set(e.startsWith(`#`)?e:`#${e}`),r=n.clone().convertLinearToSRGB(),i=e=>(240+Math.round(Math.min(1,Math.max(0,e))*15))/255;this.color.setRGB(i(r.r),i(r.g),i(r.b),`srgb`);let a=.2126*n.r+.7152*n.g+.0722*n.b;this.pintura.corLetra.value.setRGB(a>.35?.02:1,a>.35?.02:1,a>.35?.02:1)}};function I_(e){return e.length>0&&e.every(e=>e.userData?.mascaraPintura===1)}function L_(e,t){return t&&e.mascaraPintura?t.toLowerCase():``}function R_(e,t){let n=L_(e,t),r=e.copiasLivres.get(n)?.pop();if(r)return r;let i=n?B_(e,n):e.materiais,a=new Map,o=e=>{let t=e.clone();return e.comLuzes&&t.ligarLuzes(),t};for(let[t,n]of e.materiais){let e=i.get(t)??n;a.set(t,{opaco:o(e.opaco),translucido:o(e.translucido)})}return a}function z_(e,t,n){for(let e of n.values())for(let t of[e.opaco,e.translucido])t.acender?.(0,0,0,0);let r=L_(e,t),i=e.copiasLivres.get(r);i?i.includes(n)||i.push(n):e.copiasLivres.set(r,[n])}function B_(e,t){let n=t.toLowerCase(),r=e.pinturas.get(n);if(!r){r=new Map;for(let[t,i]of e.materiais){let e=i.opaco.clone(),a=i.translucido.clone();for(let[t,n]of[[i.opaco,e],[i.translucido,a]])t.comLuzes&&n.ligarLuzes();e.definirPintura?.(n),a.definirPintura?.(n),r.set(t,{opaco:e,translucido:a})}e.pinturas.set(n,r)}return r}var V_=`malha_elo_`,H_=.42,U_=15e3,W_=()=>({BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_COA_SUPABASE_ANON_KEY:`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBrYXhiaXRzcXhqeGpsd25oamhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyNTM2MzQsImV4cCI6MjEwMDgyOTYzNH0.XAxLopSqYef5vfW5sY6Pbv-EOoFdqwSeJpXwnqi9m8Q`,VITE_COA_SUPABASE_URL:`https://pkaxbitsqxjxjlwnhjhd.supabase.co`,VITE_COA_TRACKER_WS_URL:`wss://34-28-129-150.sslip.io/coa`,VITE_COA_WEB:`1`}).BASE_URL??`/`;function G_(e){return`${W_()}modelos/real/moto-${e}.glb`}function K_(e){let t=e;t.side=2,t.transparent=!1,t.blending=0,t.forceSinglePass=!0;let n=t.clone();return t.comLuzes&&n.ligarLuzes(),n.name=`${t.name}-translucido`,n.transparent=!0,n.blending=1,n.opacity=H_,{opaco:t,translucido:n}}var q_=e=>{let t=new Jl;return t.setMeshoptDecoder(_a),t.loadAsync(e).then(e=>e.scene)};function J_(e,t,n){e.updateMatrixWorld(!0);let r=[],i=new Map,a=new Map,o=null,s=0;if(e.traverse(e=>{let t=e;if(!t.isMesh)return;let c=t.parent;for(;c&&!n.has(c.name);)c=c.parent;if(!c)return;let l=new m().copy(c.matrixWorld).invert().multiply(t.matrixWorld),u=t.material,d=a.get(u);d||(d=new F_().copy(u),d.pintura.brilhoBase.value=u.userData?.brilhoPintura??.3,u.userData?.mascaraLuzes===1&&d.ligarLuzes(),a.set(u,d)),o??=t.userData?.adesivo??null;let f=Object.keys(t.morphTargetDictionary??{})[0]??null,p=t.name.startsWith(V_),h=p?`-elos`:f?`-deforma`:``,g=d.name+h;for(let e of Y_(d))e.anisotropy=4;if(!i.has(g)){let e=h?d.clone():d;h&&d.comLuzes&&e.ligarLuzes(),e.name=g,i.set(g,K_(e))}let _=t.geometry,v=(_.index?_.index.count:_.getAttribute(`position`).count)/3;r.push({nome:t.name,no:c.name,geometria:_,material:g,matriz:l,deformacao:f,elo:p,triangulos:v}),p||(s+=v)}),r.length===0)throw Error(`o GLB da moto não tem as malhas esperadas`);let c=o;if(c)for(let e of i.values())for(let t of[e.opaco,e.translucido])t.pintura.artE.value.fromArray(c.esquerdo),t.pintura.artD.value.fromArray(c.direito);let l=I_([...a.keys()]),u=[...a.values()].some(e=>e.comLuzes);return{qualidade:t,malhas:r,materiais:i,triangulos:s,pinturas:new Map,mascaraPintura:l,luzes:u,copiasLivres:new Map}}function Y_(e){let t=e;return[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.emissiveMap,t.aoMap].filter(e=>!!e)}function X_(e){for(let t of e.malhas)t.geometria.dispose();let t=new Set;for(let t of e.pinturas.values())for(let e of t.values())for(let t of[e.opaco,e.translucido])t.dispose();e.pinturas.clear();for(let t of e.copiasLivres.values())for(let e of t)for(let t of e.values())for(let e of[t.opaco,t.translucido])e.dispose();e.copiasLivres.clear();for(let n of e.materiais.values())for(let e of[n.opaco,n.translucido]){for(let n of Y_(e))t.add(n);e.dispose()}for(let e of t){e.dispose();let t=e.source?.data;typeof ImageBitmap<`u`&&t instanceof ImageBitmap&&t.close()}}var Z_=class{entradas=new Map;nos;buscar;esperaMs;constructor(e,t=q_,n=U_){this.nos=e,this.buscar=t,this.esperaMs=n}get tamanho(){return this.entradas.size}usos(e){return this.entradas.get(e)?.usos??0}pegar(e){let t=this.entradas.get(e);if(!t){let n={usos:0,pacote:null,espera:null,promessa:Promise.resolve(null)};n.promessa=this.buscar(G_(e)).then(t=>(n.pacote=J_(t,e,this.nos),n.pacote)),n.promessa.then(()=>this.talvezLiberar(e,n),()=>{this.entradas.get(e)===n&&this.entradas.delete(e)}),this.entradas.set(e,n),t=n}let n=t;n.espera&&=(clearTimeout(n.espera),null),n.usos++;let r=!1;return{pacote:n.promessa,soltar:()=>{r||(r=!0,n.usos--,this.talvezLiberar(e,n))}}}limpar(){for(let[e,t]of[...this.entradas])t.usos===0&&t.pacote&&this.liberar(e,t)}talvezLiberar(e,t){if(!(t.usos>0||!t.pacote||t.espera||this.entradas.get(e)!==t)){if(this.esperaMs<=0){this.liberar(e,t);return}t.espera=setTimeout(()=>{t.espera=null,t.usos===0&&this.liberar(e,t)},this.esperaMs),t.espera.unref?.()}}liberar(e,t){t.espera&&clearTimeout(t.espera),t.espera=null,this.entradas.get(e)===t&&this.entradas.delete(e),t.pacote&&X_(t.pacote),t.pacote=null}},Q_={comprimentoM:2.067,larguraM:.8502,alturaM:1.3463,entreEixosM:1.3431,rodaDianteira:{eixo:[0,.3332,.6716],raioM:.3332,perfil:[[0,.3332],[.004,.3324],[.008,.3311],[.012,.3296],[.016,.3278],[.02,.3258],[.024,.3232],[.028,.322],[.032,.3217],[.036,.3195],[.04,.3094],[.044,.3078],[.048,.3067]]},rodaTraseira:{eixo:[0,.3196,-.6716],raioM:.3196,perfil:[[0,.3196],[.004,.3194],[.008,.3186],[.012,.3175],[.016,.317],[.02,.3163],[.024,.3149],[.028,.312],[.032,.3086],[.036,.3082],[.04,.3069],[.044,.3043],[.048,.2987],[.052,.292],[.056,.2905],[.06,.2889],[.064,.2864]]},direcao:{pivo:[0,.9,.3008],eixo:[0,.8876,-.4607],maximoRad:.698132},garfo:{eixo:[0,.8999,-.436],cursoM:.18,comprimeM:.13,estendeM:.05},balanca:{pivo:[0,.404,-.163],cursoM:.15,comprimeM:.105,estendeM:.045},descanso:{pivo:[.105,.265,-.17],abreRad:1.9029,inclinacaoRad:.1831,sapataAberta:[.25,.018,-.1]},manetes:{embreagemRad:.418879,freioRad:.296706},pedais:{cambioRad:.15708,freioRad:.139626}},$={elos:118,passo:.0127,dentesCoroa:50,raioCoroa:.10112991654791996,coroa:[.3195972143798637,-.6715611767060937],xCoroa:.0688,dentesPinhao:21,raioPinhao:.04260536398778333,pinhao:[.4056,-.1595],xPinhao:.095,pivo:[.404,-.163],arco:[.347,-.2255],raioArco:.1,barrigaCima:.0168,fimCima:-.158,fimBaixo:-.132,elosAMostra:111,largo:1.3333333333333335},$_=[{nome:`chassi`,pai:`motoReal`,pos:[0,0,0],rot:[0,0,0,1]},{nome:`direcao`,pai:`chassi`,pos:[0,.9,.300768],rot:[-.237092,0,0,.971487]},{nome:`maneteEmbreagem`,pai:`direcao`,pos:[.274,.209397,.01464],rot:[.254732,-.006787,-.030522,.966506]},{nome:`maneteFreio`,pai:`direcao`,pos:[-.274,.208536,.015432],rot:[.008876,-.255313,.966265,-.03268]},{nome:`manoplaAcelerador`,pai:`direcao`,pos:[-.3012,.243129,-.045142],rot:[.042502,.942663,.22587,.241997]},{nome:`garfoDeslizante`,pai:`direcao`,pos:[0,-.673872,.068011],rot:[.013788,0,0,.999905]},{nome:`rodaDianteira`,pai:`garfoDeslizante`,pos:[0,0,0],rot:[0,0,0,1]},{nome:`balanca`,pai:`chassi`,pos:[0,.404,-.163],rot:[0,0,0,1]},{nome:`rodaTraseira`,pai:`balanca`,pos:[0,-.084403,-.508561],rot:[0,0,0,1]},{nome:`descanso`,pai:`chassi`,pos:[.105,.265,-.17],rot:[-.285847,.953133,.06741,.072693]},{nome:`pedalFreio`,pai:`chassi`,pos:[-.15,.295,-.09],rot:[0,0,0,1]},{nome:`pedalCambio`,pai:`chassi`,pos:[.15,.335,-.055],rot:[0,0,0,1]},{nome:`enc_assento`,pai:`chassi`,pos:[0,.8574,-.345],rot:[0,0,0,1]},{nome:`enc_manopla_E`,pai:`direcao`,pos:[.3364,.251353,-.062506],rot:[.237092,0,0,.971487]},{nome:`enc_manopla_D`,pai:`direcao`,pos:[-.3364,.250728,-.062604],rot:[.237092,0,0,.971487]},{nome:`enc_manete_embreagem`,pai:`direcao`,pos:[.315,.206981,.014738],rot:[.237092,0,0,.971487]},{nome:`enc_manete_freio`,pai:`direcao`,pos:[-.315,.206537,.014508],rot:[.237092,0,0,.971487]},{nome:`enc_dedos_embreagem`,pai:`maneteEmbreagem`,pos:[.041079,24e-6,6e-6],rot:[-.018318,.01383,.028043,.999343]},{nome:`enc_dedos_freio`,pai:`maneteFreio`,pos:[.041097,4e-5,3e-6],rot:[.016371,-.018939,.999247,.029643]},{nome:`enc_pedaleira_E`,pai:`chassi`,pos:[.205,.3105,-.117],rot:[0,0,0,1]},{nome:`enc_pedaleira_D`,pai:`chassi`,pos:[-.205,.3105,-.117],rot:[0,0,0,1]},{nome:`enc_pedal_cambio`,pai:`chassi`,pos:[.191,.324,.08],rot:[0,0,0,1]},{nome:`enc_pedal_freio`,pai:`chassi`,pos:[-.21,.284,.0475],rot:[0,0,0,1]},{nome:`enc_descanso_pe`,pai:`descanso`,pos:[-.030005,-52e-6,.182803],rot:[-.285847,.953133,.06741,-.072693]},{nome:`enc_descanso_chao`,pai:`descanso`,pos:[9e-6,-33e-6,.29479],rot:[-.285847,.953133,.06741,-.072693]},{nome:`pontoPoeira`,pai:`chassi`,pos:[0,0,-.6716],rot:[0,0,0,1]}],ev=Math.PI/180,tv=61,nv=3*ev,rv=class{raioM;tabela=new Float64Array(tv);constructor(e){this.raioM=e.raioM;let t=t=>{let n=Math.cos(t),r=Math.abs(Math.sin(t)),i=0;for(let[t,a]of e.perfil)i=Math.max(i,a*n+t*r);return i};for(let n=0;n<tv;n++){let r=n*ev,i=0,a=0;for(let n=-9;n<=9;n++){let o=r+n*nv/3,s=Math.exp(-.5*(n/3)**2);i+=s*(t(Math.abs(o))-e.raioM*Math.cos(o)),a+=s}this.tabela[n]=i/a}let n=this.tabela[0];for(let e=0;e<tv;e++)this.tabela[e]=Math.max(0,this.tabela[e]-n)}folga(e){let t=Math.min(Math.abs(e)/ev,59.9999),n=Math.floor(t);return this.tabela[n]+(this.tabela[n+1]-this.tabela[n])*(t-n)}altura(e){return this.raioM*Math.cos(e)+this.folga(e)}raioRolamento(e){let t=.004,n=Math.abs(e),r=(this.altura(n+t)-this.altura(Math.max(0,n-t)))/(n+t-Math.max(0,n-t));return this.altura(n)*Math.cos(n)-r*Math.sin(n)}},iv=new rv(Q_.rodaDianteira),av=new rv(Q_.rodaTraseira);function ov(){return{inclinacaoRad:0,alturaM:0,verticalM:0,arfagemRad:0,estercoRad:0,garfoM:0,balancaRad:0,planoDianteira:0,planoTraseira:0,vaoDianteira:0,vaoTraseira:0}}var sv=Q_.direcao,cv=Q_.rodaDianteira.eixo,lv=Q_.rodaTraseira.eixo,uv=Q_.balanca.pivo,dv=Q_.garfo.eixo,fv=.012,pv=8*Math.PI/180,mv=Math.hypot(lv[1]-uv[1],lv[2]-uv[2]),hv=(Q_.balanca.comprimeM+fv)/mv,gv=-(Q_.balanca.estendeM+fv)/mv,_v=Q_.garfo.comprimeM+fv,vv=-(Q_.garfo.estendeM+fv);function yv(e,t,n,r,i){let a=Math.cos(r),o=Math.sin(r),[s,c,l]=sv.eixo,u=(s*e+c*t+l*n)*(1-a);i[0]=e*a+(c*n-l*t)*o+s*u,i[1]=t*a+(l*e-s*n)*o+c*u,i[2]=n*a+(s*t-c*e)*o+l*u}var bv=new Float64Array(3),xv=new Float64Array(3),Sv=new Float64Array(3),Cv=new Float64Array(3),wv=$_.find(e=>e.nome===`descanso`),Tv=$_.find(e=>e.nome===`enc_descanso_chao`);function Ev(e,t,n){let[r,i,a,o]=e,s=2*(i*t[2]-a*t[1]),c=2*(a*t[0]-r*t[2]),l=2*(r*t[1]-i*t[0]);n[0]=t[0]+o*s+i*l-a*c,n[1]=t[1]+o*c+a*s-r*l,n[2]=t[2]+o*l+r*c-i*s}function Dv(e,t){let[n,r,i]=Tv.pos,a=Math.cos(e),o=Math.sin(e);bv[0]=n,bv[1]=r*a-i*o,bv[2]=r*o+i*a,Ev(wv.rot,bv,t);for(let e=0;e<3;e++)t[e]+=wv.pos[e]}var Ov=e=>Number.isFinite(e)?e:0,kv=(e,t,n)=>Math.min(n,Math.max(t,e));function Av(e){return(iv.folga(e)+av.folga(e))/2}function jv(e,t,n,r,i,a){Dv(n,Cv);let o=Math.cos(t),s=Math.sin(t),c=e+Cv[1]*o-Cv[2]*s,l=Cv[1]*s+Cv[2]*o,u=Q_.entreEixosM/2,d=i+(r-i)*(l+u)/(2*u),f=a;for(let e=0;e<6;e++){let e=Math.sin(f)*Cv[0]+Math.cos(f)*c+Av(f)-d,t=Math.cos(f)*Cv[0]-Math.sin(f)*c;if(Math.abs(t)<1e-6)break;f-=e/t}return f}function Mv(e,t){return-jv(kv(Ov(e),-.2,.25),kv(Ov(t),-.35,.35),Q_.descanso.abreRad,0,0,-Q_.descanso.inclinacaoRad)}function Nv(e,t){let n=kv(Ov(e.estercoRad),-sv.maximoRad,sv.maximoRad),r=kv(Ov(e.arfagemRad),-.35,.35),i=kv(Ov(e.verticalM),-.2,.25),a=Ov(e.pisoDianteira),o=Ov(e.pisoTraseira),s=kv(Ov(e.inclinacaoRad),-.95,.95),c=Math.cos(r),l=Math.sin(r),u=kv(Ov(e.apoio),0,1);if(u>0){let t=kv(jv(i,r,Ov(e.descansoRad),a,o,s)-s,-pv,pv),n=kv((u-.9)/.1,0,1);s+=t>0?t:t*n*n*(3-2*n)}let d=Math.cos(s),f=Math.sin(s),p=Av(s),m=d*c,h=-d*l,g=p+d*i,_=Math.abs(Math.asin(kv(f,-1,1))),v=lv[1]-uv[1],y=lv[2]-uv[2],b=g+m*uv[1]+h*uv[2],x=m*v+h*y,S=-m*y+h*v,C=o+av.altura(_),w=Math.hypot(x,S),T=Math.atan2(S,x),E=Math.acos(kv((C-b)/w,-1,1)),D=T-E,O=T+E,k=kv(Math.abs(D)<Math.abs(O)?D:O,gv,hv),A=b+x*Math.cos(k)+S*Math.sin(k);yv(1,0,0,-n,bv),yv(cv[0]-sv.pivo[0],cv[1]-sv.pivo[1],cv[2]-sv.pivo[2],-n,xv),yv(dv[0],dv[1],dv[2],-n,Sv);let ee=f*bv[0]+m*bv[1]+h*bv[2],j=Math.abs(Math.asin(kv(ee,-1,1))),M=g+f*(sv.pivo[0]+xv[0])+m*(sv.pivo[1]+xv[1])+h*(sv.pivo[2]+xv[2]),N=f*Sv[0]+m*Sv[1]+h*Sv[2],P=a+iv.altura(j),F=kv((P-M)/(Math.abs(N)>.1?N:.1),vv,_v);return t.inclinacaoRad=s,t.alturaM=p,t.verticalM=i,t.arfagemRad=r,t.estercoRad=n,t.garfoM=F,t.balancaRad=k,t.planoDianteira=j,t.planoTraseira=_,t.vaoDianteira=M+F*N-P,t.vaoTraseira=A-C,t}var Pv=Math.PI*2,Fv=Pv/$.dentesCoroa,Iv=Pv/$.dentesPinhao,Lv=34,Rv=(e,t,n,r)=>$.pivo[0]+(e-$.pivo[0])*r-(t-$.pivo[1])*n,zv=(e,t,n,r)=>$.pivo[1]+(e-$.pivo[0])*n+(t-$.pivo[1])*r,Bv=e=>(e%Pv+Pv)%Pv;function Vv(e,t){let n=t/e;return e*(1+8/3*n*n-32/5*n**4)}function Hv(e,t,n,r){let i=-4*r*n/(t*t);return e-i*e*(1-e)*(1-i*(1-2*e))}var Uv=(()=>{let e=Math.PI/2,t=Math.PI/2,n=0,r=0,i=0,a=0;for(let o=0;o<60;o++){n=$.coroa[0]+$.raioCoroa*Math.sin(e),r=$.coroa[1]+$.raioCoroa*Math.cos(e),i=$.arco[0]+$.raioArco*Math.sin(t),a=$.arco[1]+$.raioArco*Math.cos(t);let o=a-r,s=(i-n)/o;e=Math.PI/2+Math.atan(s-4*$.barrigaCima/o),t=Math.PI/2+Math.atan(s+4*$.barrigaCima/o)}let o=Math.hypot(i-n,a-r);return{phi:e,psi:t,wy:n,wz:r,sy:i,sz:a,corda:o,desnivel:i-n,passos:Vv(o,$.barrigaCima)/$.passo}})(),Wv=class{folga=0;total=0;giro=NaN;cy=0;cz=0;arcoY=0;arcoZ=0;saiCoroaY=0;saiCoroaZ=0;chegaY=0;chegaZ=0;quedaY=-1;quedaZ=0;phiSai=0;phiEntra=0;psiChega=0;normal=0;saiArcoY=0;saiArcoZ=0;entraPinhaoY=0;entraPinhaoZ=0;saiPinhaoY=0;saiPinhaoZ=0;entraCoroaY=0;entraCoroaZ=0;cordaBaixo=1;pCoroa=0;pArco=0;pReto=0;pPinhao=0;pBaixo=0;ajustar(e){if(e===this.giro)return;this.giro=e;let t=Math.sin(e),n=Math.cos(e);this.cy=Rv($.coroa[0],$.coroa[1],t,n),this.cz=zv($.coroa[0],$.coroa[1],t,n),this.arcoY=Rv($.arco[0],$.arco[1],t,n),this.arcoZ=zv($.arco[0],$.arco[1],t,n),this.saiCoroaY=Rv(Uv.wy,Uv.wz,t,n),this.saiCoroaZ=zv(Uv.wy,Uv.wz,t,n),this.chegaY=Rv(Uv.sy,Uv.sz,t,n),this.chegaZ=zv(Uv.sy,Uv.sz,t,n),this.quedaY=-n,this.quedaZ=-t,this.phiSai=Uv.phi-e,this.psiChega=Uv.psi-e;let r=$.pinhao[0]-this.arcoY,i=$.pinhao[1]-this.arcoZ,a=Math.atan2(r,i)+Math.acos(($.raioArco-$.raioPinhao)/Math.hypot(r,i));this.normal=a,this.saiArcoY=this.arcoY+$.raioArco*Math.sin(a),this.saiArcoZ=this.arcoZ+$.raioArco*Math.cos(a),this.entraPinhaoY=$.pinhao[0]+$.raioPinhao*Math.sin(a),this.entraPinhaoZ=$.pinhao[1]+$.raioPinhao*Math.cos(a),this.pArco=$.raioArco*(this.psiChega-a)/$.passo,this.pReto=Math.hypot(this.entraPinhaoY-this.saiArcoY,this.entraPinhaoZ-this.saiArcoZ)/$.passo;let o=2e-4,s=.08;for(let e=0;e<Lv;e++){let e=(o+s)/2;this.somar(e)<$.elos?o=e:s=e}this.folga=(o+s)/2,this.total=this.somar(this.folga)}somar(e){let t=-Math.PI/2,n=-Math.PI/2;for(let r=0;r<12;r++){this.saiPinhaoY=$.pinhao[0]+$.raioPinhao*Math.sin(t),this.saiPinhaoZ=$.pinhao[1]+$.raioPinhao*Math.cos(t),this.entraCoroaY=this.cy+$.raioCoroa*Math.sin(n),this.entraCoroaZ=this.cz+$.raioCoroa*Math.cos(n);let r=this.saiPinhaoZ-this.entraCoroaZ,i=(this.saiPinhaoY-this.entraCoroaY)/r;t=Math.atan2(-1,i+4*e/r),n=Math.atan2(-1,i-4*e/r)}return this.cordaBaixo=Math.hypot(this.saiPinhaoY-this.entraCoroaY,this.saiPinhaoZ-this.entraCoroaZ),this.pBaixo=Vv(this.cordaBaixo,e)/$.passo,this.pPinhao=Bv(this.normal-t)/Iv,this.pCoroa=Bv(n-this.phiSai)/Fv,this.phiEntra=n,this.pCoroa+Uv.passos+this.pArco+this.pReto+this.pPinhao+this.pBaixo}get anguloEntrada(){return this.phiEntra}fase(e){let t=(this.phiEntra+this.giro+e)/Fv-.5;return t-2*Math.floor(t/2)}ponto(e,t){let n=e-this.total*Math.floor(e/this.total);if(n<this.pCoroa){let e=this.phiEntra-n*Fv;t.y=this.cy+$.raioCoroa*Math.sin(e),t.z=this.cz+$.raioCoroa*Math.cos(e);return}if(n-=this.pCoroa,n<Uv.passos){let e=Hv(n/Uv.passos,Uv.corda,Uv.desnivel,$.barrigaCima),r=4*$.barrigaCima*e*(1-e);t.y=this.saiCoroaY*(1-e)+this.chegaY*e+this.quedaY*r,t.z=this.saiCoroaZ*(1-e)+this.chegaZ*e+this.quedaZ*r;return}if(n-=Uv.passos,n<this.pArco){let e=this.psiChega-n*$.passo/$.raioArco;t.y=this.arcoY+$.raioArco*Math.sin(e),t.z=this.arcoZ+$.raioArco*Math.cos(e);return}if(n-=this.pArco,n<this.pReto){let e=n/this.pReto;t.y=this.saiArcoY*(1-e)+this.entraPinhaoY*e,t.z=this.saiArcoZ*(1-e)+this.entraPinhaoZ*e;return}if(n-=this.pReto,n<this.pPinhao){let e=this.normal-n*Iv;t.y=$.pinhao[0]+$.raioPinhao*Math.sin(e),t.z=$.pinhao[1]+$.raioPinhao*Math.cos(e);return}let r=this.entraCoroaY-this.saiPinhaoY,i=Hv((n-this.pPinhao)/this.pBaixo,this.cordaBaixo,r,this.folga);t.y=this.saiPinhaoY*(1-i)+this.entraCoroaY*i-4*this.folga*i*(1-i),t.z=this.saiPinhaoZ*(1-i)+this.entraCoroaZ*i}x(e){let t=(e-this.cz)/($.pinhao[1]-this.cz);return $.xCoroa+($.xPinhao-$.xCoroa)*(t<0?0:t>1?1:t)}},Gv={y:0,z:0},Kv={y:0,z:0};function qv(e,t,n,r){let i=n.elements,a=e.fase(t),o=Math.floor(r.length/16),s=0;e.ponto(a,Gv);let c=e.x(Gv.z);for(let t=0;t<$.elos&&s<o;t++){let n=Gv.y,o=Gv.z;e.ponto(t+1+a,Kv);let l=e.x(Kv.z),u=Kv.y,d=Kv.z;Gv.y=u,Gv.z=d;let f=c;if(c=l,Math.min(o,d)>=(n+u>2*$.pinhao[0]?$.fimCima:$.fimBaixo))continue;let p=l-f,m=u-n,h=d-o,g=Math.hypot(p,m,h);p/=g,m/=g,h/=g;let _=Math.sqrt(1-p*p),v=_,y=-p*m/_,b=-p*h/_,x=m*b-h*y,S=h*v-p*b,C=p*y-m*v,w=t%2==0?1:$.largo,T=g/$.passo,E=s*16;for(let e=0;e<4;e++){let t=i[e*4]*w,n=i[e*4+1],a=i[e*4+2]*T;r[E+e*4]=v*t+x*n+p*a,r[E+e*4+1]=y*t+S*n+m*a,r[E+e*4+2]=b*t+C*n+h*a,r[E+e*4+3]=0}r[E+12]+=(f+l)/2,r[E+13]+=(n+u)/2,r[E+14]+=(o+d)/2,r[E+15]=1,s++}return s}var Jv=null,Yv=null;function Xv(){let e=new Map([[`motoReal`,new m]]);for(let t of $_){let n=new m().compose(new G(...t.pos),new H(...t.rot),new G(1,1,1));e.set(t.nome,e.get(t.pai).clone().multiply(n))}return e}function Zv(e,t,n,r,i,a){let o=new H().setFromUnitVectors(new G(0,1,0),i.clone().normalize()),s=new m().compose(r,o,new G(1,1,1));return{no:t,geometria:n,matriz:e.get(t).clone().invert().multiply(s),material:a}}function Qv(){if(Jv)return Jv;let e=Xv(),t=new G(0,1,0),n=new G(1,0,0),r=new G(0,0,1),i=Q_.rodaDianteira,a=Q_.rodaTraseira,o=e=>new He(e-.045,.045,8,24).rotateY(Math.PI/2),s=new G(...i.eixo),c=new G(...a.eixo),l=new G(...Q_.direcao.eixo).normalize(),u=new W(.022,.022,.55,8),d=new G(0,.404,-.163),f=c.clone().sub(d);Jv=[{no:`rodaDianteira`,geometria:o(i.raioM),matriz:e.get(`rodaDianteira`).clone().invert().multiply(new m().setPosition(s)),material:`preto`},{no:`rodaTraseira`,geometria:o(a.raioM),matriz:e.get(`rodaTraseira`).clone().invert().multiply(new m().setPosition(c)),material:`preto`},Zv(e,`garfoDeslizante`,u,s.clone().addScaledVector(l,.275).setX(.09),l,`metal`),Zv(e,`garfoDeslizante`,u,s.clone().addScaledVector(l,.275).setX(-.09),l,`metal`),Zv(e,`direcao`,new W(.012,.012,.76,8),new G(0,1.1,.2),n,`preto`),Zv(e,`direcao`,new Re(.2,.18,.12),new G(0,.97,.47),t,`pintura`),Zv(e,`chassi`,new Re(.3,.26,.62),new G(0,.78,.08),t,`pintura`),Zv(e,`chassi`,new Re(.26,.08,.66),new G(0,.86,-.42),t,`preto`),Zv(e,`chassi`,new Re(.24,.3,.36),new G(0,.44,.06),t,`metal`),Zv(e,`chassi`,new Re(.16,.08,.38),new G(0,.74,-.82),t,`pintura`),Zv(e,`balanca`,new Re(.05,.05,f.length()),d.clone().addScaledVector(f,.5).setX(.08),t,`preto`),Zv(e,`balanca`,new Re(.05,.05,f.length()),d.clone().addScaledVector(f,.5).setX(-.08),t,`preto`)];let p=new H().setFromUnitVectors(r,f.clone().normalize());for(let t of[10,11]){let n=Jv[t],r=new G().setFromMatrixPosition(e.get(`balanca`).clone().multiply(n.matriz));Jv[t]={...n,matriz:e.get(`balanca`).clone().invert().multiply(new m().compose(r,p,new G(1,1,1)))}}return Jv}function $v(){return Yv??={pintura:K_(new z({name:`reserva-pintura`,color:`#8d9196`,roughness:.5,metalness:.2})),preto:K_(new z({name:`reserva-preto`,color:`#1e2023`,roughness:.75,metalness:.05})),metal:K_(new z({name:`reserva-metal`,color:`#b9bdc2`,roughness:.3,metalness:.8}))},Yv}var ey={centro:[0,.6867,-1.015],inclinacaoRad:.5098},ty=.045,ny=[.035,.055],ry=(()=>{let e=new B(uo.largura/1e3,uo.altura/1e3),t=new Re(uo.largura/1e3-.012,uo.altura/1e3-.012,ty).translate(0,0,-.045/2-5e-4),n=(e,t)=>e.setAttribute(`color`,new N(Array(e.getAttribute(`position`).count*3).fill(t),3));n(e,1),n(t,.035);let r=t.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,ny[0],ny[1]);let i=t.groups.find(e=>e.materialIndex===4),a=Array.from(t.index.array);return a.splice(i.start,i.count),t.setIndex(a),t.clearGroups(),It([e,t])})();function iy(e){let t=(e??``).trim();if(!t||t===`frota`)return``;if(/^#?[0-9a-f]{6}$/i.test(t))return(t.startsWith(`#`)?t:`#${t}`).toLowerCase();let n=Io(t);return n&&/^#[0-9a-f]{6}$/i.test(n)?n.toLowerCase():``}var ay=new Z_(new Set([`motoReal`,...$_.map(e=>e.nome)])),oy=new G(1,0,0),sy=new G(0,1,0),cy=new G(0,0,1),ly=Math.PI*2,uy=.1,dy=.25,fy=new tt(new G(.055,.14,-.8),new G(.108,.56,-.15)),py=fy.getBoundingSphere(new Xe),my={rodando:`rodando`,parando:`rodando`,parado:`parada`,baixandoDescanso:`estacionando`,apoiandoMoto:`estacionando`,descendo:`estacionada`,emPe:`estacionada`,montando:`estacionada`,levantandoMoto:`saindo`,recolhendoDescanso:`saindo`,saindo:`rodando`},hy=`motoReal`,gy=1,_y=null;function vy(){_y||(_y=new Re(Q_.larguraM,Q_.alturaM,Q_.comprimentoM),_y.translate(0,Q_.alturaM/2,-.028));let e=new an;return e.name=`caixaMedida`,e.geometry=_y,e}function yy(e={}){let t=e.qualidade??`alta`,n=e.cache??ay,r=new U;r.name=`motoReal`;let i=new Map([[`motoReal`,r]]);for(let e of $_){let t=e.nome.startsWith(`enc_`)||e.nome===`pontoPoeira`?new an:new U;t.name=e.nome,t.position.fromArray(e.pos),t.quaternion.fromArray(e.rot).normalize(),i.get(e.pai).add(t),i.set(e.nome,t)}let a=e=>i.get(e),o=vy();r.add(o);let s=a(`chassi`),c=a(`direcao`),l=a(`garfoDeslizante`),u=a(`rodaDianteira`),d=a(`rodaTraseira`),f=a(`balanca`),p=a(`descanso`),m=a(`pedalFreio`),h=a(`pedalCambio`),g=a(`maneteEmbreagem`),_=a(`maneteFreio`),v=a(`manoplaAcelerador`),y=a(`pontoPoeira`),b={assento:a(`enc_assento`),guidaoEsquerdo:a(`enc_manopla_E`),guidaoDireito:a(`enc_manopla_D`),pedaleiraEsquerda:a(`enc_pedaleira_E`),pedaleiraDireita:a(`enc_pedaleira_D`)},x=c.quaternion.clone(),S=p.quaternion.clone(),C=g.quaternion.clone(),w=_.quaternion.clone(),T=v.quaternion.clone(),E=l.position.clone(),D=new G().fromArray(Q_.garfo.eixo).applyQuaternion(x.clone().invert()),O=e.memoria?.[hy],k=e.semente??(e.id===void 0?gy++*7919:cg(e.id)),A=O??{pilotagem:e.pilotagem??(e.criarPilotagem??E_)({semente:k,entreEixosM:Q_.entreEixosM,cursoDianteiroM:Q_.garfo.cursoM,cursoTraseiroM:Q_.balanca.cursoM,inclinacaoDescansoRad:Q_.descanso.inclinacaoRad,limiteDescanso:Mv}),luzes:xo({entreEixosM:Q_.entreEixosM,casterRad:Math.atan2(-Q_.direcao.eixo[2],Q_.direcao.eixo[1]),inclinacaoDescansoRad:Q_.descanso.inclinacaoRad}),giroD:0,giroT:0,iniciada:!1};e.memoria&&(e.memoria[hy]=A);let{pilotagem:ee,luzes:j}=A,M={...j.estado};r.userData.pilotagem=ee.estado,r.userData.animacao=M;let N={inclinacaoRad:0,estercoRad:0,verticalM:0,arfagemRad:0,pisoDianteira:0,pisoTraseira:0,descansoRad:0,apoio:0},P=ov(),F=new H,te=[],ne=null,re=new Wv;function ie(){if(!ne||ne.giroBalanca===P.balancaRad&&ne.giroRoda===A.giroT)return;ne.giroBalanca=P.balancaRad,ne.giroRoda=A.giroT,re.ajustar(P.balancaRad);let{malha:e,matriz:t}=ne;e.count=qv(re,A.giroT,t,e.instanceMatrix.array),e.instanceMatrix.needsUpdate=!0}function ae(){let e=ee.estado;N.inclinacaoRad=e.inclinacaoRad,N.estercoRad=e.estercoRad,N.verticalM=e.corpo.verticalM,N.arfagemRad=e.corpo.arfagemRad,N.pisoDianteira=e.piso.dianteira,N.pisoTraseira=e.piso.traseira,N.descansoRad=Q_.descanso.abreRad*e.descanso,N.apoio=e.apoio,Nv(N,P);let t=P.inclinacaoRad;s.position.set(-Math.sin(t)*P.verticalM,P.alturaM+Math.cos(t)*P.verticalM,0),s.quaternion.setFromAxisAngle(cy,t).multiply(F.setFromAxisAngle(oy,P.arfagemRad)),c.quaternion.copy(x).multiply(F.setFromAxisAngle(sy,-P.estercoRad)),l.position.copy(E).addScaledVector(D,P.garfoM),f.quaternion.setFromAxisAngle(oy,P.balancaRad),p.quaternion.copy(S).multiply(F.setFromAxisAngle(oy,N.descansoRad)),u.quaternion.setFromAxisAngle(oy,A.giroD),d.quaternion.setFromAxisAngle(oy,A.giroT),ie();let n=e.comandos;g.quaternion.copy(C).multiply(F.setFromAxisAngle(sy,Q_.manetes.embreagemRad*n.embreagem)),_.quaternion.copy(w).multiply(F.setFromAxisAngle(sy,Q_.manetes.freioRad*n.freioDianteiro)),v.quaternion.copy(T).multiply(F.setFromAxisAngle(oy,t_*n.acelerador)),h.quaternion.setFromAxisAngle(oy,-Q_.pedais.cambioRad*n.cambio),m.quaternion.setFromAxisAngle(oy,Q_.pedais.freioRad*n.freioTraseiro);for(let e of te){let t=e.tipo===`balanca`?P.balancaRad:P.garfoM;e.malha.morphTargetInfluences[0]=t/uy}}function oe(){let e=ee.estado,t=j.estado;M.fase=my[e.fase],M.tempoNaFase=e.tempoNaFase,M.descanso=e.descanso,M.apoio=e.apoio,M.inclinacaoApoioRad=-Q_.descanso.inclinacaoRad*e.apoio,M.condutorPodeDescer=e.apoio>.98,M.motorLigado=e.motorLigado,M.marchaLenta=e.motorLigado&&e.velocidadeMs<.3,M.farol=t.farol,M.freio=Math.max(e.comandos.freioDianteiro,e.comandos.freioTraseiro)>.05&&e.motorLigado?1:0,M.pisca=t.pisca,M.piscaAceso=t.piscaAceso,M.aceleracaoMs2=e.aceleracaoLongitudinal,M.curvatura=e.curvatura,M.compressaoDianteira=e.suspensao.dianteira,M.compressaoTraseira=e.suspensao.traseira,M.vibracao=0,Ce()}let I=`normal`,se=!1,L=null,R=[],ce=n.pegar(t),le=[],de=iy(e.cor),fe=null,pe=``,me=[],he=go(Xa(e.identificacao)),ge=K_(new z({name:`placa`,map:he.textura,roughness:.45,metalness:0,vertexColors:!0})),_e=new ue(ry,ge.opaco);_e.name=`placa`,_e.position.set(...ey.centro),_e.rotation.set(ey.inclinacaoRad,Math.PI,0),_e.updateMatrix(),_e.matrixAutoUpdate=!1,_e.castShadow=!0,a(`chassi`).add(_e);function ve(){if(le.length||se)return;let e=$v();for(let t of Qv()){let n=new ue(t.geometria,e[t.material].opaco);n.name=`reserva_${t.no}`,n.userData.reserva=t.material,n.matrix.copy(t.matriz),n.matrixAutoUpdate=!1,n.castShadow=n.receiveShadow=!0,a(t.no).add(n),le.push(n)}be()}function ye(){for(let e of le)e.removeFromParent();le.length=0}function be(){let e=I===`semSinal`;_e.material=e?ge.translucido:ge.opaco;let t=$v();for(let n of le){let r=t[n.userData.reserva];n.material=e?r.translucido:r.opaco}if(!L)return;let n=xe(L);for(let t of R){let r=n.get(t.material);t.malha.material=e?r.translucido:r.opaco}}function xe(e){let t=L_(e,de);if(!e.luzes)return t?B_(e,t):e.materiais;if(!fe||t!==pe){Se(),fe=R_(e,t),pe=t;for(let e of fe.values())me.push(e.opaco,e.translucido);Ce()}return fe}function Se(){fe&&L&&z_(L,pe,fe),fe=null,me.length=0}function Ce(){if(me.length===0)return;let e=P_.farol*M.farol,t=P_.lanterna*M.farol+P_.freio*M.freio,n=M.pisca,r=M.piscaAceso,i=r&&(n===`esquerdo`||n===`alerta`)?P_.pisca:0,a=r&&(n===`direito`||n===`alerta`)?P_.pisca:0;for(let n of me)n.acender(e,t,i,a)}function we(e){let t=L.materiais.get(e.material).opaco,n;if(e.elo){let r=new Ft(e.geometria,t,$.elosAMostra);r.count=0,r.instanceMatrix.setUsage(tn),r.boundingBox=fy.clone(),r.boundingSphere=py.clone(),ne={malha:r,matriz:e.matriz,giroBalanca:NaN,giroRoda:NaN,triangulos:e.triangulos},n=r}else n=new ue(e.geometria,t),n.matrix.copy(e.matriz),n.castShadow=!0;n.name=e.nome,n.matrixAutoUpdate=!1,n.receiveShadow=!0,a(e.no).add(n),R.push({malha:n,material:e.material}),e.deformacao&&te.push({malha:n,tipo:e.deformacao})}let Te=ce.pacote.then(e=>{if(se)return!1;ye(),L=e;for(let t of e.malhas)we(t);return be(),ae(),!0},e=>!se&&(typeof console<`u`&&console.warn(`[motoReal] o GLB não carregou; entra a moto simples de código.`,e),ve(),!1));return e.reserva!==!1&&ve(),oe(),ae(),{raiz:r,qualidade:t,comprimentoM:Q_.comprimentoM,encaixes:b,pontoPoeira:y,pilotagem:ee,pose:P,pronto:Te,get usandoReserva(){return le.length>0},get continuaDaMemoria(){return e.memoria!==void 0&&e.memoria[hy]===A},get carregado(){return L!==null},get triangulos(){return L?L.triangulos+(ne?ne.triangulos*ne.malha.count:0):0},estadoAnimacao:()=>M,animando:()=>{let e=ee.estado;return e.fase!==`emPe`&&e.fase!==`parado`||Math.abs(e.taxaInclinacaoRad)>.001||e.progressoFase>0&&e.progressoFase<1||j.animando()},animar(e){if(se)return;let t=Number.isFinite(e.dt)?Math.min(Math.max(e.dt,0),dy):0,n=A.iniciada||ee.estado.tempo>0;if(t>0||!n){ee.passo(e,I),j.passo(e,I);let n=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;A.giroD=(A.giroD+n*t/iv.raioRolamento(P.planoDianteira))%ly,A.giroT=(A.giroT+n*t/av.raioRolamento(P.planoTraseira))%ly,Number.isFinite(e.velocidadeMs)&&(A.iniciada=!0)}oe(),ae()},definirCor(e){let t=iy(e);t!==de&&(de=t,be())},definirEstado(e){if(e===I)return;let t=e===`semSinal`!=(I===`semSinal`);I=e,t&&be()},definirIdentificacao(e){he.atualizar(Xa(e))},definirSujeira(){},definirDistanciaCamera(){},dispose(){if(!se){se=!0;for(let e of R)e.malha.removeFromParent();R.length=0,ye(),_e.removeFromParent(),ge.opaco.dispose(),ge.translucido.dispose(),he.dispose(),ne?.malha.dispose(),ne=null,te=[],Se(),L=null,r.removeFromParent(),ce.soltar()}}}}var by=new H,xy=new H,Sy=new H,Cy=new H,wy=new H,Ty=new G,Ey=new G;function Dy(e,t){return t.copy(e.q0inv).multiply(e.q)}function Oy(e,t,n){n.set(0,e.y,0,e.w);let r=Math.hypot(n.y,n.w);r<1e-5?n.identity():n.set(0,n.y/r,0,n.w/r),t&&t.copy(e).multiply(wy.copy(n).invert())}function ky(e,t,n){e.q.copy(e.q0).multiply(wy.slerpQuaternions(by,t,n))}function Ay(e,t){if(e.joelho&&ky(e.joelho,Dy(e.canela,xy),.5),e.cotovelo&&ky(e.cotovelo,Dy(e.antebraco,xy),.5),e.virilha&&ky(e.virilha,Dy(e.coxa,xy),.5),e.concha||e.bracoTorcao){let t=e.concha??e.braco;xy.copy(t.q0inv).multiply(e.ombro.q).multiply(e.braco.q),Oy(xy,Sy,Cy),e.concha&&(ky(e.concha,Sy,.4),Ty.copy(e.braco.p0).applyQuaternion(e.ombro.q).add(e.ombro.p0),Ey.copy(e.braco.p0).applyQuaternion(e.ombro.q0).add(e.ombro.p0),e.concha.p.copy(e.concha.p0).addScaledVector(Ty.sub(Ey),.7)),e.bracoTorcao&&ky(e.bracoTorcao,Cy.invert(),.65)}t||(e.coxaTorcao&&(Oy(Dy(e.coxa,xy),null,Cy),ky(e.coxaTorcao,Cy.invert(),.65)),e.antebracoTorcao&&(xy.copy(e.mao.q).multiply(e.mao.q0inv),Oy(xy,null,Cy),ky(e.antebracoTorcao,Cy,.6)))}function jy(e,t){Ay(e.E,t),Ay(e.D,t)}var My=180/Math.PI;function Ny(e,t,n){let r=e?.corretivos;if(!Array.isArray(r))return[];let i=[];for(let e of r){let r=[];for(let t of n){let n=t.morphTargetDictionary?.[e.nome];n!==void 0&&r.push({malha:t,indice:n})}if(!r.length)continue;let a=(e.fatores?.length??0)>0,o=(e.fatores??[]).map(e=>{let n=(e.ossos??[]).map(e=>t.ossos.get(e)),r=e.curva===void 0||e.curva===`linear`||e.curva===`quadrada`;return(!n.length||n.includes(void 0)||!r||e.medida!==`dobraX`&&e.medida!==`flexaoQuadril`)&&(a=!1),{ossos:n,quadril:e.medida===`flexaoQuadril`,de:e.de,ate:e.ate,quadrada:e.curva===`quadrada`,maximo:e.maximo??1}});a?i.push({nome:e.nome,alvos:r,fatores:o,peso:0}):console.warn(`[pilotoReal] não sei calcular o corretivo "${e.nome}": ele fica desligado.`)}return i}function Py(e){let t=e*My;return t>180?t-360:t<-180?t+360:t}function Fy(e){for(let t of e){let e=1;for(let n of t.fatores){let t=0;for(let e of n.ossos)Dy(e,xy),n.quadril?(Oy(xy,Sy,Cy),t+=Py(-2*Math.atan2(Sy.x,Sy.w))):t+=Py(2*Math.atan2(xy.x,xy.w));let r=(t-n.de)/(n.ate-n.de);r=r<0?0:r>n.maximo?n.maximo:r,e*=n.quadrada?r*r:r}t.peso=e;for(let n of t.alvos){let t=n.malha.morphTargetInfluences;t&&(t[n.indice]=e)}}}var Iy={entreEixos:1.3431,matrizDoGlbOriginal:[0,0,-1.08540402,0,0,1.08540402,0,0,1.08540402,0,0,0,0,.6700199,-.02906712,1],encaixes:{enc_assento:{pos:[0,.8574,-.345],dir:[0,.9808,.195]},enc_manopla_E:{pos:[.3364,1.0943,.1295],dir:[.877,-.0309,-.4795]},enc_manopla_D:{pos:[-.3364,1.0937,.1297],dir:[-.8793,-.0332,-.4752]},enc_manete_embreagem:{pos:[.315,1.0905,.2185],dir:[.998,-.055,.035]},enc_manete_freio:{pos:[-.315,1.09,.2185],dir:[-.998,-.055,.035]},enc_dedos_embreagem:{pos:[.315,1.0903,.2184],dir:[-.0287,-.0358,.9989]},enc_dedos_freio:{pos:[-.315,1.0897,.2197],dir:[.0338,-.0369,.9987]},enc_pedaleira_E:{pos:[.205,.3105,-.117],dir:[0,1,0]},enc_pedaleira_D:{pos:[-.205,.3105,-.117],dir:[0,1,0]},enc_pedal_cambio:{pos:[.191,.324,.08],dir:[1,0,0]},enc_pedal_freio:{pos:[-.21,.284,.0475],dir:[0,1,0]},enc_descanso_pe:{pos:[.1481,.3121,-.3439],dir:[.826,.5351,.1771],posAberto:[.2197,.1279,-.1213]},enc_descanso_chao:{pos:[.1345,.3151,-.459],posAberto:[.25,.018,-.1]},pontoPoeira:{pos:[0,0,-.6716]}},direcao:{pos:[0,.9,.3008],dir:[0,.8876,-.4607],casterGraus:27.43},eixoDianteiro:[0,.3332,.6716],eixoTraseiro:[0,.3196,-.6716],raioDianteiro:.3332,raioTraseiro:.3196,raioManopla:.0177,cambio:{pivo:[.15,.335,-.055],cursoGraus:9,raio:.0085},freio:{pivo:[-.15,.295,-.09],cursoGraus:8},descanso:{pivo:[.105,.265,-.17],eixo:[-.826,-.5351,-.1771],abreRad:1.9029,inclinacaoRad:.1831},cursoDianteiro:.18,cursoTraseiro:.15,perfilBanco:[[.9636,-.72],[.9614,-.7],[.9589,-.68],[.9567,-.66],[.9543,-.64],[.9517,-.62],[.9496,-.6],[.9473,-.58],[.9443,-.56],[.9419,-.54],[.9383,-.52],[.9329,-.5],[.9205,-.48],[.906,-.46],[.8924,-.44],[.8823,-.42],[.8736,-.4],[.8666,-.38],[.8608,-.36],[.8563,-.34],[.8536,-.32],[.8523,-.3],[.8518,-.28],[.8519,-.26],[.8531,-.24],[.8563,-.22],[.8634,-.2],[.8721,-.18],[.8803,-.16],[.896,-.14],[.9096,-.12],[.9242,-.1],[.9345,-.08],[.953,-.06],[.9719,-.04],[.9881,-.02],[1.0017,0],[1.0124,.02],[1.0166,.04],[1.0176,.06],[1.0168,.08],[1.0154,.1],[1.0134,.12],[1.011,.14],[1.0074,.16],[1,.18],[.9932,.2],[.9829,.22],[.9838,.24],[.9971,.26]],meiaLarguraTanque:.1584,alturaTanque:1.0176,bagageiro:[[-1,1.008,.057],[-.95,1.0136,.0751],[-.9,1.0076,.0885],[-.85,1.0006,.0991],[-.8,.994,.1032],[-.75,.9853,.0942],[-.7,.9616,.0948]],piscaTraseiro:[.2545,.9253,-.8]},Ly={subirGraus:-35,fechada:{indicador:[42,65,31],medio:[49,50,29.5],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]},manete:{indicador:[-10,2,5],medio:[-10,0,5],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]},maneteApertado:{indicador:[-12,48,29],medio:[-7,26,14],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]}},Ry={E:[{nome:`coxaBaixa`,osso:`coxa`,a:[.0145,.284,-.0083],b:[.0315,.392,-.0308],raioA:.1065,raioB:.114},{nome:`joelho`,osso:`canela`,a:[.0155,-.021,-.0203],b:[.0145,.009,.0152],raioA:.0974,raioB:.0914},{nome:`joelhoFrente`,osso:`canela`,a:[-.0012,-.024,-.0425],b:[.0078,.107,-.035],raioA:.0695,raioB:.0625},{nome:`canelaAlta`,osso:`canela`,a:[.0555,.0455,.0027],b:[.0335,.185,-3e-4],raioA:.1225,raioB:.1},{nome:`canelaBaixa`,osso:`canela`,a:[.0307,.2025,.0044],b:[.0222,.3645,.0034],raioA:.0991,raioB:.0731}],D:[{nome:`coxaBaixa`,osso:`coxa`,a:[-.0245,.2875,-.0113],b:[-.0265,.393,-.0323],raioA:.1165,raioB:.1095},{nome:`joelho`,osso:`canela`,a:[-.0055,-.021,-.0253],b:[.0015,.009,.0227],raioA:.0869,raioB:.0774},{nome:`joelhoFrente`,osso:`canela`,a:[8e-4,-.023,-.037],b:[-.0092,.106,-.0355],raioA:.072,raioB:.0625},{nome:`canelaAlta`,osso:`canela`,a:[-.051,.0455,-2e-4],b:[-.0345,.185,.0013],raioA:.1167,raioB:.1007},{nome:`canelaBaixa`,osso:`canela`,a:[-.0329,.197,.0026],b:[-.0174,.3645,.0051],raioA:.0999,raioB:.0714}]},zy={versao:1,comoCalcular:{D:`D(osso) = inv(rotacaoLocal) * quaternion (rotacaoLocal vem de esqueleto-piloto.json)`,dobraX:`soma, em graus, de 2 * atan2(D.x, D.w) dos ossos listados`,flexaoQuadril:`D = S * T, com T = normalizar(0, D.y, 0, D.w); medida = -2 * atan2(S.x, S.w), em graus`,sinal:`q e -q são o mesmo giro: cada medida vale entre -180 e 180 graus (se w < 0, troque o sinal do quatérnio antes da conta)`,peso:`produto dos fatores; fator = curva(limitar((medida - de) / (ate - de), 0, 1)); curva: linear = t, quadrada = t * t`,implementacao:`docs/tresD/real/roteiros/piloto/rig.js (pesoDoCorretivo)`},corretivos:[{nome:`corrPerna_E`,fatores:[{medida:`flexaoQuadril`,ossos:[`coxa_E`],de:8,ate:58.7,curva:`linear`}],efeito:`barra da polo por cima da coxa, virilha e fundilho`},{nome:`corrJoelho_E`,fatores:[{medida:`dobraX`,ossos:[`canela_E`],de:5,ate:87.9,curva:`quadrada`}],efeito:`volume atrás e em volta do joelho`},{nome:`corrBraco_E`,fatores:[{medida:`dobraX`,ossos:[`antebraco_E`],de:5,ate:70,curva:`quadrada`}],efeito:`volume do cotovelo`},{nome:`corrMao_E`,fatores:[{medida:`dobraX`,ossos:[`anelar1_E`,`anelar2_E`],de:30,ate:89,curva:`linear`}],efeito:`palma e base do polegar assentadas na manopla`},{nome:`corrPerna_D`,fatores:[{medida:`flexaoQuadril`,ossos:[`coxa_D`],de:8,ate:58.7,curva:`linear`}],efeito:`barra da polo por cima da coxa, virilha e fundilho`},{nome:`corrJoelho_D`,fatores:[{medida:`dobraX`,ossos:[`canela_D`],de:5,ate:87.9,curva:`quadrada`}],efeito:`volume atrás e em volta do joelho`},{nome:`corrBraco_D`,fatores:[{medida:`dobraX`,ossos:[`antebraco_D`],de:5,ate:70,curva:`quadrada`}],efeito:`volume do cotovelo`},{nome:`corrMao_D`,fatores:[{medida:`dobraX`,ossos:[`anelar1_D`,`anelar2_D`],de:30,ate:89,curva:`linear`}],efeito:`palma e base do polegar assentadas na manopla`}],poseDeReferencia:{descricao:`pilotagem: giros D de cada osso [x, y, z, w]; o cotovelo do corrBraco usa 70°`,D:{quadril:[-.017453,0,0,.999848],coluna1:[.036121,0,0,.999347],coluna2:[.034114,0,0,.999418],peito:[.030103,0,0,.999547],pescoco:[-.028498,0,0,.999594],cabeca:[-.039349,0,0,.999226],ombro_E:[.008445,.009814,-.086652,.996154],braco_E:[.193025,-.278539,.184973,.922465],antebraco_E:[.270436,0,0,.962738],mao_E:[-.203017,.468699,-.019379,.859494],indicador1_E:[.358368,0,0,.93358],indicador2_E:[.5373,0,0,.843391],indicador3_E:[.267238,0,0,.96363],medio1_E:[.414693,0,0,.909961],medio2_E:[.422618,0,0,.906308],medio3_E:[.254602,0,0,.967046],anelar1_E:[.406737,0,0,.913546],anelar2_E:[.350207,0,0,.936672],anelar3_E:[.304864,0,0,.952396],minimo1_E:[.374607,0,0,.927184],minimo2_E:[.300706,0,0,.953717],minimo3_E:[.292372,0,0,.956305],polegar1_E:[-.311196,.036961,.078593,.946369],polegar2_E:[.337917,0,0,.941176],polegar3_E:[.304864,0,0,.952396],coxa_E:[-.50579,-.14372,-.104779,.844122],canela_E:[.693974,0,0,.72],pe_E:[-.160179,.052096,.096397,.980987],ombro_D:[.008445,-.009814,.086656,.996154],braco_D:[.1943,.279511,-.184272,.922044],antebraco_D:[.267768,0,0,.963483],mao_D:[-.2004,-.469197,.015036,.859923],indicador1_D:[.358368,0,0,.93358],indicador2_D:[.5373,0,0,.843391],indicador3_D:[.267238,0,0,.96363],medio1_D:[.414693,0,0,.909961],medio2_D:[.422618,0,0,.906308],medio3_D:[.254602,0,0,.967046],anelar1_D:[.406737,0,0,.913546],anelar2_D:[.350207,0,0,.936672],anelar3_D:[.304864,0,0,.952396],minimo1_D:[.374607,0,0,.927184],minimo2_D:[.300706,0,0,.953717],minimo3_D:[.292372,0,0,.956305],polegar1_D:[-.311196,-.036961,-.078593,.946369],polegar2_D:[.337917,0,0,.941176],polegar3_D:[.304864,0,0,.952396],coxa_D:[-.50579,.14372,.104779,.844122],canela_D:[.693974,0,0,.72],pe_D:[-.160179,-.052096,-.096397,.980987]}}},By=[`E`,`D`],Vy=e=>e===`E`?1:-1,Hy=[`indicador`,`medio`,`anelar`,`minimo`],Uy=class{nome;no;pai;p0=new G;q0=new H;q0inv=new H;posLig=new G;rotLig=new H;p=new G;q=new H;mp=new G;mq=new H;constructor(e,t,n){this.nome=e,this.no=t,this.pai=n,this.p0.copy(t.position),this.q0.copy(t.quaternion).normalize(),this.q0inv.copy(this.q0).invert(),this.p.copy(this.p0),this.q.copy(this.q0),n?(this.rotLig.copy(n.rotLig).multiply(this.q0),this.posLig.copy(this.p0).applyQuaternion(n.rotLig).add(n.posLig)):(this.rotLig.copy(this.q0),this.posLig.copy(this.p0)),this.mq.copy(this.rotLig),this.mp.copy(this.posLig)}atualizar(){let e=this.pai;e&&(this.mq.copy(e.mq).multiply(this.q),this.mp.copy(this.p).applyQuaternion(e.mq).add(e.mp))}atualizarPosicao(){let e=this.pai;e&&this.mp.copy(this.p).applyQuaternion(e.mq).add(e.mp)}definirRotacao(e){this.mq.copy(e),this.pai?this.q.copy(this.pai.mq).invert().multiply(e):this.q.copy(e)}girarDaLigacao(e){this.mq.copy(e).multiply(this.rotLig),this.pai?this.q.copy(this.pai.mq).invert().multiply(this.mq):this.q.copy(this.mq)}},Wy=[`quadril`,`coluna1`,`coluna2`,`peito`,`pescoco`,`cabeca`],Gy=`ombro.braco.bracoTorcao.antebraco.cotovelo.antebracoTorcao.mao.concha.polegar1.polegar2.polegar3.indicador1.indicador2.indicador3.medio1.medio2.medio3.anelar1.anelar2.anelar3.minimo1.minimo2.minimo3.coxa.virilha.coxaTorcao.canela.joelho.pe.ponta`.split(`.`);function Ky(e){let t=new Map;e.traverse(e=>{t.has(e.name)||t.set(e.name,e)});let n=new Set(Wy);for(let e of By)for(let t of Gy)n.add(`${t}_${e}`);let r=new Map,i=[],a=t.get(`quadril`);if(!a)throw Error(`piloto: o modelo não tem o osso "quadril"`);let o=(e,t)=>{let a=t;n.has(e.name)&&!r.has(e.name)&&(a=new Uy(e.name,e,t),r.set(e.name,a),i.push(a));for(let t of e.children)o(t,a)};o(a,null);let s=e=>{let t=r.get(e);if(!t)throw Error(`piloto: o modelo não tem o osso "${e}"`);return t},c=(e,n)=>{let r=t.get(e);if(!r)throw Error(`piloto: o modelo não tem o marcador "${e}"`);if(r.parent!==n.no)throw Error(`piloto: o marcador "${e}" não está no osso "${n.nome}"`);return{osso:n,pos:r.position.clone(),rot:r.quaternion.clone().normalize(),no:r}},l=e=>{let t=t=>s(`${t}_${e}`),n=t=>r.get(`${t}_${e}`)??null,i=e=>[t(`${e}1`),t(`${e}2`),t(`${e}3`)],a=t(`pe`),o=t(`ponta`),l=t(`mao`),u=c(`planta_${e}`,a),d=c(`calcanhar_${e}`,a),f=new G().copy(d.pos).applyQuaternion(a.rotLig).add(a.posLig).y,p=new G(o.posLig.x,f,o.posLig.z).sub(a.posLig).applyQuaternion(a.rotLig.clone().invert());return{lado:e,s:Vy(e),ombro:t(`ombro`),braco:t(`braco`),antebraco:t(`antebraco`),mao:l,coxa:t(`coxa`),canela:t(`canela`),pe:a,ponta:o,polegar:i(`polegar`),dedos:{indicador:i(`indicador`),medio:i(`medio`),anelar:i(`anelar`),minimo:i(`minimo`)},concha:n(`concha`),bracoTorcao:n(`bracoTorcao`),cotovelo:n(`cotovelo`),antebracoTorcao:n(`antebracoTorcao`),virilha:n(`virilha`),coxaTorcao:n(`coxaTorcao`),joelho:n(`joelho`),pegada:c(`pegada_${e}`,l),palma:c(`palma_${e}`,l),planta:u,calcanhar:d,bico:c(`bico_${e}`,o),bola:p}},u=new H,d=new G;for(let t=a.parent;t&&t!==e.parent&&!(t===e&&!t.parent||(d.applyQuaternion(t.quaternion).add(t.position),u.premultiply(t.quaternion),t===e));t=t.parent);return{ossos:r,ordem:i,quadril:s(`quadril`),coluna1:s(`coluna1`),coluna2:s(`coluna2`),peito:s(`peito`),pescoco:s(`pescoco`),cabeca:s(`cabeca`),E:l(`E`),D:l(`D`),assento:c(`assento`,s(`quadril`)),topoCranio:t.get(`topoCranio`)??null,paiQ:u,paiQInv:u.clone().invert(),paiP:d}}var qy=new G;function Jy(e){let t=e.quadril;t.no.position.copy(qy.copy(t.mp).sub(e.paiP).applyQuaternion(e.paiQInv)),t.no.quaternion.copy(e.paiQInv).multiply(t.mq);for(let t=1;t<e.ordem.length;t++){let n=e.ordem[t];n.no.quaternion.copy(n.q),n.no.position.copy(n.p)}}var Yy={assinatura:`a42959364df9a170`,passo:.015,y0:.36,z0:-1.08,ny:52,nz:94,E:`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAY6OiGZyfIKEg395hI2SlJWUko2AaGZnZ2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYqOjm9veoKGh4eHgYeRlJaWlpSRhmlnXmVkMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAQGLjoxxcn6Gh4iIh4WIkZSWlpaUkYdpZ19iYlgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACeqqoBAQEBAAAAAAAAAAEeio+Oh3SAhoeIiIeGh5GUlZaWlJGGaWddX19ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKiniwEBAQEBAAAAAAErhomPj4t5gIaHh4eHg4KPk5SVlJOOgmhmXFpcWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJabk42HgAEBAQEBAS6EiIiIjI+Oe4GEh4eHhX5qho+RkpGPhWdlXUtUWFdJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAImKiIWCRQEBAYKIiIiHhIePjoR/gYSEgn1vaGmCiIiHgmZeTD5TVFVUSkUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfYOEhYWAfYaIiIiFAQEAjo6LfH+AfnpqY2ZnaGhoY2diQz85UVRTVk1IAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgoaIiYqKiIiBAQEBAIqNjHp8e3VubGdlZ2dnZkA/QkNCPQEBUFJPSEQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQGDi4uLioYAAF9pc32CjIyEdG5vbmtnY2VjW0NEQ0NDQz8xAQFOTktDPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBi4yLi4Rud3yAg4iNj46LhnBwcHBwZGBhWUNFREJBQkJAOgEBQktLQz0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQGCjY6NioGEhYeKjJCTlZSTiIU8Pj9vcG1KNDlBRERCQkJEREM9AQFISUQ5AAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAV+IkJGPjY2PkJGUl5mbm5iWloiAdAIzOm9uS0M5P0JDQkJCRUhGQz0BQUZDNgAAAAAAAAAlHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQFZWGaLk5SUlpiZm5ueoaGhn5uYmZd0fH19fXxqbmpJQz5FRkdDQ0NJSUZBOjpDQzgAe3wAAAAALC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAWRtc3GMlJWgoKOkpaepqqmno5yXm52ZAX1/gIB/fGxrS0VAR0pKQ0JCSElHQzw3QUJBhYiJhgAAACw2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBY21zeHqHk6Sqq6yvsbGwrqypppuXmp6gm3p/goKDgn5raktJQEdKSkVBQURJSUVANTxAipKVl4oAAAAAODwvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAWNtdnh2ent9kbG0t7i4trSyr62rp5mVmZ2ho557f4KDg4J+d2pMTD9GSktJQUFCSElHQTUzj5efoZqLAAAAABs+QCEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBaXR6foCCe31+mLu+vby6uLWzsK2rqJiVl5yfo6WjnZWBgoKBfmhnTExJRElLS0NBQUdJRpSYmJulqKSejYwAAAAAPURDAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQFXd36ChIWGhoV+ur6+vr26uLazsK2sqZuWlJicoKOlpaShnZiAfnxkYEpNTUBISktGQUFCoaKhn5ukrqyjo5CQAAAAAB9ER0EAAAAAAAAAAAAAAAAAAAABAQEBAQFbZ4SFh4iIiIiGv7+/vry6uLa0sa+rqZuWlJSYm56hoqOkoqGfnZiUXzdFTU5LRElKRUKjp6empKChrq6mqKmUkwAAAAALNEpLOAAAAAAAAAAAAAAAAAABAQEBAU5eaG+IioqKiom9wMC/vry5t7azsa+sqJqVko+TlZeYmZmam5ydnZ2bmZeSi4hQTzpDTqClqamppqKgq66qq62ul5aWAAAAAB9KVFQ0AAAAAAAAAAAAAAEBAQEBAVJeaG50h4yMi4rBwcG/vbu5t7Wzsa6tppqUkIqMjo6Pj4+QkZKTlJaWl5eXk4+QkpKXnKCmqaqqpqOipaurrbCys5uamQAAAAAZNlhgXzYAAAAAAAAAAAEBAQEBS1ZhZ21ydXmMi7/BwcC+vbq4trSysK6so5ePiIODhIOEg4SFhoiIiouNjo+Qj46PkJKVmp+lqKmppqOjo6WmsbK1t7i2np0AAAAAAC1TaGpmAAAAAAAAAAEBAQFDUVlgZ2tucXV3p72/wL69u7m2tLKwq6qonZOJfHd1dnd3eHp7e3x/gIGDhYaHh4qMjY+SlpuipaempKOjoqKisbW3ury+vKKhAAAAAAAmOmdra2IAAAAAAAEBAQFIVFpfZGhrbnByuLu9vLy6t7axrqqopqadk4t/enp4dnRycW9sbW9ydHd6en6AgoWIioyPkpidoaKioqKioJ6bp7m6vb/Bw8OmpAAAAAAAAC49R2ZhSAAAAAABAQEBVFldYWRnaWuptrm6ubi3s6+rqKWjpJ2Rh396enp5d3Z0cnFvbWtpaGxwc3Z4e3+ChYiKjpKYm5yen5+em5iXmK++wMLFxsjIqqgAAAAAAAAqNT5FR0hHAAAAAQEBUlxiYWBjZaKxtLa2trWwrKqnpKKimpGGfHp6enl4d3VzcnBvbWxqaGZrb3F0d3p9f4KEiIuPkpaXl5aWlpeYmaO9w8TIycvNzK+tAAAAAAAAKS4yOEJGRkQAAAEBAVpma2pdl6evsrOzsq6rqKWjop6Wj4Z6enp5eXh2dXRycW9ubGtqaGdmZ2xvcnZ4fH+BhIaJi46Qk5SWl5iZmpusxcjLzc7R0tK2tAAAAAAAAA8uLzQ8QkZHRwABAQFha3CHnKmtr6+vq6impaOfl5KKgXt6enp5d3Z1c3Jwb25samloZmVkY2NobHBzdnl9f4OFiIuNkJKUlpeYmZqetMvO0NHT1dbX1b8AAAAAAAAAAC8yOEBFSEtPU1daZW6PoKmrrKuqqKSgmpWRi4eBenp6enl4d3VzcXBubGppZ2ZlZGNiYWFgYWhscHN2en2BhIeKjI+SlJWXmJmapsTR0tXW2drb29vbAAAAAAAuLi8vMDU9RElMUFNXW2iVoqaop6ShmJGJgYeHhoN9enp6eXh3dXRycG1raWdkYmBfX15dXV1dXV1iaGxwc3h7f4KFiYyOkZOVlpiZm6zS1tnb3N3e3+Df3wAAAAAALS0uLi8vOUNJTE9TVluVnKKim5WNh357g4aHh394eXl5eHd2dXJwbmtnYl9cWVdWVlZVVVdYWVpbW2JobHF0eHx/g4aJjI+RlJaXmaC32Nvd3+Di4+Tk5OQAAAAAACIpKywsLTA5RExPU1aLlJWOh4J8dnR7g4WFg3t2d3d3dnZ1c3Bua2ZiXVdRTUZFRUREREdKTlJVV1hYYWZrb3N4fH+Dh4qNkZKUlpinwt3g4uPl5ufo6OflAAAAAAAAAAAAAAAALThCTdHSxoF9dnFsbXR9gYODfXZ0dHR0dHRzcW9taWFbVEo5MBwAAAAAAAAAKDlFTVFUVVhgZGltcnZ8gISHioyPk5Wartff4uXn6erq6ejl4gAAAAAAAAAAAAAAMDhDS+3u6ODQimVscXd9f4B8d3BxcXFxcnJxcG5qZVtURTEAAAAAAAAAAAAAAAAAADhITU9RV11iaGtxdnp+g4aJjY+Sr8/X3ODk5+np5+bi4NwAAAAAAAAAAAAAM0NFSEz+/PXo1MJudXh7fXx3cW1tbW5ub25ubWtmYVdGIAAAAAAAAAAAAAAAAAAAAAAACUJIS05VW2BmaXF1eH2Ch4qauc/U19zf4eLi4+Hf3dvQAAAAAAAAAAAAJEJJTU33//306Na/c3Z3dnJtaWlqampqampqaWVjW1A5AAAAAAAAAAAAAAAAAAAAAAAAAAAAOUJETFNYXmRqb3N5foGgw8vQ09XW2Nrb3N3c0tDOzgAAAAAAAAAAADZDSk5OTu/v5dfCcHBuamRkZGRkZGVkZGRiYV5ZUj8TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkNj9IT1dcYWhtc4ayvMPHycvMz9LU1M7NzczNzcQAAAAAAAAAAAA2QUhRXGFkZ2lpZmNfX19fX19fXl1cW1hWUUxEOykAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPUZOVVxiapilsra6vL/CxsXDxMXGyMnKyMG2AAAAAAAAAAA+SlNXWl5gYF1aWFlaWlhYV1ZUUEtGPjkuJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACs8RU5XYGmYn6SprbK2uLu+v8HExsbFwbyiAAAAAAAAADxGS09TVVVTUlBRU1VUUUw5NiwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKT1JUlthZWuLlJqhpqqvsrS4uru6tgAAAAAAAAAAADpCRklJSEhIR0hKS0lKTExLLgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaQElRWF1hY2RmZmZlZGBdWlJIAAAAAAAAAAAAACU5Oj1AQUJDREVGRUVEQz0MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4RU9UWFpbW1tbWVdSTDwAAAAAAAAAAAAAAAAYHDI+QEA/Pj0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA5Q0ZISUhIRkI8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==`,D:`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGNjX4qKak2BgXCEjZKWlpaTi5SdnZ2XeGhkZV0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABjY2CKimlrg4N8jZWYmJiYl5Sdnp6erK1qYWJeAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcnRyAAAAAAAAAAAAY2N/ioppa4WFhJCXmJmZmZiXnp6enqercGVfXQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAXJ1dHFrAAAAAAAAAGNigYuLhjaGhoeSmJmZmpmYl52enp6dlm9dW1oBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBcnNyb21pAAAAAF5iiIqKjIozhoeIkZiYmZmZmJecnZ2dnJBsX1dYAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQFvb21sa2hlX1eFioqKiIyMXYaHhI6WmJiYmJiVkJmZlpF5aV1TVEgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAWtraWdnZmOGiYqJgmGLjIWGiISKkpeXmJiWj4aAgH96aWhZV1VRAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBaGdkW4CGiIiHY2EAi4uKhIiGfYqOkpKRjod/dHBpamlTi5GPioR3XwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFjY4GFh4eDYmJcAIWKioKHhmiFhoWGhX55b2lfWpydnZyZlY6Ge25XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACWnqOlqKquraqFhYQAAGJ4gISIiYmFh4aGjJGTkWdpdJqeoKGhoaCem5WMhXtvYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnquxtrq9v767t7KshYJyfYKFiYyRkpGHh4aGiJGWm52foaKjo6OioqGfnZuSR29vaV4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnsbrFxcnJx8TAvLivnYOGiYuOkJGXmJaUhYaFhYaQl5yeoaOjo6OioaCenZuZfkNXYWBYAAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKq1xMrLzc3My8jCvbWrmo6Rk5SXmJudnJmYloGEhIF2iZKYm5+hoqGgn56dmpJUUURJVFpaSQAAAAAAAAAmGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqLS/zM/Pz8/NzMjFwLeqlpeZm52pqaOjoJyam5gUhISBbmWHkJSanZ2dm5qUV1dWVVNMSVBSTToAe3wAAAAALC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgtL7M0dPS09LQzsvHwLmpn6Cjpaaoq6yno5yZnZ6bdX6Dg3ppV1lbXImIUVVXVzxVVlVTUEJDRUVHg4mKhgAAACQ2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvu8TR09TU1NTS0M3IwbaiqKqsr7CwrqyqppuYnKChnXh6goOBamhcXl5dVlFVVlZRSlZVVVJMJUBDiZCYl4oAAAAANjszAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKq3wsfU1dTV1dXU0s/Jw7WosbS2trSysK2rqJmWm5+jpJ+Ve32CgWpqY15eXVtOVFZWVjxVVVVTTicnjJedoZuLAAAAABw+QCYAAAAAAAAAAAAAAAAAAAAAAAAAl7S/xsrX19bV1tXV087Jw7K1u7y6uLazsK2rqJmXmZyhpKalnpp8f39pamhgX15cTVNVVlZFU1ZVU5aYlpijqKSejY0AAAAAOUREAAAAAAAAAAAAAAAAAAAAAAAArLvFyc3Z2djW1tbV08/Hvq28vr68ure0sa6sqZqXlZmdoKSmpqWjn5qTZmloZF9eXVRSVFZWVEtTnqGgn5qlrqyjpJCQAAAAABpER0UAAAAAAAAAAAAAAAAAAACgt8DIzNbb29rY19fW0s7FurS/v7+9ure1sq+tqpuYlJWYm5+io6SkpKKgnpqViWZgYF5RT1NVVFGipaempJ+irq+mqamUkwAAAAADM0pMPwAAAAAAAAAAAAAAAACwvMTLztjd3NvZ2NjV0cvBsbvAwL+9ure1srCtqZuXk5CSlZiZmpqbnJyen56cmpeSi4lfW0VNV6ClqKmpp6Ogq66sq62ul5eWAAAAABxKVFU4AAAAAAAAAAAAAKi3wMnN0Nze3tza2dXU0Mi7ssDAwL68ube0sq+tpZqVkI2Mj5CQkJCQkpKUlJaXmJiXlJCRkpKWm5+lqampp6SipausrbCys5uamQAAAAAXNVlhYTcAAAAAAAAAALK8xsvP0dvf3t3a19PRysKyusDAwL27t7azsa+spJePioSFhYSFhYWFh4iKi4yNjpCQj46QkZOVmp6kp6mopaOioqaosbK0t7m1np0AAAAAAC1SaGpmAAAAAAAAALfEyc3Q09Xe393a1tPOx7uvvb+/vrq4trSyraqon5SJfnZ3d3h4eXh5fH1/gIKEhYeHiYqMjpCSlpyhpaampKOioqGisra4ur2+vaKgAAAAAAAkOmhsbGEAAAAAAKLDzdDS1NXe3t3Z1M/LwK+2u729uri2r6yqp6aelIp9eHh2dXNycG5sbm9xdHZ6e36Ag4WIioyPkpidoaGioqGhn52cp7i8vcDBw8OmpQAAAAAAAC09SGdfSQAAAAC3xtLU1dXd3tzZ087Hu6+3ubq5t7Ctqqeko5yShn55eHh3dXRzcnBubWtpaGxvcnV3e36ChYiKjZKYm5ydnp6cm5mXl7C/wMPFx8jIqqkAAAAAAAAmNT5FSUlIAAAAvMjS1dXa3NvY0srCs7O2t7e2r6uopaOim4+FfHl5eXh3dXRycXBubWtqaWZpbnF0d3l8foCDh4yPkpWXmJeVlpeXmaS+xMbIysvNzbCuAAAAAAAAJiwyOkNHSAEAALzGz9TX2trWz8W4rbK0tbStqqeko5+XjYZ5eXl5d3d2dHNxb25tbGtpZ2ZlZmtvc3V4en2Ag4aIi42PkZOUlZaXmZqsxsnMzs/Q0dK2tQAAAAAAABYsLzU+REhJSAC6wsrP1tfRyr2srbCysauop6WhmpWLgnl5eXl3dnV0c3FvbWxraWhnZmRjYmJnbXBzdnl7foGEh4qNj5GTlJWWmJqbtsvO0NPU1dfX1sAAAAAAAAAAAC8xOUJGSUxPU7rAz9HMwLSoq62tqqiinJaSjIeAeHl5eHh2dXRzcW9sa2loZ2ZlY2JiYGBfX2dscHR2enx/goWIjI6Rk5SVl5iapMLS1NbY2drb29vbAAAAAAAuLy8vMDY+RUlMT1NXusO/taWlqKiinJSNgYaHhoR8eHh4d3Z1c3Jxb2xqZ2VjYWBeXl5dXF1cXF1hZ2xwc3Z7fYGEiIuOkJKUlpeZmq3R19nb3d7f3+Dg3wAAAAAALS4uLy8xOENJTE9TV6GmnJ2gnZaPiYJ5gYaHh4B3d3h3dnV0c3Fta2pmYl5aV1dXVlVUVVZYWFlZWmBma21zdnt+g4aJjI+Rk5WXmZ652dze3+Hj4+Pk5OQAAAAAAB8pLC0uLjE4RExPU1aJkI+NhYB8eHR8g4WFg3x2dnZ1dXRycW9taWVhW1ZOSEdFREJBREZITlJUVldYX2VpbnJ2fH+Dh4qNj5GTlZeowt3g4uTm5+jo6OfmAAAAAAAAAAAAAAAALjdBTtLRyndzcW5qcHZ9gYOEfXRzc3Rzc3Jxb21qZl9aUkg8LBIAAAAAAAAAJTlGTFFTVFZeZGlucnd7f4OHiY2PkpSXr9bg4+bo6urq6ejl4gAAAAAAAAAAAAAAMzpDTOzv6d/SwGhqcnd9gIB9d3BwcHFxcXFvbmtmYllRRy0AAAAAAAAAAAAAAAAAADtHTU9QVl1iZmxwdXl9gYaJjZCTr9DY3eLl6Orq6OXj4NwAAAAAAAAAAAAAM0FGSUz+/vbp2MNudXh7fX13cG1tbW1tbW1sa2lkXlNFJwAAAAAAAAAAAAAAAAAAAAAAI0BISkpUW19lanB0eH6ChYqYuc/U2Nzf4ePj4+Hf3tvRAAAAAAAAAAAAAz9HS0xM//726NjAdHZ3d3JuaWlpaWlqaWlpaGVhWkgyAAAAAAAAAAAAAAAAAAAAAAAAAAAANz9CS1JYXWRpbnR3fIKjw8vQ1NXX2dvc3d7c0c/PzwAAAAAAAAAAADFCSEtNTerw5djDcHFua2VjY2NkZGRkZGNiYVtYT0IIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlNUFITlZcYmdtdI+xvMTHycvO0NPV1c7Ozc3OzccAAAAAAAAAAAA8Q0dTW2BjZmhoZmRgXV1dXV1dXFxbWVdVT0tBNCoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsPEVLUltiaZmmsre7vb/CxsbDxcbHyMvLyMO3AAAAAAAAAAA/SlJXWl5gYF5bWFpaWVVVVFNRTkpEPDcsHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw8RE9XYGiZoKaprrK1uLy/wcPFxsbGwrymAAAAAAAAADxGS09TVVZUUlFSVVVUUUw2MioWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKT1JUVtgZmqNlpyip6ywtLe4ury8ugAAAAAAAAAAADpCR0lISEhISUpLTExMTU1MMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVPklQV1xhY2NlZWVjYmJeWlJFAAAAAAAAAAAAACU4Oz1AQUNERUZHR0ZEQzwhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3RE1TVllaW1tbWVdSSzYAAAAAAAAAAAAAAAAZHDQ+P0A/PjwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ8QkZISUlIR0I7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==`},Xy={coxaBaixa:.0136,joelho:.002,joelhoFrente:.002,canelaAlta:.005,canelaBaixa:.009};function Zy(e){return Ry[e].flatMap(e=>[0,.5,1].map(t=>({nome:e.nome,osso:e.osso,x:e.a[0]+(e.b[0]-e.a[0])*t,y:e.a[1]+(e.b[1]-e.a[1])*t,z:e.a[2]+(e.b[2]-e.a[2])*t,raio:e.raioA+(e.raioB-e.raioA)*t,encosta:Xy[e.nome]??.002})))}var Qy={E:Zy(`E`),D:Zy(`D`)},{passo:$y,y0:eb,z0:tb,ny:nb,nz:rb}=Yy;function ib(e){let t=atob(e),n=new Float32Array(t.length);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e)/1e3;return n}var ab={E:ib(Yy.E),D:ib(Yy.D)},ob=.01,sb={E:[],D:[]};function cb(e,t){let n=sb[e][t];if(n)return n;let r=t*ob,i=ab[e],a=new Float32Array(nb*rb),o=Math.floor(r/$y),s=[];for(let e=-o;e<=o;e++)for(let t=-o;t<=o;t++){let n=Math.hypot(e,t)*$y;n<r&&s.push([e,t,Math.sqrt(r*r-n*n)])}for(let e=0;e<nb;e++)for(let t=0;t<rb;t++){let n=0;for(let[r,a,o]of s){let s=e+r,c=t+a;if(s<0||s>=nb||c<0||c>=rb)continue;let l=i[s*rb+c];l>0&&l+o>n&&(n=l+o)}a[e*rb+t]=n}return sb[e][t]=a,a}function lb(e,t,n){return t<0||t>=nb||n<0||n>=rb?0:e[t*rb+n]}function ub(e,t,n,r){let i=(n-eb)/$y-.5,a=(r-tb)/$y-.5;if(!(i>-1&&i<nb&&a>-1&&a<rb))return 0;let o=Math.floor(t/ob+1e-6),s=cb(e,o),c=Math.floor(i),l=Math.floor(a),u=i-c,d=a-l,f=(lb(s,c,l)*(1-d)+lb(s,c,l+1)*d)*(1-u)+(lb(s,c+1,l)*(1-d)+lb(s,c+1,l+1)*d)*u;return f>0?f+t-o*ob:0}function db(){for(let e of[Qy.E,Qy.D])for(let t of e){let e=Math.floor(t.raio/ob+1e-6);cb(`E`,e),cb(`D`,e)}}var fb={E:{indicador:[[-19.9,20.9,11.5],[-23.5,43.9,24.1],[-19.2,58.1,32]],medio:[[-12.6,6.7,3.7],[-19.4,36.9,20.3],[-13.7,53.7,29.5]]},D:{indicador:[[-20.1,20,11],[-24.2,37.9,20.9],[-23.7,49.9,27.5]],medio:[[-13.7,7.5,4.1],[-20.8,30.9,17],[-20.4,45.3,24.9]]}},pb=[-25,6,3],mb=[[0,.42],[.24,.68],[.24,.68]],hb=[.68,1];function gb(e,t,n,r,i,a){let[o,s,c]=fb[e][t],l=a,u=o[n]*(1-l)*(1-2*l)+s[n]*4*l*(1-l)+c[n]*l*(2*l-1),d=r+(pb[n]-r)*Q(Z(i,mb[n][0],mb[n][1]));return d+(u-d)*Q(Z(i,hb[0],hb[1]))}var _b=new G,vb=new G,yb=new G,bb=new G,xb=new G,Sb=new G,Cb=new G,wb=new G,Tb=new m,Eb=new H,Db=new H,Ob=class{cima;baixo;fim;l1;l2;alcance;dobra=0;falta=0;m;fase;minima;maxima;eixo=new G;constructor(e,t,n,r,i){this.cima=e,this.baixo=t,this.fim=n,this.l1=t.p0.length(),this.l2=n.p0.length(),this.minima=r,this.maxima=i;let a=new G().copy(t.p0).normalize().applyQuaternion(t.q0inv);this.m=Math.hypot(a.y,a.z),this.fase=Math.atan2(a.z,a.y),this.eixo.set(1,0,0).applyQuaternion(t.q0),this.alcance=this.distancia(r)}distancia(e){return Math.sqrt(this.l1**2+this.l2**2+2*this.l1*this.l2*this.m*Math.cos(e-this.fase))}get anguloReal(){let e=this.distancia(this.dobra),t=(e*e-this.l1**2-this.l2**2)/(2*this.l1*this.l2);return Math.acos(t>1?1:t<-1?-1:t)}distanciaReal(e){return Math.sqrt(this.l1**2+this.l2**2+2*this.l1*this.l2*Math.cos(e))}dobraPara(e){let t=(e*e-this.l1**2-this.l2**2)/(2*this.l1*this.l2*this.m),n=this.fase+Math.acos(t>1?1:t<-1?-1:t);return n<this.minima?this.minima:n>this.maxima?this.maxima:n}resolver(e,t){let{cima:n,baixo:r,fim:i}=this;bb.copy(e).sub(n.mp);let a=bb.length();a>1e-6?bb.multiplyScalar(1/a):bb.set(0,-1,0),this.dobra=this.dobraPara(a),r.q.copy(r.q0).multiply(Eb.set(Math.sin(this.dobra/2),0,0,Math.cos(this.dobra/2))),wb.copy(i.p0).applyQuaternion(r.q).add(r.p0),this.falta=Math.abs(a-wb.length()),_b.copy(wb).normalize(),vb.copy(this.eixo).addScaledVector(_b,-this.eixo.dot(_b)).normalize(),yb.crossVectors(_b,vb),xb.copy(t).addScaledVector(bb,-t.dot(bb)),xb.lengthSq()<1e-8&&xb.set(Math.abs(bb.z)<.9?0:1,0,+(Math.abs(bb.z)<.9)).addScaledVector(bb,-(Math.abs(bb.z)<.9?bb.z:bb.x)),xb.normalize(),Sb.crossVectors(xb,bb),Cb.crossVectors(bb,Sb),Eb.setFromRotationMatrix(Tb.makeBasis(_b,vb,yb)).invert(),Db.setFromRotationMatrix(Tb.makeBasis(bb,Sb,Cb)).multiply(Eb),n.definirRotacao(Db),r.atualizar(),i.atualizarPosicao()}},kb={joelho:[2*Y,135*Y],cotovelo:[-9*Y,130*Y],joelhoApoiado:8*Y,joelhoNoAr:24*Y,cotoveloAvanca:27*Y,cotoveloPegando:15*Y,cotoveloSolto:30*Y,tornozelo:20*Y,tornozeloGira:12*Y,tornozeloTomba:17*Y,torcaoLivre:60*Y,cotoveloGira:38*Y,ombroAvanca:22*Y,calcanhar:42*Y,cabecaGiro:70*Y,cabecaFrente:35*Y,cabecaLado:30*Y},Ab=class{pos=new G;rot=new H;polo=new G(0,-1,0);pega=1;abre=0;manete=0;aperta=0;prende=1;copiar(e){return this.pos.copy(e.pos),this.rot.copy(e.rot),this.polo.copy(e.polo),this.pega=e.pega,this.abre=e.abre,this.manete=e.manete,this.aperta=e.aperta,this.prende=e.prende,this}},jb=class{pos=new G;contato=new G;rot=new H;polo=new G(0,0,1);bico=0;prende=1;solto=0;tornozeloExtra=0;adapta=0;desvia=0;ladoDaMoto=1},Mb=class{chassi=null;bacia=new G(0,1,0);rBacia=new H;rPeito=new H;rCabeca=new H;ombroSobe=0;ombroAvanca=0;ombroParte={E:1,D:1};mao={E:new Ab,D:new Ab};pe={E:new jb,D:new jb}},Nb={indicador:[8,10,5],medio:[8,11,5],anelar:[9,12,6],minimo:[10,12,6],polegar:[-12,0,2,10,4]},Pb={indicador:[14,24,13],medio:[18,28,15],anelar:[22,30,16],minimo:[24,30,16],polegar:[-4,0,4,14,12]},Fb=[.36,.7],Ib=7,Lb=1.5,Rb=27*Y,zb=.006,Bb=.06,Vb=new H,Hb=new G(1,0,0),Ub=new G(0,1,0),Wb=new G(0,0,1),Gb=new H,Kb=new H,qb=new G,Jb=new G,Yb=new G,Xb=new G,Zb=new G,Qb=new G,$b=new G,ex=new G,tx=new G,nx=new H,rx=20*Y,ix=new G,ax=new G,ox=new Ae;function sx(e,t,n,r){return r.setFromEuler(ox.set(n,-e,t,`YZX`))}var cx=class{e;perna;braco;baciaCedeu=0;troncoCedeu=0;ombroAvancou={E:0,D:0};pernaDesviou={E:0,D:0};poloFinal=new G;alcancePerna;alcanceNoAr;alcanceBraco;alcanceAvanca;alcanceSolto;avancoExtra={E:0,D:0};rPeito=new H;bacia=new G;constructor(e){this.e=e;let t=e=>new Ob(e.coxa,e.canela,e.pe,kb.joelho[0],kb.joelho[1]),n=e=>new Ob(e.braco,e.antebraco,e.mao,kb.cotovelo[0],kb.cotovelo[1]);this.perna={E:t(e.E),D:t(e.D)},this.braco={E:n(e.E),D:n(e.D)},this.alcancePerna=this.perna.E.distancia(kb.joelhoApoiado),this.alcanceNoAr=this.perna.E.distancia(kb.joelhoNoAr),this.alcanceBraco=this.braco.E.distanciaReal(kb.cotoveloPegando),this.alcanceAvanca=this.braco.E.distanciaReal(kb.cotoveloAvanca),this.alcanceSolto=this.braco.E.distanciaReal(kb.cotoveloSolto),db()}resolver(e,t){let n=this.e;this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.baciaCedeu=0,this.troncoCedeu=0,this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e),this.avancarOmbros(e);let r=t?2:4;for(let t=0;t<r;t++){this.posarTronco(e);let n=this.puxarBacia(e),i=this.puxarTronco(e);if(!n&&!i)break;t===r-1&&this.posarTronco(e)}this.baciaCedeu=qb.copy(this.bacia).sub(e.bacia).length(),this.resolverPerna(e,n.E),this.resolverPerna(e,n.D),this.resolverBraco(e,n.E,t),this.resolverBraco(e,n.D,t),this.resolverCabeca(e),jy(n,t)}preverTronco(e){this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e)}preverPerna(e,t){this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e),this.resolverPerna(e,this.e[t])}gravar(){Jy(this.e)}posarTronco(e){let t=this.e;t.quadril.mp.copy(this.bacia),t.quadril.girarDaLigacao(e.rBacia),t.coluna1.atualizarPosicao(),t.coluna1.girarDaLigacao(Gb.slerpQuaternions(e.rBacia,this.rPeito,Fb[0])),t.coluna2.atualizarPosicao(),t.coluna2.girarDaLigacao(Gb.slerpQuaternions(e.rBacia,this.rPeito,Fb[1])),t.peito.atualizarPosicao(),t.peito.girarDaLigacao(this.rPeito),this.posarOmbro(e,t.E),this.posarOmbro(e,t.D);for(let e of[t.E,t.D])e.coxa.atualizarPosicao()}posarOmbro(e,t){t.ombro.atualizarPosicao();let n=Math.min(kb.ombroAvanca,e.ombroAvanca*e.ombroParte[t.lado]+this.avancoExtra[t.lado]);this.ombroAvancou[t.lado]=n,Gb.setFromAxisAngle(Ub,-t.s*n),Kb.setFromAxisAngle(Wb,t.s*e.ombroSobe),Gb.multiply(Kb),t.ombro.mq.copy(this.rPeito).multiply(Gb).multiply(t.ombro.rotLig),t.ombro.definirRotacao(Kb.copy(t.ombro.mq)),t.braco.atualizarPosicao()}avancarOmbros(e){for(let t of[this.e.E,this.e.D]){let n=e.mao[t.lado];if(n.prende<=0)continue;let r=qb.copy(n.pos).sub(t.braco.mp).length();this.avancoExtra[t.lado]=Ib*n.prende*vg(r-this.alcanceAvanca,.004)}}folgaParaTras(e){this.preverTronco(e);let t=1;for(let n of[this.e.E,this.e.D]){let r=e.mao[n.lado];if(r.prende<.5)continue;qb.copy(r.pos).sub(n.braco.mp);let i=qb.length();t=Math.min(t,(this.alcanceAvanca-i)/Math.max(.3,qb.z/i))}return t}tornozelo(e,t,n){return Gb.copy(e.rot).multiply(t.pe.rotLig),n.copy(e.contato).applyQuaternion(Gb).negate().add(e.pos)}tornozeloAoAlcance(e,t,n){if(this.tornozelo(e,t,n),e.prende>=1)return n;Jb.copy(n).sub(t.coxa.mp);let r=Jb.length();return n.addScaledVector(Jb,-(1-e.prende)*vg(r-this.alcanceNoAr,.02)/Math.max(r,1e-6))}juntaDaCoxa(e,t,n){return n.copy(t.coxa.p0).applyQuaternion(Gb.copy(e.rBacia).multiply(this.e.quadril.rotLig)).add(e.bacia)}subirCalcanhar(e,t,n,r){let i=this.alcancePerna-zb;this.juntaDaCoxa(e,t,qb).sub(n).applyQuaternion(Kb.copy(r).invert()),Jb.copy(t.bola).negate().applyQuaternion(t.pe.rotLig);let a=qb.y*Jb.y+qb.z*Jb.z,o=qb.z*Jb.y-qb.y*Jb.z,s=Math.hypot(a,o);if(s<1e-9)return 0;let c=(qb.lengthSq()+Jb.lengthSq()-i*i-2*qb.x*Jb.x)/(2*s),l=Math.atan2(o,a)-ux(c);return Math.min(kb.calcanhar,vg(l,.03))}puxarBacia(e){ax.set(0,0,0);let t=0;for(let n of[this.e.E,this.e.D]){let r=e.pe[n.lado];if(r.prende<=0)continue;this.tornozelo(r,n,qb).sub(n.coxa.mp);let i=qb.length(),a=vg(i-this.alcancePerna,.0012);a<2e-5||(ax.addScaledVector(qb,a*r.prende/i),t++)}return!t||ax.lengthSq()<1e-10?!1:(this.bacia.add(ax),!0)}puxarTronco(e){ix.set(0,0,0);let t=0,n=0;for(let r of[this.e.E,this.e.D]){let i=e.mao[r.lado];if(Jb.copy(r.braco.mp).sub(this.bacia),t+=Jb.lengthSq()/2,i.prende<=0)continue;n+=i.prende,qb.copy(i.pos).sub(r.braco.mp);let a=qb.length(),o=vg(a-this.alcanceBraco,.004);o<1e-5||(qb.multiplyScalar(o*i.prende/a),ix.add(Yb.crossVectors(Jb,qb)))}if(n<=0||ix.lengthSq()<1e-12)return!1;ix.multiplyScalar(1.7/(t*Math.max(1,n)));let r=ix.length();return this.rPeito.premultiply(Gb.setFromAxisAngle(ix.multiplyScalar(1/r),Math.min(r,.35))),this.troncoCedeu+=r,!0}dobrarPerna(e,t,n){let r=e.pe[t.lado],i=this.perna[t.lado];if(i.resolver(n,this.poloFinal.copy(r.polo)),this.pernaDesviou[t.lado]=0,r.desvia<=0||!e.chassi)return;let a=r.ladoDaMoto>=0?`E`:`D`,o=e.chassi.direcao(Zb.set(r.ladoDaMoto,0,0),Qb);for(let s=0;s<4;s++){let s=0;for(let n of Qy[t.lado]){let o=n.osso===`coxa`?t.coxa:t.canela;qb.set(n.x,n.y,n.z).applyQuaternion(o.mq).add(o.mp),e.chassi.paraRepouso(qb,qb);let c=ub(a,n.raio,qb.y,qb.z);if(c<=0)continue;let l=fx(c-n.encosta-qb.x*r.ladoDaMoto,.0015);if(l<=0)continue;let u=n.osso===`coxa`?n.y/i.l1:1-n.y/i.l2;s+=(l/X(u,.4,1))**14}let c=s**(1/14)*r.desvia;if(c<1e-5)break;let l=Jb.copy(n).sub(t.coxa.mp).normalize(),u=Yb.copy(t.canela.mp).sub(t.coxa.mp);u.addScaledVector(l,-u.dot(l));let d=u.length(),f=$b.copy(o).addScaledVector(l,-o.dot(l)),p=f.length();if(d<.001||p<.15)break;let m=Q(Z(p,.15,.4));u.multiplyScalar(1/d),f.multiplyScalar(1/p);let h=Math.acos(X(u.dot(f),-1,1)),g=Math.acos(X(Math.cos(h)+c*m/(d*p),-1,.98)),_=Rb*Q(Z(d,.07,.17)),v=dx(this.pernaDesviou[t.lado]+h-g,_)-this.pernaDesviou[t.lado];if(v<=1e-5)break;let y=ex.crossVectors(u,f);if(y.lengthSq()<1e-8)break;this.poloFinal.applyAxisAngle(y.normalize(),v),this.pernaDesviou[t.lado]+=v,i.resolver(n,this.poloFinal)}}resolverPerna(e,t){let n=e.pe[t.lado],r=this.tornozeloAoAlcance(n,t,tx);if(this.dobrarPerna(e,t,r),n.solto>0){nx.copy(n.rot);for(let i=0;i<3;i++)Gb.copy(t.canela.mq).multiply(t.pe.q0).multiply(Kb.setFromAxisAngle(Hb,rx)).multiply(Kb.copy(t.pe.rotLig).invert()),n.rot.slerpQuaternions(nx,Gb,n.solto),this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r)}t.pe.definirRotacao(Gb.copy(n.rot).multiply(t.pe.rotLig));for(let i=0;i<2;i++){Gb.copy(t.pe.q0inv).multiply(t.pe.q);let i=vg(-kb.tornozelo-n.tornozeloExtra-ox.setFromQuaternion(Gb,`YXZ`).x,.006+.035*(1-n.prende));if(i<.001)break;n.rot.multiply(Kb.setFromAxisAngle(Hb,i*1.15)),n.bico-=i*.5,this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r),t.pe.definirRotacao(Gb.copy(n.rot).multiply(t.pe.rotLig))}for(let i=0;i<2&&n.adapta>0;i++){ox.setFromQuaternion(Gb.copy(t.pe.q0inv).multiply(t.pe.q),`YXZ`);let i=Math.sign(ox.y)*n.adapta*vg(Math.abs(ox.y)-kb.tornozeloGira,.02),a=Math.sign(ox.z)*n.adapta*vg(Math.abs(ox.z)-kb.tornozeloTomba,.02);if(Math.abs(i)+Math.abs(a)<.002)break;Gb.setFromEuler(ox.set(ox.x,ox.y-i,ox.z-a,`YXZ`)),n.rot.copy(t.canela.mq).multiply(Kb.copy(t.pe.q0).multiply(Gb)).multiply(Gb.copy(t.pe.rotLig).invert()),this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r),t.pe.definirRotacao(Gb.copy(n.rot).multiply(t.pe.rotLig))}let i=X(n.bico,-60*Y,15*Y);t.ponta.q.copy(t.ponta.q0).multiply(Gb.setFromAxisAngle(Hb,i)),t.ponta.atualizar()}resolverBraco(e,t,n){let r=e.mao[t.lado],i=Xb.copy(r.pos);if(r.prende<1){Jb.copy(r.pos).sub(t.braco.mp);let e=Jb.length();i.addScaledVector(Jb,-(1-r.prende)*vg(e-this.alcanceSolto,.014)/Math.max(e,1e-6))}this.braco[t.lado].resolver(i,r.polo),t.mao.definirRotacao(r.rot);let a=vg(Math.abs(this.torcaoDaMao(t))-kb.torcaoLivre,.06)*r.pega;if(a>.001){let e=Math.min(kb.cotoveloGira,a*Lb);qb.copy(i).sub(t.braco.mp).normalize(),Jb.copy(r.polo).applyQuaternion(Gb.setFromAxisAngle(qb,t.s*e)),this.braco[t.lado].resolver(i,Jb),t.mao.definirRotacao(r.rot)}if(n){this.maoSimples(t,r);return}for(let e of Hy){let[n,i,a]=t.dedos[e],o=Pb[e],s=Nb[e],c=Ly.fechada[e];for(let l=0;l<3;l++){let u=r.manete>0&&(e===`indicador`||e===`medio`)?gb(t.lado,e,l,c[l],r.manete,r.aperta):c[l],d=mg(mg(o[l],u,r.pega),s[l],r.abre),f=l===0?n:l===1?i:a;mx(f.q,f.q0,d*Y)}}this.polegar(t,r)}torcaoDaMao(e){return Gb.copy(e.mao.q0inv).multiply(e.mao.q),2*Math.atan2(Gb.w<0?-Gb.y:Gb.y,Math.abs(Gb.w))}polegar(e,t){let n=Pb.polegar,r=Ly.fechada.polegar,i=Nb.polegar,a=e=>mg(mg(n[e],r[e],t.pega),i[e],t.abre)*Y,[o,s,c]=e.polegar;o.q.copy(o.q0).multiply(Gb.setFromEuler(ox.set(a(0),e.s*a(1),e.s*a(2),`YXZ`))),mx(s.q,s.q0,a(3)),mx(c.q,c.q0,a(4))}maoSimples(e,t){for(let n of Hy){let r=Pb[n],i=Ly.fechada[n];for(let a=0;a<3;a++)mx(e.dedos[n][a].q,e.dedos[n][a].q0,mg(r[a],i[a],t.pega)*Y)}this.polegar(e,t)}resolverCabeca(e){let t=this.e;Gb.copy(this.rPeito).invert().multiply(e.rCabeca),ox.setFromQuaternion(Gb,`YXZ`);let n=px(ox.y,kb.cabecaGiro),r=px(ox.x,kb.cabecaFrente),i=px(ox.z,kb.cabecaLado);Gb.setFromEuler(ox.set(r,n,i,`YXZ`)),Kb.slerpQuaternions(Vb,Gb,.42),t.pescoco.atualizarPosicao(),t.pescoco.girarDaLigacao(lx.copy(this.rPeito).multiply(Kb)),t.cabeca.atualizarPosicao(),t.cabeca.girarDaLigacao(lx.copy(this.rPeito).multiply(Gb))}},lx=new H;function ux(e){let t=e<1?Math.acos(Math.max(-1,e)):Math.acosh(e);return Math.sqrt(vg(e<1?t*t:-t*t,.0015)+Bb*Bb)-Bb}function dx(e,t){return e<=0||t<=0?0:e/(1+(e/t)**6)**(1/6)}function fx(e,t){return e<=0?0:e<t?e*e/(2*t):e-t/2}function px(e,t){let n=t*.8,r=Math.abs(e);if(r<=n)return e;let i=t-n;return Math.sign(e)*(n+i*Math.tanh((r-n)/i))}function mx(e,t,n){e.copy(t).multiply(hx.set(Math.sin(n/2),0,0,Math.cos(n/2)))}var hx=new H,gx=class{dimensao;tempos;valores;constructor(e){this.dimensao=e[0].length-1,this.tempos=Float64Array.from(e,e=>e[0]),this.valores=new Float64Array(e.length*this.dimensao),e.forEach((e,t)=>{for(let n=0;n<this.dimensao;n++)this.valores[t*this.dimensao+n]=e[n+1]})}get pontos(){return this.tempos.length}definir(e,t,n,r){let i=(e<0?this.tempos.length+e:e)*this.dimensao;this.valores[i]=t,this.dimensao>1&&(this.valores[i+1]=n),this.dimensao>2&&(this.valores[i+2]=r)}inclinacao(e,t){let n=this.tempos.length;if(e<=0||e>=n-1)return 0;let r=this.dimensao,i=this.tempos,a=this.valores,o=i[e]-i[e-1],s=i[e+1]-i[e],c=(a[e*r+t]-a[(e-1)*r+t])/o,l=(a[(e+1)*r+t]-a[e*r+t])/s;if(c*l<=0)return 0;let u=2*s+o,d=s+2*o;return(u+d)/(u/c+d/l)}ler(e,t){let n=this.tempos,r=n.length,i=this.dimensao,a=this.valores;if(e<=n[0])return a[t];if(e>=n[r-1])return a[(r-1)*i+t];let o=0;for(;o<r-2&&e>=n[o+1];)o++;let s=n[o+1]-n[o],c=(e-n[o])/s,l=c*c,u=l*c;return(2*u-3*l+1)*a[o*i+t]+(u-2*l+c)*s*this.inclinacao(o,t)+(3*l-2*u)*a[(o+1)*i+t]+(u-l)*s*this.inclinacao(o+1,t)}},_x={E:{x:.72,z:-.4,giro:12*Y},D:{x:.44,z:-.5,giro:-12*Y},rumo:-7*Y,altura:.938},vx=85*Y,yx=new G(1,0,0),bx=new G,xx=new G,Sx=new G,Cx=new H,wx=new H,Tx=new Ae,Ex=new m,Dx=e=>new gx(e.map(([e,t,n,r])=>[e,t*Y,n*Y,r*Y])),Ox={bacia:new gx([[0,0,0,0],[.14,.298,1.038,-.304],[.28,.348,1.049,-.268],[.4,.388,1.04,-.267],[.49,.41,1.012,-.283],[.55,.423,.991,-.293],[.64,.431,.963,-.322],[.76,.43,.926,-.4],[.88,.51,.932,-.47],[1,0,0,0]]),giroBacia:Dx([[0,0,0,0],[.14,14.6,-26.4,12.4],[.28,11.1,-35.3,28.4],[.4,3.3,-33.3,49.1],[.49,9,-19.1,46.1],[.555,7.8,-12.1,34.7],[.64,3.2,-3.8,19.9],[.78,2,0,9],[1,0,0,0]]),giroPeito:Dx([[0,0,0,0],[.14,-7.9,-1.6,11.6],[.3,2.5,-1.8,16.5],[.46,13.5,1,16.2],[.62,10.6,-.8,19],[.78,2,0,13],[1,0,0,0]]),peD:new gx([[kg.soltaPeDireito,0,0,0],[.2,-.258,.653,-.439],[.285,-.24,1.098,-.89],[.375,.187,1.241,-1.094],[.455,.664,1.165,-1.027],[.515,.942,.868,-.741],[.57,.739,.376,-.759],[kg.pousaPeDireito,0,0,0]]),poloD:new gx([[kg.soltaPeDireito,0,0,0],[.2,-.595,.014,.714],[.285,-.408,-.131,.618],[.385,-1.021,-.111,-.038],[.455,-.55,-.756,.122],[.505,-.598,-1.386,.293],[.56,.113,-1.217,1.055],[kg.pousaPeDireito,-.05,0,1]])},kx={bacia:new gx([[0,0,0,0],[.1,.51,.934,-.47],[.22,.46,.936,-.4],[.36,.424,.99,-.302],[.47,.401,1.018,-.256],[.53,.4,1.016,-.26],[.6,.372,.992,-.263],[.69,.301,.989,-.308],[Ag.senta,.259,.991,-.33],[.9,0,0,0]]),giroBacia:Dx([[0,0,0,0],[.16,6,1,4],[.34,16.6,-6.5,15.5],[.44,15.8,-13.7,36.9],[.5,11.7,-27,41.6],[.58,9,-41.7,36.7],[.66,9.3,-33.8,22.9],[Ag.senta,16.2,-10.2,.6],[.92,0,0,0]]),giroPeito:Dx([[0,0,0,0],[.16,10,1,12],[.33,-1.5,2.3,16],[.5,20.5,.2,13.1],[.64,20,-.2,18.9],[.78,17,-7.7,12.4],[.97,0,0,0]]),peD:new gx([[Ag.soltaPeDireito,0,0,0],[.395,.77,.376,-.785],[.455,.934,.825,-.68],[.515,.629,1.256,-.903],[.59,.311,1.17,-1.076],[.65,-.253,1.039,-.916],[.74,-.388,.571,-.52],[Ag.pousaPeDireito,0,0,0]]),poloD:new gx([[Ag.soltaPeDireito,-.05,0,1],[.405,.172,-1.117,-.029],[.462,-.354,-.157,.279],[.515,-.693,-1.584,.354],[.59,-.885,-.082,.057],[.645,-.839,-.226,.651],[.74,-.741,-.094,.998],[Ag.pousaPeDireito,0,0,0]])};function Ax(e,t,n){Tx.setFromQuaternion(n,`YZX`),e.definir(t,-Tx.y,Tx.z,Tx.x)}function jx(e,t,n){return sx(e.ler(t,0),e.ler(t,1),e.ler(t,2),n)}function Mx(e,t,n){return n.set(e.ler(t,0),e.ler(t,1),e.ler(t,2))}var Nx=class{e;corpo;emPe=new Mb;planta=new G;bola=new G;pousoD=new Mb().pe.D;constructor(e,t){this.e=e,this.corpo=t}aplicar(e,t,n){let r=e.coreografia;if(r!==`descer`&&r!==`montar`)return;let i=e.progressoCoreografia??0;this.posarEmPe(e,t,this.emPe),r===`descer`?i>=1?this.copiar(this.emPe,n):this.misturar(Ox,i,n,!0):this.misturar(kx,i,n,!1)}copiar(e,t){t.bacia.copy(e.bacia),t.rBacia.copy(e.rBacia),t.rPeito.copy(e.rPeito),t.ombroSobe=e.ombroSobe,t.ombroAvanca=e.ombroAvanca;for(let n of By)t.ombroParte[n]=1,t.mao[n].copiar(e.mao[n]),Px(e.pe[n],t.pe[n])}misturar(e,t,n,r){let i=this.emPe,a=r?n:i,o=r?i:n,s=this.e.D,c=n.pe.D,l=r?kg.soltaPeDireito:Ag.soltaPeDireito,u=r?kg.pousaPeDireito:Ag.pousaPeDireito,d=r?kg.passoEsquerdo:Ag.passoEsquerdo,f=hg(Z(t,d[0],d[1])),p=mg(a.ombroSobe,o.ombroSobe,t),m=mg(a.ombroAvanca,o.ombroAvanca,t);e.bacia.definir(0,a.bacia.x,a.bacia.y,a.bacia.z),e.bacia.definir(-1,o.bacia.x,o.bacia.y,o.bacia.z),Ax(e.giroBacia,0,a.rBacia),Ax(e.giroBacia,-1,o.rBacia),Ax(e.giroPeito,0,a.rPeito),Ax(e.giroPeito,-1,o.rPeito);let h=this.maosNaMoto;for(let e of By)h[e].copiar(n.mao[e]);Px(n.pe.E,this.peNaMoto.E),Px(n.pe.D,this.peNaMoto.D),Mx(e.bacia,t,n.bacia),jx(e.giroBacia,t,n.rBacia),jx(e.giroPeito,t,n.rPeito),n.ombroSobe=p,n.ombroAvanca=m+5*Y*Q(Z(t,.1,.3))*(1-Q(Z(t,.6,.8))),this.plantar(n,s,this.bolaDe(i.pe.D,s,this.bola),Fx(i.pe.D.rot),this.pousoD);let g=r?this.peNaMoto.D:this.pousoD,_=r?this.pousoD:this.peNaMoto.D;this.plantaDe(g,s,bx),e.peD.definir(0,bx.x,bx.y,bx.z),this.plantaDe(_,s,bx),e.peD.definir(-1,bx.x,bx.y,bx.z),e.poloD.definir(0,g.polo.x,g.polo.y,g.polo.z),e.poloD.definir(-1,_.polo.x,_.polo.y,_.polo.z);let v=g.bico,y=_.bico;if(t<=l)Px(g,c),r&&(c.desvia*=1-Q(Z(t,0,l)));else if(t>=u)Px(_,c),r||(c.desvia*=Q(Z(t,u,1)));else{Mx(e.peD,t,this.planta),Mx(e.poloD,t,c.polo),c.contato.copy(s.planta.pos),c.pos.copy(this.planta);let n=Z(t,l,u);c.rot.slerpQuaternions(g.rot,_.rot,hg(n)),c.solto=Q(Z(n,0,.14))*(1-Q(Z(n,.72,1))),c.bico=mg(v,y,n),c.prende=1-Q(Z(n,0,.12))+Q(Z(n,.88,1)),c.desvia=r?_.desvia*Q(Z(n,.84,1)):g.desvia*(1-Q(Z(n,0,.16))),c.adapta=mg(g.adapta,_.adapta,n),c.ladoDaMoto=n<.5?g.ladoDaMoto:_.ladoDaMoto}this.passoEsquerdo(n,r,f,t),this.levarMaos(n,r,t)}maosNaMoto={E:new Mb().mao.E,D:new Mb().mao.D};peNaMoto={E:new Mb().pe.E,D:new Mb().pe.D};plantaDe(e,t,n){return Cx.copy(e.rot).multiply(t.pe.rotLig),n.copy(t.planta.pos).sub(e.contato).applyQuaternion(Cx).add(e.pos)}passoEsquerdo(e,t,n,r){let i=this.e.E,a=this.peNaMoto.E,o=this.emPe.pe.E,s=e.pe.E,c=n<=0||n>=1;if(c&&(t?n<=0:n>=1)){this.plantar(e,i,this.bolaDe(a,i,this.bola),Fx(a.rot),s),s.polo.lerp(a.polo,t?1-Q(Z(r,0,.16)):Q(Z(r,.82,1)));return}if(c){this.plantar(e,i,this.bolaDe(o,i,this.bola),Fx(o.rot),s);return}let l=t?n:1-n;this.bolaDe(a,i,bx),this.bolaDe(o,i,xx);let u=4*l*(1-l);this.bola.lerpVectors(bx,xx,l),this.bola.y+=.07*u;let d=mg(Fx(a.rot),Fx(o.rot),l);this.plantar(e,i,this.bola,d,s),s.rot.multiply(wx.setFromAxisAngle(yx,(t?1:-1)*16*Y*u*(1-2*n)+5*Y*u)),s.prende=1-Q(Z(u,0,.35)),s.polo.lerp(bx.set(.18,0,1),u)}bolaDe(e,t,n){return Cx.copy(e.rot).multiply(t.pe.rotLig),n.copy(t.bola).sub(e.contato).applyQuaternion(Cx).add(e.pos)}plantar(e,t,n,r,i){i.rot.setFromEuler(Tx.set(0,r,0,`YXZ`));let a=this.corpo.subirCalcanhar(e,t,n,i.rot);i.rot.multiply(wx.setFromAxisAngle(yx,a)),i.contato.copy(t.bola),i.pos.copy(n),i.bico=-a,i.polo.set(Math.sin(r)-t.s*.05,0,Math.cos(r)),i.prende=1,i.solto=0,i.tornozeloExtra=0,i.adapta=0,i.desvia=1,i.ladoDaMoto=1}levarMaos(e,t,n){this.corpo.preverTronco(e);for(let r of By){let i=this.e[r],a=this.maosNaMoto[r],o=e.mao[r],s;if(t){let e=r===`D`?kg.soltaMaoDireita:kg.soltaMaoEsquerda;s=Z(n,e,e+.2)}else{let e=r===`D`?Ag.pegaManoplaDireita:Ag.pegaManoplaEsquerda;s=1-Z(n,e-.18,e)}if(s<=0){o.copiar(a),this.girarNaManopla(i,o,t?Q(Z(n,.04,.26)):1-Q(Z(n,.78,1)));let e=t?Q(Z(n,0,.16)):1-Q(Z(n,.82,1));o.polo.lerp(xx.set(i.s*.85,-.5,-.45),e);continue}if(this.maoSolta(e,i,o),s>=1)continue;this.girarNaManopla(i,a,t?Q(Z(n,.04,.26)):1-Q(Z(n,.78,1)));let c=hg(Z(s,.2,1)),l=4*c*(1-c);bx.copy(o.pos),Cx.copy(o.rot),o.pos.lerpVectors(a.pos,bx,c),o.pos.y+=.06*l,o.pos.z-=.05*l,o.rot.slerpQuaternions(a.rot,Cx,c),o.polo.lerp(xx.set(i.s*.85,-.5,-.45),1-c),o.pega=1-Q(Z(s,0,.42)),o.abre=Q(Z(s,0,.34))*(1-Q(Z(s,.45,.95))),o.prende=1-Q(Z(s,0,.1)),o.manete=0,o.aperta=0}}girarNaManopla(e,t,n){if(n<=0)return;Cx.copy(t.rot).multiply(e.pegada.rot);let r=bx.set(1,0,0).applyQuaternion(Cx),i=xx.copy(e.pegada.pos).applyQuaternion(t.rot).add(t.pos),a=Sx.copy(i).sub(e.braco.mp),o=this.planta.set(0,1,0).applyQuaternion(t.rot);if(a.addScaledVector(r,-a.dot(r)),o.addScaledVector(r,-o.dot(r)),a.lengthSq()<1e-4||o.lengthSq()<1e-4)return;let s=Math.atan2(this.bola.crossVectors(o,a).dot(r),o.dot(a)),c=n*Math.max(-vx,Math.min(vx,s-12*Y*Math.sign(s)));t.rot.premultiply(Cx.setFromAxisAngle(r,c)),t.pos.copy(e.pegada.pos).applyQuaternion(t.rot).negate().add(i)}maoSolta(e,t,n){let r=t.s;Tx.setFromQuaternion(e.rPeito,`YZX`);let i=wx.setFromEuler(Tx.set(0,Tx.y*.8,Tx.z*.3,`YZX`));n.pos.set(r*.088,-.499,.062).applyQuaternion(i).add(t.braco.mp);let a=bx.set(r*.03,-1,.07).normalize(),o=xx.set(-r*.9,0,-.42);o.addScaledVector(a,-o.dot(a)).normalize(),n.rot.setFromRotationMatrix(Ex.makeBasis(Sx.crossVectors(a,o),a,o)).premultiply(i),n.polo.set(r*.45,0,-1).applyQuaternion(i),n.pega=0,n.abre=0,n.manete=0,n.aperta=0,n.prende=0}posarEmPe(e,t,n){let r=t.pesoLateral,i=t.respiracao,a=(_x.E.x+_x.D.x)/2,o=(_x.E.z+_x.D.z)/2;n.bacia.set(a-.042*r,_x.altura-.005*r*r,o-.052-.012*r),sx((_x.rumo+.25*t.troncoGuinadaRad)*.8,-2.6*Y*r,1.5*Y,n.rBacia),sx(_x.rumo+t.troncoGuinadaRad,1.7*Y*r+t.troncoRolagemRad,(3-.7*i)*Y,n.rPeito),n.ombroSobe=(-1.6+1*i)*Y,n.ombroAvanca=(1-.5*i)*Y;for(let t of By){let r=this.e[t],i=_x[t],a=e.alturaPisoEm?e.alturaPisoEm(i.z):0;this.plantar(n,r,Sx.set(i.x,a,i.z),i.giro,n.pe[t])}this.corpo.preverTronco(n);for(let e of By)this.maoSolta(n,this.e[e],n.mao[e])}};function Px(e,t){t.pos.copy(e.pos),t.contato.copy(e.contato),t.rot.copy(e.rot),t.polo.copy(e.polo),t.bico=e.bico,t.prende=e.prende,t.solto=e.solto,t.tornozeloExtra=e.tornozeloExtra,t.adapta=e.adapta,t.desvia=e.desvia,t.ladoDaMoto=e.ladoDaMoto}function Fx(e){return Tx.setFromQuaternion(e,`YXZ`).y}var Ix=new G,Lx=new G,Rx=new G,zx=new m,Bx=new H;function Vx(e,t,n,r){return Ix.subVectors(t,e).normalize(),Lx.subVectors(n,e),Rx.crossVectors(Ix,Lx).normalize(),Lx.crossVectors(Rx,Ix),r.setFromRotationMatrix(zx.makeBasis(Ix,Lx,Rx))}var Hx=e=>new G(e[0],e[1],e[2]),Ux=class{rot=new H;origem0;rot0inv=new H;origem=new G;constructor(e,t,n){this.origem0=e.clone(),this.origem.copy(e),Vx(e,t,n,this.rot0inv).invert()}atualizar(e,t,n){this.origem.copy(e),Vx(e,t,n,this.rot).multiply(this.rot0inv)}ponto(e,t,n,r){return r.set(e,t,n).sub(this.origem0).applyQuaternion(this.rot).add(this.origem)}direcao(e,t){return t.copy(e).applyQuaternion(this.rot)}paraRepouso(e,t){return t.copy(e).sub(this.origem).applyQuaternion(Bx.copy(this.rot).invert()).add(this.origem0)}},Wx=Iy.encaixes,Gx={mao:.006,pe:.015,peAcima:.0015},Kx=class{chassi;direcao;assento=new G;manopla={E:new G,D:new G};pedaleira={E:new G,D:new G};pega={E:new G,D:new G};apoioPe={E:new G,D:new G};descansoPe=new G;pedalCambio=new G;pedalFreio=new G;elos=[];leituras=[];manete=new G;temDescanso;cambioNoNo;freioNoNo;constructor(e){let t=e.raiz,n=new Map;t.traverse(e=>{e.name&&!n.has(e.name)&&n.set(e.name,e)});let r=e.encaixes,i=new Map,a=e=>{let n=i.get(e);if(n!==void 0)return n;let r=e.parent&&e!==t&&e.parent!==t?a(e.parent):-1;return this.elos.push({no:e,pai:r,matriz:new m}),i.set(e,this.elos.length-1),this.elos.length-1},o=(e,t,r)=>{let i=n.get(e)??t,o=Wx[e];return o&&r.copy(Hx(o.pos)),i?(this.leituras.push({elo:a(i),saida:r}),!0):!1};o(`enc_assento`,r?.assento,this.assento),o(`enc_manopla_E`,r?.guidaoEsquerdo,this.manopla.E),o(`enc_manopla_D`,r?.guidaoDireito,this.manopla.D),o(`enc_pedaleira_E`,r?.pedaleiraEsquerda,this.pedaleira.E),o(`enc_pedaleira_D`,r?.pedaleiraDireita,this.pedaleira.D);let s=o(`enc_manete_embreagem`,void 0,this.manete);this.temDescanso=o(`enc_descanso_pe`,void 0,this.descansoPe);let c=(e,r)=>{for(let i=n.get(e)?.parent;i&&i!==t;i=i.parent)if(i.name===r)return!0;return!1};this.cambioNoNo=c(`enc_pedal_cambio`,`pedalCambio`)&&o(`enc_pedal_cambio`,void 0,this.pedalCambio),this.freioNoNo=c(`enc_pedal_freio`,`pedalFreio`)&&o(`enc_pedal_freio`,void 0,this.pedalFreio),this.chassi=new Ux(Hx(Wx.enc_assento.pos),Hx(Wx.enc_pedaleira_E.pos),Hx(Wx.enc_pedaleira_D.pos)),this.temManete=s,this.direcao=new Ux(Hx(Wx.enc_manopla_E.pos),Hx(Wx.enc_manopla_D.pos),Hx(s?Wx.enc_manete_embreagem.pos:Wx.enc_assento.pos)),this.atualizar(0)}temManete;atualizar(e,t=0,n=0){for(let e of this.elos)e.no.matrixAutoUpdate&&e.no.updateMatrix(),e.pai>=0?e.matriz.multiplyMatrices(this.elos[e.pai].matriz,e.no.matrix):e.matriz.copy(e.no.matrix);for(let e of this.leituras)e.saida.setFromMatrixPosition(this.elos[e.elo].matriz);this.chassi.atualizar(this.assento,this.pedaleira.E,this.pedaleira.D),this.direcao.atualizar(this.manopla.E,this.manopla.D,this.temManete?this.manete:this.assento),this.cambioNoNo||this.girarPedal(Wx.enc_pedal_cambio.pos,Iy.cambio,-t,this.pedalCambio),this.freioNoNo||this.girarPedal(Wx.enc_pedal_freio.pos,Iy.freio,n,this.pedalFreio);for(let e of By){let t=e===`E`?1:-1,n=Wx[e===`E`?`enc_manopla_E`:`enc_manopla_D`].dir;this.direcao.direcao(n?Ix.set(n[0],n[1],n[2]):Ix.set(t,0,0),this.pega[e]).multiplyScalar(Gx.mao).add(this.manopla[e]),this.chassi.direcao(Ix.set(t*Gx.pe,Gx.peAcima,0),this.apoioPe[e]).add(this.pedaleira[e])}if(!this.temDescanso){let t=Wx.enc_descanso_pe.pos,n=Wx.enc_descanso_pe.posAberto??t;this.chassi.ponto(t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e,this.descansoPe)}}girarPedal(e,t,n,r){let i=t.cursoGraus*Math.PI*n/180,a=Math.cos(i),o=Math.sin(i),s=e[1]-t.pivo[1],c=e[2]-t.pivo[2];this.chassi.ponto(e[0],t.pivo[1]+s*a-c*o,t.pivo[2]+s*o+c*a,r)}};function qx(e){let t=Iy.perfilBanco;if(e<=t[0][1])return t[0][0];for(let n=1;n<t.length;n++)if(e<=t[n][1]){let r=(e-t[n-1][1])/(t[n][1]-t[n-1][1]);return t[n-1][0]+(t[n][0]-t[n-1][0])*r}return t[t.length-1][0]}var Jx=.36,Yx=.16,Xx=.45,Zx=.045,Qx=.46;function $x(e,t){return Object.assign(t.raiz,e.raiz),Object.assign(t.peEsquerdo,e.peEsquerdo),Object.assign(t.peDireito,e.peDireito),t}var eS={dx:0,dz:0,giro:0,dt:0};function tS(e,t,n,r){e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,a=Math.hypot(i[0],i[1],i[2]),o=Math.atan2(i[8],i[10]),s=n.raiz;if(r.dx=0,r.dz=0,r.giro=0,r.dt=s.valida?X(t.tempo-s.tempo,0,.25):0,s.valida&&a>1e-9){let e=(i[12]-s.x)/a,n=(i[14]-s.z)/a,c=Math.hypot(e,n),l=.3+3*Math.max(1,t.velocidadeMs)*Math.max(r.dt,1/60),u=o-s.giro;if(u>Math.PI?u-=2*Math.PI:u<-Math.PI&&(u+=2*Math.PI),c>1e-7&&c<l&&Math.abs(u)<.35){let t=Math.cos(o),i=Math.sin(o);r.dx=-(t*e-i*n),r.dz=-(i*e+t*n),r.giro=u}}return s.valida=!0,s.x=i[12],s.y=i[13],s.z=i[14],s.giro=o,s.escala=a,s.tempo=t.tempo,r}function nS(e,t,n){if(t.dx===0&&t.dz===0&&t.giro===0)return;let r=Math.cos(-t.giro),i=Math.sin(-t.giro),a=n?e.deX:e.x,o=n?e.deZ:e.z,s=r*a+i*o+t.dx,c=-i*a+r*o+t.dz;n?(e.deX=s,e.deZ=c,e.deGiro-=t.giro):(e.x=s,e.z=c,e.giro-=t.giro)}function rS(e,t,n,r,i,a,o,s,c){if(!e.preso||t<=0){e.x=n,e.z=r+a,e.giro=i,e.passo=0,e.preso=t>Xx;return}if(s){let o=1-Q(Z(t,.9,1));eS.dx=c.dx*(1-o),eS.dz=c.dz*(1-o),eS.giro=c.giro*(1-o),nS(e,eS,!1);let s=o*yg(c.dt,Yx);e.x+=(n-e.x)*s,e.z+=(r+a-e.z)*s,e.giro+=(i-e.giro)*s,e.passo=0;return}nS(e,c,!1),e.passo>0?(nS(e,c,!0),e.passo+=c.dt/Jx,e.passo>=1&&(e.passo=0)):o&&t>=1&&Math.hypot(e.x-n,e.z-r)>Fg.passoM&&(e.deX=e.x,e.deZ=e.z,e.deGiro=e.giro,e.x=n,e.z=r,e.giro=i,e.passo=1e-6);let l=e.x-n,u=e.z-r,d=Math.hypot(l,u);d>Qx&&(e.x=n+l*Qx/d,e.z=r+u*Qx/d)}function iS(e,t){if(e.passo>0){let n=hg(e.passo);t.x=mg(e.deX,e.x,n),t.z=mg(e.deZ,e.z,n),t.giro=mg(e.deGiro,e.giro,n);let r=4*e.passo*(1-e.passo);t.sobe=Zx*r*r}else t.x=e.x,t.z=e.z,t.giro=e.giro,t.sobe=0;return t}var aS={espuma:.004,baciaArfagem:-2*Y,peitoArfagem:9.5*Y,ombroSobe:1*Y,ombroAvanca:10*Y,cotoveloNaCoxa:42*Y,quadrilCai:2*Y,quadrilEscorrega:.018,quadrilAlivia:.01,poloCotovelo:[.75,-.75,-.35],poloJoelho:[.38,.1,1],joelhoAperta:.15,peBico:{E:-4*Y,D:-4*Y},peFora:{E:9*Y,D:9*Y},chao:{E:{x:.36,z:-.21,fora:13*Y},D:{x:.33,z:-.23,fora:12*Y}},sobreAPedaleira:.065,sobreAoPousar:.08,chaoComDescanso:{x:.365,z:-.21},punhoFechado:15*Y,punhoNoManete:2*Y,punhoPassa:15*Y,punhoAcompanha:40*Y},oS=new G(1,0,0),sS=new G,cS=new G,lS=new G,uS=new G,dS=new G,fS=new H,pS=new H,mS=new Ae,hS=new m,gS={dx:0,dz:0,giro:0,dt:0},_S={x:0,z:0,giro:0,sobe:0},vS={alto:[-.0303,.2235,-.0677],sola:[-.0375,.2436,-.0135],freio:[-.0409,.231,-.0047]},yS={alto:.008,sola:6e-4,freio:.0016},bS=.06,xS=.021,SS={subir:{fora:2*Y,dentro:.007,avanca:-.004,bico:0,passa:.006,vira:[.3,.72]},reduzir:{fora:3*Y,dentro:.005,avanca:.024,bico:3*Y,passa:.002,vira:[.42,.85]}},CS=3.5*Y,wS=.003,TS=5*Y;function ES(e,t,n){return Q(Z(e,0,t))*(1-Q(Z(e,t,n)))}var DS=class{planta=new G;rot=new H;contato=new G;polo=new G;bico=0;tornozeloExtra=0};function OS(e,t,n,r){return r.setFromEuler(mS.set(-t,e,n,`YXZ`))}var kS=20*Y,AS=60*Y;function jS(e,t){let n=t.de===`chao`;if(n===(t.para===`chao`))return e;let r=e=>(Math.cos(kS)-Math.cos(kS+AS*e))/(Math.cos(kS)-Math.cos(kS+AS));return n?r(e):1-r(1-e)}var MS=class{e;corpo;pegada0;eixo0;escorrega=0;alivia=0;de=new DS;para=new DS;bola=new G;maoLivre={pos:new G,rot:new H};constructor(e,t){this.e=e,this.corpo=t;let n={},r={},i=Ly.subirGraus*Y;for(let e of By){let t=e===`E`?1:-1,a=Iy.encaixes[`enc_manopla_${e}`].dir??[t,0,0],o=new G(a[0],a[1],a[2]).normalize(),s=new G(0,0,1).addScaledVector(o,-o.z).normalize(),c=new G().crossVectors(s,o).multiplyScalar(t).normalize(),l=s.clone().multiplyScalar(Math.cos(i)).addScaledVector(c,Math.sin(i)),u=c.clone().multiplyScalar(-Math.cos(i)).addScaledVector(s,Math.sin(i)),d=new G().crossVectors(l,u);n[e]=new H().setFromRotationMatrix(new m().makeBasis(d,l,u)),r[e]=d}this.pegada0=n,this.eixo0=r}calcular(e,t,n,r,i,a){let o=r.chassi.rot;mS.setFromQuaternion(o,`YZX`);let s=mS.z,c=mS.x,l=-mS.y,u=t.respiracao,d=e.peDireitoNoChao-e.peEsquerdoNoChao,f=aS.quadrilCai*d;this.escorrega=aS.quadrilEscorrega*d*(1-.7*Q(Math.abs(t.preparaCambio))),this.alivia=aS.quadrilAlivia*Math.abs(d),sx(l+.18*t.troncoGuinadaRad,mg(s,t.troncoRolagemRad,.3)+f,aS.baciaArfagem+.6*c+.3*t.troncoArfagemRad,a.rBacia),this.sentar(t,t.baciaFrenteM,r,a),sx(l+t.troncoGuinadaRad,t.troncoRolagemRad,aS.peitoArfagem+.25*c+t.troncoArfagemRad-.55*Y*u,a.rPeito),sx(l+.92*t.olharGuinadaRad,t.cabecaRolagemRad,.8*t.olharArfagemRad-3*Y+t.cabecaBalancoRad+.12*t.troncoArfagemRad,a.rCabeca),a.ombroSobe=aS.ombroSobe+.8*Y*u-2.6*Y*t.relaxamento,a.ombroAvanca=aS.ombroAvanca*(1-.15*t.relaxamento)-.4*Y*u,a.ombroParte.E=1-.8*Q(t.maoNaCoxa),a.ombroParte.D=1;let p=e.pes;for(let o of By){let s=p?o===`E`?p.esquerdo:p.direito:null;s&&this.pe(e,t,n,r,i,o,s,a)}for(let n of By)this.maoNaManopla(e,t,r,n,a.mao[n]);if(t.baciaFrenteM<0&&e.coreografia===`nenhuma`){this.sentar(t,0,r,a);let e=Math.max(0,this.corpo.folgaParaTras(a));this.sentar(t,Math.max(t.baciaFrenteM,-e),r,a)}t.maoNaCoxa>0&&this.levarMaoACoxa(t.maoNaCoxa,a)}sentar(e,t,n,r){let i=Iy.encaixes.enc_assento.pos[2],a=qx(i+t)-qx(i);n.chassi.direcao(cS.set(-e.baciaLateralM-this.escorrega,a+e.baciaVerticalM-aS.espuma+this.alivia,t),r.bacia).add(n.assento),fS.copy(r.rBacia).multiply(this.e.quadril.rotLig),r.bacia.sub(sS.copy(this.e.assento.pos).applyQuaternion(fS))}maoNaManopla(e,t,n,r,i){let a=this.e[r];fS.copy(this.pegada0[r]);let o=Z(r===`E`?t.dedosEmbreagem:t.dedosFreio,0,1),s=mg(r===`E`?0:aS.punhoFechado,aS.punhoNoManete,Q(Z(o,0,.36)))-aS.punhoPassa*Q(Z(o,0,.36))*(1-Q(Z(o,.6,1)))-(r===`E`?0:_g(e.comandos.acelerador*t_,aS.punhoAcompanha));fS.premultiply(pS.setFromAxisAngle(this.eixo0[r],s)),i.rot.copy(n.direcao.rot).multiply(fS).multiply(pS.copy(a.pegada.rot).invert()),i.pos.copy(a.pegada.pos).applyQuaternion(i.rot).negate().add(n.pega[r]);let c=aS.poloCotovelo;i.polo.set(a.s*c[0],c[1]-.12*t.relaxamento,c[2]).applyQuaternion(n.chassi.rot),i.pega=1,i.abre=0,i.prende=1,r===`E`?(i.manete=t.dedosEmbreagem,i.aperta=e.comandos.embreagem):(i.manete=t.dedosFreio,i.aperta=e.comandos.freioDianteiro)}levarMaoACoxa(e,t){let n=this.e.E,r=t.mao.E;this.corpo.preverPerna(t,`E`),sS.copy(n.coxa.mp),cS.copy(n.canela.mp),lS.subVectors(cS,sS).normalize(),uS.set(.18,1,.1).addScaledVector(lS,-(.18*lS.x+lS.y+.1*lS.z)).normalize();let i=cS.copy(lS).addScaledVector(oS,-.28).addScaledVector(uS,-.1).normalize(),a=lS.copy(uS).negate().addScaledVector(i,i.dot(uS)).normalize();this.maoLivre.rot.setFromRotationMatrix(hS.makeBasis(dS.crossVectors(i,a),i,a));let o=this.corpo.braco.E.distanciaReal(aS.cotoveloNaCoxa),s=.6;for(let e=0;e<5;e++)this.maoLivre.pos.copy(n.canela.mp).sub(n.coxa.mp).multiplyScalar(s).add(n.coxa.mp).addScaledVector(uS,.093).sub(sS.copy(n.palma.pos).applyQuaternion(this.maoLivre.rot)),s=X(s-vg(this.maoLivre.pos.distanceTo(n.braco.mp)-o,.01)*2.2,.16,.6);let c=hg(Z(e,.08,.96)),l=4*c*(1-c);r.pos.lerp(this.maoLivre.pos,c),r.pos.y+=.055*l,r.pos.x+=.03*l,r.pos.z-=.015*l,r.rot.slerp(this.maoLivre.rot,c),r.pega=1-Q(Z(e,.02,.3)),r.abre=Q(Z(e,0,.16))*(1-Q(Z(e,.3,.7)))+.25*Q(Z(e,.75,1)),r.manete*=r.pega,r.prende=1-Q(Z(e,0,.2)),r.polo.lerp(sS.set(.95,-.35,-.55),c)}pe(e,t,n,r,i,a,o,s){let c=s.pe[a];c.solto=0,c.tornozeloExtra=0,c.desvia=1,c.ladoDaMoto=this.e[a].s;let l=this.e[a],u=a===`E`?n.peEsquerdo:n.peDireito,d=o.de===o.para?0:o.u,f=jS(hg(d),o);c.desvia=1-(d<1&&o.de===`descanso`?1-f:0)-(d>0&&o.para===`descanso`?f:0);let p=(d<1&&o.de===`chao`?1-f:0)+(d>0&&o.para===`chao`?f:0);if(c.adapta=(1-p)*(a===`E`?1-Q(Z(Math.abs(t.preparaCambio),0,.25)):1),i||!u.preso&&p>0){let t=this.lugarNoChao(e,a,sS),n=e.aceleracaoLongitudinal,r=e.velocidadeMs,s=r>.02&&n<-.2?Math.min(.3,r*r/(-2*n)):0;rS(u,p,t.x,t.z,l.s*aS.chao[a].fora,s,e.velocidadeMs<.12&&e.fase!==`saindo`&&e.coreografia===`nenhuma`,o.de===`chao`&&o.para!==`chao`&&d>0,i??gS)}if(this.apoio(e,t,n,r,l,d>=1?o.para:o.de,this.de,s),d<=0||d>=1){let e=this.de;c.rot.copy(e.rot),c.contato.copy(e.contato),c.polo.copy(e.polo),c.bico=e.bico,c.tornozeloExtra=e.tornozeloExtra,this.fixarContato(l,c,e.planta),c.prende=1;return}this.apoio(e,t,n,r,l,o.para,this.para,s);let m=this.de,h=this.para,g=4*f*(1-f),_=o.para===`chao`,v=o.de===`descanso`||o.para===`descanso`;c.rot.slerpQuaternions(m.rot,h.rot,f),c.rot.multiply(fS.setFromAxisAngle(oS,(v?10:_?-9:7)*Y*g)),c.contato.lerpVectors(m.contato,h.contato,f),sS.lerpVectors(m.planta,h.planta,f),sS.x+=l.s*(v?.05:.062)*g,sS.z+=(v?0:_?.045:-.03)*g,sS.y+=(v?.05:.02)*g+.022*Q(Z(f,0,.14))*(1-Q(Z(f,.3,.8))),v||(sS.y+=(_?aS.sobreAPedaleira:aS.sobreAoPousar)*gg(_?1-f:f,.4,.78,_?.8:.88,1)),c.polo.lerpVectors(m.polo,h.polo,f),c.polo.x+=l.s*(v?.18:.22)*g,c.bico=mg(m.bico,h.bico,f),c.solto=.6*g,c.prende=1-Q(Z(g,0,.75)),o.de===`chao`&&f<.5?c.prende=1-Q(Z(d,0,.24)):_&&f>.5&&(c.prende=Q(Z(d,.82,1))),this.fixarContato(l,c,sS)}fixarContato(e,t,n){fS.copy(t.rot).multiply(e.pe.rotLig),t.pos.copy(t.contato).sub(e.planta.pos).applyQuaternion(fS).add(n)}lugarNoChao(e,t,n){let r=aS.chao[t];if(t===`E`){let t=Q(e.descanso);return n.set(mg(r.x,aS.chaoComDescanso.x,t),0,mg(r.z,aS.chaoComDescanso.z,t))}return n.set(-r.x,0,r.z)}apoio(e,t,n,r,i,a,o,s){return a===`chao`?this.noChao(e,n,i,o,s):a===`descanso`?this.noDescanso(e,r,i,o):this.naPedaleira(e,t,r,i,o)}noChao(e,t,n,r,i){iS(n.lado===`E`?t.peEsquerdo:t.peDireito,_S),OS(_S.giro,0,0,r.rot),r.tornozeloExtra=0,r.contato.copy(n.bola);let a=e.alturaPisoEm?e.alturaPisoEm(_S.z):0;this.bola.set(_S.x,a+_S.sobe,_S.z);let o=this.corpo.subirCalcanhar(i,n,this.bola,r.rot);return r.rot.multiply(fS.setFromAxisAngle(oS,o)),r.bico=-o,fS.copy(r.rot).multiply(n.pe.rotLig),r.planta.copy(n.planta.pos).sub(n.bola).applyQuaternion(fS).add(this.bola),r.polo.set(n.s*.34,.02,1),r}naPedaleira(e,t,n,r,i){let a=aS.peBico[r.lado],o=aS.peFora[r.lado];if(i.contato.copy(r.planta.pos),i.planta.copy(n.apoioPe[r.lado]),i.tornozeloExtra=0,r.lado===`D`){let t=Q(Z(e.comandos.freioTraseiro,0,bS)),s=a;if(t>0){let e=this.alturaSobreOApoio(n,r,n.pedalFreio)+yS.freio,i=this.bicoPara(r,vS.freio,e-this.subidaDaPlanta(a-this.bicoPara(r,vS.freio,e)));s=mg(a,Math.min(a,i),t)}i.planta.add(n.chassi.direcao(cS.set(0,this.subidaDaPlanta(a-s),0),sS)),i.rot.copy(n.chassi.rot).multiply(OS(r.s*o,s,0,fS))}else t.preparaCambio===0?i.rot.copy(n.chassi.rot).multiply(OS(r.s*o,a,0,fS)):this.levarAoCambio(t.preparaCambio,e.comandos.cambio,n,r,i);let s=r.lado===`E`?t.apertoJoelhoE:t.apertoJoelhoD,c=aS.poloJoelho,l=r.lado===`E`?Q(Math.abs(t.preparaCambio)):0;return i.polo.set(r.s*(c[0]-aS.joelhoAperta*s+.1*t.relaxamento*(1-l)),c[1],c[2]),i.polo.applyQuaternion(n.chassi.rot),i.bico=0,i}alturaSobreOApoio(e,t,n){return cS.copy(n).sub(e.apoioPe[t.lado]).applyQuaternion(fS.copy(e.chassi.rot).invert()).y}bicoPara(e,t,n){return sS.set(e.s*t[0],t[1],t[2]).sub(e.planta.pos).applyQuaternion(e.pe.rotLig),Math.asin(X(n/Math.hypot(sS.y,sS.z),-1,1))-Math.atan2(sS.y,sS.z)}subidaDaPlanta(e){return e>0?xS*Math.sin(e):0}levarAoCambio(e,t,n,r,i){let a=Math.abs(e),o=e>0,s=o?SS.subir:SS.reduzir,c=o?vS.alto:vS.sola,l=aS.peBico[r.lado],u=Q(Z(a,s.vira[0],s.vira[1])),d=this.alturaDoPonto(r,c,l),f=this.alturaSobreOApoio(n,r,n.pedalCambio)+(o?-1:1)*(Iy.cambio.raio+(o?yS.alto:yS.sola)),p=mg(mg(d,o?Math.min(d,f-s.passa):Math.max(d,f+s.passa),Q(Z(a,0,s.vira[0]+.12))),f,Q(Z(a,s.vira[1]-.12,1))),m;m=o?l-vg(l-this.bicoPara(r,c,p),.004):mg(l,s.bico,Q(Z(a,0,.55)))-CS*Z(-t,0,1);let h=Math.max(p-this.alturaDoPonto(r,c,m),o?0:-1)+this.subidaDaPlanta(l-m);i.rot.copy(n.chassi.rot).multiply(OS(r.s*mg(aS.peFora[r.lado],s.fora,u),m,0,fS)),i.contato.lerp(lS.set(r.s*c[0],c[1],c[2]),Q(Z(a,.15,.9))),i.tornozeloExtra=TS*Q(Z(a,0,.5)),cS.set(r.s*(wS*ES(a,.4,.85)-s.dentro*u),h,s.avanca*Q(Z(a,s.vira[0]*.5,s.vira[1]))),i.planta.add(n.chassi.direcao(cS,sS))}alturaDoPonto(e,t,n){return sS.set(e.s*t[0],t[1],t[2]).sub(e.planta.pos).applyQuaternion(e.pe.rotLig),Math.hypot(sS.y,sS.z)*Math.sin(n+Math.atan2(sS.y,sS.z))}noDescanso(e,t,n,r){let i=Q(X(e.descanso,0,1)),a=e.toqueDescanso??0;r.tornozeloExtra=0;let o=Q(a),s=mg(-30,-20,i)*Y,c=mg(8,16,i)*Y;return OS(n.s*mg(26,18,i)*Y,mg(s,c,o),0,r.rot),r.contato.copy(n.planta.pos).lerp(n.calcanhar.pos,o),fS.copy(r.rot).multiply(n.pe.rotLig),r.planta.copy(n.planta.pos).sub(r.contato).applyQuaternion(fS).add(t.descansoPe),r.planta.y+=.2*o*(1-o),r.polo.set(n.s*mg(.75,.55,i),.05,1),r.bico=0,r}};function NS(){let e=E_({semente:1,entreEixosM:Iy.entreEixos,cursoDianteiroM:Iy.cursoDianteiro,cursoTraseiroM:Iy.cursoTraseiro,inclinacaoDescansoRad:Iy.descanso.inclinacaoRad});return e.passo({velocidadeMs:5,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!0},`normal`),e.estado}var PS=1,FS=class{id=PS++;esqueleto;corpo;alvo=new Mb;corretivos;poseMoto;coreografia;encaixes=null;moto=null;reserva=null;memoriaPropria=y_();copia=y_();memoria=null;semODono=NaN;chao={dx:0,dz:0,giro:0,dt:0};constructor(e,t=[],n=zy){this.esqueleto=Ky(e),this.corpo=new cx(this.esqueleto),this.poseMoto=new MS(this.esqueleto,this.corpo),this.coreografia=new Nx(this.esqueleto,this.corpo),this.corretivos=Ny(n,this.esqueleto,t)}montar(e){this.moto=e,this.encaixes=new Kx(e)}desmontar(){this.soltarComando(),this.moto=null,this.encaixes=null}soltarComando(){this.memoria?.dono===this.id&&(this.memoria.dono=0),this.memoria=null,this.semODono=NaN}comandar(e,t){if(this.memoria!==e&&(this.soltarComando(),this.memoria=e),e.dono===this.id)return!0;if(!(!e.raiz.valida||t!==e.raiz.tempo))return!1;if(e.dono){let n=this.semODono===e.raiz.tempo&&this.tempoVisto!==t;if(this.semODono!==e.raiz.tempo&&(this.semODono=e.raiz.tempo,this.tempoVisto=t),!n)return!1}return e.dono=this.id,this.semODono=NaN,!0}tempoVisto=0;lerEstado(e){let t=e.raiz.userData.pilotagem;return t&&typeof t==`object`&&t.comandos&&t.piloto&&t.pes?t:(this.reserva??=NS(),this.reserva)}quadro(e,t){let{moto:n,encaixes:r}=this;if(!n||!r)return!1;let i=this.lerEstado(n),a=i.memoriaPiloto??this.memoriaPropria,o=e&&this.comandar(a,i.tempo),s=o?a:$x(a,this.copia);r.atualizar(i.descanso,i.comandos.cambio,i.comandos.freioTraseiro);let c=o?tS(n.raiz,i,s,this.chao):null;return this.alvo.chassi=r.chassi,this.poseMoto.calcular(i,i.piloto,s,r,c,this.alvo),this.coreografia.aplicar(i,i.piloto,this.alvo),this.corpo.resolver(this.alvo,t),Fy(this.corretivos),this.corpo.gravar(),!0}},IS={alta:`./modelos/real/piloto-alta.glb`,media:`./modelos/real/piloto-media.glb`,longe:`./modelos/real/piloto-longe.glb`},LS=.42,RS=new WeakMap;function zS(e){e.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;if(Array.isArray(n)||RS.has(n))return;for(let e of BS(n))e.anisotropy=4;n.transparent=!1,n.blending=0;let r=n.clone();r.name=`${n.name}-translucido`,r.transparent=!0,r.blending=1,r.opacity=LS,RS.set(n,r)})}function BS(e){return new Set(Object.values(e).filter(e=>!!e&&e.isTexture))}function VS(e){return RS.get(e)??e}var HS=new Map,US=e=>{let t=new Jl;return t.setMeshoptDecoder(_a),t.loadAsync(e)};function WS(e){let t=HS.get(e);if(!t){let n={usos:0,gltf:null,promessa:Promise.resolve(null)};n.promessa=US(e).then(e=>(n.gltf=e,zS(e),n.usos<=0&&JS(e),e),t=>{throw HS.get(e)===n&&HS.delete(e),t instanceof Error?t:Error(String(t))}),n.promessa.catch(()=>void 0),HS.set(e,n),t=n}let n=t;n.usos++;let r=!1;return{promessa:n.promessa,liberar(){r||(r=!0,n.usos--,!(n.usos>0)&&(HS.get(e)===n&&HS.delete(e),n.gltf&&JS(n.gltf)))}}}function GS(e){return WS(IS[e])}function KS(e){return Kl(e.scene)}function qS(e){let t=0;return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.geometry;t+=Math.round((r.index?r.index.count:r.attributes.position?.count??0)/3)}),t}function JS(e){let t=new Set;e.scene.traverse(e=>{let n=e;if(n.isMesh){n.geometry.dispose();for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e)}});for(let e of t){RS.get(e)?.dispose();for(let t of BS(e))t.dispose();e.dispose()}}var YS=1.82;function XS(e={}){let t=e.qualidade??`alta`,n=e.versao??t,r=n===`longe`,i=new U;i.name=`pilotoReal:raiz`,i.userData.qualidade=t;let a=new an;a.name=`topoCranioPiloto`,a.position.set(0,YS,-.18),i.add(a);let o=!1,s=null,c=`normal`,l=null,u=null,d=[],f=0,p=GS(n),m=p.promessa.then(e=>{if(o)return;let t=KS(e),r=[];t.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;r.push(t),t.frustumCulled=!1;let i=t.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingSphere&&(t.boundingSphere=i.boundingSphere.clone()),t.castShadow=!0,t.receiveShadow=n===`alta`,t.morphTargetInfluences&&=t.morphTargetInfluences.slice()});let u=new FS(t,r);d=r,f=qS(t),l=u,s&&u.montar(s),h(!1),i.add(t),i.updateWorldMatrix(!0,!0);let p=u.esqueleto.topoCranio;p&&(a.position.set(0,0,0),p.add(a)),c===`semSinal`&&_(!0)},e=>{if(u=e instanceof Error?e:Error(String(e)),!o)throw u});m.catch(()=>void 0);function h(e){l?.quadro(e,r)&&i.updateWorldMatrix(!0,!0)}let g=new Map;function _(e){for(let t of d){let n=g.get(t);n||(n=t.material,g.set(t,n)),t.material=e?VS(n):n,t.castShadow=!e}}function v(){let e=s?.raiz.userData.pilotagem;return e&&typeof e==`object`?e:null}return{raiz:i,qualidade:t,versao:n,pronto:m,get carregado(){return l!==null},get erro(){return u},get animador(){return l},get triangulos(){return f},get peNoChao(){return v()?.peEsquerdoNoChao??0},marcadores:{topoCranio:a},montarNa(e){o||(s=e,e.raiz.add(i),i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1),l?.montar(e),h(!1))},desmontar(){i.removeFromParent(),l?.desmontar(),s=null},animar(e){o||!s||h(!0)},definirEstado(e){o||(e===`semSinal`!=(c===`semSinal`)&&_(e===`semSinal`),c=e)},dispose(){if(o)return;o=!0,i.removeFromParent(),l?.desmontar();let e=new Set(d.map(e=>e.skeleton));for(let t of e)t.dispose();i.clear(),d=[],g.clear(),s=null,l=null,p.liberar()}}}var ZS=`#b3261e`,QS=`#8d9693`,$S=.38;function eC(e,t){return{pintura:t===`alta`?new I({color:e,metalness:.25,roughness:.42,clearcoat:1,clearcoatRoughness:.18}):new z({color:e,metalness:.25,roughness:.38}),vidro:new z({color:`#1d2a30`,metalness:.1,roughness:.06,envMapIntensity:1.4}),borracha:new z({color:`#1a1a1a`,metalness:0,roughness:.92}),aro:new z({color:`#b8bcbf`,metalness:.85,roughness:.32}),plastico:new z({color:`#25282a`,metalness:.05,roughness:.72}),cromo:new z({color:`#d9dcdf`,metalness:1,roughness:.18}),farol:new z({color:`#e9eef2`,emissive:new h(`#fff6dc`),emissiveIntensity:0,metalness:.2,roughness:.15}),lanterna:new z({color:`#7a1010`,emissive:new h(`#ff2a1a`),emissiveIntensity:0,metalness:.1,roughness:.3}),placa:new z({color:`#f2f2ee`,metalness:0,roughness:.6})}}var tC=class{geometrias=new Set;materiais=new Set;geo(e){return this.geometrias.add(e),e}malha(e,t,n){this.geometrias.add(e),this.materiais.add(t);let r=new ue(e,t);return n?.add(r),r}liberar(){for(let e of this.geometrias)e.dispose();for(let e of this.materiais)e.dispose();this.geometrias.clear(),this.materiais.clear()}};function nC(e,t,n,r,i,a,o,s,c){let l=e.malha(new Re(r,i,a),t,n);return l.position.set(o,s,c),l}function rC(e,t,n,r,i){let a=new V;a.moveTo(t,e);for(let t of[...r].sort((e,t)=>e.z-t.z)){let n=e-t.y,r=Math.asin(Math.max(-1,Math.min(1,n/t.raio)));a.lineTo(t.z-t.raio*Math.cos(r),e),a.absarc(t.z,t.y,t.raio,Math.PI-r,r,!0)}a.lineTo(n,e);for(let[e,t]of i)a.lineTo(e,t);return a.lineTo(t,e),a}function iC(e){return new V(e.map(([e,t])=>new Gt(e,t)))}function aC(e,t,n,r,i){let a=Math.max(.001,n-2*r),o=new Ne(t,{depth:a,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:i===`alta`?3:1,curveSegments:i===`alta`?14:6});return o.rotateY(-Math.PI/2),o.translate(a/2,0,0),o.computeVertexNormals(),e.geo(o)}function oC(e,t,n){let{raio:r,largura:i,qualidade:a}=n,o=n.aro??r*.64,s=a===`alta`?28:14,c=new U,l=new U;c.add(l);let u=i/2,d=Math.min(r*.12,u*.5),f=[new Gt(o*.98,-u*.9),new Gt(r-d,-u),new Gt(r-d*.25,-u+d*.6),new Gt(r,-u+d),new Gt(r,u-d),new Gt(r-d*.25,u-d*.6),new Gt(r-d,u),new Gt(o*.98,u*.9)],p=e.geo(new Ut(f,s));p.rotateZ(Math.PI/2);let m=e.geo(new W(o,o,i*.82,s));m.rotateZ(Math.PI/2);let h=e.geo(new W(o*.32,o*.38,i*.9,10));h.rotateZ(Math.PI/2),e.materiais.add(t.borracha),e.materiais.add(t.aro),e.materiais.add(t.plastico);let g=r=>{let s=new ue(p,t.borracha);s.position.x=r,l.add(s);let c=new ue(m,t.aro);c.position.x=r,l.add(c);let u=new ue(h,t.plastico);if(u.position.x=r,l.add(u),a===`alta`)for(let a=0;a<5;a++){let s=e.malha(new Re(i*.86,o*.16,o*1.7),t.plastico,l);s.position.x=r+Math.sign(n.ladoX||1)*.004,s.rotation.x=a*Math.PI/5}};return n.duplo?(g(-i*.52),g(i*.52)):g(0),c.position.set(n.ladoX,r,0),{pivo:c,giro:l,raio:r}}var sC=class{corBase;estado=`normal`;ligado=!0;opacidadeOriginal=new Map;pinturas;todos;farois;lanternas;constructor(e){this.corBase=e.cor,this.pinturas=e.pinturas,this.farois=e.farois,this.lanternas=e.lanternas,this.todos=e.todos,this.aplicar()}definirCor(e){this.corBase=e,this.aplicar()}definirEstado(e){e!==this.estado&&(this.estado=e,this.aplicar())}definirLigado(e){e!==this.ligado&&(this.ligado=e,this.aplicarLuzes())}aplicar(){let e=this.estado===`alerta`?ZS:this.estado===`normal`?this.corBase:QS;for(let t of this.pinturas)t.color.set(e);let t=this.estado===`semSinal`;for(let e of this.todos())if(t)this.opacidadeOriginal.has(e)||(this.opacidadeOriginal.set(e,{opacidade:e.opacity,transparente:e.transparent,profundidade:e.depthWrite}),e.transparent=!0,e.opacity*=$S,e.depthWrite=!1,e.needsUpdate=!0);else{let t=this.opacidadeOriginal.get(e);t&&(e.opacity=t.opacidade,e.transparent=t.transparente,e.depthWrite=t.profundidade,e.needsUpdate=!0)}t||this.opacidadeOriginal.clear(),this.aplicarLuzes()}aplicarLuzes(){let e=this.ligado&&this.estado!==`desligado`&&this.estado!==`semSinal`;for(let t of this.farois)t.emissiveIntensity=e?1.8:0;for(let t of this.lanternas)t.emissiveIntensity=e?.9:.05}};function cC(e,t,n){if(!(!(n>0)||!Number.isFinite(t)))for(let r of e)r.giro.rotation.x=(r.giro.rotation.x+t*n/r.raio)%(Math.PI*2)}function lC(e,t){for(let n of e)n.pivo.rotation.y=-t}var uC={comprimento:4.2,largura:1.73,altura:1.48,entreEixos:2.55,bitola:1.48,raioRoda:.31,larguraPneu:.19},dC=e=>{let t=va(e?.qualidade),n=e?.cor??`#007564`,r=new tC,i=eC(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new U;a.name=`carro`;let o=new U;a.add(o);let s=uC.entreEixos/2,c=-uC.entreEixos/2,l=2.075,u=-2.125,d=rC(.3,u,2.0250000000000004,[{z:c,y:uC.raioRoda,raio:.37},{z:s,y:uC.raioRoda,raio:.37}],[[l,.4],[l,.62],[1.995,.74],[1.2,.87],[.2,.92],[-1.62,.95],[-2.02,.93],[u,.82],[u,.42]]);r.malha(aC(r,d,uC.largura,.07,t),i.pintura,o);let f=iC([[1.18,.86],[.36,1.42],[-.92,1.42],[-1.62,.94]]);r.malha(aC(r,f,1.5,.05,t),i.vidro,o);let p=iC([[.36,1.4],[.3,1.48],[-.9,1.48],[-.98,1.4]]);r.malha(aC(r,p,1.46,.04,t),i.pintura,o),nC(r,i.pintura,o,1.53,.5,.08,0,1.17,-.3),nC(r,i.plastico,o,1.66,.16,.12,0,.4,2.055),nC(r,i.plastico,o,1.66,.16,.12,0,.42,-2.105),nC(r,i.plastico,o,.86,.14,.04,0,.56,l),nC(r,i.cromo,o,.7,.02,.045,0,.62,2.077);for(let e of[-1,1]){nC(r,i.farol,o,.36,.11,.08,e*.6,.68,2.035),nC(r,i.lanterna,o,.34,.12,.05,e*.62,.76,u);let t=nC(r,i.pintura,o,.14,.1,.18,e*.93,.98,1.02);t.rotation.y=e*.2}nC(r,i.placa,o,.4,.13,.015,0,.5,2.105),nC(r,i.placa,o,.4,.13,.015,0,.6,-2.15);let m=[],h=[],g=uC.bitola/2;for(let[e,n]of[[s,!0],[c,!1]])for(let o of[-1,1]){let s=oC(r,i,{raio:uC.raioRoda,largura:uC.larguraPneu,ladoX:o*g,qualidade:t});s.pivo.position.z=e,a.add(s.pivo),m.push(s),n&&h.push(s)}let _=new sC({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:a,comprimentoM:uC.comprimento,animar(e){cC(m,e.velocidadeMs,e.dt),lC(h,e.estercoRad),o.rotation.z=Math.max(-.052,Math.min(.052,-e.inclinacaoRad*.085)),_.definirLigado(e.ligado)},definirCor(e){_.definirCor(e)},definirEstado(e){_.definirEstado(e)},dispose(){r.liberar()}}},fC={comprimento:5.33,largura:1.86,altura:1.81,entreEixos:3.08,bitola:1.56,raioRoda:.38,larguraPneu:.26},pC=e=>{let t=va(e?.qualidade),n=e?.cor??`#007564`,r=new tC,i=eC(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new U;a.name=`picape`;let o=new U;a.add(o);let s=fC.entreEixos/2,c=-fC.entreEixos/2,l=2.44,u=-2.89,d=-.8,f=.98,p=rC(.5,u,2.38,[{z:c,y:fC.raioRoda,raio:.47},{z:s,y:fC.raioRoda,raio:.47}],[[l,.58],[l,.96],[2.34,1.08],[1.32,1.17],[.4,1.2],[d,1.22],[d,f],[u,f],[u,.6]]);r.malha(aC(r,p,fC.largura,.06,t),i.pintura,o);let m=iC([[1.3,1.15],[.3,1.76],[-.72,1.76],[-.78,1.2]]);r.malha(aC(r,m,1.64,.05,t),i.vidro,o);let h=iC([[.32,1.74],[.26,fC.altura],[-.7,fC.altura],[-.76,1.74]]);r.malha(aC(r,h,1.6,.04,t),i.pintura,o),nC(r,i.pintura,o,1.67,.56,.08,0,1.47,-.12),nC(r,i.pintura,o,1.67,.56,.1,0,1.47,-.74);let g=2.09,_=-3.6900000000000004/2,v=.26;for(let e of[-1,1])nC(r,i.pintura,o,.06,v,g,e*(fC.largura/2-.03),1.0999999999999999,_),nC(r,i.plastico,o,.09,.025,g,e*(fC.largura/2-.04),1.23,_);nC(r,i.pintura,o,fC.largura-.02,v,.06,0,1.0999999999999999,-2.8600000000000003),nC(r,i.plastico,o,fC.largura-.14,.02,1.9899999999999998,0,.992,_),nC(r,i.plastico,o,fC.largura-.16,.05,.05,0,1.68,-.92);for(let e of[-1,1]){let t=nC(r,i.plastico,o,.05,.5,.05,e*(fC.largura/2-.1),1.44,-1);t.rotation.x=.3}nC(r,i.plastico,o,1.12,.3,.05,0,.84,l),nC(r,i.cromo,o,1,.035,.05,0,.9,2.445),nC(r,i.plastico,o,fC.largura-.04,.2,.16,0,.6,2.42),nC(r,i.plastico,o,fC.largura-.06,.16,.18,0,.62,-2.91);for(let e of[-1,1]){nC(r,i.farol,o,.34,.13,.08,e*.7,.98,2.39),nC(r,i.lanterna,o,.07,.34,.06,e*(fC.largura/2-.05),1.04,-2.895),nC(r,i.plastico,o,.16,.05,1.8,e*(fC.largura/2-.02),.46,-.05);let t=nC(r,i.plastico,o,.16,.13,.2,e*1,1.3,1.18);t.rotation.y=e*.2}nC(r,i.placa,o,.4,.13,.015,0,.66,2.51),nC(r,i.placa,o,.4,.13,.015,0,.82,-2.895);let y=[],b=[];for(let[e,n]of[[s,!0],[c,!1]])for(let o of[-1,1]){let s=oC(r,i,{raio:fC.raioRoda,largura:fC.larguraPneu,ladoX:o*(fC.bitola/2),qualidade:t});s.pivo.position.z=e,a.add(s.pivo),y.push(s),n&&b.push(s)}let x=new sC({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:a,comprimentoM:fC.comprimento,animar(e){cC(y,e.velocidadeMs,e.dt),lC(b,e.estercoRad),o.rotation.z=Math.max(-.06,Math.min(.06,-e.inclinacaoRad*.1)),x.definirLigado(e.ligado)},definirCor(e){x.definirCor(e)},definirEstado(e){x.definirEstado(e)},dispose(){r.liberar()}}},mC=new G;function hC(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;mC.copy(t),mC[r]=0,mC.normalize();let l=.5*o/(o+s),u=1-mC.angleTo(e)/c;return Math.sign(mC[n])===1?u*l:s/(o+s)+l+l*(1-u)}var gC=class e extends Re{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=hC(m,c,`z`,`y`,i,n),f[a+1]=1-hC(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-hC(m,c,`z`,`y`,i,n),f[a+1]=1-hC(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-hC(m,c,`x`,`z`,i,e),f[a+1]=hC(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-hC(m,c,`x`,`z`,i,e),f[a+1]=1-hC(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-hC(m,c,`x`,`y`,i,e),f[a+1]=1-hC(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=hC(m,c,`x`,`y`,i,e),f[a+1]=1-hC(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},_C={comprimento:8.6,largura:2.5,altura:3.15,entreEixos:5,bitola:2,raioRoda:.52,larguraPneu:.28,distanciaTandem:1.35},vC=e=>{let t=va(e?.qualidade),n=e?.cor??`#007564`,r=new tC,i=eC(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new z({color:`#d9d6cf`,metalness:.35,roughness:.5}),o=new z({color:`#8f918d`,metalness:.4,roughness:.55});r.materiais.add(a),r.materiais.add(o);let s=new U;s.name=`caminhao`;let c=new U;s.add(c);let l=_C.entreEixos/2,u=-_C.entreEixos/2,d=[u+_C.distanciaTandem/2,u-_C.distanciaTandem/2],f=_C.largura,p=r.geo(new gC(f-.06,2,2.15,t===`alta`?4:2,.16));r.malha(p,i.pintura,c).position.set(0,2.08,2.7750000000000004);let m=nC(r,i.pintura,c,f-.3,.32,.9,0,3,2.4250000000000003);m.rotation.x=-.28;let h=nC(r,i.vidro,c,f-.38,.82,.04,0,2.5,3.855);h.rotation.x=-.06;for(let e of[-1,1]){nC(r,i.vidro,c,.04,.62,.95,e*(f/2-.02),2.48,3.2);let t=nC(r,i.plastico,c,.08,.42,.14,e*(f/2+.2),2.35,3.6);t.rotation.y=e*.15,nC(r,i.plastico,c,.25,.04,.04,e*(f/2+.08),2.55,3.6)}nC(r,i.plastico,c,f-.5,.62,.05,0,1.55,3.86);for(let e=0;e<4;e++)nC(r,i.cromo,c,f-.62,.03,.03,0,1.33+e*.15,3.89);nC(r,i.plastico,c,f+.02,.38,.28,0,.82,3.77);for(let e of[-1,1])nC(r,i.farol,c,.34,.16,.06,e*(f/2-.3),.86,3.915),nC(r,i.plastico,c,.06,.08,.5,e*(f/2-.02),.62,3);nC(r,i.placa,c,.4,.13,.015,0,.98,3.92);for(let e of[-1,1])nC(r,i.plastico,c,.18,.3,8.1,e*.45,.86,-.8999999999999999/2-.1);let g=r.geo(new gC(.55,.55,1.1,2,.2));r.malha(g,o,c).position.set(-.9,.82,l-1.45),r.malha(r.geo(new gC(.5,.5,.6,2,.12)),i.plastico,c).position.set(.95,.85,l-1.3);let _=6.2,v=-3.3/2,y=1.25;nC(r,o,c,f,.16,_,0,1.28,v),nC(r,i.plastico,c,f-.12,.02,6.08,0,1.37,v);for(let e of[-1,1]){nC(r,a,c,.05,y,_,e*(f/2-.025),1.985,v);for(let t=0;t<=6;t++){let n=-4.75+_*t/6;nC(r,o,c,.08,1.29,.08,e*(f/2+.005),2.005,Math.min(1.4100000000000001,Math.max(-4.71,n)))}nC(r,o,c,.1,.06,_,e*(f/2-.02),2.63,v),nC(r,i.plastico,c,.62,.05,2.6,e*(f/2-.3),1.12,u)}nC(r,a,c,f,1.6,.06,0,2.105,1.4500000000000002),nC(r,a,c,f,y,.06,0,1.985,-4.72);for(let e of[-1,1])nC(r,i.lanterna,c,.3,.12,.05,e*(f/2-.3),1.05,-4.76);nC(r,i.plastico,c,f-.3,.14,.12,0,.72,-4.65),nC(r,i.placa,c,.4,.13,.015,0,.92,-4.7);let b=[],x=[];for(let e of[-1,1]){let n=oC(r,i,{raio:_C.raioRoda,largura:_C.larguraPneu,ladoX:e*(_C.bitola/2+.04),qualidade:t,aro:.3});n.pivo.position.z=l,s.add(n.pivo),b.push(n),x.push(n)}for(let e of d)for(let n of[-1,1]){let a=t===`alta`,o=oC(r,i,{raio:_C.raioRoda,largura:a?_C.larguraPneu:_C.larguraPneu*2,ladoX:n*(_C.bitola/2-.12),qualidade:t,aro:.3,duplo:a});o.pivo.position.z=e,s.add(o.pivo),b.push(o)}let S=new sC({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:s,comprimentoM:_C.comprimento,animar(e){cC(b,e.velocidadeMs,e.dt),lC(x,e.estercoRad),c.rotation.z=Math.max(-.035,Math.min(.035,-e.inclinacaoRad*.06)),S.definirLigado(e.ligado)},definirCor(e){S.definirCor(e)},definirEstado(e){S.definirEstado(e)},dispose(){r.liberar()}}},yC=`reais`,bC={reais:{moto:yy,condutor:XS,frota:{veiculo:`media`,condutor:`media`},usaCor:!0},blender:{moto:Cd,condutor:ag,frota:{veiculo:`media`,condutor:`media`},usaCor:!0}},xC={moto:bC[yC].moto,condutor:bC[yC].condutor},SC=bC[yC].frota,CC=bC[yC].usaCor,wC=nh,TC={get moto(){return xC.moto},car:dC,picape:pC,caminhao:vC};function EC(e){return e&&e in TC?TC[e]:dC}var DC=new Set([`moto`]),OC={parado:.3,recolhe:.5},kC=.04,AC=1.55;function jC(e,t={},n={}){let r=t.tipo===void 0||DC.has(t.tipo),i=!!e.encaixes&&r,a=typeof t.condutor==`object`?{...t.condutor}:{},o=n.reserva===void 0?wC:n.reserva,s=()=>n.condutor??xC.condutor,c=i&&t.condutor!==!1,l=t.qualidadeCondutor??`alta`,u=`normal`,d=null,f=null,p=null,m=!1,h=new G;function g(e){if(!p)return;let t={...p,dt:.2};for(let n=0;n<10;n++)e.animar(t)}function _(t){t.montarNa(e),t.definirEstado(u),g(t),d=t}function v(){let e={...a,qualidade:l},t=s(),n=t(e);if(n.carregado===!1&&n.pronto&&o&&o!==t){_(o(e)),f=n;let t=()=>{f===n&&(f=null,n.dispose())};n.pronto.then(e=>{if(f!==n)return;if(e===!1)return t();f=null;let r=d;_(n),r?.dispose()},t);return}if(_(n),n.carregado===!1&&n.pronto&&!o){let t=()=>{d===n&&(n.dispose(),_(wC(e)))};n.pronto.then(e=>{e===!1&&t()},t)}}function y(){let e=[d,f];return d=null,f=null,e}return c&&v(),{veiculo:e,raiz:e.raiz,comprimentoM:e.comprimentoM,encaixes:e.encaixes,levaCondutor:i,get condutor(){return d},get condutorLigado(){return c},get qualidadeCondutor(){return l},animar(t,n){if(m)return;e.animar(t);let r=n??t;d?.animar(r),p=r},definirCor(t){m||e.definirCor(t)},definirEstado(t){m||(u=t,e.definirEstado(t),d?.definirEstado(t))},definirIdentificacao:e.definirIdentificacao?t=>{m||e.definirIdentificacao?.(t)}:void 0,definirCondutor(e){if(m)return;let t=e&&i;if(t!==c){if(c=t,c)v();else for(let e of y())e?.dispose()}},definirQualidadeCondutor(e){if(m||e===l||(l=e,!c))return;let t=y();v();for(let e of t)e?.dispose()},alturaCondutorM(){let t=d;if(!t)return 0;let n=t.marcadores?.topoCranio;return n?(e.raiz.updateWorldMatrix(!0,!0),n.getWorldPosition(h),e.raiz.worldToLocal(h),Number.isFinite(h.y)&&h.y>.5?h.y+kC:AC):AC},async arquivosProntos(){let t=e.pronto;await Promise.allSettled([t instanceof Promise?t:void 0,(f??d)?.pronto]),await Promise.resolve()},condutorAnimando(){if(m)return!1;if(f)return!0;let e=d,t=e?.peNoChao;if(!e||t===void 0||!p)return!1;if(t>.002&&t<.998)return!0;let n=Math.abs(Number.isFinite(p.velocidadeMs)?p.velocidadeMs:0);return n<OC.parado?t<.998:n>OC.recolhe&&t>.002},dispose(){if(!m){m=!0;for(let e of y())e?.dispose();e.dispose()}}}}function MC(e,t={},n={}){let{condutor:r,qualidadeCondutor:i,...a}=t;return jC((n.veiculo??EC(e))(a),{tipo:e??``,condutor:r,qualidadeCondutor:i??a.qualidade??`alta`},n)}function NC(e){let t=e>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}var PC=256;function FC(e){return e*e*e*(e*(e*6-15)+10)}function IC(e){let t=NC(e),n=new Float32Array(PC*PC);for(let e=0;e<n.length;e++)n[e]=t();function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=FC(e-r),o=FC(t-i),s=r&255,c=i&255,l=s+1&255,u=c+1&255,d=n[c*PC+s],f=n[c*PC+l],p=n[u*PC+s],m=n[u*PC+l];return d+(f-d)*a+(p-d)*o+(d-f-p+m)*a*o}function i(e,t,n=5){let i=0,a=.5,o=0,s=1;for(let c=0;c<n;c++)i+=a*r(e*s+c*17.3,t*s-c*9.1),o+=a,a*=.5,s*=2.03;return i/o}return{valor:r,fbm:i}}var LC=1.5,RC=5/2,zC={alta:320,media:160},BC={x:-.62,z:-.28},VC=.5,HC=.15,UC=.9,WC=.45,GC=.2,KC=.2,qC=[`#e9dbc6`,`#e0cdb3`,`#f0e6d6`,`#dac4a8`,`#e6d5bd`];function JC(e){return e>1?Math.min(6,Math.sqrt(e)):1}function YC(e){return e>4?Math.min(1,(e-4)/36)**.8:0}function XC(e,t,n=1,r=0){return t/RC*$C(e,r)*Math.max(0,n)}var ZC=1.5;function QC(e){return Number.isFinite(e)?Math.min(1,Math.max(0,(Math.abs(e)-ZC)/2)):0}function $C(e,t=0){let n=YC(e);return e>2?Math.max(n,.45*Math.min(1,Math.max(0,t))):n}function ew(e){return!(e>=0)||e>=1?0:tw(0,.04,e)*(1-tw(.22,1,e))}function tw(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function nw(e,t,n){return e+(t-e)*(1-Math.exp(-Math.max(0,n)/WC))}var rw=class{capacidade;px;py;pz;vx;vy;vz;ex;ez;idade;vida;tam0;tam1;rot;vrot;alfa;cr;cg;cb;quadro;escala;fase;emissor;chao;proximo=0;contagem=0;tempo=0;constructor(e){this.capacidade=Math.max(1,Math.floor(e));let t=this.capacidade;this.px=new Float32Array(t),this.py=new Float32Array(t),this.pz=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.ex=new Float32Array(t),this.ez=new Float32Array(t),this.idade=new Float32Array(t),this.vida=new Float32Array(t),this.tam0=new Float32Array(t),this.tam1=new Float32Array(t),this.rot=new Float32Array(t),this.vrot=new Float32Array(t),this.alfa=new Float32Array(t),this.cr=new Float32Array(t),this.cg=new Float32Array(t),this.cb=new Float32Array(t),this.quadro=new Uint8Array(t),this.escala=new Float32Array(t),this.fase=new Float32Array(t),this.emissor=new Int16Array(t).fill(-1),this.chao=new Float32Array(t)}get vivas(){return this.contagem}viva(e){return this.vida[e]>0&&this.idade[e]<this.vida[e]}nascer(){let e=this.proximo;return this.proximo=(this.proximo+1)%this.capacidade,this.viva(e)||this.contagem++,e}limpar(){this.vida.fill(0),this.idade.fill(0),this.emissor.fill(-1),this.contagem=0}deslocar(e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t)||e===0&&t===0))for(let n=0;n<this.capacidade;n++)this.vida[n]>0&&(this.px[n]+=e,this.pz[n]+=t)}soltarEmissor(e){for(let t=0;t<this.capacidade;t++)this.emissor[t]===e&&(this.emissor[t]=-1)}tamanho(e){return nw(this.tam0[e],this.tam1[e],this.idade[e])*this.escala[e]}opacidade(e){return this.alfa[e]*ew(this.idade[e]/this.vida[e])}avancar(e,t=BC,n){if(!(e>0))return;if(this.contagem===0){this.tempo+=e;return}let r=Math.min(e,1),i=0;for(;r>1e-6&&i<20;){let e=Math.min(r,.05);this.passo(e,t,n),r-=e,i++}}passo(e,t,n){this.tempo+=e;let r=this.tempo,i=1-Math.exp(-e/VC),a=Math.exp(-e/UC),o=Math.exp(-e/3),s=0;for(let c=0;c<this.capacidade;c++){if(!(this.vida[c]>0))continue;let l=this.idade[c]+e;if(l>=this.vida[c]){this.vida[c]=0,this.emissor[c]=-1;continue}this.idade[c]=l,s++;let u=this.emissor[c];n&&u>=0&&u<n.length&&n[u]>0&&(this.escala[c]=n[u]);let d=this.escala[c],f=this.px[c]/d,p=this.py[c]/d,m=this.pz[c]/d,h=this.fase[c],g=Math.sin(.9*m+1.3*r+h)+.5*Math.sin(1.7*p-.7*r+2*h),_=Math.sin(.8*f-1.1*r+3*h)+.5*Math.sin(1.9*p+.9*r+h),v=.6*Math.sin(1.1*f+.8*r+h)+.4*Math.sin(1.3*m-.6*r),y=KC*d,b=l/this.vida[c],x=t.x*d+g*y,S=t.z*d+_*y,C=GC*d*(1-.6*b)+v*y*.5;this.vx[c]+=(x-this.vx[c])*i,this.vy[c]+=(C-this.vy[c])*i,this.vz[c]+=(S-this.vz[c])*i,this.px[c]+=(this.vx[c]+this.ex[c])*e,this.py[c]+=this.vy[c]*e,this.pz[c]+=(this.vz[c]+this.ez[c])*e,this.ex[c]*=a,this.ez[c]*=a;let w=.06*d;this.py[c]<w&&(this.py[c]=w,this.vy[c]<0&&(this.vy[c]=0)),this.rot[c]+=this.vrot[c]*e,this.vrot[c]*=o}this.contagem=s}};function iw(e){return{indice:e,acumulado:0,xAnt:null,zAnt:null,escala:1,vAnt:null,aceleracao:0}}var aw=.45,ow=60,sw=qC.map(e=>{let t=parseInt(e.slice(1),16),n=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[n(t>>16&255),n(t>>8&255),n(t&255)]});function cw(e,t,n,r){t.escala=JC(n.escala);let i=t.escala,a=t.xAnt,o=t.zAnt;t.xAnt=n.x,t.zAnt=n.z;let s=Math.max(0,Number.isFinite(n.velocidadeMs)?n.velocidadeMs:0);if(n.dt>0){if(t.vAnt!==null){let e=(s-t.vAnt)/n.dt;t.aceleracao+=(e-t.aceleracao)*(1-Math.exp(-n.dt/aw))}t.vAnt=s}if(n.ativo===!1||!(n.dt>0))return t.acumulado=0,0;let c=s*3.6,l=QC(t.aceleracao),u=XC(c,n.orcamento,n.densidade??1,l);if(u<=0)return t.acumulado=0,0;if(a===null||o===null)return 0;if(Math.hypot(n.x-a,n.z-o)>ow*n.dt+3*i)return t.acumulado=0,0;t.acumulado+=u*n.dt;let d=Math.min(Math.floor(t.acumulado),Math.ceil(n.orcamento*.25));if(t.acumulado-=Math.floor(t.acumulado),d<=0)return 0;let f=$C(c,l),p=s,m=n.frenteX,h=n.frenteZ,g=-h,_=m;for(let s=0;s<d;s++){let c=e.nascer(),l=(s+r())/d,u=(1-l)*n.dt,v=r()<.5?-1:1,y=r()*.22*i,b=v*r()*.18*i,x=a+(n.x-a)*l-m*y+g*b,S=o+(n.z-o)*l-h*y+_*b,C=v*(.3+r()*.7)*(.5+.6*f)*i,w=(.45+r()*.8)*(.6+.5*f)*i,T=p*(HC+r()*.25);e.vx[c]=g*C,e.vz[c]=_*C,e.vy[c]=w,e.ex[c]=m*T,e.ez[c]=h*T,e.px[c]=x+(e.vx[c]+e.ex[c])*u,e.py[c]=(.06+r()*.12)*i+w*u,e.pz[c]=S+(e.vz[c]+e.ez[c])*u,e.idade[c]=u,e.vida[c]=(LC+r()*2)*(1+.6*(1-f)),e.tam0[c]=.22+r()*.16,e.tam1[c]=(1.5+r()*1.2)*(.85+.15*f),e.rot[c]=r()*Math.PI*2,e.vrot[c]=(r()-.5)*.7,e.alfa[c]=(.38+r()*.14)*(.75+.25*f);let E=sw[Math.floor(r()*sw.length)],D=sw[Math.floor(r()*sw.length)],O=r(),k=.92+r()*.14;e.cr[c]=(E[0]+(D[0]-E[0])*O)*k,e.cg[c]=(E[1]+(D[1]-E[1])*O)*k,e.cb[c]=(E[2]+(D[2]-E[2])*O)*k,e.quadro[c]=Math.floor(r()*4)&3,e.escala[c]=i,e.fase[c]=r()*Math.PI*2,e.emissor[c]=t.indice,e.chao[c]=Number.isFinite(n.y)?n.y:0}return d}function lw(e=4211){return NC(e)}var uw=1307;function dw(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var fw=new Map;function pw(e=128,t=2,n=uw){let r=`${e}|${t}|${n}`,i=fw.get(r);if(i)return i;let a=e*t,o=new Uint8Array(a*a*4),s=new Float32Array(e*e),c=new Float32Array(e*e),l=2/e;for(let r=0;r<t*t;r++){let i=IC(n+r*101),u=NC(n*7+r*13),d=[{x:(u()-.5)*.12,y:(u()-.5)*.12,rx:.5+u()*.08,ry:.42+u()*.08,ang:u()*Math.PI,peso:1}],f=2+Math.floor(u()*2);for(let e=0;e<f;e++){let e=u()*Math.PI*2,t=.18+u()*.2;d.push({x:Math.cos(e)*t,y:Math.sin(e)*t,rx:.26+u()*.12,ry:.2+u()*.1,ang:u()*Math.PI,peso:.55+u()*.35})}let p=u()*40,m=u()*40;for(let t=0;t<e;t++){let n=(t+.5)/e*2-1;for(let r=0;r<e;r++){let a=(r+.5)/e*2-1,o=a+(i.fbm(a*1.6+p,n*1.6+m,3)-.5)*.42,l=n+(i.fbm(a*1.6+m+7.1,n*1.6+p-3.7,3)-.5)*.42,u=0;for(let e of d){let t=Math.cos(e.ang),n=Math.sin(e.ang),r=o-e.x,i=l-e.y,a=(r*t+i*n)/e.rx,s=(-r*n+i*t)/e.ry;u+=e.peso*Math.exp(-1.4*(a*a+s*s))}let f=i.fbm(a*3.1+p*.5,n*3.1+m*.5,5),h=1-Math.exp(-1.7*u),g=dw(1,.8,Math.hypot(a,n)/.96),_=Math.max(0,h*(.3+1.25*f)-.08)*g;c[t*e+r]=Math.min(1,_),s[t*e+r]=h*.55+(f-.5)*.05}}let h=r%t,g=Math.floor(r/t);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=s[t*e+Math.max(0,n-1)],i=s[t*e+Math.min(e-1,n+1)],u=s[Math.max(0,t-1)*e+n],d=s[Math.min(e-1,t+1)*e+n],f=-(i-r)/(2*l)*.9,p=-(d-u)/(2*l)*.9,m=1,_=Math.hypot(f,p,m);f/=_,p/=_,m/=_;let v=((g*e+t)*a+h*e+n)*4;o[v]=Math.round((f*.5+.5)*255),o[v+1]=Math.round((p*.5+.5)*255),o[v+2]=Math.round((m*.5+.5)*255),o[v+3]=Math.round(c[t*e+n]*255)}}return fw.set(r,o),o}function mw(){let e=new de(pw(),256,256,xt);return e.name=`atlasPoeira`,e.wrapS=Te,e.wrapT=Te,e.magFilter=rt,e.minFilter=Be,e.generateMipmaps=!0,e.needsUpdate=!0,e}var hw=.65,gw=`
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
`,_w=`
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
`;function vw(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function yw(e={}){let t=Math.max(16,Math.floor(e.capacidade??3e3)),n=new rw(t),r=lw(e.semente),i=e.vento??BC,a=e.densidade??1,o=!0,s=!1,c=new Ct;c.setAttribute(`position`,new Wt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),c.setIndex([0,1,2,0,2,3]);let l=new Bt(new Float32Array(t*4),4),u=new Bt(new Float32Array(t*4),4),d=new Bt(new Float32Array(t*3),3);for(let e of[l,u,d])e.setUsage(tn);c.setAttribute(`aCentro`,l),c.setAttribute(`aDados`,u),c.setAttribute(`aCor`,d),c.instanceCount=0;let f=(e.direcaoSol??new G(-.196,.819,.539)).clone().normalize(),p=e.intensidadeSol??2.5,m=e.intensidadeHemisferica??1.15,g=new h(e.corSol??`#fff2dc`).multiplyScalar(p/Math.PI),_=new h(e.corCeu??`#e6eef3`).multiplyScalar(m/Math.PI),v=new h(e.corChao??`#6a5f45`).multiplyScalar(m/Math.PI),y=mw(),b=new j({name:`poeira`,uniforms:{uMapa:{value:y},uColunas:{value:2},uDireita:{value:new G(1,0,0)},uCima:{value:new G(0,1,0)},uParaCamera:{value:new G(0,0,1)},uSol:{value:f},uCorSol:{value:g},uCeu:{value:_},uChao:{value:v},uAmbiente:{value:e.ambiente??.3},uFoco:{value:new We(0,0,0,0)},uMinFoco:{value:hw}},vertexShader:gw,fragmentShader:_w,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2}),x=new ue(c,b);x.name=`poeira`,x.frustumCulled=!1,x.renderOrder=20,x.visible=!1,x.matrixAutoUpdate=!1;let S=new Map,C=[],w=[],T=null,E=new We,D=new We;function O(e,t,n){let r=b.uniforms.uFoco.value;if(!T||!(t>0)||!(n>0)||!(T.raio>0)){r.set(0,0,0,0);return}E.set(T.x,T.y,T.z,1).applyMatrix4(e.matrixWorldInverse);let i=-E.z;if(!(i>0)){r.set(0,0,0,0);return}let a=b.uniforms.uDireita.value;if(D.set(T.x+a.x*T.raio,T.y+a.y*T.raio,T.z+a.z*T.raio,1).applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix),E.applyMatrix4(e.projectionMatrix),!(E.w>0)||!(D.w>0)){r.set(0,0,0,0);return}let o=(E.x/E.w*.5+.5)*t,s=(E.y/E.w*.5+.5)*n,c=(D.x/D.w*.5+.5)*t,l=(D.y/D.w*.5+.5)*n;r.set(o,s,Math.max(8,Math.hypot(c-o,l-s)),i)}let k=new Uint32Array(t),A=new Float32Array(t),ee=(e,t)=>A[e]-A[t];function M(){n.limpar();for(let e of S.values())e.acumulado=0,e.xAnt=null,e.zAnt=null;c.instanceCount=0,x.visible=!1}return{objeto:x,get ligada(){return o},definirLigada(e){e!==o&&(o=e,e||M())},definirDensidade(e){a=Number.isFinite(e)?Math.max(0,e):1},definirFoco(e){T=e&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)?{...e}:null},emitir(e,t){if(s)return 0;let i=S.get(e);if(!i){let t=w.length?w.pop():C.length;if(t>32e3)return 0;i=iw(t),S.set(e,i)}let c=cw(n,i,{...t,densidade:a,ativo:o&&t.ativo!==!1},r);return C[i.indice]=i.escala,c},removerEmissor(e){let t=S.get(e);t&&(S.delete(e),n.soltarEmissor(t.indice),C[t.indice]=0,w.push(t.indice))},avancar(e){s||n.avancar(e,i,C)},prepararDesenho(e,r=0,i=0){if(s||!o||n.vivas===0)return c.instanceCount=0,x.visible=!1,0;let a=e.matrixWorldInverse.elements,f=b.uniforms;f.uDireita.value.set(a[0],a[4],a[8]).normalize(),f.uCima.value.set(a[1],a[5],a[9]).normalize(),f.uParaCamera.value.set(a[2],a[6],a[10]).normalize(),O(e,r,i);let p=0;for(let e=0;e<t;e++)n.viva(e)&&(k[p++]=e,A[e]=a[2]*n.px[e]+a[6]*(n.py[e]+n.chao[e])+a[10]*n.pz[e]);if(p===0)return c.instanceCount=0,x.visible=!1,0;k.subarray(0,p).sort(ee);let m=l.array,h=u.array,g=d.array;for(let e=0;e<p;e++){let t=k[e],r=n.escala[t];m[e*4]=n.px[t],m[e*4+1]=n.py[t]+n.chao[t],m[e*4+2]=n.pz[t],m[e*4+3]=.84+.16*vw(0,1.4*r,n.py[t]),h[e*4]=n.tamanho(t),h[e*4+1]=n.rot[t],h[e*4+2]=n.opacidade(t),h[e*4+3]=n.quadro[t];let i=.9+.14*vw(0,.55,n.idade[t]/n.vida[t]);g[e*3]=n.cr[t]*i,g[e*3+1]=n.cg[t]*i,g[e*3+2]=n.cb[t]*i}for(let[e,t]of[[l,4],[u,4],[d,3]])e.clearUpdateRanges(),e.addUpdateRange(0,p*t),e.needsUpdate=!0;return c.instanceCount=p,x.visible=!0,p},vivas(){return n.vivas},limpar:M,deslocar(e,t){if(!(s||!Number.isFinite(e)||!Number.isFinite(t))){n.deslocar(e,t);for(let n of S.values())n.xAnt!==null&&(n.xAnt+=e),n.zAnt!==null&&(n.zAnt+=t)}},dispose(){s||(s=!0,n.limpar(),S.clear(),c.dispose(),b.dispose(),y.dispose(),x.removeFromParent())}}}function bw(e,t){let n=(t??``).trim();return e===`moto`?n||`frota`:/^#[0-9a-f]{6}$/i.test(n)?n:Io(n)??`#007564`}var xw=.62,Sw=1.16,Cw=.07,ww=class{malha;constructor(e,t,n,r){this.malha=this.criar(e,t,32),this.malha.renderOrder=n,this.malha.name=r}criar(e,t,n){let r=new Ft(e,t,n);return r.instanceMatrix.setUsage(tn),r.frustumCulled=!1,r.count=0,r.visible=!1,r}por(e){let t=this.malha;if(t.count>=t.instanceMatrix.count){let e=this.criar(t.geometry,t.material,t.instanceMatrix.count*2);e.instanceMatrix.array.set(t.instanceMatrix.array);let n=t.instanceMatrix;t.instanceMatrix=e.instanceMatrix,n.dispose()}t.setMatrixAt(t.count++,e)}fechar(){this.malha.visible=this.malha.count>0,this.malha.visible&&(this.malha.instanceMatrix.needsUpdate=!0)}},Tw=class{raiz=new U;sombra;sombraFraca;haloAlerta;alerta;haloSelecao;disco;selecao;todas;sol;m=new m;q=new H;p=new G;s=new G;eixoY=new G(0,1,0);constructor(e,t){this.sol=t,this.raiz.name=`basesDaFrota`,this.sombra=new ww(e.sombra,e.matSombra,0,`sombras`),this.sombraFraca=new ww(e.sombra,e.matSombraFraca,0,`sombrasFracas`),this.haloAlerta=new ww(e.halo,e.matHalo,1,`halosAlerta`),this.haloSelecao=new ww(e.halo,e.matHalo,1,`haloSelecao`),this.disco=new ww(e.disco,e.matDisco,1,`discoSelecao`),this.alerta=new ww(e.anel,e.matAlerta,2,`aneisAlerta`),this.selecao=new ww(e.anel,e.matSelecao,2,`anelSelecao`),this.todas=[this.sombra,this.sombraFraca,this.haloAlerta,this.haloSelecao,this.disco,this.alerta,this.selecao];for(let e of this.todas)this.raiz.add(e.malha)}desenhar(e){for(let e of this.todas)e.malha.count=0;for(let t of e){let e=t.escala;this.q.setFromAxisAngle(this.eixoY,t.rotacaoY);let n=t.comprimento*Cw*e;if(this.m.compose(this.p.set(t.x-this.sol.x*n,(t.y??0)+.02*e,t.z-this.sol.z*n),this.q,this.s.set(t.largura*1.55*e,e,t.comprimento*1.22*e)),(t.fraca?this.sombraFraca:this.sombra).por(this.m),!t.alerta&&!t.selecionado)continue;let r=Math.max(t.comprimento,t.largura)*xw*e;this.p.set(t.x,(t.y??0)+.04*e,t.z),t.selecionado&&(this.m.compose(this.p,this.q,this.s.setScalar(r)),this.haloSelecao.por(this.m),this.disco.por(this.m),this.selecao.por(this.m)),t.alerta&&(this.m.compose(this.p,this.q,this.s.setScalar(r*Sw)),this.haloAlerta.por(this.m),this.alerta.por(this.m))}for(let e of this.todas)e.fechar()}contagem(){return{sombras:this.sombra.malha.count+this.sombraFraca.malha.count,alertas:this.alerta.malha.count,selecionados:this.selecao.malha.count}}dispose(){for(let e of this.todas)e.malha.dispose();this.raiz.removeFromParent(),this.raiz.clear()}},Ew={entra:110,sai:90},Dw={entra:40,sai:32},Ow=1.2,kw=2;function Aw(e,t,n,r){return n>0?1.5*r*e*t/n:0}function jw(e,t,n){let r=e=>e.tamanhoPx*(t.has(e.id)?Ow:1),i=e.reduce((e,t)=>e+ +!!t.naTela,0),a=i<=n,o=i<=n+kw,s=e=>{let n=t.has(e.id),r=e.prioridade===1||a||n&&o?Dw:Ew;return n?r.sai:r.entra};return e.filter(e=>e.prioridade===2||e.naTela&&e.tamanhoPx>=s(e)).sort((e,t)=>t.prioridade-e.prioridade||r(t)-r(e)).filter((e,t)=>e.prioridade===2||t<n).map(e=>e.id)}var Mw=.85;function Nw(e,t,n){let r=e.length-1;if(r<0)return 0;let i=(t,r=1)=>e[t]<=n*r,a=Math.max(0,Math.min(r,t));for(let e=0;e<r;e++)if(i(e,e<a?Mw:1))return e;return r}function Pw(){let e=globalThis.scheduler;return typeof e?.postTask==`function`?e.postTask(()=>{},{priority:`user-visible`}):typeof MessageChannel<`u`?new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}):new Promise(e=>setTimeout(e,0))}var Fw=class{desde=performance.now();pausa;constructor(e=Pw){this.pausa=e}get acabou(){return performance.now()-this.desde>=8}async descansar(){await this.pausa(),this.desde=performance.now()}},Iw=(function(){var e=`b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb`,t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n,r=WebAssembly.instantiate(i(e),{}).then(function(e){n=e.instance,n.exports.__wasm_call_ctors()});function i(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function a(e){if(!e)throw Error(`Assertion failed`)}function o(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function s(e,t,r,i){var a=n.exports.sbrk,s=a(r*4),c=a(r*i*4),l=new Uint8Array(n.exports.memory.buffer);l.set(o(t),c),e(s,c,r,i*4),l=new Uint8Array(n.exports.memory.buffer);var u=new Uint32Array(r);return new Uint8Array(u.buffer).set(l.subarray(s,s+r*4)),a(s-a(0)),u}function c(e,t,r){var i=n.exports.sbrk,a=i(t.length*4),s=i(r*4),c=new Uint8Array(n.exports.memory.buffer),l=o(t);c.set(l,a);var u=e(s,a,t.length,r);c=new Uint8Array(n.exports.memory.buffer);var d=new Uint32Array(r);new Uint8Array(d.buffer).set(c.subarray(s,s+r*4)),i(a-i(0));for(var f=0;f<t.length;++f)t[f]=d[t[f]];return[d,u]}function l(e){for(var t=0,n=0;n<e.length;++n){var r=e[n];t=t<r?r:t}return t}function u(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=new Uint8Array(n.exports.memory.buffer);g.set(o(i),m),g.set(o(t),h);var _=e(p,h,r,m,a,s,c,l,u,f);g=new Uint8Array(n.exports.memory.buffer);var v=new Uint32Array(_);o(v).set(g.subarray(p,p+_*4));var y=new Float32Array(1);return o(y).set(g.subarray(f,f+4)),d(f-d(0)),[v,y[0]]}function d(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(r*4),v=h(a*s),y=h(a*l),b=h(u.length*4),x=h(r*4),S=d?h(a):0,C=new Uint8Array(n.exports.memory.buffer);C.set(o(i),v),C.set(o(c),y),C.set(o(u),b),C.set(o(t),x),d&&C.set(o(d),S);var w=e(_,x,r,v,a,s,y,l,b,u.length,S,f,p,m,g);C=new Uint8Array(n.exports.memory.buffer);var T=new Uint32Array(w);o(T).set(C.subarray(_,_+w*4));var E=new Float32Array(1);return o(E).set(C.subarray(g,g+4)),h(g-h(0)),[T,E[0]]}function f(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(a*s),v=h(a*l),y=h(u.length*4),b=h(r*4),x=d?h(a):0,S=new Uint8Array(n.exports.memory.buffer);S.set(o(i),_),S.set(o(c),v),S.set(o(u),y),S.set(o(t),b),d&&S.set(o(d),x);var C=e(b,r,_,a,s,v,l,y,u.length,x,f,p,m,g);S=new Uint8Array(n.exports.memory.buffer),o(t).set(S.subarray(b,b+C*4)),o(i).set(S.subarray(_,_+a*s)),o(c).set(S.subarray(v,v+a*l));var w=new Float32Array(1);return o(w).set(S.subarray(g,g+4)),h(g-h(0)),[C,w[0]]}function p(e,t,r,i){var a=n.exports.sbrk,s=a(r*i);new Uint8Array(n.exports.memory.buffer).set(o(t),s);var c=e(s,r,i);return a(s-a(0)),c}function m(e,t,r,i,a,s,c,l){var u=n.exports.sbrk,d=u(l*4),f=u(r*i),p=a?u(r*s):0,m=new Uint8Array(n.exports.memory.buffer);m.set(o(t),f),a&&m.set(o(a),p);var h=e(d,f,r,i,p,s,c,l);m=new Uint8Array(n.exports.memory.buffer);var g=new Uint32Array(h);return o(g).set(m.subarray(d,d+h*4)),u(d-u(0)),g}function h(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=c?d(a):0,_=new Uint8Array(n.exports.memory.buffer);_.set(o(i),m),_.set(o(t),h),c&&_.set(o(c),g);var v=e(p,h,r,m,a,s,g,l,u,f);_=new Uint8Array(n.exports.memory.buffer);var y=new Uint32Array(v);o(y).set(_.subarray(p,p+v*4));var b=new Float32Array(1);return o(b).set(_.subarray(f,f+4)),d(f-d(0)),[y,b[0]]}function g(e,t,r,i,a,s,c){var l=n.exports.sbrk,u=l(r*4),d=l(a*s),f=l(r*4),p=new Uint8Array(n.exports.memory.buffer);p.set(o(i),d),p.set(o(t),f);var m=e(u,f,r,d,a,s,c);p=new Uint8Array(n.exports.memory.buffer);var h=new Uint32Array(m);return o(h).set(p.subarray(u,u+m*4)),l(u-l(0)),h}var _={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:r,supported:!0,compactMesh:function(e){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0);var t=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),r=c(n.exports.meshopt_optimizeVertexFetchRemap,t,l(e)+1);if(e!==t)for(var i=0;i<t.length;++i)e[i]=t[i];return r},generatePositionRemap:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),s(n.exports.meshopt_generatePositionRemap,e,e.length/t,t)},simplify:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0&&i<=e.length),a(i%3==0),a(o>=0);for(var c=0,l=0;l<(s?s.length:0);++l)a(s[l]in _),c|=_[s[l]];var d=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),f=u(n.exports.meshopt_simplify,d,e.length,t,t.length/r,r*4,i,o,c);return f[0]=e instanceof Uint32Array?f[0]:new e.constructor(f[0]),f},simplifyWithAttributes:function(e,t,r,i,o,s,c,l,u,f){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(f?f.length:0);++p)a(f[p]in _),m|=_[f[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=d(n.exports.meshopt_simplifyWithAttributes,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);return g[0]=e instanceof Uint32Array?g[0]:new e.constructor(g[0]),g},simplifyWithUpdate:function(e,t,r,i,o,s,c,l,u,d){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(d?d.length:0);++p)a(d[p]in _),m|=_[d[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=f(n.exports.meshopt_simplifyWithUpdate,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);if(e!==h)for(var p=0;p<g[0];++p)e[p]=h[p];return g},getScale:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),p(n.exports.meshopt_simplifyScale,e,e.length/t,t*4)},simplifyPoints:function(e,t,r,i,o,s){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),a(r>=0&&r<=e.length/t),i?(a(i instanceof Float32Array),a(i.length%o==0),a(o>=3),a(e.length/t==i.length/o),m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,i,o*4,s||0,r)):m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,void 0,0,0,r)},simplifySloppy:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i==null||i instanceof Uint8Array),a(i==null||i.length==t.length/r),a(o>=0&&o<=e.length),a(o%3==0),a(s>=0);var c=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),l=h(n.exports.meshopt_simplifySloppy,c,e.length,t,t.length/r,r*4,i,o,s);return l[0]=e instanceof Uint32Array?l[0]:new e.constructor(l[0]),l},simplifyPrune:function(e,t,r,i){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0);var o=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),s=g(n.exports.meshopt_simplifyPrune,o,e.length,t,t.length/r,r*4,i);return s=e instanceof Uint32Array?s:new e.constructor(s),s}}})(),Lw=.35,Rw=3,zw=.1,Bw=500,Vw=256,Hw=[.12,.12,.12,.45,.45,.45],Uw=[.2,.2,.2,1.5,1.5],Ww=.08,Gw=.5;function Kw(e){return!(!e||!e.visible||e.alphaTest>0||e.polygonOffset||e.transparent&&(e.map||e.alphaMap||e.opacity<Lw))}function qw(e){let t=e;if(!t.isMeshStandardMaterial||!t.map?.image||t.vertexColors||t.transparent||t.alphaMap)return null;let n=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap,t.emissiveMap];return n.some(e=>e&&e.channel!==0)?null:[...n.map(e=>e?.uuid??`-`),t.color.getHexString(),t.roughness,t.metalness,t.emissive.getHexString(),t.side].join(`|`)}function Jw(e){let t=e.image,n=t?.width??0,r=t?.height??0;if(!t||!(n>0)||!(r>0))return null;if(t.data)return t.data.length===n*r*4&&(t.data instanceof Uint8Array||t.data instanceof Uint8ClampedArray)?{dados:t.data,largura:n,altura:r}:null;try{let t=Math.min(1,Vw/Math.max(n,r)),i=Math.max(1,Math.round(n*t)),a=Math.max(1,Math.round(r*t)),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`,{willReadFrequently:!0});return s?(s.drawImage(e.image,0,0,i,a),{dados:s.getImageData(0,0,i,a).data,largura:i,altura:a}):null}catch{return null}}var Yw=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function Xw(e){let t=[];return e.traverseVisible(e=>{let n=e;if(!n.isMesh||!n.geometry?.getAttribute(`position`))return;let r=n.geometry.index?.count??n.geometry.getAttribute(`position`).count;if(Array.isArray(n.material))for(let e of n.geometry.groups){let i=n.material[e.materialIndex??0];Kw(i)&&t.push({malha:n,material:i,inicio:e.start,quantos:Math.min(e.count,r-e.start)})}else Kw(n.material)&&t.push({malha:n,material:n.material,inicio:0,quantos:r})}),t}function Zw(e){let t=e.malha.isInstancedMesh?e.malha.count:1;return e.quantos/3*t}function Qw(e){let t=e.reduce((e,t)=>e+Zw(t),0),n=new Map;for(let t of e){let e=t.malha.geometry.getAttribute(`uv`)&&qw(t.material)||``,r=n.get(e);r?r.push(t):n.set(e,[t])}let r=e=>e.reduce((e,t)=>e+Zw(t),0),i=[...n].filter(([e,n])=>e!==``&&r(n)>=Math.max(Bw,t*zw)).sort((e,t)=>r(t[1])-r(e[1])).slice(0,Rw),a=new Map(i),o=[...n].filter(([e])=>!a.has(e)).flatMap(([,e])=>e);return o.length>0&&a.set(``,o),a}async function $w(e,t,n,r){let i=new m().copy(e.matrixWorld).invert(),a=new Map,o=[],s=[],c=[],l=[],u=[],d=new m,f=new m,p=new _,g=new G,v=new G,y=new G,b=new Gt,x=new h(1,1,1),S=new h;for(let{malha:e,material:m,inicio:_,quantos:w}of t){let t=e.geometry,T=t.getAttribute(`position`),E=t.getAttribute(`normal`),D=!n&&m.vertexColors?t.getAttribute(`color`):void 0,O=m.map??null,k=n?t.getAttribute(`uv`):O?t.getAttribute(O.channel?`uv${O.channel}`:`uv`):void 0,A=null;!n&&O&&k&&(a.has(O)||(O.matrixAutoUpdate&&O.updateMatrix(),a.set(O,Jw(O))),A=a.get(O)??null);let ee=O?.colorSpace===C,j=e.isSkinnedMesh?e:null,M=e.isInstancedMesh?e:null,N=m.metalnessMap?0:Math.max(0,Math.min(1,m.metalness??0)),P=new h().copy(m.color??x).multiplyScalar(1-Gw*N),F=t.index;for(let t=0;t<(M?.count??1);t++){d.multiplyMatrices(i,e.matrixWorld),M&&(M.getMatrixAt(t,f),d.multiply(f)),p.getNormalMatrix(d);let a=d.determinant()<0,m=new Int32Array(T.count).fill(-1),h=t=>{if(m[t]>=0)return m[t];e.getVertexPosition(t,g),E?(v.fromBufferAttribute(E,t),j&&(y.fromBufferAttribute(T,t).addScaledVector(v,.001),v.fromBufferAttribute(T,t),j.applyBoneTransform(t,y),j.applyBoneTransform(t,v),v.subVectors(y,v)),v.applyMatrix3(p).normalize()):v.set(0,1,0),g.applyMatrix4(d);let r=o.length/3;if(o.push(g.x,g.y,g.z),s.push(v.x,v.y,v.z),m[t]=r,n)return k?c.push(k.getX(t),k.getY(t)):c.push(0,0),r;if(S.copy(P),D&&(S.r*=D.getX(t),S.g*=D.getY(t),S.b*=D.getZ(t)),A&&O&&k){O.transformUv(b.set(k.getX(t),k.getY(t)));let e=Math.max(0,Math.min(A.largura-1,Math.floor(b.x*A.largura))),n=(Math.max(0,Math.min(A.altura-1,Math.floor(b.y*A.altura)))*A.largura+e)*4,r=A.dados;S.r*=ee?Yw[r[n]]:r[n]/255,S.g*=ee?Yw[r[n+1]]:r[n+1]/255,S.b*=ee?Yw[r[n+2]]:r[n+2]/255}return l.push(S.r,S.g,S.b),r};for(let e=_,t=0;e+2<_+w;e+=3,t++){let n=h(F?F.getX(e):e),i=h(F?F.getX(e+1):e+1),o=h(F?F.getX(e+2):e+2);a?u.push(n,o,i):u.push(n,i,o),(t&255)==255&&r.acabou&&await r.descansar()}}}return{posicao:Float32Array.from(o),normal:Float32Array.from(s),uv:n?Float32Array.from(c):null,cor:n?null:Float32Array.from(l),indice:Uint32Array.from(u)}}var eT=new Map,tT=8;function nT(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e[n],16777619);return t>>>0}async function rT(e,t,n,r){if(!e.uv||!r)return iT(e,t,n);let i=[r,e.posicao.length,e.indice.length,nT(e.indice),...t.map(Math.round)].join(`/`),a=eT.get(i);return a||(a=await iT(e,t,n),eT.set(i,a),eT.size>tT&&eT.delete(eT.keys().next().value)),a}async function iT(e,t,n){let r=e.posicao.length/3,i=[],a=e.indice,o=null,s=e.uv?2:3,c=e.uv??e.cor;for(let l of t){let t=Math.max(1,Math.round(l))*3;if(a.length>t&&Iw.supported){if(await Iw.ready,!o){o=new Float32Array(r*(3+s));for(let t=0;t<r;t++){for(let n=0;n<3;n++)o[t*(3+s)+n]=e.normal[t*3+n];for(let e=0;e<s;e++)o[t*(3+s)+3+e]=c[t*s+e]}}await n.descansar();let[i]=Iw.simplifyWithAttributes(a,e.posicao,3,o,3+s,e.uv?Uw:Hw,null,t,Ww,[`Prune`,`Permissive`]);!e.uv&&i.length>t*1.6&&(i=Iw.simplifySloppy(a,e.posicao,3,null,t,1)[0]),a=i}i.push(a)}return i}async function aT(e,t,n=new Fw,r=``){let i=e.posicao.length/3,a=await rT(e,t,n,r),o=new Int32Array(i).fill(-1),s=[],c=new Map;for(let e of a){if(c.has(e))continue;let t=new Uint32Array(e.length);for(let n=0;n<e.length;n++){let r=e[n];o[r]<0&&(o[r]=s.length,s.push(r)),t[n]=o[r]}c.set(e,t)}let l=(e,t)=>{let n=new Float32Array(s.length*t);for(let r=0;r<s.length;r++)for(let i=0;i<t;i++)n[r*t+i]=e[s[r]*t+i];return n},u=a.map(e=>c.get(e));return{posicao:l(e.posicao,3),normal:l(e.normal,3),uv:e.uv?l(e.uv,2):null,cor:e.cor?l(e.cor,3):null,indice:u[0]??new Uint32Array,niveis:u}}async function oT(e,t){let n=new Fw(t.pausa??Pw);e.updateWorldMatrix(!0,!0);let r=Qw(Xw(e)),i=[];for(let[t,a]of r){let r=t!==``;i.push({chave:t,material:r?a[0].material:null,malha:await $w(e,a,r,n)})}let a=i.reduce((e,t)=>e+t.malha.indice.length/3,0),o=[];for(let{chave:e,material:r,malha:s}of i){if(s.indice.length===0)continue;let i=s.indice.length/3/a,c=await aT(s,t.triangulos.map(e=>e*i),n,e);o.push({material:r,chaveMaterial:e,posicao:c.posicao,normal:c.normal,uv:c.uv,cor:c.cor,niveis:c.niveis})}return{partes:o}}function sT(e,t){return e.partes.reduce((e,n)=>e+(n.niveis[Math.min(t,n.niveis.length-1)]?.length??0)/3,0)}function cT(e){return{position:new Wt(e.posicao,3),normal:new Wt(e.normal,3),...e.uv?{uv:new Wt(e.uv,2)}:{},...e.cor?{color:new Wt(e.cor,3)}:{}}}function lT(e){return e.tipo===`moto`&&!CC?``:e.cor}function uT(e){return e.tipo===`moto`?`${e.tipo}|${lT(e)}|${e.pose}|${+!!e.condutor}`:`${e.tipo}|${e.cor}`}function dT(e,t){let n=new Map;for(let{tipo:r,cor:i}of e){let e={tipo:r,cor:i,pose:`andando`,condutor:t},a=uT(e),o=n.get(a);o?o.n++:n.set(a,{a:e,n:1})}let r=[...n.values()].sort((e,t)=>t.n-e.n).map(e=>e.a),i=r.filter(e=>e.tipo===`moto`);return[...r,...i.map(e=>({...e,pose:`desligada`})),...i.map(e=>({...e,pose:`parada`}))]}var fT={moto:[26e3,13e3,7e3,3500],car:[9e3,4e3,1800,900],picape:[1e4,4500,2e3,1e3],caminhao:[12e3,5500,2400,1200]},pT=7e5,mT={andando:{n:20,dt:.1,quadro:{velocidadeMs:8,ligado:!0}},parada:{n:24,dt:.1,quadro:{velocidadeMs:0,ligado:!0}},desligada:{n:120,dt:.2,quadro:{velocidadeMs:0,ligado:!1}}},hT=3e4,gT=6e5,_T=2e4,vT=24,yT=12e4,bT=2,xT=new Map,ST=new Map,CT=new Map,wT=0,TT=null;function ET(e){for(let[t,n]of xT){if(xT.size<=e)return;n.usos>0||(xT.delete(t),n.soltar())}}function DT(){ET(0);for(let[e,t]of CT)t.assado.usos>0||(CT.delete(e),t.assado.soltar())}function OT(e,t){t.usos--,t.usos<=0&&t.malha.provisoria&&CT.get(e)?.assado!==t&&t.soltar()}function kT(e){let t=uT(e),n=xT.get(t);if(n)return Promise.resolve(n);let r=CT.get(t);if(r&&performance.now()<r.ate)return Promise.resolve(r.assado);let i=ST.get(t);return i||(i=jT(e).then(e=>{let n={malha:e.malha,usos:0,soltar:e.soltar},r=CT.get(t)?.assado;return e.malha.provisoria?CT.set(t,{assado:n,ate:performance.now()+_T}):(CT.delete(t),xT.set(t,n),ET(vT)),r&&r.usos<=0&&r.soltar(),n}).finally(()=>ST.delete(t)),ST.set(t,i)),i}async function AT(e){for(let t of e)await kT(t).catch(()=>void 0)}async function jT(e,t=Pw){let n=MC(e.tipo,{cor:bw(e.tipo,e.cor),qualidade:SC.veiculo,qualidadeCondutor:SC.condutor,condutor:e.condutor,reserva:!1,id:`lote`},{reserva:null}),r=!1,i=[n.veiculo.pronto,n.condutor?.pronto].filter(e=>e instanceof Promise),a={ok:null};Promise.allSettled(i).then(e=>{a.ok=e.every(e=>e.status===`fulfilled`&&e.value!==!1)});try{let i;await Promise.race([n.arquivosProntos(),new Promise(e=>i=setTimeout(e,hT))]),clearTimeout(i);let o=new Fw(t);await o.descansar();let s=a.ok!==!0;zl(n.veiculo)&&n.veiculo.definirDistanciaCamera(4),n.definirEstado(e.pose===`desligada`?`desligado`:`normal`);let{n:c,dt:l,quadro:u}=mT[e.tipo===`moto`?e.pose:`andando`],d={...u,velocidadeFisicaMs:u.velocidadeMs,inclinacaoRad:0,estercoRad:0,dt:l};for(let e=0;e<c;e++)n.animar(d),o.acabou&&await o.descansar();let f=await oT(n.raiz,{triangulos:fT[e.tipo],pausa:t});return s&&(f.provisoria=!0),r=f.partes.some(e=>e.material!==null),{malha:f,soltar:()=>r&&n.dispose()}}finally{r||n.dispose()}}function MT(){let e=[[0,1.1,.3],[-.62,-.9,.5],[0,-.45,.5],[.62,-.9,.5]],t=[],n=(...e)=>e.forEach(e=>t.push(...e)),r=e.map(([e,t,n])=>[e,n,t]),i=e.map(([e,t])=>[e,.05,t]);n(r[0],r[2],r[1]),n(r[0],r[3],r[2]);for(let e=0;e<4;e++){let t=(e+1)%4;n(r[e],r[t],i[t]),n(r[e],i[t],i[e])}let a=new $t;a.setAttribute(`position`,new Wt(new Float32Array(t),3)),a.computeVertexNormals();let o=new Float32Array(t.length);for(let e=0;e<o.length;e+=3)o.set([0,.178,.127],e);return a.setAttribute(`color`,new Wt(o,3)),a}var NT=32,PT=class e{raiz=new U;materiais;lotes=new Map;copias=new Map;comTextura=new Map;enviadas=new WeakSet;seta;o;setaDepoisMs;novaTentativaMs;assando=!1;descartada=!1;nivel=0;semMalhaDesde=null;relogioDaSeta=null;m=new m;pos=new G;esc=new G;qY=new H;qZ=new H;static EIXO_Y=new G(0,1,0);static EIXO_Z=new G(0,0,1);constructor(e={}){this.o=e,this.setaDepoisMs=e.setaDepoisMs??1500,this.novaTentativaMs=e.novaTentativaMs??3e4,this.raiz.name=`frotaEmLote`,this.materiais={normal:new z({vertexColors:!0,roughness:.6,metalness:.08}),fantasma:new z({vertexColors:!0,roughness:.9,metalness:0,transparent:!0,opacity:.45,depthWrite:!1})},this.seta={geometrias:[MT()],materiais:this.materiais},wT++,TT&&clearTimeout(TT),TT=null;for(let e of[!1,!0])this.copiasDe(`seta`,[this.seta],e).raiz.visible=!1}pronta(e){return this.lotes.get(uT(e))?.fase===`pronto`}pendentes(){let e=0;for(let t of this.lotes.values())t.fase!==`pronto`&&t.fase!==`falhou`&&t.esperando>0&&e++;return e}naPlaca(){for(let e of this.emPreparo())if(e.fase===`compilar`||e.fase===`compilando`||e.fase===`texturas`)return!0;return!1}trabalhando(){return this.assando||this.naPlaca()}comandos(){let e=0;for(let t of this.copias.values())t.raiz.visible&&(e+=t.malhas.length);return e}etapas(){return[...this.lotes.values()].map(e=>`${e.chave}:${e.fase}${e.assado?.malha.provisoria?`(provisória)`:``}${e.substituto?`→${e.substituto.fase}`:``}`).join(` `)}nivelAtual(){return this.nivel}preparar(e){let t=this.loteDe(e);t.adiantada||(t.adiantada=!0,this.seguir())}desenhar(t,n=pT){if(this.descartada)return;this.concluirTrocas();for(let e of this.copias.values())e.n=0;for(let e of this.lotes.values())e.esperando=0;let r=[0,0,0,0];for(let e of t){let{triangulos:t}=this.loteDe(e.aparencia);for(let e=0;e<r.length;e++)r[e]+=t[Math.min(e,t.length-1)]}this.nivel=Nw(r,this.nivel,n);let i=performance.now(),a=!1;for(let n of t){let t=this.loteDe(n.aparencia);t.esperando++;let r=this.parecidoPronto(t);if(!r&&(a=!0,this.semMalhaDesde??=i,t.fase!==`falhou`&&i-this.semMalhaDesde<this.setaDepoisMs))continue;let o=r?this.copiasDe(r.chave,r.partes,n.fantasma):this.copiasDe(`seta`,[this.seta],n.fantasma);this.qY.setFromAxisAngle(e.EIXO_Y,n.rotacaoY),n.inclinacaoRad!==0&&this.qY.multiply(this.qZ.setFromAxisAngle(e.EIXO_Z,n.inclinacaoRad)),this.m.compose(this.pos.set(n.x,n.y??0,n.z),this.qY,this.esc.setScalar(n.escala)).toArray(o.matrizes.array,o.n++*16)}a||(this.semMalhaDesde=null),this.marcarSeta(a,i);for(let e of this.copias.values()){e.raiz.visible=e.n>0;for(let t of e.malhas)t.count=e.n;if(e.raiz.visible){e.matrizes.needsUpdate=!0;for(let t of e.malhas){let e=t.userData.geometrias;t.geometry=e[Math.min(this.nivel,e.length-1)]}}}this.seguir()}passoDaPlaca(e,t,n){if(!this.descartada)for(let r of this.emPreparo()){if(r.fase===`compilar`){r.fase=`compilando`;let{raiz:i}=this.copiasDe(r.chave,r.partes,!1),a=()=>{this.descartada||r.fase!==`compilando`||(r.fase=`texturas`,this.o.aoMudar?.())};e.compileAsync(i,t,n).then(a,a);return}if(r.fase===`texturas`){for(let t=0;t<bT;){let n=r.texturas.pop();if(!n)break;this.enviadas.has(n)||(e.initTexture(n),this.enviadas.add(n),t++)}r.texturas.length===0&&(r.fase=`pronto`),this.o.aoMudar?.();return}}}parecidoPronto(e){if(e.fase===`pronto`)return e;let{tipo:t,condutor:n}=e.aparencia,r=lT(e.aparencia),i=null;for(let e of this.lotes.values())if(e.fase===`pronto`&&e.aparencia.tipo===t&&lT(e.aparencia)===r){if(e.aparencia.condutor===n)return e;i??=e}return i}marcarSeta(e,t){if(!e||this.semMalhaDesde===null){this.relogioDaSeta&&clearTimeout(this.relogioDaSeta),this.relogioDaSeta=null;return}let n=this.setaDepoisMs-(t-this.semMalhaDesde);n<=0||this.relogioDaSeta||(this.relogioDaSeta=setTimeout(()=>{this.relogioDaSeta=null,this.o.aoMudar?.()},n+20))}loteDe(e){let t=uT(e),n=this.lotes.get(t);if(!n){n=this.novoLote(t,e),this.lotes.set(t,n);let r=this.o.assar?void 0:xT.get(t);r&&this.receber(n,r)}return n}novoLote(e,t){return{chave:e,aparencia:t,fase:`falta`,assado:null,partes:[],triangulos:fT[t.tipo],texturas:[],esperando:0,adiantada:!1,refazer:!1,tentativas:0,relogio:null,substituto:null}}*emPreparo(){for(let e of this.lotes.values())yield e,e.substituto&&(yield e.substituto)}tentarDeNovo(e){if(this.descartada||e.relogio)return;let t=Math.min(gT,this.novaTentativaMs*2**e.tentativas);e.tentativas++,e.relogio=setTimeout(()=>{e.relogio=null,!this.descartada&&(e.refazer=!0,this.seguir())},t)}receberDeNovo(e,t){if(t.malha.provisoria||t.malha.partes.length===0){this.tentarDeNovo(e);return}if(e.tentativas=0,!e.assado||e.fase===`falhou`){this.receber(e,t);return}let n=this.novoLote(`${e.chave}~nova`,e.aparencia);this.receber(n,t),e.substituto=n}concluirTrocas(){for(let e of this.lotes.values()){let t=e.substituto;if(!(!t||t.fase!==`pronto`)){for(let n of[e.chave,t.chave])for(let e of[`n`,`f`]){let t=this.copias.get(`${n}|${e}`);t&&(this.descartarCopias(t),this.copias.delete(`${n}|${e}`))}for(let t of e.partes)for(let e of t.geometrias)e.dispose();e.assado&&OT(e.chave,e.assado),e.assado=t.assado,e.partes=t.partes,e.triangulos=t.triangulos,e.texturas=[],e.substituto=null}}}receber(e,t){t.usos++,e.assado=t;let n=new Set;e.partes=t.malha.partes.map(e=>{let t=Object.entries(cT(e)),r=e.niveis.map(e=>{let n=new $t;for(let[e,r]of t)n.setAttribute(e,r);return n.setIndex(new Wt(e,1)),n});if(e.material)for(let t of Object.values(e.material))t instanceof Pt&&t.image&&n.add(t);return{geometrias:r,materiais:e.material?this.materiaisDe(e.chaveMaterial,e.material):this.materiais}}),e.triangulos=[0,1,2,3].map(e=>sT(t.malha,e)),e.texturas=[...n],e.fase=this.o.comPlaca?.()?`compilar`:`pronto`}materiaisDe(e,t){let n=this.comTextura.get(e);if(!n){let r=t.clone();r.name=`lote:${t.name}`,r.transparent=!1,r.opacity=1,r.blending=0,r.forceSinglePass=!0;let i=r.clone();i.transparent=!0,i.blending=1,i.opacity=.42,n={normal:r,fantasma:i},this.comTextura.set(e,n)}return n}copiasDe(e,t,n){let r=`${e}|${n?`f`:`n`}`,i=this.copias.get(r);if(i&&i.n<i.matrizes.count)return i;let a=i?i.matrizes.count*2:NT,o=new Bt(new Float32Array(a*16),16);o.setUsage(tn);let s=new U,c={raiz:s,malhas:t.map((e,t)=>{let i=new Ft(e.geometrias[Math.min(this.nivel,e.geometrias.length-1)],n?e.materiais.fantasma:e.materiais.normal,0);return i.name=t===0?`lote:${r}`:`lote:${r}:${t}`,i.instanceMatrix=o,i.userData.geometrias=e.geometrias,i.frustumCulled=!1,i.renderOrder=n?3:0,s.add(i),i}),matrizes:o,n:0};return i&&(o.array.set(i.matrizes.array),c.n=i.n,this.descartarCopias(i)),this.copias.set(r,c),this.raiz.add(s),c}descartarCopias(e){this.raiz.remove(e.raiz);for(let t of e.malhas)t.dispose();e.raiz.clear()}seguir(){if(this.assando||this.descartada)return;let e=null;for(let t of this.lotes.values())t.fase!==`falta`||t.esperando===0&&!t.adiantada||(!e||t.esperando>e.esperando)&&(e=t);if(!e){for(let t of this.lotes.values())if(!(!t.refazer||t.substituto||t.esperando===0&&!t.adiantada)){e=t;break}}if(!e)return;let t=e,n=t.refazer;t.refazer=!1,n||(t.fase=`assando`),this.assando=!0;let{assar:r}=this.o;(r?r(t.aparencia).then(e=>({malha:e,usos:0,soltar:()=>{}})):kT(t.aparencia)).then(e=>{if(!this.descartada){if(n)return this.receberDeNovo(t,e);e.malha.partes.length===0?t.fase=`falhou`:this.receber(t,e),e.malha.provisoria&&this.tentarDeNovo(t)}},e=>{n||(t.fase=`falhou`),console.warn(`[mapa 3D] Não foi possível preparar o modelo do lote.`,e)}).finally(()=>{this.assando=!1,!this.descartada&&(this.o.aoMudar?.(),this.seguir())})}dispose(){if(!this.descartada){this.descartada=!0,this.relogioDaSeta&&clearTimeout(this.relogioDaSeta);for(let e of this.copias.values())this.descartarCopias(e);this.copias.clear();for(let e of this.lotes.values()){e.relogio&&clearTimeout(e.relogio);for(let t of e.substituto?[e,e.substituto]:[e]){for(let e of t.partes)for(let t of e.geometrias)t.dispose();t.assado&&OT(e.chave,t.assado)}}this.lotes.clear();for(let e of this.seta.geometrias)e.dispose();for(let e of[this.materiais,...this.comTextura.values()])e.normal.dispose(),e.fantasma.dispose();this.comTextura.clear(),this.raiz.removeFromParent(),this.raiz.clear(),wT--,wT<=0&&!TT&&(TT=setTimeout(()=>{TT=null,wT<=0&&DT()},yT))}}},FT=1.5,IT=8;function LT(e,t,n){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let s of e){let e=s.raioPx*FT+IT,c=Math.max(0,s.centroX-e),l=Math.max(0,s.centroY-e),u=Math.min(t,s.centroX+e),d=Math.min(n,s.centroY+e);u>c&&d>l&&(r=Math.min(r,c),i=Math.min(i,l),a=Math.max(a,u),o=Math.max(o,d))}return a>r&&o>i?{x:r,y:i,largura:a-r,altura:o-i}:null}var RT=128,zT=e=>e.largura*e.altura*e.densidade*e.densidade;function BT(e,t,n){let r=e=>Math.max(1,Math.ceil(e/RT))*RT,i=r(e.largura),a=r(e.altura),o=!!t&&t.largura>=e.largura&&t.altura>=e.altura;if(!n.parada){if(t&&o&&zT(t)<=9e5)return t;let e={largura:i,altura:a,densidade:1};return!t&&zT(e)<=9e5&&n.desdeATroca>=1500?e:null}let s=i*a*4<=6e5?2:1,c=!!t&&t.largura<=i+256&&t.altura<=a+256;return t&&o&&c&&t.densidade===s?t:i*a<=24e5?{largura:i,altura:a,densidade:s}:null}var VT=`
precision highp float;
in vec3 position;
uniform vec4 uQuadro; // centro e meia largura/altura, de −1 a 1
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(uQuadro.xy + position.xy * uQuadro.zw, 0.0, 1.0);
}
`,HT=`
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
`,UT=class{alvo=null;tamanho=null;trocouEm=-1/0;cena=new At;camera=new Xt;geometria=new $t;material;recorte=new m;projecao=new m;projecaoInversa=new m;constructor(){this.geometria.setAttribute(`position`,new Wt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),this.geometria.setIndex([0,1,2,2,1,3]),this.material=new y({name:`veiculosSuavizados`,glslVersion:Pe,vertexShader:VT,fragmentShader:HT,uniforms:{uCor:{value:null},uProfundidade:{value:null},uPasso:{value:new Gt},uQuadro:{value:new We(0,0,1,1)}},transparent:!0,blending:5,blendSrc:201,blendDst:205,depthTest:!0,depthWrite:!0,depthFunc:3});let e=new ue(this.geometria,this.material);e.frustumCulled=!1,this.cena.add(e),this.cena.matrixWorldAutoUpdate=!1}compilar(e){return e.compileAsync(this.cena,this.camera)}descricao(){let e=this.tamanho;return e?`${e.largura*e.densidade}×${e.altura*e.densidade} (${e.densidade}x)`:`desligada`}preparar(e,t,n){let r=BT(e,this.alvo?this.tamanho:null,{parada:t,desdeATroca:n-this.trocouEm});return r?((r!==this.tamanho||!this.alvo)&&(this.trocouEm=n,this.criarImagem(r)),!0):!1}desenhar(e,t,n,r,i,a){let o=this.tamanho,{alvo:s}=this;if(!o||!s)return;let c=(r.x+r.largura/2)/i*2-1,l=1-(r.y+r.altura/2)/a*2,u=o.largura/i,d=o.altura/a;this.projecao.copy(n.projectionMatrix),this.projecaoInversa.copy(n.projectionMatrixInverse),this.recorte.set(1/u,0,0,-c/u,0,1/d,0,-l/d,0,0,1,0,0,0,0,1),n.projectionMatrix.premultiply(this.recorte),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{e.setRenderTarget(s),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(t,n)}finally{n.projectionMatrix.copy(this.projecao),n.projectionMatrixInverse.copy(this.projecaoInversa),e.setRenderTarget(null)}let f=this.material.uniforms;f.uCor.value=s.texture,f.uProfundidade.value=s.depthTexture,f.uPasso.value.set(1/s.width,1/s.height),f.uQuadro.value.set(c,l,u,d),e.render(this.cena,this.camera)}criarImagem(e){this.tamanho=e;let t=e.largura*e.densidade,n=e.altura*e.densidade;if(this.alvo){this.alvo.setSize(t,n);return}let r=new te(t,n,vt);r.minFilter=x,r.magFilter=x,this.alvo=new u(t,n,{samples:4,depthTexture:r,stencilBuffer:!1,generateMipmaps:!1,minFilter:rt,magFilter:rt,colorSpace:C,internalFormat:`RGBA8`}),this.alvo.isXRRenderTarget=!0}soltarImagem(){this.alvo?.depthTexture?.dispose(),this.alvo?.dispose(),this.alvo=null,this.tamanho=null}dispose(){this.soltarImagem(),this.geometria.dispose(),this.material.dispose()}};if(typeof window<`u`&&typeof Worker<`u`)try{_a.useWorkers(1)}catch{}var WT=`#db8a06`,GT=`#d6402b`,KT=new G(-.196,.819,.539).normalize(),qT=260,JT=new Set([`moto`]),YT={moto:Cs.z},XT=14,ZT=120,QT=2,$T=4e3,eE=2,tE=0,nE=1,rE=2,iE=160,aE=.25,oE=8,sE={entra:300,sai:240},cE=.4;function lE(e){return`${e?.prefixo?.trim()??``}|${e?.atSap?.trim()??``}|${e?.placa?.trim()??``}`}var uE={zenite:`#6f97c9`,horizonte:`#e3e9ec`,chao:`#6b6a4c`};function dE(e=64){let t=new Uint8Array(e*e*4),n=(e-1)/2;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=Math.min(1,Math.hypot((i-n)/n,(r-n)/n)),o=Math.max(0,Math.min(1,(a-.25)/.75)),s=(1-o*o*(3-2*o))**1.4;t[(r*e+i)*4+3]=Math.round(s*255)}return t}function fE(t){let n=null,r=null,i=!1,a=!1,c=!0,l=0,d=!1,f=null,p=Math.max(0,t.entradaMs??260),g=t.todosCompletos??!1,_=t.nivel??{completos:4,emissores:6},v=new At,y=new Xt;y.matrixAutoUpdate=!1,y.matrixWorldAutoUpdate=!1;let b=!1,x=null,S=null,w=new e(`#e6eef3`,`#6a5f45`,1.15),T=new ve(`#fff2dc`,2.5);T.position.copy(KT).multiplyScalar(100);for(let e of[w,T])e.layers.enableAll();v.add(w,T,T.target);let D=t.suavizarVeiculos?new UT:null,O=dE(64),k=new de(O,64,64,xt);k.magFilter=rt,k.minFilter=rt,k.needsUpdate=!0;let A=new o(.91,1,96).rotateX(-Math.PI/2),ee=new o(.88,1.04,96).rotateX(-Math.PI/2),M=new qt(.91,96).rotateX(-Math.PI/2),N=new B(1,1).rotateX(-Math.PI/2),P=new pt({color:`#000000`,transparent:!0,opacity:.22,depthWrite:!1,side:2}),F=new pt({color:WT,transparent:!0,opacity:.95,depthWrite:!1,side:2}),te=new pt({color:WT,transparent:!0,opacity:.12,depthWrite:!1,side:2}),ne=new pt({color:GT,transparent:!0,opacity:.95,depthWrite:!1,side:2}),ie=e=>new pt({color:`#000000`,map:k,transparent:!0,opacity:e,depthWrite:!1}),ae=ie(.55),oe=ie(.18);for(let e of[P,F,te,ne])e.polygonOffset=!0,e.polygonOffsetFactor=-2,e.polygonOffsetUnits=-6,e.forceSinglePass=!0;for(let e of[ae,oe])e.polygonOffset=!0,e.polygonOffsetFactor=-1,e.polygonOffsetUnits=-4;let I=[k,A,ee,M,N,P,F,te,ne,ae,oe],se=new Tw({sombra:N,halo:ee,anel:A,disco:M,matSombra:ae,matSombraFraca:oe,matHalo:P,matAlerta:ne,matSelecao:F,matDisco:te},KT),L=new PT({...t.frota,comPlaca:()=>n!==null,aoMudar:()=>t.aoMudar?.()});v.add(se.raiz,L.raiz),se.raiz.traverse(e=>e.layers.set(nE));let R=yw({direcaoSol:KT,corSol:`#fff2dc`,intensidadeSol:2.5,corCeu:`#e6eef3`,corChao:`#6a5f45`,intensidadeHemisferica:1.15,densidade:t.densidadePoeira??1});R.definirLigada(t.poeira??!0),v.add(R.objeto);let z=new wt(nE);v.add(z.raiz);let ce=!1,le=!1;R.objeto.traverse(e=>e.layers.set(rE));let fe=new Set,pe=new G,me=new G,he=new Map,ge=new Map,_e=null,ye=-1/0,xe=[],Se=[],Ce=t.condutor??!0,we=new Map;function Te(e){if(!e.condutor)return;let t=e.qualidadeCondutor;if(!we.has(t))try{we.set(t,xC.condutor({qualidade:t}))}catch{}}function Ee(e){i||a||(i=!0,setTimeout(()=>t.aoFalhar(e),0))}function De(e){let t=e.d.tipo;e.comprimento=st[t],e.largura=Ve[t],e.alturaVeiculo=Mt[t],Oe(e)}function Oe(e){let t=e.atual;e.altura=t?Math.max(e.alturaVeiculo,t.montagem.alturaCondutorM()):Ce&&DC.has(e.d.tipo)?Math.max(e.alturaVeiculo,bt):e.alturaVeiculo}function ke(e){let t={d:e,comprimento:0,largura:0,alturaVeiculo:0,altura:0,comPose:!1,x:0,z:0,y:0,rotacaoY:0,escala:1,quadro:null,selecionado:!1,semAnel:!1,distanciaM:1/0,tamanhoPx:0,naTela:!1,pertoDaTela:!0,foraDoLote:!1,memoria:{},atual:null,proximo:null,temVaga:!1,semVagaDesde:null,aVista:!1};return De(t),t}function Ae(e){let t=Math.abs(e.quadro?.velocidadeMs??0)>cE?`andando`:e.quadro?.ligado?`parada`:`desligada`;return{tipo:e.d.tipo,cor:e.d.cor,pose:t,condutor:Ce}}function Me(e,t){let{d:n}=e,r=MC(n.tipo,{cor:bw(n.tipo,n.cor),qualidade:t,identificacao:n.identificacao,condutor:!1,qualidadeCondutor:g?`media`:t,id:n.id,memoria:e.memoria,...g?{}:{reserva:!1}},g?{}:{reserva:null}),i=r.veiculo;r.definirEstado(n.estado),zl(i)&&i.definirSujeira(Rl);let a=new U;a.name=`veiculo-${n.id}`;let o=new U;a.add(o),o.add(i.raiz),a.visible=!1,v.add(a);let s=null;JT.has(n.tipo)&&(s=zl(i)?i.pontoPoeira:i.raiz.getObjectByName(`pontoPoeira`)??null,s||(s=new an,s.name=`pontoPoeiraPadrao`,s.position.set(0,0,YT[n.tipo]??-e.comprimento*.33),o.add(s)));let c=()=>({velocidadeMs:0,velocidadeFisicaMs:0,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!1});return{montagem:r,modelo:i,grupo:a,giro:o,qualidade:t,cor:n.cor,estado:n.estado,identificacao:lE(n.identificacao),pontoPoeira:s,fase:`carregando`,pecasPorEnviar:[],texturas:[],descartado:!1,quadroMoto:c(),quadroCondutor:c()}}function Ne(e,t){let n=new tt().setFromObject(t.modelo.raiz);if(n.isEmpty())return;let r=n.getSize(new G);e.comprimento=t.modelo.comprimentoM>0?t.modelo.comprimentoM:Math.max(1,r.z),e.largura=Math.max(.5,r.x),e.alturaVeiculo=Math.max(.5,n.max.y)}function Pe(e){!Ce||!e.montagem.levaCondutor||(e.montagem.definirCondutor(!0),Te(e.montagem))}async function Fe(e,t){if(!e.quadro||!DC.has(e.d.tipo))return;let n=new Fw,{n:r,dt:i}=mT[Ae(e).pose];for(let a=0;a<r&&!t.descartado;a++){let r=t.modelo.continuaDaMemoria===!0&&e.atual!==null;if(Et(t,e.quadro,e.escala>0?e.escala:1,1),t.quadroMoto.dt=r?0:i,t.quadroCondutor.dt=r?0:i,t.montagem.animar(t.quadroMoto,t.quadroCondutor),r)return;n.acabou&&await n.descansar()}}async function Ie(e,n){await n.montagem.arquivosProntos(),!n.descartado&&(Ne(e,n),Pe(n),await n.montagem.arquivosProntos(),!n.descartado&&(V(n,e.d),await Fe(e,n),!n.descartado&&(n.fase=r?`compilar`:`pronto`,ye=-1/0,t.aoMudar?.())))}function Le(e){e.descartado||(e.descartado=!0,v.remove(e.grupo),e.montagem.dispose())}function V(e,t){t.cor!==e.cor&&(e.montagem.definirCor(bw(t.tipo,t.cor)),e.cor=t.cor),t.estado!==e.estado&&(e.montagem.definirEstado(t.estado),e.estado=t.estado);let n=lE(t.identificacao);n!==e.identificacao&&(e.identificacao=n,e.montagem.definirIdentificacao?.(t.identificacao??{}))}function H(e){if(t.versao)return t.versao(e.d.id);if(g)return`alta`;if(e.d.id===_e){let t=(e.proximo??e.atual)?.qualidade;return t&&t!==`alta`&&!vt(performance.now())?t:`alta`}if(t.suavizarVeiculos)return`media`;let n=(e.proximo??e.atual)?.qualidade,r=e.tamanhoPx>=(n===`alta`?sE.sai:sE.entra)?`alta`:`media`;return r===`alta`&&n&&n!==`alta`&&!vt(performance.now())?n:r}function Re(e){if(e.atual)return;let t=Me(e,`alta`);Ne(e,t),Pe(t),t.fase=`pronto`,e.atual=t,e.temVaga=!0,Oe(e)}function ze(e){if(g||e-ye<ZT)return;ye=e;let t=[],n=new Set,i=0;for(let[e,r]of he){if(r.proximo?.fase===`pronto`&&(r.atual&&Le(r.atual),r.atual=r.proximo,r.proximo=null,Oe(r)),r.proximo&&i++,r.temVaga&&n.add(e),!r.comPose)continue;let a=e===_e;t.push({id:e,tamanhoPx:r.tamanhoPx,naTela:r.naTela,prioridade:a?2:+!!r.selecionado})}let a=jw(t,n,_.completos),o=new Set(a);for(let[t,n]of he){if(n.temVaga=o.has(t),n.temVaga){n.semVagaDesde=null;continue}!n.atual&&!n.proximo||(n.semVagaDesde??=e,!(e-n.semVagaDesde<$T)&&(n.proximo&&Le(n.proximo),n.atual&&Le(n.atual),n.proximo=null,n.atual=null,De(n)))}let s=g||!r||vt(e);for(let e of a){if(i>=QT)break;let t=he.get(e);if(!t||!s&&e!==_e&&!t.atual&&!t.proximo)continue;let n=H(t);if((t.proximo??t.atual)?.qualidade===n||(t.proximo&&Le(t.proximo),t.proximo=null,t.atual?.qualidade===n))continue;let r=Me(t,n);t.proximo=r,Ie(t,r).catch(e=>{console.warn(`[mapa 3D] Modelo completo não ficou pronto; o veículo segue no lote.`,e)});break}}function Be(e,t){R.removerEmissor(e),fe.delete(e),t.atual&&Le(t.atual),t.proximo&&Le(t.proximo),he.delete(e),ge.delete(e)}function He(e){if(!n)throw Error(`camada sem mapa`);r=new ga({canvas:n.getCanvas(),context:e,antialias:!0}),r.debug.checkShaderErrors=!1,r.autoClear=!1,r.info.autoReset=!1,r.outputColorSpace=C,r.toneMapping=7,r.toneMappingExposure=1,r.setPixelRatio(1);let t=new Dn(r),i=new At,a=new zt(50,32,16),o=new j({side:1,depthWrite:!1,uniforms:{zenite:{value:new h(uE.zenite)},horizonte:{value:new h(uE.horizonte).multiplyScalar(1.2)},chao:{value:new h(uE.chao).multiplyScalar(.45)}},vertexShader:`varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 zenite; uniform vec3 horizonte; uniform vec3 chao; varying vec3 vDir; void main() { float y = vDir.y; vec3 c = y > 0.0 ? mix(horizonte, zenite, pow(y, 0.55)) : mix(horizonte, chao, pow(min(1.0, -y * 6.0), 0.6)); gl_FragColor = vec4(c, 1.0); }`});i.add(new ue(a,o));let s=new qt(2,24),c=new pt({color:new h(`#fff2dc`).multiplyScalar(40)}),l=new ue(s,c);l.position.copy(KT).multiplyScalar(45),l.lookAt(0,0,0),i.add(l),S=t.fromScene(i,.02).texture;for(let e of[a,o,s,c])e.dispose();t.dispose(),v.environment=S,v.environmentIntensity=.8}function Ue(e){let n=()=>{d=!0,a||t.aoMudar?.()};Promise.allSettled([e.compileAsync(v,y),D?.compilar(e)]).then(n,n)}function Ge(e){let t=new Set;return e.traverse(e=>{let n=e.material;if(n)for(let e of Array.isArray(n)?n:[n])for(let n of Object.values(e))n instanceof Pt&&n.image&&t.add(n)}),[...t]}let Ke=new WeakSet,qe=null,Je=new At,Ye=!1;function Xe(e,t){Ye||(Ye=!0,Je.add(w.clone(),T.clone())),Je.environment=v.environment,Je.environmentIntensity=v.environmentIntensity,qe||(qe=new u(1,1,{colorSpace:C,internalFormat:`RGBA8`,depthBuffer:!1}),qe.isXRRenderTarget=!0);let n=0,r=e.getRenderTarget();e.setRenderTarget(qe);try{for(;t.pecasPorEnviar.length>0&&n<4e4;){let r=t.pecasPorEnviar.pop(),i=r.geometry;n+=(i.index?i.index.count:i.getAttribute(`position`)?.count??0)/3;let a=r.parent,o=r.visible,s=r.frustumCulled;Je.add(r),r.visible=!0,r.frustumCulled=!1,e.render(Je,y),r.visible=o,r.frustumCulled=s,a?a.add(r):Je.remove(r)}}finally{e.setRenderTarget(r)}}function Ze(e){for(let n of he.values()){let r=n.proximo;if(r){if(r.fase===`compilar`){r.fase=`compilando`;let n=()=>{r.descartado||a||(r.texturas=Ge(r.grupo),r.fase=`texturas`,t.aoMudar?.())};e.compileAsync(r.grupo,y,v).then(n,n);return}if(!((r.fase===`texturas`||r.fase===`enviando`)&&r.qualidade===`alta`&&!vt(performance.now()))){if(r.fase===`texturas`){for(let t=0;t<eE;){let n=r.texturas.pop();if(!n)break;if(Ke.has(n))continue;e.initTexture(n),Ke.add(n);let i=n.image;t+=(i?.width??0)*(i?.height??0)>11e5?eE:1}r.texturas.length===0&&(r.pecasPorEnviar=[],r.grupo.traverse(e=>{e.isMesh&&r.pecasPorEnviar.push(e)}),r.fase=`enviando`),t.aoMudar?.();return}if(r.fase===`enviando`){Xe(e,r),r.pecasPorEnviar.length===0&&(r.fase=`pronto`,ye=-1/0),t.aoMudar?.();return}}}}}let Qe=new m,$e=new m,et=new m,nt=new m,it=new m,at={lng:0,lat:0,wrap(){return this}};function ot(e,t){let r=n,i=r?.terrain;if(!r||!i)return 0;at.lng=rn(e),at.lat=be(t);let a=i.getElevationForLngLatZoom(at,r.transform.tileZoom);return Number.isFinite(a)?a:0}let ct=new We,W={x:0,y:0};function lt(e,t,n,r,i){return ct.set(e,t,n,1).applyMatrix4(it),ct.w<=1e-6?!1:(W.x=(ct.x/ct.w+1)/2*r,W.y=(1-ct.y/ct.w)/2*i,!0)}function ut(e,t,n,r){let i=t.escala,a=t.altura*i;if(!lt(t.x,t.y,t.z,n,r))return!1;let o=W.x,s=W.y;if(!lt(t.x,t.y+a/2,t.z,n,r))return!1;let c=W.x,l=W.y,u=Math.sin(t.rotacaoY),d=Math.cos(t.rotacaoY),f=t.comprimento*i/2,p=t.largura*i/2,m=1/0;for(let e=0;e<4;e++){let i=e&1?-p:p,o=e&2?-f:f;lt(t.x+i*d+o*u,t.y+a,t.z-i*u+o*d,n,r)&&W.y<m&&(m=W.y)}if(!lt(t.x,t.y+a,t.z,n,r)||!Number.isFinite(m))return!1;let h=W.x,g=Math.max(16,Math.abs(s-m)/2);if(lt(t.x+u*f,t.y+a/2,t.z+d*f,n,r)){let e=W.x,i=W.y;lt(t.x-u*f,t.y+a/2,t.z-d*f,n,r)&&(g=Math.max(g,Math.hypot(e-W.x,i-W.y)/2))}t.naTela=c>-g&&c<n+g&&l>-g&&l<r+g;let _=g+n*aE,v=g+r*aE;t.pertoDaTela=c>-_&&c<n+_&&l>-v&&l<r+v;let y=ge.get(e);return y?(y.baseX=o,y.baseY=s,y.topoX=h,y.topoY=m,y.raioPx=g,y.centroX=c,y.centroY=l):(y={id:e,baseX:o,baseY:s,topoX:h,topoY:m,raioPx:g,centroX:c,centroY:l},ge.set(e,y)),!0}function dt(e,n){it.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse);let r=!1;for(let[t,i]of he){if(i.comPose&&ut(t,i,e,n)){i.naTela&&i.foraDoLote&&(r=!0);continue}i.naTela=!1,i.pertoDaTela=!1,ge.delete(t)}r&&t.aoMudar?.(),t.aoProjetar?.(ge)}function ft(){return n.transform}let mt=new m,ht=new m,gt=-1/0,_t=null;function vt(e){(!mt.equals(y.matrixWorldInverse)||!ht.equals(y.projectionMatrix))&&(mt.copy(y.matrixWorldInverse),ht.copy(y.projectionMatrix),gt=e);let n=e-gt>=iE;return!n&&D&&(_t&&clearTimeout(_t),_t=setTimeout(()=>{_t=null,a||t.aoMudar?.()},180)),n}function yt(e,t,n){let r=ft();D&&_.suavizar===!1&&D.soltarImagem();let i=D&&_.suavizar!==!1?LT(ge.values(),r.width,r.height):null,a=t/r.width,o=i&&{x:i.x*a,y:i.y*a,largura:i.largura*a,altura:i.altura*a},s=performance.now(),c=vt(s);if(!D||!o||!D.preparar(o,c,s)){y.layers.enableAll(),e.render(v,y);return}y.layers.set(nE),e.render(v,y),v.matrixWorldAutoUpdate=!1;try{y.layers.set(tE),D.desenhar(e,v,y,o,t,n),y.layers.set(rE),e.render(v,y)}finally{v.matrixWorldAutoUpdate=!0,y.layers.enableAll()}}let St={id:t.id,type:`custom`,renderingMode:`3d`,onAdd(e,t){n=e,(typeof WebGL2RenderingContext>`u`||!(t instanceof WebGL2RenderingContext))&&Ee(`Este navegador não oferece WebGL2, que o 3D precisa.`)},render(e,o,u){if(i||a||!n)return;let p=performance.now();try{if(r||He(e),!r)return;if(!x){c&&(c=!1,Ue(r),r.resetState(),t.aoPrimeiroQuadro?.());return}if(!u?.projectionMatrix)throw Error(`MapLibre sem projectionMatrix na camada custom`);Qe.fromArray(u.projectionMatrix),$e.fromArray(o),et.fromArray(s(x));let i=n.transform.elevation??0;i&&et.multiply(nt.makeTranslation(0,-i,0)),y.projectionMatrix.copy(Qe),y.projectionMatrixInverse.copy(Qe).invert(),y.matrixWorldInverse.copy(Qe).invert().multiply($e).multiply(et),y.matrixWorld.copy(y.matrixWorldInverse).invert(),b=!0;let a=ft();dt(a.width,a.height);let m=n.transform.point,h=512*2**n.getZoom();if(z.atualizar({x:m.x/h,y:m.y/h,zoom:n.getZoom(),origem:x,comRelevo:!!n.terrain,alcance:_.arvores??{perto:0,longe:0},mostrar:ce})&&t.aoMudar?.(),!ce&&!le&&z.temArvores()){le=!0,z.raiz.visible=!0;let e=()=>{ce=!0,le=!1,t.aoMudar?.()};r.compileAsync(z.raiz,y,v).then(e,e),z.raiz.visible=!1}r.resetState(),c&&Ue(r),L.naPlaca()&&L.passoDaPlaca(r,y,v),d&&(f??=performance.now(),Ze(r),R.prepararDesenho(y,e.drawingBufferWidth,e.drawingBufferHeight),r.resetState(),r.setViewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),r.info.reset(),yt(r,e.drawingBufferWidth,e.drawingBufferHeight)),r.resetState(),l=performance.now()-p,c&&(c=!1,t.aoPrimeiroQuadro?.())}catch(e){Ee(e instanceof Error?e.message:String(e))}},onRemove(){Ct()}};function Ct(){if(!a){a=!0;for(let[e,t]of[...he])Be(e,t);for(let e of we.values())e.dispose();we.clear(),L.dispose(),se.dispose(),R.dispose(),z.dispose(),D?.dispose(),qe?.dispose(),_t&&clearTimeout(_t);for(let e of I)e.dispose();S?.dispose(),r?.dispose(),r=null,n=null}}function Tt(e){return p===0||g||f===null?1:1-.7*(1-Math.min(1,Math.max(0,(e-f)/p)))**3}function Et(e,t,n,r){let i=Number.isFinite(t.velocidadeMs)?t.velocidadeMs:0,a=i/r;Object.assign(e.quadroMoto,t),e.quadroMoto.velocidadeMs=i/n,e.quadroMoto.velocidadeFisicaMs=a,Object.assign(e.quadroCondutor,t),e.quadroCondutor.velocidadeMs=a,e.quadroCondutor.velocidadeFisicaMs=a}function Dt(){let e=[];for(let[t,n]of he)if(!(!n.comPose||!JT.has(n.d.tipo))){if(g){e.push([t,1]);continue}n.escala>XT||b&&!n.naTela||Math.abs(n.quadro?.velocidadeMs??0)<cE&&!fe.has(t)||e.push([t,n.tamanhoPx*(fe.has(t)?1.3:1)])}return e.sort((e,t)=>t[1]-e[1]),new Set(e.slice(0,g?e.length:_.emissores).map(([e])=>e))}function Ot(e){let t=Number.isFinite(e.ritmo)&&e.ritmo>0?e.ritmo:1,n=Math.max(0,e.dt)*t;R.avancar(n);let r=Dt();for(let e of fe)r.has(e)||R.removerEmissor(e);fe=r;for(let e of r){let r=he.get(e);if(!r)continue;let i=r.aVista?r.atual:null,a=r.rotacaoY;if(i?.pontoPoeira)i.grupo.updateMatrixWorld(!0),i.pontoPoeira.getWorldPosition(pe);else{let e=(YT[r.d.tipo]??-r.comprimento*.33)*r.escala;pe.set(r.x+Math.sin(a)*e,r.y,r.z+Math.cos(a)*e)}R.emitir(e,{x:pe.x,z:pe.z,y:r.y,frenteX:Math.sin(a),frenteZ:Math.cos(a),velocidadeMs:(Number.isFinite(r.quadro?.velocidadeMs)?r.quadro?.velocidadeMs??0:0)/t,escala:r.escala,orcamento:zC[g||i?.qualidade===`alta`?`alta`:`media`],dt:n,ativo:r.d.estado!==`semSinal`})}}return{camada:St,cena:v,sincronizar(e){if(a)return;let t=new Set;for(let n of e){t.add(n.id);let e=he.get(n.id);e&&e.d.tipo!==n.tipo&&(Be(n.id,e),e=void 0),e?(e.d=n,e.atual&&V(e.atual,n),e.proximo&&e.proximo.fase!==`carregando`&&V(e.proximo,n)):(e=ke(n),he.set(n.id,e)),g&&Re(e)}for(let[e,n]of[...he])t.has(e)||Be(e,n);if(!g)for(let t of dT(e,Ce).slice(0,oE))L.preparar(t)},definirPoses(e,t){if(a)return;let r=performance.now(),i=Tt(r),o=t&&Number.isFinite(t.ritmo)&&t.ritmo>0?t.ritmo:1;for(let e of he.values())e.comPose=!1;b&&me.setFromMatrixPosition(y.matrixWorld);let s=n?.transform?.height??800;for(let t of e){let e=he.get(t.id);if(!e)continue;(!x||Math.abs(t.x-x.x)/x.s>5e4||Math.abs(t.y-x.y)/x.s>5e4)&&(x=re(rn(t.x),be(t.y)),R.limpar());let{X:n,Z:r}=je(t.x,t.y,x);e.comPose=!0,e.x=n,e.z=r,e.y=ot(t.x,t.y),e.rotacaoY=E(t.rumoRad),e.escala=(t.escala>0?t.escala:1)*i,e.quadro=t.quadro,e.selecionado=t.selecionado,e.semAnel=t.semAnel??!1,e.distanciaM=b?me.distanceTo(pe.set(n,e.y,r)):1/0,e.tamanhoPx=b?Aw(e.comprimento,e.escala,e.distanciaM,s):0}ze(r),xe.length=0,Se.length=0;let c=null;for(let e of he.values()){let t=e.atual;if(!e.comPose||!e.quadro){e.aVista=!1,t&&(t.grupo.visible=!1);continue}let n=Ae(e);e.aVista=!!t&&(e.temVaga||!L.pronta(n)),t&&(t.grupo.visible=e.aVista),t&&e.aVista?(t.grupo.position.set(e.x,e.y,e.z),t.grupo.scale.setScalar(e.escala),t.giro.rotation.y=e.rotacaoY,zl(t.modelo)&&t.modelo.definirDistanciaCamera(Number.isFinite(e.distanciaM)?e.distanciaM/e.escala:1e3),Et(t,e.quadro,e.escala,o),t.montagem.animar(t.quadroMoto,t.quadroCondutor),L.pronta(n)||L.preparar(n)):b&&!e.pertoDaTela?e.foraDoLote=!0:(e.foraDoLote=!1,xe.push({aparencia:n,fantasma:e.d.estado===`semSinal`,x:e.x,z:e.z,y:e.y,rotacaoY:e.rotacaoY,inclinacaoRad:e.quadro.inclinacaoRad,escala:e.escala})),Se.push({x:e.x,z:e.z,y:e.y,rotacaoY:e.rotacaoY,escala:e.escala,comprimento:e.comprimento,largura:e.largura,fraca:e.d.estado===`semSinal`,alerta:e.d.estado===`alerta`,selecionado:e.selecionado&&!e.semAnel}),e.selecionado&&(c={x:e.x,y:e.y+e.altura*e.escala/2,z:e.z,raio:Math.max(e.altura,e.comprimento*.5)*e.escala*.75})}L.desenhar(xe,_.triangulosDoLote??7e5),se.desenhar(Se),R.definirFoco(c),t&&Ot(t)},comprimentoM(e){return he.get(e)?.comprimento},alturaM(e){return he.get(e)?.altura},definirFocoDetalhe(e){e!==_e&&(_e=e,ye=-1/0)},definirNivel(e){_=e,ye=-1/0},definirFloresta(e){z.definirDados(e),t.aoMudar?.()},definirArvores(e){z.definirLigada(e),t.aoMudar?.()},preparando(){if(i||a)return!1;if(L.naPlaca())return!0;for(let e of he.values())if(e.proximo&&e.proximo.fase!==`carregando`)return!0;return!1},ocupada(){if(i||a)return!1;if(!d||L.trabalhando())return!0;for(let e of he.values())if(e.proximo)return!0;return!1},animando(e){return i||a?!1:c||f!==null&&e-f<p+32?!0:this.animacaoPerto()},animacaoPerto(){if(i||a)return!1;if(R.vivas()>0)return!0;for(let e of he.values()){let t=e.aVista?e.atual:null;if(t&&(Math.abs(e.quadro?.velocidadeMs??0)>.05||zl(t.modelo)&&t.modelo.animando()||t.montagem.condutorAnimando()))return!0}return!1},projecoes(){return ge},definirPoeira(e){R.definirLigada(e)},definirDensidadePoeira(e){R.definirDensidade(e)},definirCondutor(e){if(!(a||e===Ce)){Ce=e;for(let t of he.values()){for(let n of[t.atual,t.proximo])!n||n.fase===`carregando`||!n.montagem.levaCondutor||(n.montagem.definirCondutor(e),Te(n.montagem));Oe(t)}}},montagem(e){return he.get(e)?.atual?.montagem},renderMs(){return l},diagnostico(){let e=r?.info.render,t={alta:0,media:0},n=0,i=0,a=0;for(let e of he.values())e.proximo&&i++,e.aVista?n++:e.comPose&&a++,e.atual?.montagem.condutor&&t[e.atual.montagem.qualidadeCondutor===`alta`?`alta`:`media`]++;return{particulas:R.vivas(),arvores:z.arvores(),chamadas:e?.calls??0,triangulos:e?.triangles??0,programas:r?.info.programs?.length??0,texturas:r?.info.memory.textures??0,geometrias:r?.info.memory.geometries??0,condutores:t,completos:n,preparando:i,noLote:a,comandosDoLote:L.comandos(),detalheDoLote:L.nivelAtual(),suavizacao:D?.descricao()??`do mapa`,etapasDoLote:L.etapas(),aparenciasFaltando:L.pendentes()}},poeira:R,destruir:Ct}}function pE(e,t){return e===`alerta`?GT:t?WT:null}export{uE as CEU,GT as COR_ANEL_ALERTA,WT as COR_ANEL_SELECAO,KT as DIRECAO_SOL,qT as ENTRADA_MS,sE as PX_ALTA,JT as TIPOS_COM_POEIRA,YT as Z_CONTATO_TRASEIRO_M,AT as adiantarAparencias,dT as aparenciasProvaveis,lE as chaveIdentificacao,pE as corDoAnel,bw as corParaModelo,fE as criarCamadaVeiculos,dE as dadosSombraContato};