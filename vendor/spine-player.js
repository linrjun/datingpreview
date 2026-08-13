"use strict";
var spine = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };

  // spine-player/src/index.ts
  var src_exports = {};
  __export(src_exports, {
    AlphaTimeline: () => AlphaTimeline,
    Animation: () => Animation,
    AnimationState: () => AnimationState,
    AnimationStateAdapter: () => AnimationStateAdapter,
    AnimationStateData: () => AnimationStateData,
    AssetManager: () => AssetManager,
    AssetManagerBase: () => AssetManagerBase,
    AtlasAttachmentLoader: () => AtlasAttachmentLoader,
    Attachment: () => Attachment,
    AttachmentTimeline: () => AttachmentTimeline,
    BinaryInput: () => BinaryInput,
    BlendMode: () => BlendMode,
    Bone: () => Bone,
    BoneData: () => BoneData,
    BoundingBoxAttachment: () => BoundingBoxAttachment,
    CURRENT: () => CURRENT,
    CameraController: () => CameraController,
    ClippingAttachment: () => ClippingAttachment,
    Color: () => Color,
    Color2Attribute: () => Color2Attribute,
    ColorAttribute: () => ColorAttribute,
    ConstraintData: () => ConstraintData,
    CurveTimeline: () => CurveTimeline,
    CurveTimeline1: () => CurveTimeline1,
    CurveTimeline2: () => CurveTimeline2,
    DebugUtils: () => DebugUtils,
    DeformTimeline: () => DeformTimeline,
    Downloader: () => Downloader,
    DrawOrderTimeline: () => DrawOrderTimeline,
    Event: () => Event,
    EventData: () => EventData,
    EventQueue: () => EventQueue,
    EventTimeline: () => EventTimeline,
    EventType: () => EventType,
    FIRST: () => FIRST,
    FakeTexture: () => FakeTexture,
    GLTexture: () => GLTexture,
    HOLD_FIRST: () => HOLD_FIRST,
    HOLD_MIX: () => HOLD_MIX,
    HOLD_SUBSEQUENT: () => HOLD_SUBSEQUENT,
    IkConstraint: () => IkConstraint,
    IkConstraintData: () => IkConstraintData,
    IkConstraintTimeline: () => IkConstraintTimeline,
    Input: () => Input,
    IntSet: () => IntSet,
    Interpolation: () => Interpolation,
    LoadingScreen: () => LoadingScreen,
    M00: () => M00,
    M01: () => M01,
    M02: () => M02,
    M03: () => M03,
    M10: () => M10,
    M11: () => M11,
    M12: () => M12,
    M13: () => M13,
    M20: () => M20,
    M21: () => M21,
    M22: () => M22,
    M23: () => M23,
    M30: () => M30,
    M31: () => M31,
    M32: () => M32,
    M33: () => M33,
    ManagedWebGLRenderingContext: () => ManagedWebGLRenderingContext,
    MathUtils: () => MathUtils,
    Matrix4: () => Matrix42,
    Mesh: () => Mesh,
    MeshAttachment: () => MeshAttachment,
    MixBlend: () => MixBlend,
    MixDirection: () => MixDirection,
    OrthoCamera: () => OrthoCamera,
    PathAttachment: () => PathAttachment,
    PathConstraint: () => PathConstraint,
    PathConstraintData: () => PathConstraintData,
    PathConstraintMixTimeline: () => PathConstraintMixTimeline,
    PathConstraintPositionTimeline: () => PathConstraintPositionTimeline,
    PathConstraintSpacingTimeline: () => PathConstraintSpacingTimeline,
    PointAttachment: () => PointAttachment,
    PolygonBatcher: () => PolygonBatcher,
    Pool: () => Pool,
    Position2Attribute: () => Position2Attribute,
    Position3Attribute: () => Position3Attribute,
    PositionMode: () => PositionMode,
    Pow: () => Pow,
    PowOut: () => PowOut,
    RGB2Timeline: () => RGB2Timeline,
    RGBA2Timeline: () => RGBA2Timeline,
    RGBATimeline: () => RGBATimeline,
    RGBTimeline: () => RGBTimeline,
    RegionAttachment: () => RegionAttachment,
    ResizeMode: () => ResizeMode,
    RotateMode: () => RotateMode,
    RotateTimeline: () => RotateTimeline,
    SETUP: () => SETUP,
    SUBSEQUENT: () => SUBSEQUENT,
    ScaleTimeline: () => ScaleTimeline,
    ScaleXTimeline: () => ScaleXTimeline,
    ScaleYTimeline: () => ScaleYTimeline,
    SceneRenderer: () => SceneRenderer,
    SequenceTimeline: () => SequenceTimeline,
    Shader: () => Shader,
    ShapeRenderer: () => ShapeRenderer,
    ShapeType: () => ShapeType,
    ShearTimeline: () => ShearTimeline,
    ShearXTimeline: () => ShearXTimeline,
    ShearYTimeline: () => ShearYTimeline,
    Skeleton: () => Skeleton,
    SkeletonBinary: () => SkeletonBinary,
    SkeletonBounds: () => SkeletonBounds,
    SkeletonClipping: () => SkeletonClipping,
    SkeletonData: () => SkeletonData,
    SkeletonDebugRenderer: () => SkeletonDebugRenderer,
    SkeletonJson: () => SkeletonJson,
    SkeletonRenderer: () => SkeletonRenderer,
    Skin: () => Skin,
    SkinEntry: () => SkinEntry,
    Slot: () => Slot,
    SlotData: () => SlotData,
    SpacingMode: () => SpacingMode,
    SpineCanvas: () => SpineCanvas,
    SpinePlayer: () => SpinePlayer,
    SpinePlayerEditor: () => SpinePlayerEditor,
    StringSet: () => StringSet,
    TexCoordAttribute: () => TexCoordAttribute,
    Texture: () => Texture,
    TextureAtlas: () => TextureAtlas,
    TextureAtlasPage: () => TextureAtlasPage,
    TextureAtlasRegion: () => TextureAtlasRegion,
    TextureFilter: () => TextureFilter,
    TextureRegion: () => TextureRegion,
    TextureWrap: () => TextureWrap,
    TimeKeeper: () => TimeKeeper,
    Timeline: () => Timeline,
    Touch: () => Touch,
    TrackEntry: () => TrackEntry,
    TransformConstraint: () => TransformConstraint,
    TransformConstraintData: () => TransformConstraintData,
    TransformConstraintTimeline: () => TransformConstraintTimeline,
    TransformMode: () => TransformMode,
    TranslateTimeline: () => TranslateTimeline,
    TranslateXTimeline: () => TranslateXTimeline,
    TranslateYTimeline: () => TranslateYTimeline,
    Triangulator: () => Triangulator,
    Utils: () => Utils,
    Vector2: () => Vector2,
    Vector3: () => Vector3,
    VertexAttachment: () => VertexAttachment,
    VertexAttribute: () => VertexAttribute,
    VertexAttributeType: () => VertexAttributeType,
    WindowedMean: () => WindowedMean
  });

  // spine-core/src/Utils.ts
  var IntSet = class {
    array = new Array();
    add(value) {
      let contains = this.contains(value);
      this.array[value | 0] = value | 0;
      return !contains;
    }
    contains(value) {
      return this.array[value | 0] != void 0;
    }
    remove(value) {
      this.array[value | 0] = void 0;
    }
    clear() {
      this.array.length = 0;
    }
  };
  var StringSet = class {
    entries = {};
    size = 0;
    add(value) {
      let contains = this.entries[value];
      this.entries[value] = true;
      if (!contains) {
        this.size++;
        return true;
      }
      return false;
    }
    addAll(values) {
      let oldSize = this.size;
      for (var i = 0, n = values.length; i < n; i++)
        this.add(values[i]);
      return oldSize != this.size;
    }
    contains(value) {
      return this.entries[value];
    }
    clear() {
      this.entries = {};
      this.size = 0;
    }
  };
  var _Color = class {
    constructor(r = 0, g = 0, b = 0, a = 0) {
      this.r = r;
      this.g = g;
      this.b = b;
      this.a = a;
    }
    set(r, g, b, a) {
      this.r = r;
      this.g = g;
      this.b = b;
      this.a = a;
      return this.clamp();
    }
    setFromColor(c) {
      this.r = c.r;
      this.g = c.g;
      this.b = c.b;
      this.a = c.a;
      return this;
    }
    setFromString(hex) {
      hex = hex.charAt(0) == "#" ? hex.substr(1) : hex;
      this.r = parseInt(hex.substr(0, 2), 16) / 255;
      this.g = parseInt(hex.substr(2, 2), 16) / 255;
      this.b = parseInt(hex.substr(4, 2), 16) / 255;
      this.a = hex.length != 8 ? 1 : parseInt(hex.substr(6, 2), 16) / 255;
      return this;
    }
    add(r, g, b, a) {
      this.r += r;
      this.g += g;
      this.b += b;
      this.a += a;
      return this.clamp();
    }
    clamp() {
      if (this.r < 0)
        this.r = 0;
      else if (this.r > 1)
        this.r = 1;
      if (this.g < 0)
        this.g = 0;
      else if (this.g > 1)
        this.g = 1;
      if (this.b < 0)
        this.b = 0;
      else if (this.b > 1)
        this.b = 1;
      if (this.a < 0)
        this.a = 0;
      else if (this.a > 1)
        this.a = 1;
      return this;
    }
    static rgba8888ToColor(color, value) {
      color.r = ((value & 4278190080) >>> 24) / 255;
      color.g = ((value & 16711680) >>> 16) / 255;
      color.b = ((value & 65280) >>> 8) / 255;
      color.a = (value & 255) / 255;
    }
    static rgb888ToColor(color, value) {
      color.r = ((value & 16711680) >>> 16) / 255;
      color.g = ((value & 65280) >>> 8) / 255;
      color.b = (value & 255) / 255;
    }
    static fromString(hex) {
      return new _Color().setFromString(hex);
    }
  };
  var Color = _Color;
  __publicField(Color, "WHITE", new _Color(1, 1, 1, 1));
  __publicField(Color, "RED", new _Color(1, 0, 0, 1));
  __publicField(Color, "GREEN", new _Color(0, 1, 0, 1));
  __publicField(Color, "BLUE", new _Color(0, 0, 1, 1));
  __publicField(Color, "MAGENTA", new _Color(1, 0, 1, 1));
  var _MathUtils = class {
    static clamp(value, min, max) {
      if (value < min)
        return min;
      if (value > max)
        return max;
      return value;
    }
    static cosDeg(degrees) {
      return Math.cos(degrees * _MathUtils.degRad);
    }
    static sinDeg(degrees) {
      return Math.sin(degrees * _MathUtils.degRad);
    }
    static signum(value) {
      return value > 0 ? 1 : value < 0 ? -1 : 0;
    }
    static toInt(x) {
      return x > 0 ? Math.floor(x) : Math.ceil(x);
    }
    static cbrt(x) {
      let y = Math.pow(Math.abs(x), 1 / 3);
      return x < 0 ? -y : y;
    }
    static randomTriangular(min, max) {
      return _MathUtils.randomTriangularWith(min, max, (min + max) * 0.5);
    }
    static randomTriangularWith(min, max, mode) {
      let u = Math.random();
      let d = max - min;
      if (u <= (mode - min) / d)
        return min + Math.sqrt(u * d * (mode - min));
      return max - Math.sqrt((1 - u) * d * (max - mode));
    }
    static isPowerOfTwo(value) {
      return value && (value & value - 1) === 0;
    }
  };
  var MathUtils = _MathUtils;
  __publicField(MathUtils, "PI", 3.1415927);
  __publicField(MathUtils, "PI2", _MathUtils.PI * 2);
  __publicField(MathUtils, "radiansToDegrees", 180 / _MathUtils.PI);
  __publicField(MathUtils, "radDeg", _MathUtils.radiansToDegrees);
  __publicField(MathUtils, "degreesToRadians", _MathUtils.PI / 180);
  __publicField(MathUtils, "degRad", _MathUtils.degreesToRadians);
  var Interpolation = class {
    apply(start, end, a) {
      return start + (end - start) * this.applyInternal(a);
    }
  };
  var Pow = class extends Interpolation {
    power = 2;
    constructor(power) {
      super();
      this.power = power;
    }
    applyInternal(a) {
      if (a <= 0.5)
        return Math.pow(a * 2, this.power) / 2;
      return Math.pow((a - 1) * 2, this.power) / (this.power % 2 == 0 ? -2 : 2) + 1;
    }
  };
  var PowOut = class extends Pow {
    constructor(power) {
      super(power);
    }
    applyInternal(a) {
      return Math.pow(a - 1, this.power) * (this.power % 2 == 0 ? -1 : 1) + 1;
    }
  };
  var _Utils = class {
    static arrayCopy(source, sourceStart, dest, destStart, numElements) {
      for (let i = sourceStart, j = destStart; i < sourceStart + numElements; i++, j++) {
        dest[j] = source[i];
      }
    }
    static arrayFill(array, fromIndex, toIndex, value) {
      for (let i = fromIndex; i < toIndex; i++)
        array[i] = value;
    }
    static setArraySize(array, size, value = 0) {
      let oldSize = array.length;
      if (oldSize == size)
        return array;
      array.length = size;
      if (oldSize < size) {
        for (let i = oldSize; i < size; i++)
          array[i] = value;
      }
      return array;
    }
    static ensureArrayCapacity(array, size, value = 0) {
      if (array.length >= size)
        return array;
      return _Utils.setArraySize(array, size, value);
    }
    static newArray(size, defaultValue) {
      let array = new Array(size);
      for (let i = 0; i < size; i++)
        array[i] = defaultValue;
      return array;
    }
    static newFloatArray(size) {
      if (_Utils.SUPPORTS_TYPED_ARRAYS)
        return new Float32Array(size);
      else {
        let array = new Array(size);
        for (let i = 0; i < array.length; i++)
          array[i] = 0;
        return array;
      }
    }
    static newShortArray(size) {
      if (_Utils.SUPPORTS_TYPED_ARRAYS)
        return new Int16Array(size);
      else {
        let array = new Array(size);
        for (let i = 0; i < array.length; i++)
          array[i] = 0;
        return array;
      }
    }
    static toFloatArray(array) {
      return _Utils.SUPPORTS_TYPED_ARRAYS ? new Float32Array(array) : array;
    }
    static toSinglePrecision(value) {
      return _Utils.SUPPORTS_TYPED_ARRAYS ? Math.fround(value) : value;
    }
    // This function is used to fix WebKit 602 specific issue described at http://esotericsoftware.com/forum/iOS-10-disappearing-graphics-10109
    static webkit602BugfixHelper(alpha, blend) {
    }
    static contains(array, element, identity = true) {
      for (var i = 0; i < array.length; i++)
        if (array[i] == element)
          return true;
      return false;
    }
    static enumValue(type, name) {
      return type[name[0].toUpperCase() + name.slice(1)];
    }
  };
  var Utils = _Utils;
  __publicField(Utils, "SUPPORTS_TYPED_ARRAYS", typeof Float32Array !== "undefined");
  var DebugUtils = class {
    static logBones(skeleton) {
      for (let i = 0; i < skeleton.bones.length; i++) {
        let bone = skeleton.bones[i];
        console.log(bone.data.name + ", " + bone.a + ", " + bone.b + ", " + bone.c + ", " + bone.d + ", " + bone.worldX + ", " + bone.worldY);
      }
    }
  };
  var Pool = class {
    items = new Array();
    instantiator;
    constructor(instantiator) {
      this.instantiator = instantiator;
    }
    obtain() {
      return this.items.length > 0 ? this.items.pop() : this.instantiator();
    }
    free(item) {
      if (item.reset)
        item.reset();
   ×¾üï«h‘éì¶»§q«^uKšY]ÜÜžšY]ÜÜžKšY]ÜÜÚYšY]ÜÜšZYÚÛÛÜ‹”‘Q
