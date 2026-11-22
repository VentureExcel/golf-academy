(()=>{var ze=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var Eo=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var l,Va,ka,Ga,Wa,za,ja,Xa,qa,Qa,Ya,Ka,Zn,Za,$a,Ja,el,tl,nl,rl,il,ol,sl,al,ll,ul,$n,Jn,cl,dl,er,hl,pl,tr,fl,ml,gl,N,F,_l,xl,Tl,vl,El,Rl,Ml,Al,yl,Sl,nr,wl,D,Ll,ct,bl,Pl,Cl,Il,Hl,Nl,Ol,Bl,Ul,Dl,Fl,Vl,kl,Gl,Wl,zl,jl,Xl,ql,Ql,Yl,Kl,Zl,$l,Jl,eu,tu,nu,ru,iu,ou,su,au,lu,uu,cu,du,hu,rr,pu,fu,mu,gu,Pe,_u,xu,Tu,ir,vu,Eu,Ru,Mu,Au,yu,Su,wu,Ce,Lu,bu,dt,Pu,Ro,Cu,Iu,Hu,Nu,Ou,or,Bu,ht,Uu,Du,Fu,Vu,ku,Gu,Wu,zu,ju,k,Xu,qu,Qu,Yu,sr,ar,Ku,Zu,$u,pt,Ju,ec,lr,tc,nc,rc,ic,ft,mt,ur,cr,gt,oc,sc,ac,lc,uc,cc,dc,hc,pc,fc,mc,gc,_c,xc,Tc,je,vc,Y,Ec,Rc,Mc,dr,oe,Ac,yc,_t,Sc,wc,Lc,xt,hr,ne,bc,Pc,pr,Xe,Cc,Ic,Hc,Nc,Oc,Bc,Uc,Te,Dc,O,z,V,Fc,Ie,re,Vc,kc,Gc,Wc,zc,jc,ie,Tt,Xc,qc,fr,Qc,Yc,Kc,mr,Zc,$c,gr,_r,Jc,ed,td,nd,rd,id,od,sd,ad,ld,ud,vt,K,cd,dd,hd,pd,fd,md,gd,_d,xd,Td,xr,vd,Ed,Rd,Md,Ad,Tr,yd,Sd,wd,vr,Ld,Er,Rr,bd,Pd,Cd,Mr,Id,Hd,Nd,L,Et,Od,Bd,Ud,he,Dd,Fd,Vd,kd,Gd,Wd,zd,jd,Xd,qd,Qd,Yd,Kd,Zd,$d,Jd,eh,th,nh,rh,ih,oh,sh,ah,lh,uh,ch,dh,hh,ph,fh,mh,gh,_h,xh,Th,vh,Eh,Rh,Mh,Ah,yh,qe,Sh,wh,Lh,bh,Ph,ve,Ch,Ih,Hh,Nh,Ar,Oh,Bh,Uh,Dh,Fh,Vh,se,kh,Qe,Gh,yr,Wh,zh,jh,Xh,Sr,qh,Qh,Yh,Kh,Zh,$h,Jh,ep,tp,np,rp,ip,op,sp,ap,lp,up,wr,cp,Rt,Lr,dp,hp,pp,He,Ye,br,fp,mp,gp,_p,xp,Tp,vp,Ep,Rp,Ee,Pr,Mp,Ap,yp,Sp,wp,Lp,bp,Z,x,Pp,Mt,Cp,Ip,Hp,Np,Op,Bp,Up,Dp,Fp,Vp,kp,Gp,Wp,zp,jp,Xp,qp,Qp,S=ze(()=>{l=(typeof self<"u"?self:globalThis).THREE,Va=l.ACESFilmicToneMapping,ka=l.AddEquation,Ga=l.AddOperation,Wa=l.AdditiveAnimationBlendMode,za=l.AdditiveBlending,ja=l.AlphaFormat,Xa=l.AlwaysCompare,qa=l.AlwaysDepth,Qa=l.AlwaysStencilFunc,Ya=l.AmbientLight,Ka=l.AnimationAction,Zn=l.AnimationClip,Za=l.AnimationLoader,$a=l.AnimationMixer,Ja=l.AnimationObjectGroup,el=l.AnimationUtils,tl=l.ArcCurve,nl=l.ArrayCamera,rl=l.ArrowHelper,il=l.AttachedBindMode,ol=l.Audio,sl=l.AudioAnalyser,al=l.AudioContext,ll=l.AudioListener,ul=l.AudioLoader,$n=l.AxesHelper,Jn=l.BackSide,cl=l.BasicDepthPacking,dl=l.BasicShadowMap,er=l.Bone,hl=l.BooleanKeyframeTrack,pl=l.Box2,tr=l.Box3,fl=l.Box3Helper,ml=l.BoxGeometry,gl=l.BoxHelper,N=l.BufferAttribute,F=l.BufferGeometry,_l=l.BufferGeometryLoader,xl=l.ByteType,Tl=l.Cache,vl=l.Camera,El=l.CameraHelper,Rl=l.CanvasTexture,Ml=l.CapsuleGeometry,Al=l.CatmullRomCurve3,yl=l.CineonToneMapping,Sl=l.CircleGeometry,nr=l.ClampToEdgeWrapping,wl=l.Clock,D=l.Color,Ll=l.ColorKeyframeTrack,ct=l.ColorManagement,bl=l.CompressedArrayTexture,Pl=l.CompressedCubeTexture,Cl=l.CompressedTexture,Il=l.CompressedTextureLoader,Hl=l.ConeGeometry,Nl=l.ConstantAlphaFactor,Ol=l.ConstantColorFactor,Bl=l.CubeCamera,Ul=l.CubeReflectionMapping,Dl=l.CubeRefractionMapping,Fl=l.CubeTexture,Vl=l.CubeTextureLoader,kl=l.CubeUVReflectionMapping,Gl=l.CubicBezierCurve,Wl=l.CubicBezierCurve3,zl=l.CubicInterpolant,jl=l.CullFaceBack,Xl=l.CullFaceFront,ql=l.CullFaceFrontBack,Ql=l.CullFaceNone,Yl=l.Curve,Kl=l.CurvePath,Zl=l.CustomBlending,$l=l.CustomToneMapping,Jl=l.CylinderGeometry,eu=l.Cylindrical,tu=l.Data3DTexture,nu=l.DataArrayTexture,ru=l.DataTexture,iu=l.DataTextureLoader,ou=l.DataUtils,su=l.DecrementStencilOp,au=l.DecrementWrapStencilOp,lu=l.DefaultLoadingManager,uu=l.DepthFormat,cu=l.DepthStencilFormat,du=l.DepthTexture,hu=l.DetachedBindMode,rr=l.DirectionalLight,pu=l.DirectionalLightHelper,fu=l.DiscreteInterpolant,mu=l.DisplayP3ColorSpace,gu=l.DodecahedronGeometry,Pe=l.DoubleSide,_u=l.DstAlphaFactor,xu=l.DstColorFactor,Tu=l.DynamicCopyUsage,ir=l.DynamicDrawUsage,vu=l.DynamicReadUsage,Eu=l.EdgesGeometry,Ru=l.EllipseCurve,Mu=l.EqualCompare,Au=l.EqualDepth,yu=l.EqualStencilFunc,Su=l.EquirectangularReflectionMapping,wu=l.EquirectangularRefractionMapping,Ce=l.Euler,Lu=l.EventDispatcher,bu=l.ExtrudeGeometry,dt=l.FileLoader,Pu=l.Float16BufferAttribute,Ro=l.Float32BufferAttribute,Cu=l.Float64BufferAttribute,Iu=l.FloatType,Hu=l.Fog,Nu=l.FogExp2,Ou=l.FramebufferTexture,or=l.FrontSide,Bu=l.Frustum,ht=l.GLBufferAttribute,Uu=l.GLSL1,Du=l.GLSL3,Fu=l.GreaterCompare,Vu=l.GreaterDepth,ku=l.GreaterEqualCompare,Gu=l.GreaterEqualDepth,Wu=l.GreaterEqualStencilFunc,zu=l.GreaterStencilFunc,ju=l.GridHelper,k=l.Group,Xu=l.HalfFloatType,qu=l.HemisphereLight,Qu=l.HemisphereLightHelper,Yu=l.IcosahedronGeometry,sr=l.ImageBitmapLoader,ar=l.ImageLoader,Ku=l.ImageUtils,Zu=l.IncrementStencilOp,$u=l.IncrementWrapStencilOp,pt=l.InstancedBufferAttribute,Ju=l.InstancedBufferGeometry,ec=l.InstancedInterleavedBuffer,lr=l.InstancedMesh,tc=l.Int16BufferAttribute,nc=l.Int32BufferAttribute,rc=l.Int8BufferAttribute,ic=l.IntType,ft=l.InterleavedBuffer,mt=l.InterleavedBufferAttribute,ur=l.Interpolant,cr=l.InterpolateDiscrete,gt=l.InterpolateLinear,oc=l.InterpolateSmooth,sc=l.InvertStencilOp,ac=l.KeepStencilOp,lc=l.KeyframeTrack,uc=l.LOD,cc=l.LatheGeometry,dc=l.Layers,hc=l.LessCompare,pc=l.LessDepth,fc=l.LessEqualCompare,mc=l.LessEqualDepth,gc=l.LessEqualStencilFunc,_c=l.LessStencilFunc,xc=l.Light,Tc=l.LightProbe,je=l.Line,vc=l.Line3,Y=l.LineBasicMaterial,Ec=l.LineCurve,Rc=l.LineCurve3,Mc=l.LineDashedMaterial,dr=l.LineLoop,oe=l.LineSegments,Ac=l.LinearDisplayP3ColorSpace,yc=l.LinearEncoding,_t=l.LinearFilter,Sc=l.LinearInterpolant,wc=l.LinearMipMapLinearFilter,Lc=l.LinearMipMapNearestFilter,xt=l.LinearMipmapLinearFilter,hr=l.LinearMipmapNearestFilter,ne=l.LinearSRGBColorSpace,bc=l.LinearToneMapping,Pc=l.LinearTransfer,pr=l.Loader,Xe=l.LoaderUtils,Cc=l.LoadingManager,Ic=l.LoopOnce,Hc=l.LoopPingPong,Nc=l.LoopRepeat,Oc=l.LuminanceAlphaFormat,Bc=l.LuminanceFormat,Uc=l.MOUSE,Te=l.Material,Dc=l.MaterialLoader,O=l.MathUtils,z=l.Matrix3,V=l.Matrix4,Fc=l.MaxEquation,Ie=l.Mesh,re=l.MeshBasicMaterial,Vc=l.MeshDepthMaterial,kc=l.MeshDistanceMaterial,Gc=l.MeshLambertMaterial,Wc=l.MeshMatcapMaterial,zc=l.MeshNormalMaterial,jc=l.MeshPhongMaterial,ie=l.MeshPhysicalMaterial,Tt=l.MeshStandardMaterial,Xc=l.MeshToonMaterial,qc=l.MinEquation,fr=l.MirroredRepeatWrapping,Qc=l.MixOperation,Yc=l.MultiplyBlending,Kc=l.MultiplyOperation,mr=l.NearestFilter,Zc=l.NearestMipMapLinearFilter,$c=l.NearestMipMapNearestFilter,gr=l.NearestMipmapLinearFilter,_r=l.NearestMipmapNearestFilter,Jc=l.NeverCompare,ed=l.NeverDepth,td=l.NeverStencilFunc,nd=l.NoBlending,rd=l.NoColorSpace,id=l.NoToneMapping,od=l.NormalAnimationBlendMode,sd=l.NormalBlending,ad=l.NotEqualCompare,ld=l.NotEqualDepth,ud=l.NotEqualStencilFunc,vt=l.NumberKeyframeTrack,K=l.Object3D,cd=l.ObjectLoader,dd=l.ObjectSpaceNormalMap,hd=l.OctahedronGeometry,pd=l.OneFactor,fd=l.OneMinusConstantAlphaFactor,md=l.OneMinusConstantColorFactor,gd=l.OneMinusDstAlphaFactor,_d=l.OneMinusDstColorFactor,xd=l.OneMinusSrcAlphaFactor,Td=l.OneMinusSrcColorFactor,xr=l.OrthographicCamera,vd=l.P3Primaries,Ed=l.PCFShadowMap,Rd=l.PCFSoftShadowMap,Md=l.PMREMGenerator,Ad=l.Path,Tr=l.PerspectiveCamera,yd=l.Plane,Sd=l.PlaneGeometry,wd=l.PlaneHelper,vr=l.PointLight,Ld=l.PointLightHelper,Er=l.Points,Rr=l.PointsMaterial,bd=l.PolarGridHelper,Pd=l.PolyhedronGeometry,Cd=l.PositionalAudio,Mr=l.PropertyBinding,Id=l.PropertyMixer,Hd=l.QuadraticBezierCurve,Nd=l.QuadraticBezierCurve3,L=l.Quaternion,Et=l.QuaternionKeyframeTrack,Od=l.QuaternionLinearInterpolant,Bd=l.RED_GREEN_RGTC2_Format,Ud=l.RED_RGTC1_Format,he=l.REVISION,Dd=l.RGBADepthPacking,Fd=l.RGBAFormat,Vd=l.RGBAIntegerFormat,kd=l.RGBA_ASTC_10x10_Format,Gd=l.RGBA_ASTC_10x5_Format,Wd=l.RGBA_ASTC_10x6_Format,zd=l.RGBA_ASTC_10x8_Format,jd=l.RGBA_ASTC_12x10_Format,Xd=l.RGBA_ASTC_12x12_Format,qd=l.RGBA_ASTC_4x4_Format,Qd=l.RGBA_ASTC_5x4_Format,Yd=l.RGBA_ASTC_5x5_Format,Kd=l.RGBA_ASTC_6x5_Format,Zd=l.RGBA_ASTC_6x6_Format,$d=l.RGBA_ASTC_8x5_Format,Jd=l.RGBA_ASTC_8x6_Format,eh=l.RGBA_ASTC_8x8_Format,th=l.RGBA_BPTC_Format,nh=l.RGBA_ETC2_EAC_Format,rh=l.RGBA_PVRTC_2BPPV1_Format,ih=l.RGBA_PVRTC_4BPPV1_Format,oh=l.RGBA_S3TC_DXT1_Format,sh=l.RGBA_S3TC_DXT3_Format,ah=l.RGBA_S3TC_DXT5_Format,lh=l.RGB_BPTC_SIGNED_Format,uh=l.RGB_BPTC_UNSIGNED_Format,ch=l.RGB_ETC1_Format,dh=l.RGB_ETC2_Format,hh=l.RGB_PVRTC_2BPPV1_Format,ph=l.RGB_PVRTC_4BPPV1_Format,fh=l.RGB_S3TC_DXT1_Format,mh=l.RGFormat,gh=l.RGIntegerFormat,_h=l.RawShaderMaterial,xh=l.Ray,Th=l.Raycaster,vh=l.Rec709Primaries,Eh=l.RectAreaLight,Rh=l.RedFormat,Mh=l.RedIntegerFormat,Ah=l.ReinhardToneMapping,yh=l.RenderTarget,qe=l.RepeatWrapping,Sh=l.ReplaceStencilOp,wh=l.ReverseSubtractEquation,Lh=l.RingGeometry,bh=l.SIGNED_RED_GREEN_RGTC2_Format,Ph=l.SIGNED_RED_RGTC1_Format,ve=l.SRGBColorSpace,Ch=l.SRGBTransfer,Ih=l.Scene,Hh=l.ShaderChunk,Nh=l.ShaderLib,Ar=l.ShaderMaterial,Oh=l.ShadowMaterial,Bh=l.Shape,Uh=l.ShapeGeometry,Dh=l.ShapePath,Fh=l.ShapeUtils,Vh=l.ShortType,se=l.Skeleton,kh=l.SkeletonHelper,Qe=l.SkinnedMesh,Gh=l.Source,yr=l.Sphere,Wh=l.SphereGeometry,zh=l.Spherical,jh=l.SphericalHarmonics3,Xh=l.SplineCurve,Sr=l.SpotLight,qh=l.SpotLightHelper,Qh=l.Sprite,Yh=l.SpriteMaterial,Kh=l.SrcAlphaFactor,Zh=l.SrcAlphaSaturateFactor,$h=l.SrcColorFactor,Jh=l.StaticCopyUsage,ep=l.StaticDrawUsage,tp=l.StaticReadUsage,np=l.StereoCamera,rp=l.StreamCopyUsage,ip=l.StreamDrawUsage,op=l.StreamReadUsage,sp=l.StringKeyframeTrack,ap=l.SubtractEquation,lp=l.SubtractiveBlending,up=l.TOUCH,wr=l.TangentSpaceNormalMap,cp=l.TetrahedronGeometry,Rt=l.Texture,Lr=l.TextureLoader,dp=l.TorusGeometry,hp=l.TorusKnotGeometry,pp=l.Triangle,He=l.TriangleFanDrawMode,Ye=l.TriangleStripDrawMode,br=l.TrianglesDrawMode,fp=l.TubeGeometry,mp=l.TwoPassDoubleSide,gp=l.UVMapping,_p=l.Uint16BufferAttribute,xp=l.Uint32BufferAttribute,Tp=l.Uint8BufferAttribute,vp=l.Uint8ClampedBufferAttribute,Ep=l.Uniform,Rp=l.UniformsGroup,Ee=l.UniformsLib,Pr=l.UniformsUtils,Mp=l.UnsignedByteType,Ap=l.UnsignedInt248Type,yp=l.UnsignedIntType,Sp=l.UnsignedShort4444Type,wp=l.UnsignedShort5551Type,Lp=l.UnsignedShortType,bp=l.VSMShadowMap,Z=l.Vector2,x=l.Vector3,Pp=l.Vector4,Mt=l.VectorKeyframeTrack,Cp=l.VideoTexture,Ip=l.WebGL1Renderer,Hp=l.WebGL3DRenderTarget,Np=l.WebGLArrayRenderTarget,Op=l.WebGLCoordinateSystem,Bp=l.WebGLCubeRenderTarget,Up=l.WebGLMultipleRenderTargets,Dp=l.WebGLRenderTarget,Fp=l.WebGLRenderer,Vp=l.WebGLUtils,kp=l.WebGPUCoordinateSystem,Gp=l.WireframeGeometry,Wp=l.WrapAroundEnding,zp=l.ZeroCurvatureEnding,jp=l.ZeroFactor,Xp=l.ZeroSlopeEnding,qp=l.ZeroStencilOp,Qp=l._SRGBAFormat});function At(t,e){if(e===br)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(e===He||e===Ye){let n=t.getIndex();if(n===null){let s=[],u=t.getAttribute("position");if(u!==void 0){for(let a=0;a<u.count;a++)s.push(a);t.setIndex(s),n=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let r=n.count-2,i=[];if(e===He)for(let s=1;s<=r;s++)i.push(n.getX(0)),i.push(n.getX(s)),i.push(n.getX(s+1));else for(let s=0;s<r;s++)s%2===0?(i.push(n.getX(s)),i.push(n.getX(s+1)),i.push(n.getX(s+2))):(i.push(n.getX(s+2)),i.push(n.getX(s+1)),i.push(n.getX(s)));i.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=t.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),t}var Cr=ze(()=>{S()});function Mo(){let t={};return{get:function(e){return t[e]},add:function(e,n){t[e]=n},remove:function(e){delete t[e]},removeAll:function(){t={}}}}function So(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:or})),t.DefaultMaterial}function pe(t,e,n){for(let r in n.extensions)t[r]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[r]=n.extensions[r])}function le(t,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(t.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wo(t,e,n){let r=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(r=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(o=!0),r&&i&&o)break}if(!r&&!i&&!o)return Promise.resolve(t);let s=[],u=[],a=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(r){let p=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):t.attributes.position;s.push(p)}if(i){let p=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):t.attributes.normal;u.push(p)}if(o){let p=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):t.attributes.color;a.push(p)}}return Promise.all([Promise.all(s),Promise.all(u),Promise.all(a)]).then(function(c){let h=c[0],d=c[1],p=c[2];return r&&(t.morphAttributes.position=h),i&&(t.morphAttributes.normal=d),o&&(t.morphAttributes.color=p),t.morphTargetsRelative=!0,t})}function Lo(t,e){if(t.updateMorphTargets(),e.weights!==void 0)for(let n=0,r=e.weights.length;n<r;n++)t.morphTargetInfluences[n]=e.weights[n];if(e.extras&&Array.isArray(e.extras.targetNames)){let n=e.extras.targetNames;if(t.morphTargetInfluences.length===n.length){t.morphTargetDictionary={};for(let r=0,i=n.length;r<i;r++)t.morphTargetDictionary[n[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bo(t){let e,n=t.extensions&&t.extensions[I.KHR_DRACO_MESH_COMPRESSION];if(n?e="draco:"+n.bufferView+":"+n.indices+":"+wt(n.attributes):e=t.indices+":"+wt(t.attributes)+":"+t.mode,t.targets!==void 0)for(let r=0,i=t.targets.length;r<i;r++)e+=":"+wt(t.targets[r]);return e}function wt(t){let e="",n=Object.keys(t).sort();for(let r=0,i=n.length;r<i;r++)e+=n[r]+":"+t[n[r]]+";";return e}function Kt(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Po(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function Io(t,e,n){let r=e.attributes,i=new tr;if(r.POSITION!==void 0){let u=n.json.accessors[r.POSITION],a=u.min,c=u.max;if(a!==void 0&&c!==void 0){if(i.set(new x(a[0],a[1],a[2]),new x(c[0],c[1],c[2])),u.normalized){let h=Kt(Re[u.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let u=new x,a=new x;for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d.POSITION!==void 0){let p=n.json.accessors[d.POSITION],f=p.min,m=p.max;if(f!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),p.normalized){let g=Kt(Re[p.componentType]);a.multiplyScalar(g)}u.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(u)}t.boundingBox=i;let s=new yr;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,t.boundingSphere=s}function Or(t,e,n){let r=e.attributes,i=[];function o(s,u){return n.getDependency("accessor",s).then(function(a){t.setAttribute(u,a)})}for(let s in r){let u=Yt[s]||s.toLowerCase();u in t.attributes||i.push(o(r[s],u))}if(e.indices!==void 0&&!t.index){let s=n.getDependency("accessor",e.indices).then(function(u){t.setIndex(u)});i.push(s)}return ct.workingColorSpace!==ne&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),le(t,e),Io(t,e,n),Promise.all(i).then(function(){return e.targets!==void 0?wo(t,e.targets,n):t})}var Ke,I,Lt,bt,Pt,Ct,It,Ht,Nt,Ot,Bt,Ut,Dt,Ft,Vt,kt,Gt,Wt,Br,Ne,Ir,zt,jt,Xt,qt,Ze,Ao,Qt,j,Re,Hr,Nr,yt,Yt,ae,yo,St,Co,Zt,Ur=ze(()=>{S();Cr();Ke=class extends pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Ct(n)}),this.register(function(n){return new Ft(n)}),this.register(function(n){return new Vt(n)}),this.register(function(n){return new kt(n)}),this.register(function(n){return new Ht(n)}),this.register(function(n){return new Nt(n)}),this.register(function(n){return new Ot(n)}),this.register(function(n){return new Bt(n)}),this.register(function(n){return new Pt(n)}),this.register(function(n){return new Ut(n)}),this.register(function(n){return new It(n)}),this.register(function(n){return new Dt(n)}),this.register(function(n){return new Lt(n)}),this.register(function(n){return new Gt(n)}),this.register(function(n){return new Wt(n)})}load(e,n,r,i){let o=this,s;this.resourcePath!==""?s=this.resourcePath:this.path!==""?s=this.path:s=Xe.extractUrlBase(e),this.manager.itemStart(e);let u=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},a=new dt(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{o.parse(c,s,function(h){n(h),o.manager.itemEnd(e)},u)}catch(h){u(h)}},r,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,r,i){let o,s={},u={},a=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Br){try{s[I.KHR_BINARY_GLTF]=new zt(e)}catch(d){i&&i(d);return}o=JSON.parse(s[I.KHR_BINARY_GLTF].content)}else o=JSON.parse(a.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zt(o,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[d.name]=d,s[d.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let d=o.extensionsUsed[h],p=o.extensionsRequired||[];switch(d){case I.KHR_MATERIALS_UNLIT:s[d]=new bt;break;case I.KHR_DRACO_MESH_COMPRESSION:s[d]=new jt(o,this.dracoLoader);break;case I.KHR_TEXTURE_TRANSFORM:s[d]=new Xt;break;case I.KHR_MESH_QUANTIZATION:s[d]=new qt;break;default:p.indexOf(d)>=0&&u[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(s),c.setPlugins(u),c.parse(r,i)}parseAsync(e,n){let r=this;return new Promise(function(i,o){r.parse(e,n,i,o)})}};I={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lt=class{constructor(e){this.parser=e,this.name=I.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,n=this.parser.json.nodes||[];for(let r=0,i=n.length;r<i;r++){let o=n[r];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let n=this.parser,r="light:"+e,i=n.cache.get(r);if(i)return i;let o=n.json,a=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new D(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],ne);let d=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new rr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vr(h),c.distance=d;break;case"spot":c=new Sr(h),c.distance=d,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),c.decay=2,le(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=n.createUniqueName(a.name||"light_"+e),i=Promise.resolve(c),n.cache.add(r,i),i}getDependency(e,n){if(e==="light")return this._loadLight(n)}createNodeAttachment(e){let n=this,r=this.parser,o=r.json.nodes[e],u=(o.extensions&&o.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(a){return r._getNodeRef(n.cache,u,a)})}},bt=class{constructor(){this.name=I.KHR_MATERIALS_UNLIT}getMaterialType(){return re}extendParams(e,n,r){let i=[];e.color=new D(1,1,1),e.opacity=1;let o=n.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let s=o.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],ne),e.opacity=s[3]}o.baseColorTexture!==void 0&&i.push(r.assignTexture(e,"map",o.baseColorTexture,ve))}return Promise.all(i)}},Pt=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,n){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(n.emissiveIntensity=o),Promise.resolve()}},Ct=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(n.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&o.push(r.assignTexture(n,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&o.push(r.assignTexture(n,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(o.push(r.assignTexture(n,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let u=s.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new Z(u,u)}return Promise.all(o)}},It=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(n.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&o.push(r.assignTexture(n,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(n.iridescenceIOR=s.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&o.push(r.assignTexture(n,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(o)}},Ht=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_SHEEN}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[];n.sheenColor=new D(0,0,0),n.sheenRoughness=0,n.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let u=s.sheenColorFactor;n.sheenColor.setRGB(u[0],u[1],u[2],ne)}return s.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&o.push(r.assignTexture(n,"sheenColorMap",s.sheenColorTexture,ve)),s.sheenRoughnessTexture!==void 0&&o.push(r.assignTexture(n,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(o)}},Nt=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(n.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&o.push(r.assignTexture(n,"transmissionMap",s.transmissionTexture)),Promise.all(o)}},Ot=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_VOLUME}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];n.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&o.push(r.assignTexture(n,"thicknessMap",s.thicknessTexture)),n.attenuationDistance=s.attenuationDistance||1/0;let u=s.attenuationColor||[1,1,1];return n.attenuationColor=new D().setRGB(u[0],u[1],u[2],ne),Promise.all(o)}},Bt=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_IOR}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name];return n.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},Ut=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_SPECULAR}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];n.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&o.push(r.assignTexture(n,"specularIntensityMap",s.specularTexture));let u=s.specularColorFactor||[1,1,1];return n.specularColor=new D().setRGB(u[0],u[1],u[2],ne),s.specularColorTexture!==void 0&&o.push(r.assignTexture(n,"specularColorMap",s.specularColorTexture,ve)),Promise.all(o)}},Dt=class{constructor(e){this.parser=e,this.name=I.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let r=this.parser.json.materials[e];return!r.extensions||!r.extensions[this.name]?null:ie}extendMaterialParams(e,n){let r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(n.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(n.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&o.push(r.assignTexture(n,"anisotropyMap",s.anisotropyTexture)),Promise.all(o)}},Ft=class{constructor(e){this.parser=e,this.name=I.KHR_TEXTURE_BASISU}loadTexture(e){let n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let o=i.extensions[this.name],s=n.options.ktx2Loader;if(!s){if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(e,o.source,s)}},Vt=class{constructor(e){this.parser=e,this.name=I.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let n=this.name,r=this.parser,i=r.json,o=i.textures[e];if(!o.extensions||!o.extensions[n])return null;let s=o.extensions[n],u=i.images[s.source],a=r.textureLoader;if(u.uri){let c=r.options.manager.getHandler(u.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return r.loadTextureImage(e,s.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(n)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return r.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){e(n.height===1)}})),this.isSupported}},kt=class{constructor(e){this.parser=e,this.name=I.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let n=this.name,r=this.parser,i=r.json,o=i.textures[e];if(!o.extensions||!o.extensions[n])return null;let s=o.extensions[n],u=i.images[s.source],a=r.textureLoader;if(u.uri){let c=r.options.manager.getHandler(u.uri);c!==null&&(a=c)}return this.detectSupport().then(function(c){if(c)return r.loadTextureImage(e,s.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(n)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return r.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){e(n.height===1)}})),this.isSupported}},Gt=class{constructor(e){this.name=I.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let n=this.parser.json,r=n.bufferViews[e];if(r.extensions&&r.extensions[this.name]){let i=r.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(u){let a=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,p=new Uint8Array(u,a,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,d,p,i.mode,i.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(h*d);return s.decodeGltfBuffer(new Uint8Array(f),h,d,p,i.mode,i.filter),f})})}else return null}},Wt=class{constructor(e){this.name=I.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let n=this.parser.json,r=n.nodes[e];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;let i=n.meshes[r.mesh];for(let c of i.primitives)if(c.mode!==j.TRIANGLES&&c.mode!==j.TRIANGLE_STRIP&&c.mode!==j.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=r.extensions[this.name].attributes,u=[],a={};for(let c in s)u.push(this.parser.getDependency("accessor",s[c]).then(h=>(a[c]=h,a[c])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],p=c[0].count,f=[];for(let m of d){let g=new V,_=new x,v=new L,E=new x(1,1,1),y=new lr(m.geometry,m.material,p);for(let T=0;T<p;T++)a.TRANSLATION&&_.fromBufferAttribute(a.TRANSLATION,T),a.ROTATION&&v.fromBufferAttribute(a.ROTATION,T),a.SCALE&&E.fromBufferAttribute(a.SCALE,T),y.setMatrixAt(T,g.compose(_,v,E));for(let T in a)if(T==="_COLOR_0"){let R=a[T];y.instanceColor=new pt(R.array,R.itemSize,R.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&m.geometry.setAttribute(T,a[T]);K.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Br="glTF",Ne=12,Ir={JSON:1313821514,BIN:5130562},zt=class{constructor(e){this.name=I.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(e,0,Ne),r=new TextDecoder;if(this.header={magic:r.decode(new Uint8Array(e.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==Br)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ne,o=new DataView(e,Ne),s=0;for(;s<i;){let u=o.getUint32(s,!0);s+=4;let a=o.getUint32(s,!0);if(s+=4,a===Ir.JSON){let c=new Uint8Array(e,Ne+s,u);this.content=r.decode(c)}else if(a===Ir.BIN){let c=Ne+s;this.body=e.slice(c,c+u)}s+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jt=class{constructor(e,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=I.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(e,n){let r=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,u={},a={},c={};for(let h in s){let d=Yt[h]||h.toLowerCase();u[d]=s[h]}for(let h in e.attributes){let d=Yt[h]||h.toLowerCase();if(s[h]!==void 0){let p=r.accessors[e.attributes[h]],f=Re[p.componentType];c[d]=f.name,a[d]=p.normalized===!0}}return n.getDependency("bufferView",o).then(function(h){return new Promise(function(d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let m=p.attributes[f],g=a[f];g!==void 0&&(m.normalized=g)}d(p)},u,c)})})}},Xt=class{constructor(){this.name=I.KHR_TEXTURE_TRANSFORM}extendTexture(e,n){return(n.texCoord===void 0||n.texCoord===e.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(e=e.clone(),n.texCoord!==void 0&&(e.channel=n.texCoord),n.offset!==void 0&&e.offset.fromArray(n.offset),n.rotation!==void 0&&(e.rotation=n.rotation),n.scale!==void 0&&e.repeat.fromArray(n.scale),e.needsUpdate=!0),e}},qt=class{constructor(){this.name=I.KHR_MESH_QUANTIZATION}},Ze=class extends ur{constructor(e,n,r,i){super(e,n,r,i)}copySampleValue_(e){let n=this.resultBuffer,r=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let s=0;s!==i;s++)n[s]=r[o+s];return n}interpolate_(e,n,r,i){let o=this.resultBuffer,s=this.sampleValues,u=this.valueSize,a=u*2,c=u*3,h=i-n,d=(r-n)/h,p=d*d,f=p*d,m=e*c,g=m-c,_=-2*f+3*p,v=f-p,E=1-_,y=v-p+d;for(let T=0;T!==u;T++){let R=s[g+T+u],M=s[g+T+a]*h,A=s[m+T+u],b=s[m+T]*h;o[T]=E*R+y*M+_*A+v*b}return o}},Ao=new L,Qt=class extends Ze{interpolate_(e,n,r,i){let o=super.interpolate_(e,n,r,i);return Ao.fromArray(o).normalize().toArray(o),o}},j={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Re={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hr={9728:mr,9729:_t,9984:_r,9985:hr,9986:gr,9987:xt},Nr={33071:nr,33648:fr,10497:qe},yt={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yt={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ae={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yo={CUBICSPLINE:void 0,LINEAR:gt,STEP:cr},St={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Co=new V,Zt=class{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new Mo,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,i=!1,o=-1;typeof navigator<"u"&&(r=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,o=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||r||i&&o<98?this.textureLoader=new Lr(this.options.manager):this.textureLoader=new sr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dt(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,n){let r=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(s){let u={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:r,userData:{}};return pe(o,u,i),le(u,i),Promise.all(r._invokeAll(function(a){return a.afterRoot&&a.afterRoot(u)})).then(function(){e(u)})}).catch(n)}_markDefs(){let e=this.json.nodes||[],n=this.json.skins||[],r=this.json.meshes||[];for(let i=0,o=n.length;i<o;i++){let s=n[i].joints;for(let u=0,a=s.length;u<a;u++)e[s[u]].isBone=!0}for(let i=0,o=e.length;i<o;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(r[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,n){n!==void 0&&(e.refs[n]===void 0&&(e.refs[n]=e.uses[n]=0),e.refs[n]++)}_getNodeRef(e,n,r){if(e.refs[n]<=1)return r;let i=r.clone(),o=(s,u)=>{let a=this.associations.get(s);a!=null&&this.associations.set(u,a);for(let[c,h]of s.children.entries())o(h,u.children[c])};return o(r,i),i.name+="_instance_"+e.uses[n]++,i}_invokeOne(e){let n=Object.values(this.plugins);n.push(this);for(let r=0;r<n.length;r++){let i=e(n[r]);if(i)return i}return null}_invokeAll(e){let n=Object.values(this.plugins);n.unshift(this);let r=[];for(let i=0;i<n.length;i++){let o=e(n[i]);o&&r.push(o)}return r}getDependency(e,n){let r=e+":"+n,i=this.cache.get(r);if(!i){switch(e){case"scene":i=this.loadScene(n);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(n)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(n)});break;case"accessor":i=this.loadAccessor(n);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(n)});break;case"buffer":i=this.loadBuffer(n);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(n)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(n)});break;case"skin":i=this.loadSkin(n);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(n)});break;case"camera":i=this.loadCamera(n);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,n)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(r,i)}return i}getDependencies(e){let n=this.cache.get(e);if(!n){let r=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];n=Promise.all(i.map(function(o,s){return r.getDependency(e,s)})),this.cache.add(e,n)}return n}loadBuffer(e){let n=this.json.buffers[e],r=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&e===0)return Promise.resolve(this.extensions[I.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(o,s){r.load(Xe.resolveURL(n.uri,i.path),o,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(e){let n=this.json.bufferViews[e];return this.getDependency("buffer",n.buffer).then(function(r){let i=n.byteLength||0,o=n.byteOffset||0;return r.slice(o,o+i)})}loadAccessor(e){let n=this,r=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=yt[i.type],u=Re[i.componentType],a=i.normalized===!0,c=new u(i.count*s);return Promise.resolve(new N(c,s,a))}let o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(s){let u=s[0],a=yt[i.type],c=Re[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*a,p=i.byteOffset||0,f=i.bufferView!==void 0?r.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,g,_;if(f&&f!==d){let v=Math.floor(p/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,y=n.cache.get(E);y||(g=new c(u,v*f,i.count*f/h),y=new ft(g,f/h),n.cache.add(E,y)),_=new mt(y,a,p%f/h,m)}else u===null?g=new c(i.count*a):g=new c(u,p,i.count*a),_=new N(g,a,m);if(i.sparse!==void 0){let v=yt.SCALAR,E=Re[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,R=new E(s[1],y,i.sparse.count*v),M=new c(s[2],T,i.sparse.count*a);u!==null&&(_=new N(_.array.slice(),_.itemSize,_.normalized));for(let A=0,b=R.length;A<b;A++){let C=R[A];if(_.setX(C,M[A*a]),a>=2&&_.setY(C,M[A*a+1]),a>=3&&_.setZ(C,M[A*a+2]),a>=4&&_.setW(C,M[A*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return _})}loadTexture(e){let n=this.json,r=this.options,o=n.textures[e].source,s=n.images[o],u=this.textureLoader;if(s.uri){let a=r.manager.getHandler(s.uri);a!==null&&(u=a)}return this.loadTextureImage(e,o,u)}loadTextureImage(e,n,r){let i=this,o=this.json,s=o.textures[e],u=o.images[n],a=(u.uri||u.bufferView)+":"+s.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(n,r).then(function(h){h.flipY=!1,h.name=s.name||u.name||"",h.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(h.name=u.uri);let p=(o.samplers||{})[s.sampler]||{};return h.magFilter=Hr[p.magFilter]||_t,h.minFilter=Hr[p.minFilter]||xt,h.wrapS=Nr[p.wrapS]||qe,h.wrapT=Nr[p.wrapT]||qe,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,n){let r=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=i.images[e],u=self.URL||self.webkitURL,a=s.uri||"",c=!1;if(s.bufferView!==void 0)a=r.getDependency("bufferView",s.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:s.mimeType});return a=u.createObjectURL(p),a});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(a).then(function(d){return new Promise(function(p,f){let m=p;n.isImageBitmapLoader===!0&&(m=function(g){let _=new Rt(g);_.needsUpdate=!0,p(_)}),n.load(Xe.resolveURL(d,o.path),m,void 0,f)})}).then(function(d){return c===!0&&u.revokeObjectURL(a),d.userData.mimeType=s.mimeType||Po(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),d});return this.sourceCache[e]=h,h}assignTexture(e,n,r,i){let o=this;return this.getDependency("texture",r.index).then(function(s){if(!s)return null;if(r.texCoord!==void 0&&r.texCoord>0&&(s=s.clone(),s.channel=r.texCoord),o.extensions[I.KHR_TEXTURE_TRANSFORM]){let u=r.extensions!==void 0?r.extensions[I.KHR_TEXTURE_TRANSFORM]:void 0;if(u){let a=o.associations.get(s);s=o.extensions[I.KHR_TEXTURE_TRANSFORM].extendTexture(s,u),o.associations.set(s,a)}}return i!==void 0&&(s.colorSpace=i),e[n]=s,s})}assignFinalMaterial(e){let n=e.geometry,r=e.material,i=n.attributes.tangent===void 0,o=n.attributes.color!==void 0,s=n.attributes.normal===void 0;if(e.isPoints){let u="PointsMaterial:"+r.uuid,a=this.cache.get(u);a||(a=new Rr,Te.prototype.copy.call(a,r),a.color.copy(r.color),a.map=r.map,a.sizeAttenuation=!1,this.cache.add(u,a)),r=a}else if(e.isLine){let u="LineBasicMaterial:"+r.uuid,a=this.cache.get(u);a||(a=new Y,Te.prototype.copy.call(a,r),a.color.copy(r.color),a.map=r.map,this.cache.add(u,a)),r=a}if(i||o||s){let u="ClonedMaterial:"+r.uuid+":";i&&(u+="derivative-tangents:"),o&&(u+="vertex-colors:"),s&&(u+="flat-shading:");let a=this.cache.get(u);a||(a=r.clone(),o&&(a.vertexColors=!0),s&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(u,a),this.associations.set(a,this.associations.get(r))),r=a}e.material=r}getMaterialType(){return Tt}loadMaterial(e){let n=this,r=this.json,i=this.extensions,o=r.materials[e],s,u={},a=o.extensions||{},c=[];if(a[I.KHR_MATERIALS_UNLIT]){let d=i[I.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),c.push(d.extendParams(u,o,n))}else{let d=o.pbrMetallicRoughness||{};if(u.color=new D(1,1,1),u.opacity=1,Array.isArray(d.baseColorFactor)){let p=d.baseColorFactor;u.color.setRGB(p[0],p[1],p[2],ne),u.opacity=p[3]}d.baseColorTexture!==void 0&&c.push(n.assignTexture(u,"map",d.baseColorTexture,ve)),u.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,u.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(n.assignTexture(u,"metalnessMap",d.metallicRoughnessTexture)),c.push(n.assignTexture(u,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,u)})))}o.doubleSided===!0&&(u.side=Pe);let h=o.alphaMode||St.OPAQUE;if(h===St.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,h===St.MASK&&(u.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&s!==re&&(c.push(n.assignTexture(u,"normalMap",o.normalTexture)),u.normalScale=new Z(1,1),o.normalTexture.scale!==void 0)){let d=o.normalTexture.scale;u.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&s!==re&&(c.push(n.assignTexture(u,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&s!==re){let d=o.emissiveFactor;u.emissive=new D().setRGB(d[0],d[1],d[2],ne)}return o.emissiveTexture!==void 0&&s!==re&&c.push(n.assignTexture(u,"emissiveMap",o.emissiveTexture,ve)),Promise.all(c).then(function(){let d=new s(u);return o.name&&(d.name=o.name),le(d,o),n.associations.set(d,{materials:e}),o.extensions&&pe(i,d,o),d})}createUniqueName(e){let n=Mr.sanitizeNodeName(e||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(e){let n=this,r=this.extensions,i=this.primitiveCache;function o(u){return r[I.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,n).then(function(a){return Or(a,u,n)})}let s=[];for(let u=0,a=e.length;u<a;u++){let c=e[u],h=bo(c),d=i[h];if(d)s.push(d.promise);else{let p;c.extensions&&c.extensions[I.KHR_DRACO_MESH_COMPRESSION]?p=o(c):p=Or(new F,c,n),i[h]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let n=this,r=this.json,i=this.extensions,o=r.meshes[e],s=o.primitives,u=[];for(let a=0,c=s.length;a<c;a++){let h=s[a].material===void 0?So(this.cache):this.getDependency("material",s[a].material);u.push(h)}return u.push(n.loadGeometries(s)),Promise.all(u).then(function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],d=[];for(let f=0,m=h.length;f<m;f++){let g=h[f],_=s[f],v,E=c[f];if(_.mode===j.TRIANGLES||_.mode===j.TRIANGLE_STRIP||_.mode===j.TRIANGLE_FAN||_.mode===void 0)v=o.isSkinnedMesh===!0?new Qe(g,E):new Ie(g,E),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),_.mode===j.TRIANGLE_STRIP?v.geometry=At(v.geometry,Ye):_.mode===j.TRIANGLE_FAN&&(v.geometry=At(v.geometry,He));else if(_.mode===j.LINES)v=new oe(g,E);else if(_.mode===j.LINE_STRIP)v=new je(g,E);else if(_.mode===j.LINE_LOOP)v=new dr(g,E);else if(_.mode===j.POINTS)v=new Er(g,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(v.geometry.morphAttributes).length>0&&Lo(v,o),v.name=n.createUniqueName(o.name||"mesh_"+e),le(v,o),_.extensions&&pe(i,v,_),n.assignFinalMaterial(v),d.push(v)}for(let f=0,m=d.length;f<m;f++)n.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return o.extensions&&pe(i,d[0],o),d[0];let p=new k;o.extensions&&pe(i,p,o),n.associations.set(p,{meshes:e});for(let f=0,m=d.length;f<m;f++)p.add(d[f]);return p})}loadCamera(e){let n,r=this.json.cameras[e],i=r[r.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return r.type==="perspective"?n=new Tr(O.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):r.type==="orthographic"&&(n=new xr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),r.name&&(n.name=this.createUniqueName(r.name)),le(n,r),Promise.resolve(n)}loadSkin(e){let n=this.json.skins[e],r=[];for(let i=0,o=n.joints.length;i<o;i++)r.push(this._loadNodeShallow(n.joints[i]));return n.inverseBindMatrices!==void 0?r.push(this.getDependency("accessor",n.inverseBindMatrices)):r.push(null),Promise.all(r).then(function(i){let o=i.pop(),s=i,u=[],a=[];for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d){u.push(d);let p=new V;o!==null&&p.fromArray(o.array,c*16),a.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[c])}return new se(u,a)})}loadAnimation(e){let n=this.json,r=this,i=n.animations[e],o=i.name?i.name:"animation_"+e,s=[],u=[],a=[],c=[],h=[];for(let d=0,p=i.channels.length;d<p;d++){let f=i.channels[d],m=i.samplers[f.sampler],g=f.target,_=g.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,E=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(s.push(this.getDependency("node",_)),u.push(this.getDependency("accessor",v)),a.push(this.getDependency("accessor",E)),c.push(m),h.push(g))}return Promise.all([Promise.all(s),Promise.all(u),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(d){let p=d[0],f=d[1],m=d[2],g=d[3],_=d[4],v=[];for(let E=0,y=p.length;E<y;E++){let T=p[E],R=f[E],M=m[E],A=g[E],b=_[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=r._createAnimationTracks(T,R,M,A,b);if(C)for(let P=0;P<C.length;P++)v.push(C[P])}return new Zn(o,void 0,v)})}createNodeMesh(e){let n=this.json,r=this,i=n.nodes[e];return i.mesh===void 0?null:r.getDependency("mesh",i.mesh).then(function(o){let s=r._getNodeRef(r.meshCache,i.mesh,o);return i.weights!==void 0&&s.traverse(function(u){if(u.isMesh)for(let a=0,c=i.weights.length;a<c;a++)u.morphTargetInfluences[a]=i.weights[a]}),s})}loadNode(e){let n=this.json,r=this,i=n.nodes[e],o=r._loadNodeShallow(e),s=[],u=i.children||[];for(let c=0,h=u.length;c<h;c++)s.push(r.getDependency("node",u[c]));let a=i.skin===void 0?Promise.resolve(null):r.getDependency("skin",i.skin);return Promise.all([o,Promise.all(s),a]).then(function(c){let h=c[0],d=c[1],p=c[2];p!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(p,Co)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(e){let n=this.json,r=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=n.nodes[e],s=o.name?i.createUniqueName(o.name):"",u=[],a=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&u.push(a),o.camera!==void 0&&u.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){u.push(c)}),this.nodeCache[e]=Promise.all(u).then(function(c){let h;if(o.isBone===!0?h=new er:c.length>1?h=new k:c.length===1?h=c[0]:h=new K,h!==c[0])for(let d=0,p=c.length;d<p;d++)h.add(c[d]);if(o.name&&(h.userData.name=o.name,h.name=s),le(h,o),o.extensions&&pe(r,h,o),o.matrix!==void 0){let d=new V;d.fromArray(o.matrix),h.applyMatrix4(d)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let n=this.extensions,r=this.json.scenes[e],i=this,o=new k;r.name&&(o.name=i.createUniqueName(r.name)),le(o,r),r.extensions&&pe(n,o,r);let s=r.nodes||[],u=[];for(let a=0,c=s.length;a<c;a++)u.push(i.getDependency("node",s[a]));return Promise.all(u).then(function(a){for(let h=0,d=a.length;h<d;h++)o.add(a[h]);let c=h=>{let d=new Map;for(let[p,f]of i.associations)(p instanceof Te||p instanceof Rt)&&d.set(p,f);return h.traverse(p=>{let f=i.associations.get(p);f!=null&&d.set(p,f)}),d};return i.associations=c(o),o})}_createAnimationTracks(e,n,r,i,o){let s=[],u=e.name?e.name:e.uuid,a=[];ae[o.path]===ae.weights?e.traverse(function(p){p.morphTargetInfluences&&a.push(p.name?p.name:p.uuid)}):a.push(u);let c;switch(ae[o.path]){case ae.weights:c=vt;break;case ae.rotation:c=Et;break;case ae.position:case ae.scale:c=Mt;break;default:r.itemSize===1?c=vt:c=Mt;break}let h=i.interpolation!==void 0?yo[i.interpolation]:gt,d=this._getArrayFromAccessor(r);for(let p=0,f=a.length;p<f;p++){let m=new c(a[p]+"."+ae[o.path],n.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(e){let n=e.array;if(e.normalized){let r=Kt(n.constructor),i=new Float32Array(n.length);for(let o=0,s=n.length;o<s;o++)i[o]=n[o]*r;n=i}return n}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(r){let i=this instanceof Et?Qt:Ze;return new i(this.times,this.values,this.getValueSize()/3,r)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function vi(t,e,n){var r,i;let o=t.parser.json,s=(r=o.nodes)==null?void 0:r[e];if(s==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let u=s.mesh;if(u==null)return null;let a=(i=o.meshes)==null?void 0:i[u];if(a==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${u}] of glTF but the mesh doesn't exist`),null;let c=a.primitives.length,h=[];return n.traverse(d=>{h.length<c&&d.isMesh&&h.push(d)}),h}function Fr(t,e){return H(this,null,function*(){let n=yield t.parser.getDependency("node",e);return vi(t,e,n)})}function Vr(t){return H(this,null,function*(){let e=yield t.parser.getDependencies("node"),n=new Map;return e.forEach((r,i)=>{let o=vi(t,i,r);o!=null&&n.set(i,o)}),n})}function Ei(t){return Math.max(Math.min(t,1),0)}function bi(t){return t.invert?t.invert():t.inverse(),t}function pn(t,e){return t.matrixWorld.decompose(Ko,e,Zo),e}function nt(t){return[Math.atan2(-t.z,t.x),Math.atan2(t.y,Math.sqrt(t.x*t.x+t.z*t.z))]}function ni(t){let e=Math.round(t/2/Math.PI);return t-2*Math.PI*e}function as(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}function gs(t,e){parseInt(he,10)>=152?t.colorSpace=e:t.encoding=ms[e]}function nn(t){return parseInt(he,10)>=152?t.colorSpace:Es[t.encoding]}function Ae(t){return Math.pow(t,2.2)}function fi(t,e){return e.set(t.elements[12],t.elements[13],t.elements[14])}function Bs(t,e){return t.decompose(Ns,e,Os),e}function st(t){return t.invert?t.invert():t.inverse(),t}function zs(t,e){let n=[t],r=t.parent;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(i=>{e(i)})}function ua(t,e,n){let r=e.elements;t.copy(e),n&&(t.elements[12]=r[0]*n.x+r[4]*n.y+r[8]*n.z+r[12],t.elements[13]=r[1]*n.x+r[5]*n.y+r[9]*n.z+r[13],t.elements[14]=r[2]*n.x+r[6]*n.y+r[10]*n.z+r[14])}function da(t){return t.invert?t.invert():t.getInverse(ca.copy(t)),t}function ma(t,e){let n=[],r=t;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(i=>{e(i)})}function gn(t,e){t.children.forEach(n=>{e(n)||gn(n,e)})}function ga(t){var e;let n=new Map;for(let r of t){let i=r;do{let o=((e=n.get(i))!=null?e:0)+1;if(o===t.size)return i;n.set(i,o),i=i.parent}while(i!==null)}return null}function va(t){let e=new Set;return t.traverse(n=>{if(!n.isMesh)return;let r=n;e.add(r)}),e}function xi(t,e,n){if(e.size===1){let s=e.values().next().value;if(s.weight===1)return t[s.index]}let r=new Float32Array(t[0].count*3),i=0;if(n)i=1;else for(let s of e)i+=s.weight;for(let s of e){let u=t[s.index],a=s.weight/i;for(let c=0;c<u.count;c++)r[c*3+0]+=u.getX(c)*a,r[c*3+1]+=u.getY(c)*a,r[c*3+2]+=u.getZ(c)*a}return new N(r,3)}function Ea(t){var e;let n=va(t.scene),r=new Map,i=(e=t.expressionManager)==null?void 0:e.expressionMap;if(i!=null)for(let[o,s]of Object.entries(i)){let u=new Set;for(let a of s.binds)if(a instanceof ot){if(a.weight!==0)for(let c of a.primitives){let h=r.get(c);h==null&&(h=new Map,r.set(c,h));let d=h.get(o);d==null&&(d=new Set,h.set(o,d)),d.add(a)}u.add(a)}for(let a of u)s.deleteBind(a)}for(let o of n){let s=r.get(o);if(s==null)continue;let u=o.geometry.morphAttributes;o.geometry.morphAttributes={};let a=o.geometry.clone();o.geometry=a;let c=a.morphTargetsRelative,h=u.position!=null,d=u.normal!=null,p={},f={},m=[];if(h||d){h&&(p.position=[]),d&&(p.normal=[]);let g=0;for(let[_,v]of s)h&&(p.position[g]=xi(u.position,v,c)),d&&(p.normal[g]=xi(u.normal,v,c)),i?.[_].addBind(new ot({index:g,weight:1,primitives:[o]})),f[_]=g,m.push(0),g++}a.morphAttributes=p,o.morphTargetDictionary=f,o.morphTargetInfluences=m}}function at(t,e,n){if(t.getComponent)return t.getComponent(e,n);{let r=t.array[e*t.itemSize+n];return t.normalized&&(r=O.denormalize(r,t.array)),r}}function Gi(t,e,n,r){t.setComponent?t.setComponent(e,n,r):(t.normalized&&(r=O.normalize(r,t.array)),t.array[e*t.itemSize+n]=r)}function Ra(t){var e;let n=Ma(t),r=new Set;for(let d of n)r.has(d.geometry)&&(d.geometry=ba(d.geometry)),r.add(d.geometry);let i=new Map;for(let d of r){let p=d.getAttribute("skinIndex"),f=(e=i.get(p))!=null?e:new Map;i.set(p,f);let m=d.getAttribute("skinWeight"),g=Aa(p,m);f.set(m,g)}let o=new Map;for(let d of n){let p=ya(d,i);o.set(d,p)}let s=[];for(let[d,p]of o){let f=!1;for(let m of s)if(Sa(p,m.boneInverseMap)){f=!0,m.meshes.add(d);for(let[_,v]of p)m.boneInverseMap.set(_,v);break}f||s.push({boneInverseMap:p,meshes:new Set([d])})}let u=new Map,a=new cn,c=new cn,h=new cn;for(let d of s){let{boneInverseMap:p,meshes:f}=d,m=Array.from(p.keys()),g=Array.from(p.values()),_=new se(m,g),v=c.getOrCreate(_);for(let E of f){let y=E.geometry.getAttribute("skinIndex"),T=a.getOrCreate(y),R=E.skeleton.bones,M=R.map(C=>h.getOrCreate(C)).join(","),A=`${T};${v};${M}`,b=u.get(A);b==null&&(b=y.clone(),wa(b,R,m),u.set(A,b)),E.geometry.setAttribute("skinIndex",b)}for(let E of f)E.bind(_,new V)}}function Ma(t){let e=new Set;return t.traverse(n=>{if(!n.isSkinnedMesh)return;let r=n;e.add(r)}),e}function Aa(t,e){let n=new Set;for(let r=0;r<t.count;r++)for(let i=0;i<t.itemSize;i++){let o=at(t,r,i);at(e,r,i)!==0&&n.add(o)}return n}function ya(t,e){let n=new Map,r=t.skeleton,i=t.geometry,o=i.getAttribute("skinIndex"),s=i.getAttribute("skinWeight"),u=e.get(o),a=u?.get(s);if(!a)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of a)n.set(r.bones[c],r.boneInverses[c]);return n}function Sa(t,e){for(let[n,r]of t.entries()){let i=e.get(n);if(i!=null&&!La(r,i))return!1}return!0}function wa(t,e,n){let r=new Map;for(let o of e)r.set(o,r.size);let i=new Map;for(let[o,s]of n.entries()){let u=r.get(s);i.set(u,o)}for(let o=0;o<t.count;o++)for(let s=0;s<t.itemSize;s++){let u=at(t,o,s),a=i.get(u);Gi(t,o,s,a)}t.needsUpdate=!0}function La(t,e,n){if(n=n||1e-4,t.elements.length!=e.elements.length)return!1;for(let r=0,i=t.elements.length;r<i;r++)if(Math.abs(t.elements[r]-e.elements[r])>n)return!1;return!0}function ba(t){var e,n,r,i;let o=new F;o.name=t.name,o.setIndex(t.index);for(let[s,u]of Object.entries(t.attributes))o.setAttribute(s,u);for(let[s,u]of Object.entries(t.morphAttributes)){let a=s;o.morphAttributes[a]=u.concat()}o.morphTargetsRelative=t.morphTargetsRelative,o.groups=[];for(let s of t.groups)o.addGroup(s.start,s.count,s.materialIndex);return o.boundingSphere=(n=(e=t.boundingSphere)==null?void 0:e.clone())!=null?n:null,o.boundingBox=(i=(r=t.boundingBox)==null?void 0:r.clone())!=null?i:null,o.drawRange.start=t.drawRange.start,o.drawRange.count=t.drawRange.count,o.userData=t.userData,o}function Ti(t){if(Object.values(t).forEach(e=>{e?.isTexture&&e.dispose()}),t.isShaderMaterial){let e=t.uniforms;e&&Object.values(e).forEach(n=>{let r=n.value;r?.isTexture&&r.dispose()})}t.dispose()}function Pa(t){let e=t.geometry;e&&e.dispose();let n=t.skeleton;n&&n.dispose();let r=t.material;r&&(Array.isArray(r)?r.forEach(i=>Ti(i)):r&&Ti(r))}function Ca(t){t.traverse(Pa)}function Ia(t,e){var n,r;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let i=(n=e?.experimentalSameBoneCounts)!=null?n:!1,o=[];t.traverse(a=>{a.type==="SkinnedMesh"&&o.push(a)});let s=new Map,u=0;for(let a of o){let h=a.geometry.getAttribute("skinIndex");if(s.has(h))continue;let d=new Map,p=new Map;for(let f=0;f<h.count;f++)for(let m=0;m<h.itemSize;m++){let g=at(h,f,m),_=d.get(g);_==null&&(_=d.size,d.set(g,_),p.set(_,g)),Gi(h,f,m,_)}h.needsUpdate=!0,s.set(h,p),u=Math.max(u,d.size)}for(let a of o){let h=a.geometry.getAttribute("skinIndex"),d=s.get(h),p=[],f=[],m=i?u:d.size;for(let _=0;_<m;_++){let v=(r=d.get(_))!=null?r:0;p.push(a.skeleton.bones[v]),f.push(a.skeleton.boneInverses[v])}let g=new se(p,f);a.bind(g,new V)}}function Ha(t){let e=new Map;t.traverse(n=>{var r,i,o,s;if(!n.isMesh)return;let u=n,a=u.geometry,c=a.index;if(c==null)return;let h=e.get(a);if(h!=null){u.geometry=h;return}let d=Object.values(a.attributes)[0].count,p=new Array(d),f=0,m=c.array;for(let T=0;T<m.length;T++){let R=m[T];p[R]||(p[R]=!0,f++)}if(f===d)return;let g=[],_=[],v=0;for(let T=0;T<p.length;T++)if(p[T]){let R=v++;g[T]=R,_[R]=T}let E=new F;E.name=a.name,E.morphTargetsRelative=a.morphTargetsRelative,a.groups.forEach(T=>{E.addGroup(T.start,T.count,T.materialIndex)}),E.boundingBox=(i=(r=a.boundingBox)==null?void 0:r.clone())!=null?i:null,E.boundingSphere=(s=(o=a.boundingSphere)==null?void 0:o.clone())!=null?s:null,E.setDrawRange(a.drawRange.start,a.drawRange.count),E.userData=a.userData,e.set(a,E);{let T=c.array,R=new T.constructor(T.length);for(let M=0;M<T.length;M++){let A=T[M],b=g[A];R[M]=b}E.setIndex(new N(R,1,!1))}Object.keys(a.attributes).forEach(T=>{let R=a.attributes[T];if(R.isInterleavedBufferAttribute)throw new Error("removeUnnecessaryVertices: InterleavedBufferAttribute is not supported");let M=R.array,{itemSize:A,normalized:b}=R,C=new M.constructor(_.length*A);_.forEach((P,B)=>{for(let U=0;U<A;U++)C[B*A+U]=M[P*A+U]}),E.setAttribute(T,new N(C,A,b))});let y=!0;for(let[T,R]of Object.entries(a.morphAttributes)){let M=T;E.morphAttributes[M]=[];for(let A=0;A<R.length;A++){let b=R[A];if(b.isInterleavedBufferAttribute)throw new Error("removeUnnecessaryVertices: InterleavedBufferAttribute is not supported");let C=b.array,{itemSize:P,normalized:B}=b,U=new C.constructor(_.length*P);_.forEach((W,ce)=>{for(let q=0;q<P;q++)U[ce*P+q]=C[W*P+q]}),y=y&&U.every(W=>W===0),E.morphAttributes[M][A]=new N(U,P,B)}}y&&(E.morphAttributes={}),u.geometry=E}),Array.from(e.keys()).forEach(n=>{n.dispose()})}function Na(t){var e;((e=t.meta)==null?void 0:e.metaVersion)==="0"&&(t.scene.rotation.y=Math.PI)}var $e,H,Dr,dn,kr,Oe,Ho,No,Mi,Gr,ot,Wr,yi,zr,Oo,wi,Bo,_n,jr,Uo,Do,Xr,qr,Fo,Qr,$t,Vo,fe,me,hn,Jt,ko,Go,Yr,Kr,Wo,zo,Zr,jo,$r,Xo,Je,Jr,Be,ei,ti,qo,Qo,Yo,Ko,Zo,ri,$o,Jo,es,ts,en,ii,ns,tn,Ii,rs,is,$,Me,X,rt,fn,oi,os,et,ss,ls,us,cs,ds,hs,si,ps,fs,ai,li,_e,ms,_s,xs,Ts,vs,ui,Es,Rs,Ms,Ni,As,ys,Oi,Ss,ws,Ls,bs,ci,Ps,Cs,di,J,hi,Is,Hs,pi,ue,rn,Ns,Os,xn,Us,Ds,Fs,Vs,ks,Gs,Ws,js,Xs,qs,Qs,Ys,Ks,Zs,$s,Js,Bi,ea,tt,Tn,on,ge,Ui,sn,mi,Di,ta,Fi,ee,na,ra,ia,oa,an,sa,aa,la,ln,ca,ha,un,ye,Ue,De,Fe,pa,fa,gi,_i,_a,xa,Vi,Ta,ki,cn,Le,Wi=ze(()=>{S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();S();$e=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),H=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),Dr=class extends K{constructor(t){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${t}`,this.expressionName=t,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(t){this._binds.push(t)}deleteBind(t){let e=this._binds.indexOf(t);e>=0&&this._binds.splice(e,1)}applyWeight(t){var e;let n=this.outputWeight;n*=(e=t?.multiplier)!=null?e:1,this.isBinary&&n<1&&(n=0),this._binds.forEach(r=>r.applyWeight(n))}clearAppliedWeight(){this._binds.forEach(t=>t.clearAppliedWeight())}};dn={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};kr=class Ri{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},n=new Set(Object.values(dn));return Object.entries(this._expressionMap).forEach(([r,i])=>{n.has(r)&&(e[r]=i)}),e}get customExpressionMap(){let e={},n=new Set(Object.values(dn));return Object.entries(this._expressionMap).forEach(([r,i])=>{n.has(r)||(e[r]=i)}),e}copy(e){return this._expressions.concat().forEach(r=>{this.unregisterExpression(r)}),e._expressions.forEach(r=>{this.registerExpression(r)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new Ri().copy(this)}getExpression(e){var n;return(n=this._expressionMap[e])!=null?n:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let n=this._expressions.indexOf(e);n===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(n,1),delete this._expressionMap[e.expressionName]}getValue(e){var n;let r=this.getExpression(e);return(n=r?.weight)!=null?n:null}setValue(e,n){let r=this.getExpression(e);r&&(r.weight=Ei(n))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let n=this.getExpression(e);return n?`${n.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(n=>{n.clearAppliedWeight()}),this._expressions.forEach(n=>{let r=1,i=n.expressionName;this.blinkExpressionNames.indexOf(i)!==-1&&(r*=e.blink),this.lookAtExpressionNames.indexOf(i)!==-1&&(r*=e.lookAt),this.mouthExpressionNames.indexOf(i)!==-1&&(r*=e.mouth),n.applyWeight({multiplier:r})})}_calculateWeightMultipliers(){let e=1,n=1,r=1;return this._expressions.forEach(i=>{e-=i.overrideBlinkAmount,n-=i.overrideLookAtAmount,r-=i.overrideMouthAmount}),e=Math.max(0,e),n=Math.max(0,n),r=Math.max(0,r),{blink:e,lookAt:n,mouth:r}}},Oe={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Ho={_Color:Oe.Color,_EmissionColor:Oe.EmissionColor,_ShadeColor:Oe.ShadeColor,_RimColor:Oe.RimColor,_OutlineColor:Oe.OutlineColor},No=new D,Mi=class Ai{constructor({material:e,type:n,targetValue:r,targetAlpha:i}){this.material=e,this.type=n,this.targetValue=r,this.targetAlpha=i??1;let o=this._initColorBindState(),s=this._initAlphaBindState();this._state={color:o,alpha:s}}applyWeight(e){let{color:n,alpha:r}=this._state;if(n!=null){let{propertyName:i,deltaValue:o}=n,s=this.material[i];s?.add(No.copy(o).multiplyScalar(e))}if(r!=null){let{propertyName:i,deltaValue:o}=r;this.material[i]!=null&&(this.material[i]+=o*e)}}clearAppliedWeight(){let{color:e,alpha:n}=this._state;if(e!=null){let{propertyName:r,initialValue:i}=e,o=this.material[r];o?.copy(i)}if(n!=null){let{propertyName:r,initialValue:i}=n;this.material[r]!=null&&(this.material[r]=i)}}_initColorBindState(){var e,n,r;let{material:i,type:o,targetValue:s}=this,u=this._getPropertyNameMap(),a=(n=(e=u?.[o])==null?void 0:e[0])!=null?n:null;if(a==null)return console.warn(`Tried to add a material color bind to the material ${(r=i.name)!=null?r:"(no name)"}, the type ${o} but the material or the type is not supported.`),null;let h=i[a].clone(),d=new D(s.r-h.r,s.g-h.g,s.b-h.b);return{propertyName:a,initialValue:h,deltaValue:d}}_initAlphaBindState(){var e,n,r;let{material:i,type:o,targetAlpha:s}=this,u=this._getPropertyNameMap(),a=(n=(e=u?.[o])==null?void 0:e[1])!=null?n:null;if(a==null&&s!==1)return console.warn(`Tried to add a material alpha bind to the material ${(r=i.name)!=null?r:"(no name)"}, the type ${o} but the material or the type does not support alpha.`),null;if(a==null)return null;let c=i[a],h=s-c;return{propertyName:a,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,n;return(n=(e=Object.entries(Ai._propertyNameMapMap).find(([r])=>this.material[r]===!0))==null?void 0:e[1])!=null?n:null}};Mi._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};Gr=Mi,ot=class{constructor({primitives:t,index:e,weight:n}){this.primitives=t,this.index=e,this.weight=n}applyWeight(t){this.primitives.forEach(e=>{var n;((n=e.morphTargetInfluences)==null?void 0:n[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*t)})}clearAppliedWeight(){this.primitives.forEach(t=>{var e;((e=t.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(t.morphTargetInfluences[this.index]=0)})}},Wr=new Z,yi=class Si{constructor({material:e,scale:n,offset:r}){var i,o;this.material=e,this.scale=n,this.offset=r;let s=(i=Object.entries(Si._propertyNamesMap).find(([u])=>e[u]===!0))==null?void 0:i[1];s==null?(console.warn(`Tried to add a texture transform bind to the material ${(o=e.name)!=null?o:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],s.forEach(u=>{var a;let c=(a=e[u])==null?void 0:a.clone();if(!c)return null;e[u]=c;let h=c.offset.clone(),d=c.repeat.clone(),p=r.clone().sub(h),f=n.clone().sub(d);this._properties.push({name:u,initialOffset:h,deltaOffset:p,initialScale:d,deltaScale:f})}))}applyWeight(e){this._properties.forEach(n=>{let r=this.material[n.name];r!==void 0&&(r.offset.add(Wr.copy(n.deltaOffset).multiplyScalar(e)),r.repeat.add(Wr.copy(n.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let n=this.material[e.name];n!==void 0&&(n.offset.copy(e.initialOffset),n.repeat.copy(e.initialScale))})}};yi._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};zr=yi,Oo=new Set(["1.0","1.0-beta"]),wi=class Li{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return H(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return H(this,null,function*(){let n=yield this._v1Import(e);if(n)return n;let r=yield this._v0Import(e);return r||null})}_v1Import(e){return H(this,null,function*(){var n,r;let i=this.parser.json;if(!(((n=i.extensionsUsed)==null?void 0:n.indexOf("VRMC_vrm"))!==-1))return null;let s=(r=i.extensions)==null?void 0:r.VRMC_vrm;if(!s)return null;let u=s.specVersion;if(!Oo.has(u))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${u}"`),null;let a=s.expressions;if(!a)return null;let c=new Set(Object.values(dn)),h=new Map;a.preset!=null&&Object.entries(a.preset).forEach(([p,f])=>{if(f!=null){if(!c.has(p)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${p}" detected. Ignoring the expression`);return}h.set(p,f)}}),a.custom!=null&&Object.entries(a.custom).forEach(([p,f])=>{if(c.has(p)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${p}". Ignoring the expression`);return}h.set(p,f)});let d=new kr;return yield Promise.all(Array.from(h.entries()).map(p=>H(this,[p],function*([f,m]){var g,_,v,E,y,T,R;let M=new Dr(f);if(e.scene.add(M),M.isBinary=(g=m.isBinary)!=null?g:!1,M.overrideBlink=(_=m.overrideBlink)!=null?_:"none",M.overrideLookAt=(v=m.overrideLookAt)!=null?v:"none",M.overrideMouth=(E=m.overrideMouth)!=null?E:"none",(y=m.morphTargetBinds)==null||y.forEach(A=>H(this,null,function*(){var b;if(A.node===void 0||A.index===void 0)return;let C=yield Fr(e,A.node),P=A.index;if(!C.every(B=>Array.isArray(B.morphTargetInfluences)&&P<B.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${m.name} attempts to index morph #${P} but not found.`);return}M.addBind(new ot({primitives:C,index:P,weight:(b=A.weight)!=null?b:1}))})),m.materialColorBinds||m.textureTransformBinds){let A=[];e.scene.traverse(b=>{let C=b.material;C&&(Array.isArray(C)?A.push(...C):A.push(C))}),(T=m.materialColorBinds)==null||T.forEach(b=>H(this,null,function*(){A.filter(P=>{var B;let U=(B=this.parser.associations.get(P))==null?void 0:B.materials;return b.material===U}).forEach(P=>{M.addBind(new Gr({material:P,type:b.type,targetValue:new D().fromArray(b.targetValue),targetAlpha:b.targetValue[3]}))})})),(R=m.textureTransformBinds)==null||R.forEach(b=>H(this,null,function*(){A.filter(P=>{var B;let U=(B=this.parser.associations.get(P))==null?void 0:B.materials;return b.material===U}).forEach(P=>{var B,U;M.addBind(new zr({material:P,offset:new Z().fromArray((B=b.offset)!=null?B:[0,0]),scale:new Z().fromArray((U=b.scale)!=null?U:[1,1])}))})}))}d.registerExpression(M)}))),d})}_v0Import(e){return H(this,null,function*(){var n;let r=this.parser.json,i=(n=r.extensions)==null?void 0:n.VRM;if(!i)return null;let o=i.blendShapeMaster;if(!o)return null;let s=new kr,u=o.blendShapeGroups;if(!u)return s;let a=new Set;return yield Promise.all(u.map(c=>H(this,null,function*(){var h;let d=c.presetName,p=d!=null&&Li.v0v1PresetNameMap[d]||null,f=p??c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(a.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${d} has duplicated entries. Ignoring the expression`);return}a.add(f);let m=new Dr(f);e.scene.add(m),m.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(_=>H(this,null,function*(){var v;if(_.mesh===void 0||_.index===void 0)return;let E=[];(v=r.nodes)==null||v.forEach((T,R)=>{T.mesh===_.mesh&&E.push(R)});let y=_.index;yield Promise.all(E.map(T=>H(this,null,function*(){var R;let M=yield Fr(e,T);if(!M.every(A=>Array.isArray(A.morphTargetInfluences)&&y<A.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${y}th morph but not found.`);return}m.addBind(new ot({primitives:M,index:y,weight:.01*((R=_.weight)!=null?R:100)}))})))}));let g=c.materialValues;g&&g.length!==0&&g.forEach(_=>{if(_.materialName===void 0||_.propertyName===void 0||_.targetValue===void 0)return;let v=[];e.scene.traverse(y=>{if(y.material){let T=y.material;Array.isArray(T)?v.push(...T.filter(R=>(R.name===_.materialName||R.name===_.materialName+" (Outline)")&&v.indexOf(R)===-1)):T.name===_.materialName&&v.indexOf(T)===-1&&v.push(T)}});let E=_.propertyName;v.forEach(y=>{if(E==="_MainTex_ST"){let R=new Z(_.targetValue[0],_.targetValue[1]),M=new Z(_.targetValue[2],_.targetValue[3]);M.y=1-M.y-R.y,m.addBind(new zr({material:y,scale:R,offset:M}));return}let T=Ho[E];if(T){m.addBind(new Gr({material:y,type:T,targetValue:new D().fromArray(_.targetValue),targetAlpha:_.targetValue[3]}));return}console.warn(E+" is not supported")})}),s.registerExpression(m)}))),s})}};wi.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};Bo=wi,_n=class Se{constructor(e,n){this._firstPersonOnlyLayer=Se.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Se.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=n}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(n=>({meshes:n.meshes.concat(),type:n.type})),this}clone(){return new Se(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Se.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:n=Se.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=n,this.meshAnnotations.forEach(r=>{r.meshes.forEach(i=>{r.type==="firstPersonOnly"?(i.layers.set(this._firstPersonOnlyLayer),i.traverse(o=>o.layers.set(this._firstPersonOnlyLayer))):r.type==="thirdPersonOnly"?(i.layers.set(this._thirdPersonOnlyLayer),i.traverse(o=>o.layers.set(this._thirdPersonOnlyLayer))):r.type==="auto"&&this._createHeadlessModel(i)})}),this._initializedLayers=!0)}_excludeTriangles(e,n,r,i){let o=0;if(n!=null&&n.length>0)for(let s=0;s<e.length;s+=3){let u=e[s],a=e[s+1],c=e[s+2],h=n[u],d=r[u];if(h[0]>0&&i.includes(d[0])||h[1]>0&&i.includes(d[1])||h[2]>0&&i.includes(d[2])||h[3]>0&&i.includes(d[3]))continue;let p=n[a],f=r[a];if(p[0]>0&&i.includes(f[0])||p[1]>0&&i.includes(f[1])||p[2]>0&&i.includes(f[2])||p[3]>0&&i.includes(f[3]))continue;let m=n[c],g=r[c];m[0]>0&&i.includes(g[0])||m[1]>0&&i.includes(g[1])||m[2]>0&&i.includes(g[2])||m[3]>0&&i.includes(g[3])||(e[o++]=u,e[o++]=a,e[o++]=c)}return o}_createErasedMesh(e,n){let r=new Qe(e.geometry.clone(),e.material);r.name=`${e.name}(erase)`,r.frustumCulled=e.frustumCulled,r.layers.set(this._firstPersonOnlyLayer);let i=r.geometry,o=i.getAttribute("skinIndex"),s=o instanceof ht?[]:o.array,u=[];for(let g=0;g<s.length;g+=4)u.push([s[g],s[g+1],s[g+2],s[g+3]]);let a=i.getAttribute("skinWeight"),c=a instanceof ht?[]:a.array,h=[];for(let g=0;g<c.length;g+=4)h.push([c[g],c[g+1],c[g+2],c[g+3]]);let d=i.getIndex();if(!d)throw new Error("The geometry doesn't have an index buffer");let p=Array.from(d.array),f=this._excludeTriangles(p,h,u,n),m=[];for(let g=0;g<f;g++)m[g]=p[g];return i.setIndex(m),e.onBeforeRender&&(r.onBeforeRender=e.onBeforeRender),r.bind(new se(e.skeleton.bones,e.skeleton.boneInverses),new V),r}_createHeadlessModelForSkinnedMesh(e,n){let r=[];if(n.skeleton.bones.forEach((o,s)=>{this._isEraseTarget(o)&&r.push(s)}),!r.length){n.layers.enable(this._thirdPersonOnlyLayer),n.layers.enable(this._firstPersonOnlyLayer);return}n.layers.set(this._thirdPersonOnlyLayer);let i=this._createErasedMesh(n,r);e.add(i)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(n=>n.layers.set(this._thirdPersonOnlyLayer));else{let n=new k;n.name=`_headless_${e.name}`,n.layers.set(this._firstPersonOnlyLayer),e.parent.add(n),e.children.filter(r=>r.type==="SkinnedMesh").forEach(r=>{let i=r;this._createHeadlessModelForSkinnedMesh(n,i)})}else if(e.type==="SkinnedMesh"){let n=e;this._createHeadlessModelForSkinnedMesh(e.parent,n)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(n=>n.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};_n.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;_n.DEFAULT_THIRDPERSON_ONLY_LAYER=10;jr=_n,Uo=new Set(["1.0","1.0-beta"]),Do=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(t){this.parser=t}afterRoot(t){return H(this,null,function*(){let e=t.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");t.userData.vrmFirstPerson=yield this._import(t,e)}})}_import(t,e){return H(this,null,function*(){if(e==null)return null;let n=yield this._v1Import(t,e);if(n)return n;let r=yield this._v0Import(t,e);return r||null})}_v1Import(t,e){return H(this,null,function*(){var n,r;let i=this.parser.json;if(!(((n=i.extensionsUsed)==null?void 0:n.indexOf("VRMC_vrm"))!==-1))return null;let s=(r=i.extensions)==null?void 0:r.VRMC_vrm;if(!s)return null;let u=s.specVersion;if(!Uo.has(u))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${u}"`),null;let a=s.firstPerson,c=[],h=yield Vr(t);return Array.from(h.entries()).forEach(([d,p])=>{var f,m;let g=(f=a?.meshAnnotations)==null?void 0:f.find(_=>_.node===d);c.push({meshes:p,type:(m=g?.type)!=null?m:"auto"})}),new jr(e,c)})}_v0Import(t,e){return H(this,null,function*(){var n;let r=this.parser.json,i=(n=r.extensions)==null?void 0:n.VRM;if(!i)return null;let o=i.firstPerson;if(!o)return null;let s=[],u=yield Vr(t);return Array.from(u.entries()).forEach(([a,c])=>{let h=r.nodes[a],d=o.meshAnnotations?o.meshAnnotations.find(p=>p.mesh===h.mesh):void 0;s.push({meshes:c,type:this._convertV0FlagToV1Type(d?.firstPersonFlag)})}),new jr(e,s)})}_convertV0FlagToV1Type(t){return t==="FirstPersonOnly"?"firstPersonOnly":t==="ThirdPersonOnly"?"thirdPersonOnly":t==="Both"?"both":"auto"}},Xr=new x,qr=new x,Fo=new L,Qr=class extends k{constructor(t){super(),this.vrmHumanoid=t,this._boneAxesMap=new Map,Object.values(t.humanBones).forEach(e=>{let n=new $n(1);n.matrixAutoUpdate=!1,n.material.depthTest=!1,n.material.depthWrite=!1,this.add(n),this._boneAxesMap.set(e,n)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(t=>{t.geometry.dispose(),t.material.dispose()})}updateMatrixWorld(t){Array.from(this._boneAxesMap.entries()).forEach(([e,n])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(Xr,Fo,qr);let r=Xr.set(.1,.1,.1).divide(qr);n.matrix.copy(e.node.matrixWorld).scale(r)}),super.updateMatrixWorld(t)}},$t=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"],Vo={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};fe=new x,me=new L,hn=class{constructor(t){this.humanBones=t,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let t={};return Object.keys(this.humanBones).forEach(e=>{let n=e,r=this.getBoneNode(n);r&&(fe.copy(r.position),me.copy(r.quaternion),t[n]={position:fe.toArray(),rotation:me.toArray()})}),t}getPose(){let t={};return Object.keys(this.humanBones).forEach(e=>{let n=e,r=this.getBoneNode(n);if(!r)return;fe.set(0,0,0),me.identity();let i=this.restPose[n];i?.position&&fe.fromArray(i.position).negate(),i?.rotation&&bi(me.fromArray(i.rotation)),fe.add(r.position),me.premultiply(r.quaternion),t[n]={position:fe.toArray(),rotation:me.toArray()}}),t}setPose(t){Object.entries(t).forEach(([e,n])=>{let r=e,i=this.getBoneNode(r);if(!i)return;let o=this.restPose[r];o&&(n?.position&&(i.position.fromArray(n.position),o.position&&i.position.add(fe.fromArray(o.position))),n?.rotation&&(i.quaternion.fromArray(n.rotation),o.rotation&&i.quaternion.multiply(me.fromArray(o.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([t,e])=>{let n=this.getBoneNode(t);n&&(e?.position&&n.position.fromArray(e.position),e?.rotation&&n.quaternion.fromArray(e.rotation))})}getBone(t){var e;return(e=this.humanBones[t])!=null?e:void 0}getBoneNode(t){var e,n;return(n=(e=this.humanBones[t])==null?void 0:e.node)!=null?n:null}},Jt=new x,ko=new L,Go=new x,Yr=class Pi extends hn{static _setupTransforms(e){let n=new K;n.name="VRMHumanoidRig";let r={},i={},o={},s={};$t.forEach(a=>{var c;let h=e.getBoneNode(a);if(h){let d=new x,p=new L;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(d,p,Jt),r[a]=d,i[a]=p,o[a]=h.quaternion.clone();let f=new L;(c=h.parent)==null||c.matrixWorld.decompose(Jt,f,Jt),s[a]=f}});let u={};return $t.forEach(a=>{var c;let h=e.getBoneNode(a);if(h){let d=r[a],p=a,f;for(;f==null&&(p=Vo[p],p!=null);)f=r[p];let m=new K;m.name="Normalized_"+h.name,(p?(c=u[p])==null?void 0:c.node:n).add(m),m.position.copy(d),f&&m.position.sub(f),u[a]={node:m}}}),{rigBones:u,root:n,parentWorldRotations:s,boneRotations:o}}constructor(e){let{rigBones:n,root:r,parentWorldRotations:i,boneRotations:o}=Pi._setupTransforms(e);super(n),this.original=e,this.root=r,this._parentWorldRotations=i,this._boneRotations=o}update(){$t.forEach(e=>{let n=this.original.getBoneNode(e);if(n!=null){let r=this.getBoneNode(e),i=this._parentWorldRotations[e],o=ko.copy(i).invert(),s=this._boneRotations[e];if(n.quaternion.copy(r.quaternion).multiply(i).premultiply(o).multiply(s),e==="hips"){let u=r.getWorldPosition(Go);n.parent.updateWorldMatrix(!0,!1);let a=n.parent.matrixWorld,c=u.applyMatrix4(a.invert());n.position.copy(c)}}})}},Kr=class Ci{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,n){var r;this.autoUpdateHumanBones=(r=n?.autoUpdateHumanBones)!=null?r:!0,this._rawHumanBones=new hn(e),this._normalizedHumanBones=new Yr(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new hn(e.humanBones),this._normalizedHumanBones=new Yr(this._rawHumanBones),this}clone(){return new Ci(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Wo={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},zo=new Set(["1.0","1.0-beta"]),Zr={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},jo=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(t,e){this.parser=t,this.helperRoot=e?.helperRoot,this.autoUpdateHumanBones=e?.autoUpdateHumanBones}afterRoot(t){return H(this,null,function*(){t.userData.vrmHumanoid=yield this._import(t)})}_import(t){return H(this,null,function*(){let e=yield this._v1Import(t);if(e)return e;let n=yield this._v0Import(t);return n||null})}_v1Import(t){return H(this,null,function*(){var e,n;let r=this.parser.json;if(!(((e=r.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(n=r.extensions)==null?void 0:n.VRMC_vrm;if(!o)return null;let s=o.specVersion;if(!zo.has(s))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${s}"`),null;let u=o.humanoid;if(!u)return null;let a=u.humanBones.leftThumbIntermediate!=null||u.humanBones.rightThumbIntermediate!=null,c={};u.humanBones!=null&&(yield Promise.all(Object.entries(u.humanBones).map(d=>H(this,[d],function*([p,f]){let m=p,g=f.node;if(a){let v=Zr[m];v!=null&&(m=v)}let _=yield this.parser.getDependency("node",g);if(_==null){console.warn(`A glTF node bound to the humanoid bone ${m} (index = ${g}) does not exist`);return}c[m]={node:_}}))));let h=new Kr(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(t.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let d=new Qr(h);this.helperRoot.add(d),d.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(t){return H(this,null,function*(){var e;let r=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!r)return null;let i=r.humanoid;if(!i)return null;let o={};i.humanBones!=null&&(yield Promise.all(i.humanBones.map(u=>H(this,null,function*(){let a=u.bone,c=u.node;if(a==null||c==null)return;let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${a} (index = ${c}) does not exist`);return}let d=Zr[a],p=d??a;if(o[p]!=null){console.warn(`Multiple bone entries for ${p} detected (index = ${c}), ignoring duplicated entries.`);return}o[p]={node:h}}))));let s=new Kr(this._ensureRequiredBonesExist(o),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(t.scene.add(s.normalizedHumanBonesRoot),this.helperRoot){let u=new Qr(s);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return s})}_ensureRequiredBonesExist(t){let e=Object.values(Wo).filter(n=>t[n]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return t}},$r=class extends F{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new N(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,t=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,t=!0),t&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let t=0;t<64;t++){let e=t/63*this._currentTheta;this._attrPos.setXYZ(t+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let t=0;t<63;t++)this._attrIndex.setXYZ(t*3,0,t+1,t+2);this._attrIndex.needsUpdate=!0}},Xo=class extends F{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new x,this._currentTail=new x,this._attrPos=new N(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,t=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),t=!0),t&&this._buildPosition()}_buildPosition(){for(let t=0;t<32;t++){let e=t/16*Math.PI;this._attrPos.setXYZ(t,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+t,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+t,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let t=0;t<32;t++){let e=(t+1)%32;this._attrIndex.setXY(t*2,t,e),this._attrIndex.setXY(64+t*2,32+t,32+e),this._attrIndex.setXY(128+t*2,64+t,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Je=new L,Jr=new L,Be=new x,ei=new x,ti=Math.sqrt(2)/2,qo=new L(0,0,-ti,ti),Qo=new x(0,1,0),Yo=class extends k{constructor(t){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=t;{let e=new $r;e.radius=.5;let n=new re({color:65280,transparent:!0,opacity:.5,side:Pe,depthTest:!1,depthWrite:!1});this._meshPitch=new Ie(e,n),this.add(this._meshPitch)}{let e=new $r;e.radius=.5;let n=new re({color:16711680,transparent:!0,opacity:.5,side:Pe,depthTest:!1,depthWrite:!1});this._meshYaw=new Ie(e,n),this.add(this._meshYaw)}{let e=new Xo;e.radius=.1;let n=new Y({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new oe(e,n),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(t){let e=O.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let n=O.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=n,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(Be),this.vrmLookAt.getLookAtWorldQuaternion(Je),Je.multiply(this.vrmLookAt.getFaceFrontQuaternion(Jr)),this._meshYaw.position.copy(Be),this._meshYaw.quaternion.copy(Je),this._meshPitch.position.copy(Be),this._meshPitch.quaternion.copy(Je),this._meshPitch.quaternion.multiply(Jr.setFromAxisAngle(Qo,e)),this._meshPitch.quaternion.multiply(qo);let{target:r,autoUpdate:i}=this.vrmLookAt;r!=null&&i&&(r.getWorldPosition(ei).sub(Be),this._lineTarget.geometry.tail.copy(ei),this._lineTarget.geometry.update(),this._lineTarget.position.copy(Be)),super.updateMatrixWorld(t)}},Ko=new x,Zo=new x;ri=new x(0,0,1),$o=new x,Jo=new x,es=new x,ts=new L,en=new L,ii=new L,ns=new L,tn=new Ce,Ii=class Hi{constructor(e,n){this.offsetFromHeadBone=new x,this.autoUpdate=!0,this.faceFront=new x(0,0,1),this.humanoid=e,this.applier=n,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new L)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new Ce)}getEuler(e){return e.set(O.DEG2RAD*this._pitch,O.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Hi(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let n=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(n.matrixWorld)}getLookAtWorldQuaternion(e){let n=this.humanoid.getRawBoneNode("head");return pn(n,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(ri)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[n,r]=nt(this.faceFront);return tn.set(0,.5*Math.PI+n,r,"YZX"),e.setFromEuler(tn).premultiply(ns.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(en),this.getFaceFrontQuaternion(ii),e.copy(ri).applyQuaternion(en).applyQuaternion(ii).applyEuler(this.getEuler(tn))}lookAt(e){let n=ts.copy(this._restHeadWorldQuaternion).multiply(bi(this.getLookAtWorldQuaternion(en))),r=this.getLookAtWorldPosition(Jo),i=es.copy(e).sub(r).applyQuaternion(n).normalize(),[o,s]=nt(this.faceFront),[u,a]=nt(i),c=ni(u-o),h=ni(s-a);this._yaw=O.RAD2DEG*c,this._pitch=O.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition($o)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Ii.EULER_ORDER="YXZ";rs=Ii,is=new x(0,0,1),$=new L,Me=new L,X=new Ce(0,0,0,"YXZ"),rt=class{constructor(t,e,n,r,i){this.humanoid=t,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i,this.faceFront=new x(0,0,1),this._restQuatLeftEye=new L,this._restQuatRightEye=new L,this._restLeftEyeParentWorldQuat=new L,this._restRightEyeParentWorldQuat=new L;let o=this.humanoid.getRawBoneNode("leftEye"),s=this.humanoid.getRawBoneNode("rightEye");o&&(this._restQuatLeftEye.copy(o.quaternion),pn(o.parent,this._restLeftEyeParentWorldQuat)),s&&(this._restQuatRightEye.copy(s.quaternion),pn(s.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(t,e){let n=this.humanoid.getRawBoneNode("leftEye"),r=this.humanoid.getRawBoneNode("rightEye"),i=this.humanoid.getNormalizedBoneNode("leftEye"),o=this.humanoid.getNormalizedBoneNode("rightEye");n&&(e<0?X.x=-O.DEG2RAD*this.rangeMapVerticalDown.map(-e):X.x=O.DEG2RAD*this.rangeMapVerticalUp.map(e),t<0?X.y=-O.DEG2RAD*this.rangeMapHorizontalInner.map(-t):X.y=O.DEG2RAD*this.rangeMapHorizontalOuter.map(t),$.setFromEuler(X),this._getWorldFaceFrontQuat(Me),i.quaternion.copy(Me).multiply($).multiply(Me.invert()),$.copy(this._restLeftEyeParentWorldQuat),n.quaternion.copy(i.quaternion).multiply($).premultiply($.invert()).multiply(this._restQuatLeftEye)),r&&(e<0?X.x=-O.DEG2RAD*this.rangeMapVerticalDown.map(-e):X.x=O.DEG2RAD*this.rangeMapVerticalUp.map(e),t<0?X.y=-O.DEG2RAD*this.rangeMapHorizontalOuter.map(-t):X.y=O.DEG2RAD*this.rangeMapHorizontalInner.map(t),$.setFromEuler(X),this._getWorldFaceFrontQuat(Me),o.quaternion.copy(Me).multiply($).multiply(Me.invert()),$.copy(this._restRightEyeParentWorldQuat),r.quaternion.copy(o.quaternion).multiply($).premultiply($.invert()).multiply(this._restQuatRightEye))}lookAt(t){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=O.RAD2DEG*t.y,n=O.RAD2DEG*t.x;this.applyYawPitch(e,n)}_getWorldFaceFrontQuat(t){if(this.faceFront.distanceToSquared(is)<.01)return t.identity();let[e,n]=nt(this.faceFront);return X.set(0,.5*Math.PI+e,n,"YZX"),t.setFromEuler(X)}};rt.type="bone";fn=class{constructor(t,e,n,r,i){this.expressions=t,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i}applyYawPitch(t,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),t<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-t))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(t)))}lookAt(t){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=O.RAD2DEG*t.y,n=O.RAD2DEG*t.x;this.applyYawPitch(e,n)}};fn.type="expression";oi=class{constructor(t,e){this.inputMaxValue=t,this.outputScale=e}map(t){return this.outputScale*Ei(t/this.inputMaxValue)}},os=new Set(["1.0","1.0-beta"]),et=.01,ss=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(t,e){this.parser=t,this.helperRoot=e?.helperRoot}afterRoot(t){return H(this,null,function*(){let e=t.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let n=t.userData.vrmExpressionManager;if(n!==null){if(n===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");t.userData.vrmLookAt=yield this._import(t,e,n)}})}_import(t,e,n){return H(this,null,function*(){if(e==null||n==null)return null;let r=yield this._v1Import(t,e,n);if(r)return r;let i=yield this._v0Import(t,e,n);return i||null})}_v1Import(t,e,n){return H(this,null,function*(){var r,i,o;let s=this.parser.json;if(!(((r=s.extensionsUsed)==null?void 0:r.indexOf("VRMC_vrm"))!==-1))return null;let a=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!a)return null;let c=a.specVersion;if(!os.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=a.lookAt;if(!h)return null;let d=h.type==="expression"?1:10,p=this._v1ImportRangeMap(h.rangeMapHorizontalInner,d),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,d),m=this._v1ImportRangeMap(h.rangeMapVerticalDown,d),g=this._v1ImportRangeMap(h.rangeMapVerticalUp,d),_;h.type==="expression"?_=new fn(n,p,f,m,g):_=new rt(e,p,f,m,g);let v=this._importLookAt(e,_);return v.offsetFromHeadBone.fromArray((o=h.offsetFromHeadBone)!=null?o:[0,.06,0]),v})}_v1ImportRangeMap(t,e){var n,r;let i=(n=t?.inputMaxValue)!=null?n:90,o=(r=t?.outputScale)!=null?r:e;return i<et&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),i=et),new oi(i,o)}_v0Import(t,e,n){return H(this,null,function*(){var r,i,o,s;let a=(r=this.parser.json.extensions)==null?void 0:r.VRM;if(!a)return null;let c=a.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,d=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),p=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),m=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),g;c.lookAtTypeName==="BlendShape"?g=new fn(n,d,p,f,m):g=new rt(e,d,p,f,m);let _=this._importLookAt(e,g);return c.firstPersonBoneOffset?_.offsetFromHeadBone.set((i=c.firstPersonBoneOffset.x)!=null?i:0,(o=c.firstPersonBoneOffset.y)!=null?o:.06,-((s=c.firstPersonBoneOffset.z)!=null?s:0)):_.offsetFromHeadBone.set(0,.06,0),_.faceFront.set(0,0,-1),g instanceof rt&&g.faceFront.set(0,0,-1),_})}_v0ImportDegreeMap(t,e){var n,r;let i=t?.curve;JSON.stringify(i)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let o=(n=t?.xRange)!=null?n:90,s=(r=t?.yRange)!=null?r:e;return o<et&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),o=et),new oi(o,s)}_importLookAt(t,e){let n=new rs(t,e);if(this.helperRoot){let r=new Yo(n);this.helperRoot.add(r),r.renderOrder=this.helperRoot.renderOrder}return n}};ls=new Set(["1.0","1.0-beta"]),us=class{get name(){return"VRMMetaLoaderPlugin"}constructor(t,e){var n,r,i;this.parser=t,this.needThumbnailImage=(n=e?.needThumbnailImage)!=null?n:!1,this.acceptLicenseUrls=(r=e?.acceptLicenseUrls)!=null?r:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(i=e?.acceptV0Meta)!=null?i:!0}afterRoot(t){return H(this,null,function*(){t.userData.vrmMeta=yield this._import(t)})}_import(t){return H(this,null,function*(){let e=yield this._v1Import(t);if(e!=null)return e;let n=yield this._v0Import(t);return n??null})}_v1Import(t){return H(this,null,function*(){var e,n,r;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let s=(n=i.extensions)==null?void 0:n.VRMC_vrm;if(s==null)return null;let u=s.specVersion;if(!ls.has(u))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${u}"`),null;let a=s.meta;if(!a)return null;let c=a.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let d;return this.needThumbnailImage&&a.thumbnailImage!=null&&(d=(r=yield this._extractGLTFImage(a.thumbnailImage))!=null?r:void 0),{metaVersion:"1",name:a.name,version:a.version,authors:a.authors,copyrightInformation:a.copyrightInformation,contactInformation:a.contactInformation,references:a.references,thirdPartyLicenses:a.thirdPartyLicenses,thumbnailImage:d,licenseUrl:a.licenseUrl,avatarPermission:a.avatarPermission,allowExcessivelyViolentUsage:a.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:a.allowExcessivelySexualUsage,commercialUsage:a.commercialUsage,allowPoliticalOrReligiousUsage:a.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:a.allowAntisocialOrHateUsage,creditNotation:a.creditNotation,allowRedistribution:a.allowRedistribution,modification:a.modification,otherLicenseUrl:a.otherLicenseUrl}})}_v0Import(t){return H(this,null,function*(){var e;let r=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!r)return null;let i=r.meta;if(!i)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let o;return this.needThumbnailImage&&i.texture!=null&&i.texture!==-1&&(o=yield this.parser.getDependency("texture",i.texture)),{metaVersion:"0",allowedUserName:i.allowedUserName,author:i.author,commercialUssageName:i.commercialUssageName,contactInformation:i.contactInformation,licenseName:i.licenseName,otherLicenseUrl:i.otherLicenseUrl,otherPermissionUrl:i.otherPermissionUrl,reference:i.reference,sexualUssageName:i.sexualUssageName,texture:o??void 0,title:i.title,version:i.version,violentUssageName:i.violentUssageName}})}_extractGLTFImage(t){return H(this,null,function*(){var e;let r=(e=this.parser.json.images)==null?void 0:e[t];if(r==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${t}] of glTF as a thumbnail but the image doesn't exist`),null;let i=r.uri;if(r.bufferView!=null){let s=yield this.parser.getDependency("bufferView",r.bufferView),u=new Blob([s],{type:r.mimeType});i=URL.createObjectURL(u)}return i==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${t}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new ar().loadAsync(as(i,this.parser.options.path)).catch(s=>(console.error(s),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},cs=class{constructor(t){this.scene=t.scene,this.meta=t.meta,this.humanoid=t.humanoid,this.expressionManager=t.expressionManager,this.firstPerson=t.firstPerson,this.lookAt=t.lookAt}update(t){this.humanoid.update(),this.lookAt&&this.lookAt.update(t),this.expressionManager&&this.expressionManager.update()}},ds=class extends cs{constructor(t){super(t),this.materials=t.materials,this.springBoneManager=t.springBoneManager,this.nodeConstraintManager=t.nodeConstraintManager}update(t){super.update(t),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(t),this.materials&&this.materials.forEach(e=>{e.update&&e.update(t)})}},hs=Object.defineProperty,si=Object.getOwnPropertySymbols,ps=Object.prototype.hasOwnProperty,fs=Object.prototype.propertyIsEnumerable,ai=(t,e,n)=>e in t?hs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,li=(t,e)=>{for(var n in e||(e={}))ps.call(e,n)&&ai(t,n,e[n]);if(si)for(var n of si(e))fs.call(e,n)&&ai(t,n,e[n]);return t},_e=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),ms={"":3e3,srgb:3001};_s=class{get pending(){return Promise.all(this._pendings)}constructor(t,e){this._parser=t,this._materialParams=e,this._pendings=[]}assignPrimitive(t,e){e!=null&&(this._materialParams[t]=e)}assignColor(t,e,n){if(e!=null){let r=new D().fromArray(e);n&&r.convertSRGBToLinear(),this._materialParams[t]=r}}assignTexture(t,e,n){return _e(this,null,function*(){let r=_e(this,null,function*(){e!=null&&(yield this._parser.assignTexture(this._materialParams,t,e),n&&gs(this._materialParams[t],"srgb"))});return this._pendings.push(r),r})}assignTextureByIndex(t,e,n){return _e(this,null,function*(){return this.assignTexture(t,e!=null?{index:e}:void 0,n)})}},xs=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,Ts=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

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

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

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

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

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

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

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

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, 1.0 );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,vs={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},ui={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},Es={3e3:"",3001:"srgb"};Rs=class extends Ar{constructor(t={}){var e;super({vertexShader:xs,fragmentShader:Ts}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=wr,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=vs.None,this._outlineWidthMode=ui.None,this._isOutline=!1,t.transparentWithZWrite&&(t.depthWrite=!0),delete t.transparentWithZWrite,t.fog=!0,t.lights=!0,t.clipping=!0,this.uniforms=Pr.merge([Ee.common,Ee.normalmap,Ee.emissivemap,Ee.fog,Ee.lights,{litFactor:{value:new D(1,1,1)},mapUvTransform:{value:new z},colorAlpha:{value:1},normalMapUvTransform:{value:new z},shadeColorFactor:{value:new D(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new z},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new z},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new D(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new z},parametricRimColorFactor:{value:new D(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new z},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new D(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new z},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new z},outlineWidthFactor:{value:0},outlineColorFactor:{value:new D(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new z},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=t.uniforms)!=null?e:{}]),this.setValues(t),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([n,r])=>`${n}:${r}`),this.matcapTexture?`matcapTextureColorSpace:${nn(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${nn(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${nn(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=n=>{let r=parseInt(he,10),i=Object.entries(li(li({},this._generateDefines()),this.defines)).filter(([o,s])=>!!s).map(([o,s])=>`#define ${o} ${s}`).join(`
`)+`
`;n.vertexShader=i+n.vertexShader,n.fragmentShader=i+n.fragmentShader,r<154&&(n.fragmentShader=n.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(t){this.uniforms.litFactor.value=t}get map(){return this.uniforms.map.value}set map(t){this.uniforms.map.value=t}get normalMap(){return this.uniforms.normalMap.value}set normalMap(t){this.uniforms.normalMap.value=t}get normalScale(){return this.uniforms.normalScale.value}set normalScale(t){this.uniforms.normalScale.value=t}get emissive(){return this.uniforms.emissive.value}set emissive(t){this.uniforms.emissive.value=t}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(t){this.uniforms.emissiveIntensity.value=t}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(t){this.uniforms.emissiveMap.value=t}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(t){this.uniforms.shadeColorFactor.value=t}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(t){this.uniforms.shadeMultiplyTexture.value=t}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(t){this.uniforms.shadingShiftFactor.value=t}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(t){this.uniforms.shadingShiftTexture.value=t}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(t){this.uniforms.shadingShiftTextureScale.value=t}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(t){this.uniforms.shadingToonyFactor.value=t}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(t){this.uniforms.giEqualizationFactor.value=t}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(t){this.uniforms.matcapFactor.value=t}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(t){this.uniforms.matcapTexture.value=t}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(t){this.uniforms.parametricRimColorFactor.value=t}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(t){this.uniforms.rimMultiplyTexture.value=t}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(t){this.uniforms.rimLightingMixFactor.value=t}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(t){this.uniforms.parametricRimFresnelPowerFactor.value=t}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(t){this.uniforms.parametricRimLiftFactor.value=t}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(t){this.uniforms.outlineWidthMultiplyTexture.value=t}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(t){this.uniforms.outlineWidthFactor.value=t}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(t){this.uniforms.outlineColorFactor.value=t}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(t){this.uniforms.outlineLightingMixFactor.value=t}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(t){this.uniforms.uvAnimationMaskTexture.value=t}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(t){this.uniforms.uvAnimationScrollXOffset.value=t}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(t){this.uniforms.uvAnimationScrollYOffset.value=t}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(t){this.uniforms.uvAnimationRotationPhase.value=t}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(t){this._ignoreVertexColor=t,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(t){this._v0CompatShade=t,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(t){this._debugMode=t,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(t){this._outlineWidthMode=t,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(t){this._isOutline=t,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(t){this._uploadUniformsWorkaround(),this._updateUVAnimation(t)}copy(t){return super.copy(t),this.map=t.map,this.normalMap=t.normalMap,this.emissiveMap=t.emissiveMap,this.shadeMultiplyTexture=t.shadeMultiplyTexture,this.shadingShiftTexture=t.shadingShiftTexture,this.matcapTexture=t.matcapTexture,this.rimMultiplyTexture=t.rimMultiplyTexture,this.outlineWidthMultiplyTexture=t.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=t.uvAnimationMaskTexture,this.normalMapType=t.normalMapType,this.uvAnimationScrollXSpeedFactor=t.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=t.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=t.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=t.ignoreVertexColor,this.v0CompatShade=t.v0CompatShade,this.debugMode=t.debugMode,this.outlineWidthMode=t.outlineWidthMode,this.isOutline=t.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(t){this.uniforms.uvAnimationScrollXOffset.value+=t*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=t*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=t*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let t=parseInt(he,10),e=this.outlineWidthMultiplyTexture!==null,n=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:t,OUTLINE:this._isOutline,MTOON_USE_UV:e||n,MTOON_UVS_VERTEX_ONLY:e&&!n,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===ui.ScreenCoordinates}}_updateTextureMatrix(t,e){t.value&&(t.value.matrixAutoUpdate&&t.value.updateMatrix(),e.value.copy(t.value.matrix))}},Ms=new Set(["1.0","1.0-beta"]),Ni=class it{get name(){return it.EXTENSION_NAME}constructor(e,n={}){var r,i,o,s;this.parser=e,this.materialType=(r=n.materialType)!=null?r:Rs,this.renderOrderOffset=(i=n.renderOrderOffset)!=null?i:0,this.v0CompatShade=(o=n.v0CompatShade)!=null?o:!1,this.debugMode=(s=n.debugMode)!=null?s:"none",this._mToonMaterialSet=new Set}beforeRoot(){return _e(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return _e(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,n){let r=this._getMToonExtension(e);return r?this._extendMaterialParams(r,n):null}loadMesh(e){return _e(this,null,function*(){var n;let r=this.parser,o=(n=r.json.meshes)==null?void 0:n[e];if(o==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let s=o.primitives,u=yield r.loadMesh(e);if(s.length===1){let a=u,c=s[0].material;c!=null&&this._setupPrimitive(a,c)}else{let a=u;for(let c=0;c<s.length;c++){let h=a.children[c],d=s[c].material;d!=null&&this._setupPrimitive(h,d)}}return u})}_removeUnlitExtensionIfMToonExists(){let r=this.parser.json.materials;r?.map((i,o)=>{var s;this._getMToonExtension(o)&&((s=i.extensions)!=null&&s.KHR_materials_unlit)&&delete i.extensions.KHR_materials_unlit})}_getMToonExtension(e){var n,r;let s=(n=this.parser.json.materials)==null?void 0:n[e];if(s==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let u=(r=s.extensions)==null?void 0:r[it.EXTENSION_NAME];if(u==null)return;let a=u.specVersion;if(!Ms.has(a)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${it.EXTENSION_NAME} specVersion "${a}"`);return}return u}_extendMaterialParams(e,n){return _e(this,null,function*(){var r;delete n.metalness,delete n.roughness;let i=new _s(this.parser,n);i.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),i.assignColor("shadeColorFactor",e.shadeColorFactor),i.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),i.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),i.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),i.assignPrimitive("shadingShiftTextureScale",(r=e.shadingShiftTexture)==null?void 0:r.scale),i.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),i.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),i.assignColor("matcapFactor",e.matcapFactor),i.assignTexture("matcapTexture",e.matcapTexture,!0),i.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),i.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),i.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),i.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),i.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),i.assignPrimitive("outlineWidthMode",e.outlineWidthMode),i.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),i.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),i.assignColor("outlineColorFactor",e.outlineColorFactor),i.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),i.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),i.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),i.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),i.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),i.assignPrimitive("v0CompatShade",this.v0CompatShade),i.assignPrimitive("debugMode",this.debugMode),yield i.pending})}_setupPrimitive(e,n){let r=this._getMToonExtension(n);if(r){let i=this._parseRenderOrder(r);e.renderOrder=i+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let n=e.material;if(!(n instanceof Te)||!this._shouldGenerateOutline(n))return;e.material=[n];let r=n.clone();r.name+=" (Outline)",r.isOutline=!0,r.side=Jn,e.material.push(r);let i=e.geometry,o=i.index?i.index.count:i.attributes.position.count/3;i.addGroup(0,o,0),i.addGroup(0,o,1)}_addToMaterialSet(e){let n=e.material,r=new Set;Array.isArray(n)?n.forEach(i=>r.add(i)):r.add(n);for(let i of r)this._mToonMaterialSet.add(i)}_parseRenderOrder(e){var n;return(e.transparentWithZWrite?0:19)+((n=e.renderQueueOffsetNumber)!=null?n:0)}};Ni.EXTENSION_NAME="VRMC_materials_mtoon";As=Ni,ys=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),Oi=class mn{get name(){return mn.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,n){return ys(this,null,function*(){let r=this._getHDREmissiveMultiplierExtension(e);if(r==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let i=r.emissiveMultiplier;n.emissiveIntensity=i})}_getHDREmissiveMultiplierExtension(e){var n,r;let s=(n=this.parser.json.materials)==null?void 0:n[e];if(s==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let u=(r=s.extensions)==null?void 0:r[mn.EXTENSION_NAME];if(u!=null)return u}};Oi.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";Ss=Oi,ws=Object.defineProperty,Ls=Object.defineProperties,bs=Object.getOwnPropertyDescriptors,ci=Object.getOwnPropertySymbols,Ps=Object.prototype.hasOwnProperty,Cs=Object.prototype.propertyIsEnumerable,di=(t,e,n)=>e in t?ws(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,J=(t,e)=>{for(var n in e||(e={}))Ps.call(e,n)&&di(t,n,e[n]);if(ci)for(var n of ci(e))Cs.call(e,n)&&di(t,n,e[n]);return t},hi=(t,e)=>Ls(t,bs(e)),Is=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())});Hs=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(t){var e;this.parser=t,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let n=this.parser.json;n.extensionsUsed=(e=n.extensionsUsed)!=null?e:[],n.extensionsUsed.indexOf("KHR_texture_transform")===-1&&n.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return Is(this,null,function*(){var t;let e=this.parser.json,n=(t=e.extensions)==null?void 0:t.VRM,r=n?.materialProperties;r&&(this._populateRenderQueueMap(r),r.forEach((i,o)=>{var s,u;let a=(s=e.materials)==null?void 0:s[o];if(a==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${o}] of glTF but the material doesn't exist`);return}if(i.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(i,a);e.materials[o]=c}else if((u=i.shader)!=null&&u.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(i,a);e.materials[o]=c}else i.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${i.shader}`)}))})}_parseV0MToonProperties(t,e){var n,r,i,o,s,u,a,c,h,d,p,f,m,g,_,v,E,y,T,R,M,A,b,C,P,B,U,W,ce,q,te,Q,xe,be,G,vn,En,Rn,Mn,An,yn,Sn,wn,Ln,bn,Pn,Cn,In,Hn,Nn,On,Bn,Un,Dn,Fn;let Vn=(r=(n=t.keywordMap)==null?void 0:n._ALPHABLEND_ON)!=null?r:!1,zi=((i=t.floatProperties)==null?void 0:i._ZWrite)===1&&Vn,ji=this._v0ParseRenderQueue(t),kn=(s=(o=t.keywordMap)==null?void 0:o._ALPHATEST_ON)!=null?s:!1,Xi=Vn?"BLEND":kn?"MASK":"OPAQUE",qi=kn?(a=(u=t.floatProperties)==null?void 0:u._Cutoff)!=null?a:.5:void 0,Qi=((h=(c=t.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,de=this._portTextureTransform(t),Yi=((p=(d=t.vectorProperties)==null?void 0:d._Color)!=null?p:[1,1,1,1]).map((Kn,vo)=>vo===3?Kn:Ae(Kn)),Gn=(f=t.textureProperties)==null?void 0:f._MainTex,Ki=Gn!=null?{index:Gn,extensions:J({},de)}:void 0,Zi=(g=(m=t.floatProperties)==null?void 0:m._BumpScale)!=null?g:1,Wn=(_=t.textureProperties)==null?void 0:_._BumpMap,$i=Wn!=null?{index:Wn,scale:Zi,extensions:J({},de)}:void 0,Ji=((E=(v=t.vectorProperties)==null?void 0:v._EmissionColor)!=null?E:[0,0,0,1]).map(Ae),zn=(y=t.textureProperties)==null?void 0:y._EmissionMap,eo=zn!=null?{index:zn,extensions:J({},de)}:void 0,to=((R=(T=t.vectorProperties)==null?void 0:T._ShadeColor)!=null?R:[.97,.81,.86,1]).map(Ae),jn=(M=t.textureProperties)==null?void 0:M._ShadeTexture,no=jn!=null?{index:jn,extensions:J({},de)}:void 0,ke=(b=(A=t.floatProperties)==null?void 0:A._ShadeShift)!=null?b:0,Ge=(P=(C=t.floatProperties)==null?void 0:C._ShadeToony)!=null?P:.9;Ge=O.lerp(Ge,1,.5+.5*ke),ke=-ke-(1-Ge);let Xn=(U=(B=t.floatProperties)==null?void 0:B._IndirectLightIntensity)!=null?U:.1,ro=Xn?1-Xn:void 0,lt=(W=t.textureProperties)==null?void 0:W._SphereAdd,io=lt!=null?[1,1,1]:void 0,oo=lt!=null?{index:lt}:void 0,so=(q=(ce=t.floatProperties)==null?void 0:ce._RimLightingMix)!=null?q:0,qn=(te=t.textureProperties)==null?void 0:te._RimTexture,ao=qn!=null?{index:qn,extensions:J({},de)}:void 0,lo=((xe=(Q=t.vectorProperties)==null?void 0:Q._RimColor)!=null?xe:[0,0,0,1]).map(Ae),uo=(G=(be=t.floatProperties)==null?void 0:be._RimFresnelPower)!=null?G:1,co=(En=(vn=t.floatProperties)==null?void 0:vn._RimLift)!=null?En:0,ho=["none","worldCoordinates","screenCoordinates"][(Mn=(Rn=t.floatProperties)==null?void 0:Rn._OutlineWidthMode)!=null?Mn:0],ut=(yn=(An=t.floatProperties)==null?void 0:An._OutlineWidth)!=null?yn:0;ut=.01*ut;let Qn=(Sn=t.textureProperties)==null?void 0:Sn._OutlineWidthTexture,po=Qn!=null?{index:Qn,extensions:J({},de)}:void 0,fo=((Ln=(wn=t.vectorProperties)==null?void 0:wn._OutlineColor)!=null?Ln:[0,0,0]).map(Ae),mo=((Pn=(bn=t.floatProperties)==null?void 0:bn._OutlineColorMode)!=null?Pn:0)===1?(In=(Cn=t.floatProperties)==null?void 0:Cn._OutlineLightingMix)!=null?In:1:0,Yn=(Hn=t.textureProperties)==null?void 0:Hn._UvAnimMaskTexture,go=Yn!=null?{index:Yn,extensions:J({},de)}:void 0,_o=(On=(Nn=t.floatProperties)==null?void 0:Nn._UvAnimScrollX)!=null?On:0,We=(Un=(Bn=t.floatProperties)==null?void 0:Bn._UvAnimScrollY)!=null?Un:0;We!=null&&(We=-We);let xo=(Fn=(Dn=t.floatProperties)==null?void 0:Dn._UvAnimRotation)!=null?Fn:0,To={specVersion:"1.0",transparentWithZWrite:zi,renderQueueOffsetNumber:ji,shadeColorFactor:to,shadeMultiplyTexture:no,shadingShiftFactor:ke,shadingToonyFactor:Ge,giEqualizationFactor:ro,matcapFactor:io,matcapTexture:oo,rimLightingMixFactor:so,rimMultiplyTexture:ao,parametricRimColorFactor:lo,parametricRimFresnelPowerFactor:uo,parametricRimLiftFactor:co,outlineWidthMode:ho,outlineWidthFactor:ut,outlineWidthMultiplyTexture:po,outlineColorFactor:fo,outlineLightingMixFactor:mo,uvAnimationMaskTexture:go,uvAnimationScrollXSpeedFactor:_o,uvAnimationScrollYSpeedFactor:We,uvAnimationRotationSpeedFactor:xo};return hi(J({},e),{pbrMetallicRoughness:{baseColorFactor:Yi,baseColorTexture:Ki},normalTexture:$i,emissiveTexture:eo,emissiveFactor:Ji,alphaMode:Xi,alphaCutoff:qi,doubleSided:Qi,extensions:{VRMC_materials_mtoon:To}})}_parseV0UnlitProperties(t,e){var n,r,i,o,s;let u=t.shader==="VRM/UnlitTransparentZWrite",a=t.shader==="VRM/UnlitTransparent"||u,c=this._v0ParseRenderQueue(t),h=t.shader==="VRM/UnlitCutout",d=a?"BLEND":h?"MASK":"OPAQUE",p=h?(r=(n=t.floatProperties)==null?void 0:n._Cutoff)!=null?r:.5:void 0,f=this._portTextureTransform(t),m=((o=(i=t.vectorProperties)==null?void 0:i._Color)!=null?o:[1,1,1,1]).map(Ae),g=(s=t.textureProperties)==null?void 0:s._MainTex,_=g!=null?{index:g,extensions:J({},f)}:void 0,v={specVersion:"1.0",transparentWithZWrite:u,renderQueueOffsetNumber:c,shadeColorFactor:m,shadeMultiplyTexture:_};return hi(J({},e),{pbrMetallicRoughness:{baseColorFactor:m,baseColorTexture:_},alphaMode:d,alphaCutoff:p,extensions:{VRMC_materials_mtoon:v}})}_portTextureTransform(t){var e,n,r,i,o;let s=(e=t.vectorProperties)==null?void 0:e._MainTex;if(s==null)return{};let u=[(n=s?.[0])!=null?n:0,(r=s?.[1])!=null?r:0],a=[(i=s?.[2])!=null?i:1,(o=s?.[3])!=null?o:1];return u[1]=1-a[1]-u[1],{KHR_texture_transform:{offset:u,scale:a}}}_v0ParseRenderQueue(t){var e,n;let r=t.shader==="VRM/UnlitTransparentZWrite",i=((e=t.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||t.shader==="VRM/UnlitTransparent"||r,o=((n=t.floatProperties)==null?void 0:n._ZWrite)===1||r,s=0;if(i){let u=t.renderQueue;u!=null&&(o?s=this._renderQueueMapTransparentZWrite.get(u):s=this._renderQueueMapTransparent.get(u))}return s}_populateRenderQueueMap(t){let e=new Set,n=new Set;t.forEach(r=>{var i,o;let s=r.shader==="VRM/UnlitTransparentZWrite",u=((i=r.keywordMap)==null?void 0:i._ALPHABLEND_ON)!=null||r.shader==="VRM/UnlitTransparent"||s,a=((o=r.floatProperties)==null?void 0:o._ZWrite)===1||s;if(u){let c=r.renderQueue;c!=null&&(a?n.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),n.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${n.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((r,i)=>{let o=Math.min(Math.max(i-e.size+1,-9),0);this._renderQueueMapTransparent.set(r,o)}),Array.from(n).sort().forEach((r,i)=>{let o=Math.min(Math.max(i,0),9);this._renderQueueMapTransparentZWrite.set(r,o)})}},pi=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),ue=new x,rn=class extends k{constructor(t){super(),this._attrPosition=new N(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(ir);let e=new F;e.setAttribute("position",this._attrPosition);let n=new Y({color:16711935,depthTest:!1,depthWrite:!1});this._line=new je(e,n),this.add(this._line),this.constraint=t}updateMatrixWorld(t){ue.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,ue.x,ue.y,ue.z),this.constraint.source&&ue.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,ue.x,ue.y,ue.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(t)}};Ns=new x,Os=new x;xn=class{constructor(t,e){this.destination=t,this.source=e,this.weight=1}},Us=new x,Ds=new x,Fs=new x,Vs=new L,ks=new L,Gs=new L,Ws=class extends xn{get aimAxis(){return this._aimAxis}set aimAxis(t){this._aimAxis=t,this._v3AimAxis.set(t==="PositiveX"?1:t==="NegativeX"?-1:0,t==="PositiveY"?1:t==="NegativeY"?-1:0,t==="PositiveZ"?1:t==="NegativeZ"?-1:0)}get dependencies(){let t=new Set([this.source]);return this.destination.parent&&t.add(this.destination.parent),t}constructor(t,e){super(t,e),this._aimAxis="PositiveX",this._v3AimAxis=new x(1,0,0),this._dstRestQuat=new L}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let t=Vs.identity(),e=ks.identity();this.destination.parent&&(Bs(this.destination.parent.matrixWorld,t),st(e.copy(t)));let n=Us.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(t),r=fi(this.source.matrixWorld,Ds).sub(fi(this.destination.matrixWorld,Fs)).normalize(),i=Gs.setFromUnitVectors(n,r).premultiply(e).multiply(t).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}};js=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(t){this._constraints.add(t);let e=this._objectConstraintsMap.get(t.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(t.destination,e)),e.add(t)}deleteConstraint(t){this._constraints.delete(t),this._objectConstraintsMap.get(t.destination).delete(t)}setInitState(){let t=new Set,e=new Set;for(let n of this._constraints)this._processConstraint(n,t,e,r=>r.setInitState())}update(){let t=new Set,e=new Set;for(let n of this._constraints)this._processConstraint(n,t,e,r=>r.update())}_processConstraint(t,e,n,r){if(n.has(t))return;if(e.has(t))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(t);let i=t.dependencies;for(let o of i)zs(o,s=>{let u=this._objectConstraintsMap.get(s);if(u)for(let a of u)this._processConstraint(a,e,n,r)});r(t),n.add(t)}},Xs=new L,qs=new L,Qs=class extends xn{get dependencies(){return new Set([this.source])}constructor(t,e){super(t,e),this._dstRestQuat=new L,this._invSrcRestQuat=new L}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),st(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let t=Xs.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=qs.copy(this._dstRestQuat).multiply(t);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},Ys=new x,Ks=new L,Zs=new L,$s=class extends xn{get rollAxis(){return this._rollAxis}set rollAxis(t){this._rollAxis=t,this._v3RollAxis.set(t==="X"?1:0,t==="Y"?1:0,t==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(t,e){super(t,e),this._rollAxis="X",this._v3RollAxis=new x(1,0,0),this._dstRestQuat=new L,this._invDstRestQuat=new L,this._invSrcRestQuatMulDstRestQuat=new L}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),st(this._invDstRestQuat.copy(this._dstRestQuat)),st(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let t=Ks.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=Ys.copy(this._v3RollAxis).applyQuaternion(t),r=Zs.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(t);this.destination.quaternion.copy(this._dstRestQuat).slerp(r,this.weight)}},Js=new Set(["1.0","1.0-beta"]),Bi=class Ve{get name(){return Ve.EXTENSION_NAME}constructor(e,n){this.parser=e,this.helperRoot=n?.helperRoot}afterRoot(e){return pi(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return pi(this,null,function*(){var n;let r=this.parser.json;if(!(((n=r.extensionsUsed)==null?void 0:n.indexOf(Ve.EXTENSION_NAME))!==-1))return null;let o=new js,s=yield this.parser.getDependencies("node");return s.forEach((u,a)=>{var c;let h=r.nodes[a],d=(c=h?.extensions)==null?void 0:c[Ve.EXTENSION_NAME];if(d==null)return;let p=d.specVersion;if(!Js.has(p)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Ve.EXTENSION_NAME} specVersion "${p}"`);return}let f=d.constraint;if(f.roll!=null){let m=this._importRollConstraint(u,s,f.roll);o.addConstraint(m)}else if(f.aim!=null){let m=this._importAimConstraint(u,s,f.aim);o.addConstraint(m)}else if(f.rotation!=null){let m=this._importRotationConstraint(u,s,f.rotation);o.addConstraint(m)}}),e.scene.updateMatrixWorld(),o.setInitState(),o})}_importRollConstraint(e,n,r){let{source:i,rollAxis:o,weight:s}=r,u=n[i],a=new $s(e,u);if(o!=null&&(a.rollAxis=o),s!=null&&(a.weight=s),this.helperRoot){let c=new rn(a);this.helperRoot.add(c)}return a}_importAimConstraint(e,n,r){let{source:i,aimAxis:o,weight:s}=r,u=n[i],a=new Ws(e,u);if(o!=null&&(a.aimAxis=o),s!=null&&(a.weight=s),this.helperRoot){let c=new rn(a);this.helperRoot.add(c)}return a}_importRotationConstraint(e,n,r){let{source:i,weight:o}=r,s=n[i],u=new Qs(e,s);if(o!=null&&(u.weight=o),this.helperRoot){let a=new rn(u);this.helperRoot.add(a)}return u}};Bi.EXTENSION_NAME="VRMC_node_constraint";ea=Bi,tt=(t,e,n)=>new Promise((r,i)=>{var o=a=>{try{u(n.next(a))}catch(c){i(c)}},s=a=>{try{u(n.throw(a))}catch(c){i(c)}},u=a=>a.done?r(a.value):Promise.resolve(a.value).then(o,s);u((n=n.apply(t,e)).next())}),Tn=class{},on=new x,ge=new x,Ui=class extends Tn{get type(){return"capsule"}constructor(t){var e,n,r,i;super(),this.offset=(e=t?.offset)!=null?e:new x(0,0,0),this.tail=(n=t?.tail)!=null?n:new x(0,0,0),this.radius=(r=t?.radius)!=null?r:0,this.inside=(i=t?.inside)!=null?i:!1}calculateCollision(t,e,n,r){on.setFromMatrixPosition(t),ge.subVectors(this.tail,this.offset).applyMatrix4(t),ge.sub(on);let i=ge.lengthSq();r.copy(e).sub(on);let o=ge.dot(r);o<=0||(i<=o||ge.multiplyScalar(o/i),r.sub(ge));let s=r.length(),u=this.inside?this.radius-n-s:s-n-this.radius;return u<0&&(r.multiplyScalar(1/s),this.inside&&r.negate()),u}},sn=new x,mi=new z,Di=class extends Tn{get type(){return"plane"}constructor(t){var e,n;super(),this.offset=(e=t?.offset)!=null?e:new x(0,0,0),this.normal=(n=t?.normal)!=null?n:new x(0,0,1)}calculateCollision(t,e,n,r){r.setFromMatrixPosition(t),r.negate().add(e),mi.getNormalMatrix(t),sn.copy(this.normal).applyNormalMatrix(mi).normalize();let i=r.dot(sn)-n;return r.copy(sn),i}},ta=new x,Fi=class extends Tn{get type(){return"sphere"}constructor(t){var e,n,r;super(),this.offset=(e=t?.offset)!=null?e:new x(0,0,0),this.radius=(n=t?.radius)!=null?n:0,this.inside=(r=t?.inside)!=null?r:!1}calculateCollision(t,e,n,r){r.subVectors(e,ta.setFromMatrixPosition(t));let i=r.length(),o=this.inside?this.radius-n-i:i-n-this.radius;return o<0&&(r.multiplyScalar(1/i),this.inside&&r.negate()),o}},ee=new x,na=class extends F{constructor(t){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new x,this._currentTail=new x,this._shape=t,this._attrPos=new N(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,t=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),t=!0);let n=ee.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(n)>1e-10&&(this._currentTail.copy(n),t=!0),t&&this._buildPosition()}_buildPosition(){ee.copy(this._currentTail).sub(this._currentOffset);let t=ee.length()/this._currentRadius;for(let r=0;r<=16;r++){let i=r/16*Math.PI;this._attrPos.setXYZ(r,-Math.sin(i),-Math.cos(i),0),this._attrPos.setXYZ(17+r,t+Math.sin(i),Math.cos(i),0),this._attrPos.setXYZ(34+r,-Math.sin(i),0,-Math.cos(i)),this._attrPos.setXYZ(51+r,t+Math.sin(i),0,Math.cos(i))}for(let r=0;r<32;r++){let i=r/16*Math.PI;this._attrPos.setXYZ(68+r,0,Math.sin(i),Math.cos(i)),this._attrPos.setXYZ(100+r,t,Math.sin(i),Math.cos(i))}let e=Math.atan2(ee.y,Math.sqrt(ee.x*ee.x+ee.z*ee.z)),n=-Math.atan2(ee.z,ee.x);this.rotateZ(e),this.rotateY(n),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let t=0;t<34;t++){let e=(t+1)%34;this._attrIndex.setXY(t*2,t,e),this._attrIndex.setXY(68+t*2,34+t,34+e)}for(let t=0;t<32;t++){let e=(t+1)%32;this._attrIndex.setXY(136+t*2,68+t,68+e),this._attrIndex.setXY(200+t*2,100+t,100+e)}this._attrIndex.needsUpdate=!0}},ra=class extends F{constructor(t){super(),this.worldScale=1,this._currentOffset=new x,this._currentNormal=new x,this._shape=t,this._attrPos=new N(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),t=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),t=!0),t&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},ia=class extends F{constructor(t){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new x,this._shape=t,this._attrPos=new N(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,t=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),t=!0),t&&this._buildPosition()}_buildPosition(){for(let t=0;t<32;t++){let e=t/16*Math.PI;this._attrPos.setXYZ(t,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+t,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+t,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let t=0;t<32;t++){let e=(t+1)%32;this._attrIndex.setXY(t*2,t,e),this._attrIndex.setXY(64+t*2,32+t,32+e),this._attrIndex.setXY(128+t*2,64+t,64+e)}this._attrIndex.needsUpdate=!0}},oa=new x,an=class extends k{constructor(t){if(super(),this.matrixAutoUpdate=!1,this.collider=t,this.collider.shape instanceof Fi)this._geometry=new ia(this.collider.shape);else if(this.collider.shape instanceof Ui)this._geometry=new na(this.collider.shape);else if(this.collider.shape instanceof Di)this._geometry=new ra(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new Y({color:16711935,depthTest:!1,depthWrite:!1});this._line=new oe(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(t){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=oa.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(t)}},sa=class extends F{constructor(t){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new x,this._springBone=t,this._attrPos=new N(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new N(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let t=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,t=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),t=!0),t&&this._buildPosition()}_buildPosition(){for(let t=0;t<32;t++){let e=t/16*Math.PI;this._attrPos.setXYZ(t,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+t,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+t,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let t=0;t<32;t++){let e=(t+1)%32;this._attrIndex.setXY(t*2,t,e),this._attrIndex.setXY(64+t*2,32+t,32+e),this._attrIndex.setXY(128+t*2,64+t,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},aa=new x,la=class extends k{constructor(t){super(),this.matrixAutoUpdate=!1,this.springBone=t,this._geometry=new sa(this.springBone);let e=new Y({color:16776960,depthTest:!1,depthWrite:!1});this._line=new oe(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(t){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=aa.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(t)}},ln=class extends K{constructor(t){super(),this.colliderMatrix=new V,this.shape=t}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),ua(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};ca=new V;ha=class{constructor(t){this._inverseCache=new V,this._shouldUpdateInverse=!0,this.matrix=t;let e={set:(n,r,i)=>(this._shouldUpdateInverse=!0,n[r]=i,!0)};this._originalElements=t.elements,t.elements=new Proxy(t.elements,e)}get inverse(){return this._shouldUpdateInverse&&(da(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},un=new V,ye=new x,Ue=new x,De=new x,Fe=new x,pa=new V,fa=class{constructor(t,e,n={},r=[]){this._currentTail=new x,this._prevTail=new x,this._boneAxis=new x,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new V,this._initialLocalRotation=new L,this._initialLocalChildPosition=new x;var i,o,s,u,a,c;this.bone=t,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(i=n.hitRadius)!=null?i:0,stiffness:(o=n.stiffness)!=null?o:1,gravityPower:(s=n.gravityPower)!=null?s:0,gravityDir:(a=(u=n.gravityDir)==null?void 0:u.clone())!=null?a:new x(0,-1,0),dragForce:(c=n.dragForce)!=null?c:.4},this.colliderGroups=r}get dependencies(){let t=new Set,e=this.bone.parent;e&&t.add(e);for(let n=0;n<this.colliderGroups.length;n++)for(let r=0;r<this.colliderGroups[n].colliders.length;r++)t.add(this.colliderGroups[n].colliders[r]);return t}get center(){return this._center}set center(t){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=t,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new ha(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:un}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let t=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(t),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let t=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(t),this._prevTail.copy(this._currentTail)}update(t){if(t<=0)return;this._calcWorldSpaceBoneLength();let e=Ue.copy(this._boneAxis).transformDirection(this._initialLocalMatrix).transformDirection(this._parentMatrixWorld);Fe.copy(this._currentTail).add(ye.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(e,this.settings.stiffness*t).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*t),De.setFromMatrixPosition(this.bone.matrixWorld),Fe.sub(De).normalize().multiplyScalar(this._worldSpaceBoneLength).add(De),this._collision(Fe),this._prevTail.copy(this._currentTail),this._currentTail.copy(Fe).applyMatrix4(this._getMatrixWorldToCenter());let n=pa.multiplyMatrices(this._parentMatrixWorld,this._initialLocalMatrix).invert();this.bone.quaternion.setFromUnitVectors(this._boneAxis,ye.copy(Fe).applyMatrix4(n).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(t){for(let e=0;e<this.colliderGroups.length;e++)for(let n=0;n<this.colliderGroups[e].colliders.length;n++){let r=this.colliderGroups[e].colliders[n],i=r.shape.calculateCollision(r.colliderMatrix,t,this.settings.hitRadius,ye);if(i<0){t.addScaledVector(ye,-i),t.sub(De);let o=t.length();t.multiplyScalar(this._worldSpaceBoneLength/o).add(De)}}}_calcWorldSpaceBoneLength(){ye.setFromMatrixPosition(this.bone.matrixWorld),this.child?Ue.setFromMatrixPosition(this.child.matrixWorld):(Ue.copy(this._initialLocalChildPosition),Ue.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=ye.sub(Ue).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:un}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:un}};gi=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let t=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(n=>{t.add(n)})}),Array.from(t)}get colliders(){let t=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(n=>{t.add(n)})}),Array.from(t)}addJoint(t){this._joints.add(t);let e=this._objectSpringBonesMap.get(t.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(t.bone,e)),e.add(t),this._isSortedJointsDirty=!0}addSpringBone(t){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(t)}deleteJoint(t){this._joints.delete(t),this._objectSpringBonesMap.get(t.bone).delete(t),this._isSortedJointsDirty=!0}deleteSpringBone(t){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(t)}setInitState(){this._sortJoints();for(let t=0;t<this._sortedJoints.length;t++){let e=this._sortedJoints[t];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let t=0;t<this._sortedJoints.length;t++){let e=this._sortedJoints[t];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(t){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let n=this._sortedJoints[e];n.bone.updateMatrix(),n.bone.updateWorldMatrix(!1,!1),n.update(t),gn(n.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let t=[],e=new Set,n=new Set,r=new Set;for(let o of this._joints)this._insertJointSort(o,e,n,t,r);this._sortedJoints=t;let i=ga(r);this._ancestors=[],i&&(this._ancestors.push(i),gn(i,o=>{var s,u;return((u=(s=this._objectSpringBonesMap.get(o))==null?void 0:s.size)!=null?u:0)>0?!0:(this._ancestors.push(o),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(t,e,n,r,i){if(n.has(t))return;if(e.has(t)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(t);let o=t.dependencies;for(let s of o){let u=!1,a=null;ma(s,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let d of h)u=!0,this._insertJointSort(d,e,n,r,i);else u||(a=c)}),a&&i.add(a)}r.push(t),n.add(t)}_relevantChildrenUpdated(t){var e,n;return((n=(e=this._objectSpringBonesMap.get(t))==null?void 0:e.size)!=null?n:0)>0?!0:(t.updateWorldMatrix(!1,!1),!1)}},_i="VRMC_springBone_extended_collider",_a=new Set(["1.0","1.0-beta"]),xa=new Set(["1.0"]),Vi=class we{get name(){return we.EXTENSION_NAME}constructor(e,n){var r;this.parser=e,this.jointHelperRoot=n?.jointHelperRoot,this.colliderHelperRoot=n?.colliderHelperRoot,this.useExtendedColliders=(r=n?.useExtendedColliders)!=null?r:!0}afterRoot(e){return tt(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return tt(this,null,function*(){let n=yield this._v1Import(e);if(n!=null)return n;let r=yield this._v0Import(e);return r??null})}_v1Import(e){return tt(this,null,function*(){var n,r,i,o,s;let u=e.parser.json;if(!(((n=u.extensionsUsed)==null?void 0:n.indexOf(we.EXTENSION_NAME))!==-1))return null;let c=new gi,h=yield e.parser.getDependencies("node"),d=(r=u.extensions)==null?void 0:r[we.EXTENSION_NAME];if(!d)return null;let p=d.specVersion;if(!_a.has(p))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${we.EXTENSION_NAME} specVersion "${p}"`),null;let f=(i=d.colliders)==null?void 0:i.map((g,_)=>{var v,E,y,T,R,M,A,b,C,P,B,U,W,ce,q;let te=h[g.node];if(te==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${_} attempted to use the node #${g.node} but not found`),null;let Q=g.shape,xe=(v=g.extensions)==null?void 0:v[_i];if(this.useExtendedColliders&&xe!=null){let be=xe.specVersion;if(!xa.has(be))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${_i} specVersion "${be}". Fallbacking to the ${we.EXTENSION_NAME} definition`);else{let G=xe.shape;if(G.sphere)return this._importSphereCollider(te,{offset:new x().fromArray((E=G.sphere.offset)!=null?E:[0,0,0]),radius:(y=G.sphere.radius)!=null?y:0,inside:(T=G.sphere.inside)!=null?T:!1});if(G.capsule)return this._importCapsuleCollider(te,{offset:new x().fromArray((R=G.capsule.offset)!=null?R:[0,0,0]),radius:(M=G.capsule.radius)!=null?M:0,tail:new x().fromArray((A=G.capsule.tail)!=null?A:[0,0,0]),inside:(b=G.capsule.inside)!=null?b:!1});if(G.plane)return this._importPlaneCollider(te,{offset:new x().fromArray((C=G.plane.offset)!=null?C:[0,0,0]),normal:new x().fromArray((P=G.plane.normal)!=null?P:[0,0,1])})}}if(Q.sphere)return this._importSphereCollider(te,{offset:new x().fromArray((B=Q.sphere.offset)!=null?B:[0,0,0]),radius:(U=Q.sphere.radius)!=null?U:0,inside:!1});if(Q.capsule)return this._importCapsuleCollider(te,{offset:new x().fromArray((W=Q.capsule.offset)!=null?W:[0,0,0]),radius:(ce=Q.capsule.radius)!=null?ce:0,tail:new x().fromArray((q=Q.capsule.tail)!=null?q:[0,0,0]),inside:!1});throw new Error(`VRMSpringBoneLoaderPlugin: The collider #${_} has no valid shape`)}),m=(o=d.colliderGroups)==null?void 0:o.map((g,_)=>{var v;return{colliders:((v=g.colliders)!=null?v:[]).flatMap(y=>{let T=f?.[y];return T??(console.warn(`VRMSpringBoneLoaderPlugin: The colliderGroup #${_} attempted to use a collider #${y} but not found`),[])}),name:g.name}});return(s=d.springs)==null||s.forEach((g,_)=>{var v;let E=g.joints,y=(v=g.colliderGroups)==null?void 0:v.map(M=>{let A=m?.[M];if(A==null)throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${_} attempted to use a colliderGroup ${M} but not found`);return A}),T=g.center!=null?h[g.center]:void 0,R;E.forEach(M=>{if(R){let A=R.node,b=h[A],C=M.node,P=h[C],B={hitRadius:R.hitRadius,dragForce:R.dragForce,gravityPower:R.gravityPower,stiffness:R.stiffness,gravityDir:R.gravityDir!=null?new x().fromArray(R.gravityDir):void 0},U=this._importJoint(b,P,B,y);T&&(U.center=T),c.addJoint(U)}R=M})}),c.setInitState(),c})}_v0Import(e){return tt(this,null,function*(){var n,r,i;let o=e.parser.json;if(!(((n=o.extensionsUsed)==null?void 0:n.indexOf("VRM"))!==-1))return null;let u=(r=o.extensions)==null?void 0:r.VRM,a=u?.secondaryAnimation;if(!a)return null;let c=a?.boneGroups;if(!c)return null;let h=new gi,d=yield e.parser.getDependencies("node"),p=(i=a.colliderGroups)==null?void 0:i.map(f=>{var m;let g=d[f.node];return{colliders:((m=f.colliders)!=null?m:[]).map((v,E)=>{var y,T,R;let M=new x(0,0,0);return v.offset&&M.set((y=v.offset.x)!=null?y:0,(T=v.offset.y)!=null?T:0,v.offset.z?-v.offset.z:0),this._importSphereCollider(g,{offset:M,radius:(R=v.radius)!=null?R:0,inside:!1})})}});return c?.forEach((f,m)=>{let g=f.bones;g&&g.forEach(_=>{var v,E,y,T;let R=d[_],M=new x;f.gravityDir?M.set((v=f.gravityDir.x)!=null?v:0,(E=f.gravityDir.y)!=null?E:0,(y=f.gravityDir.z)!=null?y:0):M.set(0,-1,0);let A=f.center!=null?d[f.center]:void 0,b={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:M},C=(T=f.colliderGroups)==null?void 0:T.map(P=>{let B=p?.[P];if(B==null)throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${m} attempted to use a colliderGroup ${P} but not found`);return B});R.traverse(P=>{var B;let U=(B=P.children[0])!=null?B:null,W=this._importJoint(P,U,b,C);A&&(W.center=A),h.addJoint(W)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,n,r,i){let o=new fa(e,n,r,i);if(this.jointHelperRoot){let s=new la(o);this.jointHelperRoot.add(s),s.renderOrder=this.jointHelperRoot.renderOrder}return o}_importSphereCollider(e,n){let r=new Fi(n),i=new ln(r);if(e.add(i),this.colliderHelperRoot){let o=new an(i);this.colliderHelperRoot.add(o),o.renderOrder=this.colliderHelperRoot.renderOrder}return i}_importCapsuleCollider(e,n){let r=new Ui(n),i=new ln(r);if(e.add(i),this.colliderHelperRoot){let o=new an(i);this.colliderHelperRoot.add(o),o.renderOrder=this.colliderHelperRoot.renderOrder}return i}_importPlaneCollider(e,n){let r=new Di(n),i=new ln(r);if(e.add(i),this.colliderHelperRoot){let o=new an(i);this.colliderHelperRoot.add(o),o.renderOrder=this.colliderHelperRoot.renderOrder}return i}};Vi.EXTENSION_NAME="VRMC_springBone";Ta=Vi,ki=class{get name(){return"VRMLoaderPlugin"}constructor(t,e){var n,r,i,o,s,u,a,c,h,d;this.parser=t;let p=e?.helperRoot,f=e?.autoUpdateHumanBones;this.expressionPlugin=(n=e?.expressionPlugin)!=null?n:new Bo(t),this.firstPersonPlugin=(r=e?.firstPersonPlugin)!=null?r:new Do(t),this.humanoidPlugin=(i=e?.humanoidPlugin)!=null?i:new jo(t,{helperRoot:p,autoUpdateHumanBones:f}),this.lookAtPlugin=(o=e?.lookAtPlugin)!=null?o:new ss(t,{helperRoot:p}),this.metaPlugin=(s=e?.metaPlugin)!=null?s:new us(t),this.mtoonMaterialPlugin=(u=e?.mtoonMaterialPlugin)!=null?u:new As(t),this.materialsHDREmissiveMultiplierPlugin=(a=e?.materialsHDREmissiveMultiplierPlugin)!=null?a:new Ss(t),this.materialsV0CompatPlugin=(c=e?.materialsV0CompatPlugin)!=null?c:new Hs(t),this.springBonePlugin=(h=e?.springBonePlugin)!=null?h:new Ta(t,{colliderHelperRoot:p,jointHelperRoot:p}),this.nodeConstraintPlugin=(d=e?.nodeConstraintPlugin)!=null?d:new ea(t,{helperRoot:p})}beforeRoot(){return $e(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(t){return $e(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(t)})}getMaterialType(t){let e=this.mtoonMaterialPlugin.getMaterialType(t);return e??null}extendMaterialParams(t,e){return $e(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(t,e),yield this.mtoonMaterialPlugin.extendMaterialParams(t,e)})}afterRoot(t){return $e(this,null,function*(){yield this.metaPlugin.afterRoot(t),yield this.humanoidPlugin.afterRoot(t),yield this.expressionPlugin.afterRoot(t),yield this.lookAtPlugin.afterRoot(t),yield this.firstPersonPlugin.afterRoot(t),yield this.springBonePlugin.afterRoot(t),yield this.nodeConstraintPlugin.afterRoot(t),yield this.mtoonMaterialPlugin.afterRoot(t);let e=t.userData.vrmMeta,n=t.userData.vrmHumanoid;if(e&&n){let r=new ds({scene:t.scene,expressionManager:t.userData.vrmExpressionManager,firstPerson:t.userData.vrmFirstPerson,humanoid:n,lookAt:t.userData.vrmLookAt,meta:e,materials:t.userData.vrmMToonMaterials,springBoneManager:t.userData.vrmSpringBoneManager,nodeConstraintManager:t.userData.vrmNodeConstraintManager});t.userData.vrm=r}})}};cn=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(t){return this._objectIndexMap.get(t)}getOrCreate(t){let e=this._objectIndexMap.get(t);return e==null&&(e=this._index,this._objectIndexMap.set(t,e),this._index++),e}};Le=class{constructor(){}};Le.combineMorphs=Ea;Le.combineSkeletons=Ra;Le.deepDispose=Ca;Le.removeUnnecessaryJoints=Ia;Le.removeUnnecessaryVertices=Ha;Le.rotateVRM0=Na;});var Oa=Eo(()=>{Ur();Wi();self.GolfVRM={GLTFLoader:Ke,VRMLoaderPlugin:ki}});Oa();})();
/*! Bundled license information:

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm v3.4.5
   * VRM file loader for three.js.
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-core v3.4.5
   * The implementation of core features of VRM, for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-core is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-mtoon v3.4.5
   * MToon (toon material) module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.4.5
   * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-v0compat v3.4.5
   * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-node-constraint v3.4.5
   * Node constraint module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-node-constraint is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-springbone v3.4.5
   * Spring bone module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-springbone is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
*/