NÂˆBˆ™[™\™\‹™[™

NÂˆYˆ
ÛÛ™šYË™˜]ÊBˆÛÛ™šYË™˜]Ê\Ë^Q[JNÂˆBˆYˆ
ÛÛ™šYËœÚÝÓØY[™ÊHÂˆ\Ë›ØY[™ÔØÜ™Y[‹˜˜XÚÙÜ›Ý[™ÛÛÜ‹œÙ]œ›ÛPÛÛÜŠ™ÊNÂˆ\Ë›ØY[™ÔØÜ™Y[‹™˜]ÊØY[™ÊNÂˆBˆYˆ
ØY[™È	‰ˆÛÛ™šYË›ØY[™ÊBˆÛÛ™šYË›ØY[™Ê\Ë[JNÂˆHØ]Ú
JHÂˆ\ËœÚÝÑ\œ›ÜŠ\œ›ÜŽˆ[˜X›HÈ™[™\ˆÚÙ[]Û‹‚‰ÙK›Y\ÜØYÙ_XJNÂˆBˆBˆÝÜ™[™\š[™Ê
HÂˆ\ËœÝÜ™\]Y\Ý[š[X][Û‘œ˜[YHHYNÂˆBˆYTÜ\
Y
HÂˆ™]\›ˆ\ËœÜ\OH[	‰ˆ\ËœÜ\šYJY
NÂˆBˆÚÝÔÜYYX[ÙÊÜYY]ÛŠHÂˆ]YHœÜYYŽÂˆYˆ
\ËšYTÜ\
Y
JBˆ™]\›ŽÂˆ]Ü\H™]ÈÜ\
ˆYˆÜYY]Û‹ˆ\Ëˆ\Ëœ^Y\ÛÛ›ÛËˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\Ü\]]H”ÜYYÙ]‚‚]ˆÛ\ÜÏHœÜ[™K\^Y\‹\›ÝÈˆÝ[OH˜[YÛ‹Z][\Î˜Ù[\ŽÜY[™ÎŽ‚]ˆÛ\ÜÏHœÜ[™K\^Y\‹XÛÛ[[ˆ‚‚O]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÜYY\ÛY\ˆˆÝ[OH›X\™Ú[‹X›ÝÛNÙ]‚‚O]ˆÛ\ÜÏHœÜ[™K\^Y\‹\›ÝÈˆÝ[OHš\ÝYžKXÛÛ[œÜXÙKX™]ÙY[ˆ]ŒŒ^Ù]]Œ^Ù]]ŒžÙ]Ù]‚Ù]‚Ù]˜ˆ
NÂˆ]ÛY\ˆH™]ÈÛY\Š‹ŒKYJNÂˆš[™Ú]Û\ÜÊÜ\™ÛKœÜ[™K\^Y\‹\ÜYY\ÛY\ˆŠK˜\[™Ú[
ÛY\‹˜Ü™X]J
JNÂˆÛY\‹œÙ]˜[YJ\ËœÜYYÈŠNÂˆÛY\‹˜Ú[™ÙHH
\˜Ù[YÙJHOˆ\ËœÜYYH\˜Ù[YÙH
ˆŽÂˆÜ\œÚÝÊ
NÂˆBˆÚÝÐ[š[X][ÛœÑX[ÙÊ[š[X][ÛœÐ]ÛŠHÂˆ]YH˜[š[X][ÛœÈŽÂˆYˆ
\ËšYTÜ\
Y
JBˆ™]\›ŽÂˆYˆ
]\ËœÚÙ[]Ûˆ]\ËœÚÙ[]Û‹™]K˜[š[X][ÛœË›[™Ý
Bˆ™]\›ŽÂˆ]Ü\H™]ÈÜ\
ˆYˆ[š[X][ÛœÐ]Û‹ˆ\Ëˆ\Ëœ^Y\ÛÛ›ÛËˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\Ü\]]H[š[X][ÛœÏÙ][Û\ÜÏHœÜ[™K\^Y\‹[\ÝÝ[˜ˆ
NÂˆ]›ÝÜÈHš[™Ú]Û\ÜÊÜ\™ÛKœÜ[™K\^Y\‹[\ÝŠNÂˆ\ËœÚÙ[]Û‹™]K˜[š[X][ÛœË™›Ü‘XXÚ

[š[X][ÛŠHOˆÂˆYˆ
\Ë˜ÛÛ™šYË˜[š[X][ÛœÈ	‰ˆ\Ë˜ÛÛ™šYË˜[š[X][ÛœËš[™^ÙŠ[š[X][Û‹›˜[YJH
Bˆ™]\›ŽÂˆ]›ÝÈHÜ™X]Q[[Y[
ˆÊš[
‹ÂˆHÛ\ÜÏHœÜ[™K\^Y\‹[\ÝZ][HÙ[XÝX›H]ˆÛ\ÜÏHœÙ[XÝX›KXÚ\˜ÛHÙ]]ˆÛ\ÜÏHœÙ[XÝX›K]^Ù]ÛO˜ˆ
NÂˆYˆ
[š[X][Û‹›˜[YHOH\Ë˜ÛÛ™šYË˜[š[X][ÛŠBˆ›ÝË˜Û\ÜÓ\Ý˜Y
œÙ[XÝYŠNÂˆš[™Ú]Û\ÜÊ›ÝËœÙ[XÝX›K]^ŠKš[›™\•^H[š[X][Û‹›˜[YNÂˆ›ÝÜË˜\[™Ú[
›ÝÊNÂˆ›ÝË›Û˜ÛXÚÈH

HOˆÂˆ™[[Ý™PÛ\ÜÊ›ÝÜË˜Ú[™[‹œÙ[XÝYŠNÂˆ›ÝË˜Û\ÜÓ\Ý˜Y
œÙ[XÝYŠNÂˆ\Ë˜ÛÛ™šYË˜[š[X][ÛˆH[š[X][Û‹›˜[YNÂˆ\Ëœ^U[YHHÂˆ\ËœÙ][š[X][ÛŠ[š[X][Û‹›˜[YJNÂˆ\Ëœ^J
NÂˆNÂˆJNÂˆÜ\œÚÝÊ
NÂˆBˆÚÝÔÚÚ[œÑX[ÙÊÚÚ[]ÛŠHÂˆ]YHœÚÚ[œÈŽÂˆYˆ
\ËšYTÜ\
Y
JBˆ™]\›ŽÂˆYˆ
]\ËœÚÙ[]Ûˆ]\ËœÚÙ[]Û‹™]K˜[š[X][ÛœË›[™Ý
Bˆ™]\›ŽÂˆ]Ü\H™]ÈÜ\
ˆYˆÚÚ[]Û‹ˆ\Ëˆ\Ëœ^Y\ÛÛ›ÛËˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\Ü\]]H”ÚÚ[œÏÙ][Û\ÜÏHœÜ[™K\^Y\‹[\ÝÝ[˜ˆ
NÂˆ]›ÝÜÈHš[™Ú]Û\ÜÊÜ\™ÛKœÜ[™K\^Y\‹[\ÝŠNÂˆ\ËœÚÙ[]Û‹™]KœÚÚ[œË™›Ü‘XXÚ

ÚÚ[ŠHOˆÂˆYˆ
\Ë˜ÛÛ™šYËœÚÚ[œÈ	‰ˆ\Ë˜ÛÛ™šYËœÚÚ[œËš[™^ÙŠÚÚ[‹›˜[YJH
Bˆ™]\›ŽÂˆ]›ÝÈHÜ™X]Q[[Y[
ˆÊš[
‹ÂˆHÛ\ÜÏHœÜ[™K\^Y\‹[\ÝZ][HÙ[XÝX›H]ˆÛ\ÜÏHœÙ[XÝX›KXÚ\˜ÛHÙ]]ˆÛ\ÜÏHœÙ[XÝX›K]^Ù]ÛO˜ˆ
NÂˆYˆ
ÚÚ[‹›˜[YHOH\Ë˜ÛÛ™šYËœÚÚ[ŠBˆ›ÝË˜Û\ÜÓ\Ý˜Y
œÙ[XÝYŠNÂˆš[™Ú]Û\ÜÊ›ÝËœÙ[XÝX›K]^ŠKš[›™\•^HÚÚ[‹›˜[YNÂˆ›ÝÜË˜\[™Ú[
›ÝÊNÂˆ›ÝË›Û˜ÛXÚÈH

HOˆÂˆ™[[Ý™PÛ\ÜÊ›ÝÜË˜Ú[™[‹œÙ[XÝYŠNÂˆ›ÝË˜Û\ÜÓ\Ý˜Y
œÙ[XÝYŠNÂˆ\Ë˜ÛÛ™šYËœÚÚ[ˆHÚÚ[‹›˜[YNÂˆ\ËœÚÙ[]Û‹œÙ]ÚÚ[žS˜[YJ\Ë˜ÛÛ™šYËœÚÚ[ŠNÂˆ\ËœÚÙ[]Û‹œÙ]ÛÝÕÔÙ]\ÜÙJ
NÂˆNÂˆJNÂˆÜ\œÚÝÊ
NÂˆBˆÚÝÔÙ][™ÜÑX[ÙÊÙ][™ÜÐ]ÛŠHÂˆ]YHœÙ][™ÜÈŽÂˆYˆ
\ËšYTÜ\
Y
JBˆ™]\›ŽÂˆYˆ
]\ËœÚÙ[]Ûˆ]\ËœÚÙ[]Û‹™]K˜[š[X][ÛœË›[™Ý
Bˆ™]\›ŽÂˆ]Ü\H™]ÈÜ\
ˆYˆÙ][™ÜÐ]Û‹ˆ\Ëˆ\Ëœ^Y\ÛÛ›ÛËˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\Ü\]]H‘XYÏÙ][Û\ÜÏHœÜ[™K\^Y\‹[\ÝÛO˜ˆ
NÂˆ]›ÝÜÈHš[™Ú]Û\ÜÊÜ\™ÛKœÜ[™K\^Y\‹[\ÝŠNÂˆ]XZÙR][HH
X™[˜[YJHOˆÂˆ]›ÝÈHÜ™X]Q[[Y[
ˆÊš[
‹ÂˆHÛ\ÜÏHœÜ[™K\^Y\‹[\ÝZ][HÛO˜ˆ
NÂˆ]ÈH™]ÈÝÚ]Ú
X™[
NÂˆ›ÝË˜\[™Ú[
Ë˜Ü™X]J
JNÂˆ]XYÈH\Ë˜ÛÛ™šYË™XYÎÂˆËœÙ][˜X›Y
XYÖÛ˜[YWJNÂˆË˜Ú[™ÙHH
˜[YJHOˆXYÖÛ˜[YWHH˜[YNÂˆ›ÝÜË˜\[™Ú[
›ÝÊNÂˆNÂˆXZÙR][J›Û™\È‹˜›Û™\ÈŠNÂˆXZÙR][J”™YÚ[ÛœÈ‹œ™YÚ[ÛœÈŠNÂˆXZÙR][J“Y\Ú\È‹›Y\Ú\ÈŠNÂˆXZÙR][J›Ý[™È‹˜›Ý[™ÈŠNÂˆXZÙR][J”]È‹œ]ÈŠNÂˆXZÙR][JÛ\[™È‹˜Û\[™ÈŠNÂˆXZÙR][J”Ú[È‹œÚ[ÈŠNÂˆXZÙR][J’[È‹š[ÈŠNÂˆÜ\œÚÝÊ
NÂˆBˆÚÝÑ\œ›ÜŠY\ÜØYÙK\œ›ÜŠHÂˆYˆ
\Ë™\œ›ÜŠHÂˆYˆ
\œ›ÜŠBˆ›ÝÈ\œ›ÜŽÂˆH[ÙHÂˆ\Ë™\œ›ÜˆHYNÂˆ\Ë™ÛK˜\[™Ú[
Ü™X]Q[[Y[
ˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹Y\œ›ÜˆˆÝ[OH˜˜XÚÙÜ›Ý[™ˆÌØÛÛÜŽˆÙ™™ŽÜÜÚ][ÛŽ˜XœÛÛ]NÝÜŒÝÚYŒL	NÚZYÚŒL	NÙ\Ü^N™›^Ú\ÝYžKXÛÛ[˜Ù[\ŽØ[YÛ‹Z][\Î˜Ù[\ŽÛÝ™\™›ÝÎ˜]]ÎÞ‹Z[™^ŽNNH˜
ÈY\ÜØYÙKœ™\XÙJ—ˆ‹œœˆŠH
ÈÙ]˜ˆ
JNÂˆYˆ
\Ë˜ÛÛ™šYË™\œ›ÜŠBˆ\Ë˜ÛÛ™šYË™\œ›ÜŠ\ËY\ÜØYÙJNÂˆ›ÝÈ\œ›ÜˆÈ\œ›Üˆˆ™]È\œ›ÜŠY\ÜØYÙJNÂˆBˆBˆNÂˆ˜\ˆÜ\HÛ\ÜÈÂˆÛÛœÝXÝÜŠY]Û‹^Y\‹\™[[ÛÛ[
HÂˆ\ËšYHYÂˆ\Ë˜]ÛˆH]ÛŽÂˆ\Ëœ^Y\ˆH^Y\ŽÂˆ\Ë™ÛHHÜ™X]Q[[Y[
ˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\Ü\Ü[™K\^Y\‹ZY[ˆÙ]˜ˆ
NÂˆ\Ë™ÛKš[›™\’SH[ÛÛ[Âˆ\™[˜\[™Ú[
\Ë™ÛJNÂˆ\Ë˜Û\ÜÓ˜[YHHœÜ[™K\^Y\‹X]Û‹ZXÛÛ‹Hˆ
ÈY
È‹\Ù[XÝYŽÂˆBˆÛNÂˆÛ\ÜÓ˜[YNÂˆÚ[™ÝÐÛXÚÓ\Ý[™\ŽÂˆ\ÜÜÙJ
HÂˆBˆYJY
HÂˆ\Ë™ÛKœ™[[Ý™J
NÂˆ\Ë˜]Û‹˜Û\ÜÓ\Ýœ™[[Ý™J\Ë˜Û\ÜÓ˜[YJNÂˆYˆ
\ËšYOHY
HÂˆ\Ëœ^Y\‹œÜ\H[Âˆ™]\›ˆYNÂˆBˆ™]\›ˆ˜[ÙNÂˆBˆÚÝÊ
HÂˆ\Ëœ^Y\‹œÜ\H\ÎÂˆ\Ë˜]Û‹˜Û\ÜÓ\Ý˜Y
\Ë˜Û\ÜÓ˜[YJNÂˆ\Ë™ÛK˜Û\ÜÓ\Ýœ™[[Ý™JœÜ[™K\^Y\‹ZY[ˆŠNÂˆ]\ÛZ\ÜÙYH˜[ÙNÂˆ]™\Ú^™HH

HOˆÂˆYˆ
Y\ÛZ\ÜÙY
Bˆ™\]Y\Ý[š[X][Û‘œ˜[YJ™\Ú^™JNÂˆ]^Y\‘ÛHH\Ëœ^Y\‹™ÛNÂˆ]›ÝÛSÙ™œÙ]HX]˜XœÊ^Y\‘ÛK™Ù]›Ý[™[™ÐÛY[™XÝ

K˜›ÝÛHH^Y\‘ÛK™Ù]›Ý[™[™ÐÛY[™XÝ

K˜›ÝÛJNÂˆ]šYÚÙ™œÙ]HX]˜XœÊ^Y\‘ÛK™Ù]›Ý[™[™ÐÛY[™XÝ

KœšYÚH^Y\‘ÛK™Ù]›Ý[™[™ÐÛY[™XÝ

KœšYÚ
NÂˆ\Ë™ÛKœÝ[K›X^ZYÚH^Y\‘ÛK˜ÛY[ZYÚH›ÝÛSÙ™œÙ]HšYÚÙ™œÙ]
ÈœŽÂˆNÂˆ™\]Y\Ý[š[X][Û‘œ˜[YJ™\Ú^™JNÂˆ]\ÝÛXÚÙYHYNÂˆ]Ú[™ÝÐÛXÚÓ\Ý[™\ˆH
]™[
HOˆÂˆYˆ
\ÝÛXÚÙY\Ëœ^Y\‹œÜ\OH\ÊHÂˆ\ÝÛXÚÙYH˜[ÙNÂˆ™]\›ŽÂˆBˆYˆ
]\Ë™ÛK˜ÛÛZ[œÊ]™[\™Ù]
JHÂˆ\Ë™ÛKœ™[[Ý™J
NÂˆÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\Š˜ÛXÚÈ‹Ú[™ÝÐÛXÚÓ\Ý[™\ŠNÂˆ\Ë˜]Û‹˜Û\ÜÓ\Ýœ™[[Ý™J\Ë˜Û\ÜÓ˜[YJNÂˆ\Ëœ^Y\‹œÜ\H[Âˆ\ÛZ\ÜÙYHYNÂˆBˆNÂˆ\Ëœ^Y\‹˜Y]™[\Ý[™\ŠÚ[™ÝË˜ÛXÚÈ‹Ú[™ÝÐÛXÚÓ\Ý[™\ŠNÂˆBˆNÂˆ˜\ˆÝÚ]ÚHÛ\ÜÈÂˆÛÛœÝXÝÜŠ^
HÂˆ\Ë^H^ÂˆBˆÝÚ]ÚH[Âˆ[˜X›YH˜[ÙNÂˆÚ[™ÙHH

HOˆÂˆNÂˆÜ™X]J
HÂˆ\ËœÝÚ]ÚHÜ™X]Q[[Y[
ˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÝÚ]Ú‚‚OÜ[ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÝÚ]Ú]^‰Ý\Ë^OÜÜ[‚‚O]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÝÚ]ÚZÛ›Ø‹X\™XH‚‚BO]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÝÚ]ÚZÛ›ØˆÙ]‚‚OÙ]‚Ù]˜ˆ
NÂˆ\ËœÝÚ]Ú˜Y]™[\Ý[™\Š˜ÛXÚÈ‹

HOˆÂˆ\ËœÙ][˜X›Y
]\Ë™[˜X›Y
NÂˆYˆ
\Ë˜Ú[™ÙJBˆ\Ë˜Ú[™ÙJ\Ë™[˜X›Y
NÂˆJNÂˆ™]\›ˆ\ËœÝÚ]ÚÂˆBˆÙ][˜X›Y
[˜X›Y
HÂˆYˆ
[˜X›Y
Bˆ\ËœÝÚ]ÚË˜Û\ÜÓ\Ý˜Y
˜XÝ]™HŠNÂˆ[ÙBˆ\ËœÝÚ]ÚË˜Û\ÜÓ\Ýœ™[[Ý™J˜XÝ]™HŠNÂˆ\Ë™[˜X›YH[˜X›YÂˆBˆ\Ñ[˜X›Y

HÂˆ™]\›ˆ\Ë™[˜X›YÂˆBˆNÂˆ˜\ˆÛY\ˆHÛ\ÜÈÂˆÛÛœÝXÝÜŠÛ˜\ÈHÛ˜\\˜Ù[YÙHHŒKšYÈH˜[ÙJHÂˆ\ËœÛ˜\ÈHÛ˜\ÎÂˆ\ËœÛ˜\\˜Ù[YÙHHÛ˜\\˜Ù[YÙNÂˆ\Ë˜šYÈHšYÎÂˆBˆÛY\ˆH[Âˆ˜[YHH[ÂˆÛ›ØˆH[ÂˆÚ[™ÙHH

HOˆÂˆNÂˆÜ™X]J
HÂˆ\ËœÛY\ˆHÜ™X]Q[[Y[
ˆÊš[
‹Âˆ]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÛY\ˆ	Ý\Ë˜šYÈÈ˜šYÈˆˆˆŸH‚‚O]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÛY\‹]˜[YHÙ]‚‚OKKO]ˆÛ\ÜÏHœÜ[™K\^Y\‹\ÛY\‹ZÛ›ØˆÙ]‹KO‚Ù]˜ˆ
NÂˆ\Ë˜[YHHš[™Ú]Û\ÜÊ\ËœÛY\‹œÜ[™K\^Y\‹\ÛY\‹]˜[YHŠNÂˆ\ËœÙ]˜[YJ
NÂˆ]˜YÙÚ[™ÈH˜[ÙNÂˆ™]È[œ]
\ËœÛY\ŠK˜Y\Ý[™\ŠÂˆÝÛŽˆ
JHOˆÂˆ˜YÙÚ[™ÈHYNÂˆ\Ë˜[YOË˜Û\ÜÓ\Ý˜Y
šÝ™\š[™ÈŠNÂˆKˆ\ˆ
JHOˆÂˆ˜YÙÚ[™ÈH˜[ÙNÂˆYˆ
\Ë˜Ú[™ÙJBˆ\Ë˜Ú[™ÙJ\ËœÙ]˜[YJÈ\ËœÛY\‹˜ÛY[ÚY
JNÂˆ\Ë˜[YOË˜Û\ÜÓ\Ýœ™[[Ý™JšÝ™\š[™ÈŠNÂˆKˆ[Ý™Yˆ
JHOˆÂˆYˆ
˜YÙÚ[™È	‰ˆ\Ë˜Ú[™ÙJBˆ\Ë˜Ú[™ÙJ\ËœÙ]˜[YJÈ\ËœÛY\‹˜ÛY[ÚY
JNÂˆKˆ˜YÙÙYˆ
JHOˆÂˆYˆ
\Ë˜Ú[™ÙJBˆ\Ë˜Ú[™ÙJ\ËœÙ]˜[YJÈ\ËœÛY\‹˜ÛY[ÚY
JNÂˆBˆJNÂˆ™]\›ˆ\ËœÛY\ŽÂˆBˆÙ]˜[YJ\˜Ù[YÙJHÂˆ\˜Ù[YÙHHX]›X^
X]›Z[ŠK\˜Ù[YÙJJNÂˆYˆ
\ËœÛ˜\ÊHÂˆ]Û˜\HHÈ\ËœÛ˜\ÎÂˆ][Ù[ÈH\˜Ù[YÙH	HÛ˜\ÂˆYˆ
[Ù[ÈÛ˜\
ˆ\ËœÛ˜\\˜Ù[YÙJBˆ\˜Ù[YÙHH\˜Ù[YÙHH[Ù[ÎÂˆ[ÙHYˆ
[Ù[ÈˆÛ˜\HÛ˜\
ˆ\ËœÛ˜\\˜Ù[YÙJBˆ\˜Ù[YÙHH\˜Ù[YÙHH[Ù[È
ÈÛ˜\Âˆ\˜Ù[YÙHHX]›X^
X]›Z[ŠK\˜Ù[YÙJJNÂˆBˆ\Ë˜[YKœÝ[KÚYHˆˆ
È\˜Ù[YÙH
ˆL
È‰HŽÂˆ™]\›ˆ\˜Ù[YÙNÂˆBˆNÂˆ[˜Ý[Ûˆš[™Ú]Û\ÜÊ[[Y[Û\ÜÓ˜[YJHÂˆ™]\›ˆ[[Y[™Ù][[Y[ÐžPÛ\ÜÓ˜[YJÛ\ÜÓ˜[YJVÌNÂˆBˆ[˜Ý[ÛˆÜ™X]Q[[Y[
[
HÂˆ]]ˆHØÝ[Y[˜Ü™X]Q[[Y[
™]ˆŠNÂˆ]‹š[›™\’SH[Âˆ™]\›ˆ]‹˜Ú[™[–ÌNÂˆBˆ[˜Ý[Ûˆ™[[Ý™PÛ\ÜÊ[[Y[ËÛ^žŠHÂˆ›Üˆ
]HHÈH[[Y[Ë›[™ÝÈJÊÊBˆ[[Y[ÖÚWK˜Û\ÜÓ\Ýœ™[[Ý™JÛ^žŠNÂˆBˆ[˜Ý[ÛˆÔÝš[™ÊØš™XÝ
HÂˆ™]\›ˆ”ÓÓ‹œÝš[™ÚYžJØš™XÝ
Kœ™\XÙJÉ‹ÙË‰˜[\ÈŠKœ™\XÙJÏÙË‰›ÈŠKœ™\XÙJÏ‹ÙË‰™ÝÈŠKœ™\XÙJÈ‹ÙË‰ˆÌÍÈŠKœ™\XÙJÉËÙË‰ˆÌÎNÈŠNÂˆBˆ˜\ˆ“Ó‘WÒS“‘T—ÓÕ‘TˆH™]ÈÛÛÜŠÎŒJNÂˆ˜\ˆ“Ó‘WÓÕUT—ÓÕ‘TˆH™]ÈÛÛÜŠKKKJNÂˆ˜\ˆ“Ó‘WÒS“‘TˆH™]ÈÛÛÜŠÎJNÂˆ˜\ˆ“Ó‘WÓÕUTˆH™]ÈÛÛÜŠKŽ
NÂ‚ˆËÈÜ[™K\^Y\‹ÜÜ˜ËÔ^Y\‘Y]Ü‹Âˆ[˜Ý[ÛˆØYØÜš\
\›
HÂˆ™]\›ˆ™]È›ÛZ\ÙJ
™\ÛÛ™K™Z™XÝ
HOˆÂˆÛÛœÝØÜš\HØÝ[Y[˜Ü™X]Q[[Y[
œØÜš\ŠNÂˆØÜš\œÜ˜ÈH\›ÂˆØÜš\›Û›ØYH

HOˆ™\ÛÛ™J
NÂˆØÜš\›Û™\œ›ÜˆH

HOˆ™Z™XÝ
™]È\œ›ÜŠØÜš\ØY\œ›Üˆ›Üˆ	Ý\›X
JNÂˆØÝ[Y[šXY˜\[™Ú[
ØÜš\
NÂˆJNÂˆBˆ[˜Ý[ÛˆØYÜÜÊ\›
HÂˆ™]\›ˆ™]È›ÛZ\ÙJ
™\ÛÛ™K™Z™XÝ
HOˆÂˆÛÛœÝ[šÈHØÝ[Y[˜Ü™X]Q[[Y[
›[šÈŠNÂˆ[šËš™YˆH\›Âˆ[šËœ™[HœÝ[\ÚY]ŽÂˆ[šË›Û›ØYH

HOˆ™\ÛÛ™J
NÂˆ[šË›Û™\œ›ÜˆH

HOˆ™Z™XÝ
™]È\œ›ÜŠÔÔÈØY\œ›Üˆ›Üˆ	Ý\›X
JNÂˆØÝ[Y[šXY˜\[™Ú[
[šÊNÂˆJNÂˆBˆ˜\ˆÔÜ[™T^Y\‘Y]ÜˆHÛ\ÜÈÂˆÛÛœÝXÝÜŠ\™[
HÂˆ\Ëœ\™[H\™[Âˆ\Ë›ØY

NÂˆBˆ™Yš^H[‚XY‚Ý[O‚˜›ÙHÈX\™Ú[ŽˆÈBÜÝ[O‚ÚXY‚›ÙO˜š[J
NÂˆÜÝš^HØ›ÙO˜ÂˆÛÙNÂˆ^Y\ŽÂˆ\Þ[˜ÈØY

HÂˆ]ØZ]›ÛZ\ÙK˜[
ÛØYØÜš\
šÎ‹ËÝÝÝË[œÙË˜ÛÛKØÛÙ[Z\œ›ÜKLKŒÛX‹ØÛÙ[Z\œ›Ü‹šœÈŠKØYÜÜÊšÎ‹ËÝÝÝË[œÙË˜ÛÛKØÛÙ[Z\œ›ÜKLKŒÛX‹ØÛÙ[Z\œ›Ü‹˜ÜÜÈŠWJNÂˆ\Ëœ™[™\Š\Ëœ\™[
NÂˆBˆ™[™\Š\™[
HÂˆ]ÛHH
ˆÊš[
‹Âˆ‚BBBO]ˆÝ[OH™\Ü^Nˆ›^È›^Y\™XÝ[ÛŽˆÛÛ[[ŽÈÚYˆL	NÈZYÚˆL	NÈ‚‚BBBBO]ˆÝ[OHÚYˆL	NÈZYÚˆL	HÙ]‚‚BBBBOYœ˜[YHÝ[OHÚYˆL	NÈZYÚˆL	NÈÝ][™Nˆ›Û™NÈ›Ü™\Žˆ›Û™NÈÚYœ˜[YO‚‚BBBOÙ]‚‚BBXˆ
NÂˆ\™[š[›™\’SHÛNÂˆ]ÛÙQ[[Y[H\™[˜Ú[™[–ÌK˜Ú[™[–ÌNÂˆ\Ëœ^Y\ˆH\™[˜Ú[™[–ÌK˜Ú[™[–ÌWNÂˆ™\]Y\Ý[š[X][Û‘œ˜[YJ

HOˆÂˆ\Ë˜ÛÙHHÛÙSZ\œ›ÜŠÛÙQ[[Y[Âˆ[™S[X™\œÎˆYKˆX”Ú^™NˆËˆ[™[[š]ˆËˆ[™[Ú]XœÎˆYKˆØÜ›Û˜\”Ý[Nˆ›˜]]™H‹ˆ[ÙNˆš[Z^Y‹ˆ[YNˆ›[Û›ÚØZH‚ˆJNÂˆ\Ë˜ÛÙK›ÛŠ˜Ú[™ÙH‹

HOˆÂˆ\ËœÝ\^Y\Š
NÂˆJNÂˆÛÙQ[[Y[˜Ú[™[–ÌKœÝ[KšZYÚHŒL	HŽÂˆ\ËœÙ]ÛÙJÔÜ[™T^Y\‘Y]Ü‹‘QUSÐÓÑJNÂˆJNÂˆBˆÙ]™P[™ÜÝš^
™Yš^ÜÝš^
HÂˆ\Ëœ™Yš^H™Yš^Âˆ\ËœÜÝš^HÜÝš^Âˆ\ËœÝ\^Y\Š
NÂˆBˆÙ]ÛÙJÛÙJHÂˆ\Ë˜ÛÙKœÙ]˜[YJÛÙJNÂˆ\ËœÝ\^Y\Š
NÂˆBˆ[Y\’YHÂˆÝ\^Y\Š
HÂˆÛX\•[Y[Ý]
\Ë[Y\’Y
NÂˆ\Ë[Y\’YHÙ][Y[Ý]


HOˆÂˆ]ÛÙHH\Ë˜ÛÙK™Ù]ØÊ
K™Ù]˜[YJ
NÂˆÛÙHH\Ëœ™Yš^
ÈÛÙH
È\ËœÜÝš^ÂˆÛÙHHÚ[™ÝË˜ØJÛÙJNÂˆ\Ëœ^Y\‹œÜ˜ÈHˆŽÂˆ\Ëœ^Y\‹œÜ˜ÈH™]N^Ú[Ø˜\ÙMˆ
ÈÛÙNÂˆKL
NÂˆBˆNÂˆ˜\ˆÜ[™T^Y\‘Y]ÜˆHÔÜ[™T^Y\‘Y]ÜŽÂˆ×ÜX›XÑšY[
Ü[™T^Y\‘Y]Ü‹‘QUSÐÓÑH‹ØÜš\Ü˜ÏHšÎ‹ËÙ\ÛÝ\šXÜÛÙØ\™K˜ÛÛKÙš[\ËÜÜ[™K\^Y\‹ÍŒKÜÜ[™K\^Y\‹šœÈÜØÜš\‚[šÈ™[HœÝ[\ÚY]ˆ™YHšÎ‹ËÙ\ÛÝ\šXÜÛÙØ\™K˜ÛÛKÙš[\ËÜÜ[™K\^Y\‹ÍŒKÜÜ[™K\^Y\‹˜ÜÜÈ‚‚]ˆYHœ^Y\‹XÛÛZ[™\ˆˆÝ[OHÚYˆLÎÈZYÚˆLšÈÙ]‚‚ØÜš\‚›™]ÈÜ[™K”Ü[™T^Y\Šœ^Y\‹XÛÛZ[™\ˆ‹Â‚ZœÛÛ•\›ˆšÎ‹ËÙ\ÛÝ\šXÜÛÙØ\™K˜ÛÛKÙš[\ËÙ^[\\ËÍŒKÜÜ[™X›ÞKÙ^ÜÜÜ[™X›ÞK\›ËšœÛÛˆ‹‚X]\Õ\›ˆšÎ‹ËÙ\ÛÝ\šXÜÛÙØ\™K˜ÛÛKÙš[\ËÙ^[\\ËÍŒKÜÜ[™X›ÞKÙ^ÜÜÜ[™X›ÞK\XK˜]\È‚ŸJNÂÜØÜš\‚‚BXš[J
JNÂˆ™]\›ˆ×ÝÐÛÛ[[Û’”ÊÜ˜×Ù^ÜÊNÂŸJJ
NÂ‹ËÈÈÛÝ\˜ÙSX\[™ÕT“\Ü[™K\^Y\‹šœË›X\