import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GalleryWork } from '../../config/siteConfig';

export type RoomThemeId = 'obsidian' | 'travertine' | 'gallery-white';
export type CameraPresetId =
  | 'center'
  | 'north'
  | 'east'
  | 'south'
  | 'west'
  | 'rangoli';

export interface WallSlotSpec {
  slotIndex: number;
  wall: 'north' | 'east' | 'south' | 'west';
  position: [number, number, number];
  rotationY: number;
  width: number;
  height: number;
  defaultWorkIndex: number;
}

export interface GallerySceneController {
  setTheme: (theme: RoomThemeId) => void;
  goToPreset: (preset: CameraPresetId) => void;
  focusArtworkSlot: (slotIndex: number) => void;
  swapSlotArtwork: (slotIndex: number, work: GalleryWork) => void;
  setAutoTour: (enabled: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

interface GallerySceneOptions {
  container: HTMLDivElement;
  works: GalleryWork[];
  rangoliImage: string;
  initialTheme: RoomThemeId;
  onSelectArtwork: (slotIndex: number, work: GalleryWork) => void;
  onAutoTourStop: () => void;
}

// Reusable module-scope math helpers (zero GC inside animation frames)
const _tmpCamPos = new THREE.Vector3();
const _tmpTargetPos = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();

const ROOM_SIZE = 13.6;
const ROOM_HALF = ROOM_SIZE / 2;
const ROOM_HEIGHT = 4.9;

// 12 museum-spaced wall slots spanning all 360 degrees (3 artworks per wall)
export const WALL_SLOTS: WallSlotSpec[] = [
  // North Wall (z = -ROOM_HALF) — Oil Paintings & Devotional Masterpieces
  { slotIndex: 0, wall: 'north', position: [-3.8, 2.35, -ROOM_HALF + 0.06], rotationY: 0, width: 2.0, height: 2.15, defaultWorkIndex: 0 },
  { slotIndex: 1, wall: 'north', position: [0, 2.4, -ROOM_HALF + 0.06], rotationY: 0, width: 2.35, height: 2.35, defaultWorkIndex: 13 },
  { slotIndex: 2, wall: 'north', position: [3.8, 2.35, -ROOM_HALF + 0.06], rotationY: 0, width: 2.0, height: 2.15, defaultWorkIndex: 12 },

  // East Wall (x = +ROOM_HALF) — Hyper-Realistic Charcoal Portraits
  { slotIndex: 3, wall: 'east', position: [ROOM_HALF - 0.06, 2.35, -3.8], rotationY: -Math.PI / 2, width: 1.95, height: 2.2, defaultWorkIndex: 1 },
  { slotIndex: 4, wall: 'east', position: [ROOM_HALF - 0.06, 2.4, 0], rotationY: -Math.PI / 2, width: 2.15, height: 2.35, defaultWorkIndex: 4 },
  { slotIndex: 5, wall: 'east', position: [ROOM_HALF - 0.06, 2.35, 3.8], rotationY: -Math.PI / 2, width: 1.95, height: 2.2, defaultWorkIndex: 2 },

  // South Wall (z = +ROOM_HALF) — Devotional Color Pencil & Watercolor
  { slotIndex: 6, wall: 'south', position: [3.8, 2.35, ROOM_HALF - 0.06], rotationY: Math.PI, width: 2.0, height: 2.15, defaultWorkIndex: 23 },
  { slotIndex: 7, wall: 'south', position: [0, 2.4, ROOM_HALF - 0.06], rotationY: Math.PI, width: 2.25, height: 2.3, defaultWorkIndex: 24 },
  { slotIndex: 8, wall: 'south', position: [-3.8, 2.35, ROOM_HALF - 0.06], rotationY: Math.PI, width: 2.0, height: 2.15, defaultWorkIndex: 14 },

  // West Wall (x = -ROOM_HALF) — Bespoke Portrait Studies & Rangoli Showcase
  { slotIndex: 9, wall: 'west', position: [-ROOM_HALF + 0.06, 2.35, 3.8], rotationY: Math.PI / 2, width: 1.95, height: 2.2, defaultWorkIndex: 11 },
  { slotIndex: 10, wall: 'west', position: [-ROOM_HALF + 0.06, 2.4, 0], rotationY: Math.PI / 2, width: 2.2, height: 2.3, defaultWorkIndex: 22 },
  { slotIndex: 11, wall: 'west', position: [-ROOM_HALF + 0.06, 2.35, -3.8], rotationY: Math.PI / 2, width: 1.95, height: 2.2, defaultWorkIndex: 3 },
];

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  center: { pos: [0, 2.15, 0.35], target: [0, 2.25, -4.5] },
  north: { pos: [0, 2.25, -1.3], target: [0, 2.35, -ROOM_HALF] },
  east: { pos: [1.3, 2.25, 0], target: [ROOM_HALF, 2.35, 0] },
  south: { pos: [0, 2.25, 1.3], target: [0, 2.35, ROOM_HALF] },
  west: { pos: [-1.3, 2.25, 0], target: [-ROOM_HALF, 2.35, 0] },
  rangoli: { pos: [0, 3.15, 2.55], target: [0, 0.08, 0] },
};

const THEME_PALETTES: Record<
  RoomThemeId,
  {
    wallBase: string;
    wallAccent: string;
    ceilingColor: number;
    trimColor: number;
    floorBase: string;
    floorPlankAlt: string;
    floorGroove: string;
    fogColor: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    ambientIntensity: number;
  }
> = {
  obsidian: {
    wallBase: '#18181b',
    wallAccent: '#222227',
    ceilingColor: 0x0f0f12,
    trimColor: 0x101013,
    floorBase: '#2a2119',
    floorPlankAlt: '#34291f',
    floorGroove: '#17110c',
    fogColor: 0x09090b,
    hemiSky: 0xd8d6de,
    hemiGround: 0x2b221a,
    hemiIntensity: 0.72,
    ambientIntensity: 0.42,
  },
  travertine: {
    wallBase: '#d6cdc0',
    wallAccent: '#cbc0b0',
    ceilingColor: 0xe6dfd4,
    trimColor: 0x8e806e,
    floorBase: '#5b4634',
    floorPlankAlt: '#68513d',
    floorGroove: '#3e2f22',
    fogColor: 0xcfc5b6,
    hemiSky: 0xfff8ee,
    hemiGround: 0x6b5643,
    hemiIntensity: 1.05,
    ambientIntensity: 0.56,
  },
  'gallery-white': {
    wallBase: '#eae8e2',
    wallAccent: '#dfddd5',
    ceilingColor: 0xf4f2ed,
    trimColor: 0xbcb8af,
    floorBase: '#9a8267',
    floorPlankAlt: '#a89074',
    floorGroove: '#77634c',
    fogColor: 0xe5e3dc,
    hemiSky: 0xffffff,
    hemiGround: 0x8d7b66,
    hemiIntensity: 1.12,
    ambientIntensity: 0.62,
  },
};

/** Detect software WebGL once via GPU renderer string (never userAgent). */
function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/** Generate subtle Venetian plaster wall CanvasTexture. */
function createPlasterWallTexture(
  baseHex: string,
  accentHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    // Soft organic lime-plaster trowel mottling
    for (let i = 0; i < 160; i++) {
      const x = (i * 97) % 512;
      const y = (i * 151) % 512;
      const r = 34 + (i % 56);
      const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
      grad.addColorStop(0, accentHex);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle vertical architectural shadow veining
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#000000';
    for (let x = 0; x < 512; x += 128) {
      ctx.fillRect(x, 0, 1, 512);
    }
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1.5);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Generate luxury hardwood parquet floor CanvasTexture. */
function createParquetFloorTexture(
  baseHex: string,
  altHex: string,
  grooveHex: string,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = grooveHex;
    ctx.fillRect(0, 0, 512, 512);

    const cols = 4;
    const rows = 8;
    const pw = 512 / cols;
    const ph = 512 / rows;

    for (let r = 0; r < rows; r++) {
      const offset = r % 2 === 0 ? 0 : pw * 0.5;
      for (let c = -1; c <= cols; c++) {
        const x = c * pw + offset;
        const y = r * ph;
        ctx.fillStyle = (r + c) % 2 === 0 ? baseHex : altHex;
        ctx.fillRect(x + 1.5, y + 1.5, pw - 3, ph - 3);

        // Fine wood grain lines
        ctx.strokeStyle = grooveHex;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = 1;
        for (let g = 6; g < ph - 4; g += 8) {
          ctx.beginPath();
          ctx.moveTo(x + 2, y + g);
          ctx.lineTo(x + pw - 2, y + g + ((c % 3) - 1) * 1.5);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4.5, 4.5);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Create radial contact shadow texture for grounded benches & plinths. */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, 'rgba(0,0,0,0.68)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export function initInterior360Scene(
  options: GallerySceneOptions,
): GallerySceneController {
  const {
    container,
    works,
    rangoliImage,
    initialTheme,
    onSelectArtwork,
    onAutoTourStop,
  } = options;

  const isSoftwareGl = detectSoftwareWebGL();
  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  // Scene & Fog
  const scene = new THREE.Scene();
  const startPalette = THEME_PALETTES[initialTheme];
  scene.background = new THREE.Color(startPalette.fogColor);
  scene.fog = new THREE.FogExp2(startPalette.fogColor, 0.022);

  // Camera positioned at gallery eye level inside the room
  const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 45);
  camera.position.set(...CAMERA_PRESETS.center.pos);

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.cursor = 'grab';
  container.appendChild(renderer.domElement);

  const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

  // Procedural Studio Environment Map for realistic brass & satin reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.55;
  roomEnv.dispose();
  pmremGenerator.dispose();

  // Controls: 360-degree interior panoramic orbit + comfortable zoom inside room
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...CAMERA_PRESETS.center.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.rotateSpeed = -0.45; // Natural drag-to-look-around panoramic feel
  controls.zoomSpeed = 0.7;
  controls.minDistance = 0.25;
  controls.maxDistance = 5.4;
  controls.minPolarAngle = Math.PI * 0.22;
  controls.maxPolarAngle = Math.PI * 0.78;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.55;
  controls.update();

  // Lighting Rig (Balanced warm/cool museum illumination, <= 2 shadow casters)
  const hemiLight = new THREE.HemisphereLight(
    startPalette.hemiSky,
    startPalette.hemiGround,
    startPalette.hemiIntensity,
  );
  hemiLight.position.set(0, ROOM_HEIGHT, 0);
  scene.add(hemiLight);

  const ambientLight = new THREE.AmbientLight(
    0xfff6ea,
    startPalette.ambientIntensity,
  );
  scene.add(ambientLight);

  // Warm overhead museum key light
  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.15);
  keyLight.position.set(2.5, ROOM_HEIGHT - 0.3, 2.0);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 18;
  keyLight.shadow.camera.left = -7.5;
  keyLight.shadow.camera.right = 7.5;
  keyLight.shadow.camera.top = 7.5;
  keyLight.shadow.camera.bottom = -7.5;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  // Four warm wall-wash gallery point lights illuminating all 4 exhibition walls evenly
  const wallLightPositions: [number, number, number][] = [
    [0, 3.9, -4.4],
    [4.4, 3.9, 0],
    [0, 3.9, 4.4],
    [-4.4, 3.9, 0],
  ];
  const wallLights: THREE.PointLight[] = wallLightPositions.map(([x, y, z]) => {
    const pt = new THREE.PointLight(0xffeed4, 7.5, 13, 1.55);
    pt.position.set(x, y, z);
    scene.add(pt);
    return pt;
  });

  // Track resources for clean unmount disposal
  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];
  const disposableTextures: THREE.Texture[] = [envRenderTarget.texture];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposableGeometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposableMaterials.push(m);
    return m;
  };

  // Shared PBR Materials
  let wallTexture = createPlasterWallTexture(
    startPalette.wallBase,
    startPalette.wallAccent,
    maxAnisotropy,
  );
  let floorTexture = createParquetFloorTexture(
    startPalette.floorBase,
    startPalette.floorPlankAlt,
    startPalette.floorGroove,
    maxAnisotropy,
  );
  disposableTextures.push(wallTexture, floorTexture);

  const wallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: wallTexture,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTexture,
      roughness: 0.36,
      metalness: 0.08,
    }),
  );
  const ceilingMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: startPalette.ceilingColor,
      roughness: 0.92,
      metalness: 0.02,
    }),
  );
  const trimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: startPalette.trimColor,
      roughness: 0.55,
      metalness: 0.14,
    }),
  );
  const brassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xcfb68e,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.35,
    }),
  );
  const frameOuterMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161413,
      roughness: 0.42,
      metalness: 0.18,
    }),
  );
  const matboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xebe6dd,
      roughness: 0.9,
      metalness: 0.0,
    }),
  );
  const lightBulbEmissiveMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff5e4,
      emissive: 0xffdca8,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    }),
  );

  // =========================================================================
  // Architectural Shell: Floor, 4 Walls, Coffered Ceiling, Baseboards, Pilasters
  // =========================================================================
  const floorMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(ROOM_SIZE, ROOM_SIZE)),
    floorMat,
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const ceilingMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(ROOM_SIZE, ROOM_SIZE)),
    ceilingMat,
  );
  ceilingMesh.position.y = ROOM_HEIGHT;
  ceilingMesh.rotation.x = Math.PI / 2;
  scene.add(ceilingMesh);

  // Recessed illuminated ceiling cove frame (multi-part architectural detail)
  const coveGroup = new THREE.Group();
  const coveOuterSize = 8.4;
  const coveBarGeoLong = trackGeo(new THREE.BoxGeometry(coveOuterSize, 0.22, 0.28));
  const coveBarGeoSide = trackGeo(new THREE.BoxGeometry(0.28, 0.22, coveOuterSize));
  const coveNorth = new THREE.Mesh(coveBarGeoLong, trimMat);
  coveNorth.position.set(0, ROOM_HEIGHT - 0.11, -coveOuterSize / 2);
  const coveSouth = new THREE.Mesh(coveBarGeoLong, trimMat);
  coveSouth.position.set(0, ROOM_HEIGHT - 0.11, coveOuterSize / 2);
  const coveWest = new THREE.Mesh(coveBarGeoSide, trimMat);
  coveWest.position.set(-coveOuterSize / 2, ROOM_HEIGHT - 0.11, 0);
  const coveEast = new THREE.Mesh(coveBarGeoSide, trimMat);
  coveEast.position.set(coveOuterSize / 2, ROOM_HEIGHT - 0.11, 0);
  coveGroup.add(coveNorth, coveSouth, coveWest, coveEast);

  // Warm recessed ceiling light strips along the inner cove edge
  const coveGlowGeoLong = trackGeo(new THREE.BoxGeometry(coveOuterSize - 0.4, 0.04, 0.06));
  const coveGlowGeoSide = trackGeo(new THREE.BoxGeometry(0.06, 0.04, coveOuterSize - 0.4));
  const glowN = new THREE.Mesh(coveGlowGeoLong, lightBulbEmissiveMat);
  glowN.position.set(0, ROOM_HEIGHT - 0.18, -coveOuterSize / 2 + 0.16);
  const glowS = new THREE.Mesh(coveGlowGeoLong, lightBulbEmissiveMat);
  glowS.position.set(0, ROOM_HEIGHT - 0.18, coveOuterSize / 2 - 0.16);
  const glowW = new THREE.Mesh(coveGlowGeoSide, lightBulbEmissiveMat);
  glowW.position.set(-coveOuterSize / 2 + 0.16, ROOM_HEIGHT - 0.18, 0);
  const glowE = new THREE.Mesh(coveGlowGeoSide, lightBulbEmissiveMat);
  glowE.position.set(coveOuterSize / 2 - 0.16, ROOM_HEIGHT - 0.18, 0);
  coveGroup.add(glowN, glowS, glowW, glowE);
  scene.add(coveGroup);

  // 4 Walls + Baseboards + Crown Moldings
  const wallGeo = trackGeo(new THREE.PlaneGeometry(ROOM_SIZE, ROOM_HEIGHT));
  const baseboardGeo = trackGeo(new THREE.BoxGeometry(ROOM_SIZE, 0.18, 0.06));
  const crownGeo = trackGeo(new THREE.BoxGeometry(ROOM_SIZE, 0.14, 0.08));

  const wallConfigs: { pos: [number, number, number]; rotY: number }[] = [
    { pos: [0, ROOM_HEIGHT / 2, -ROOM_HALF], rotY: 0 },
    { pos: [ROOM_HALF, ROOM_HEIGHT / 2, 0], rotY: -Math.PI / 2 },
    { pos: [0, ROOM_HEIGHT / 2, ROOM_HALF], rotY: Math.PI },
    { pos: [-ROOM_HALF, ROOM_HEIGHT / 2, 0], rotY: Math.PI / 2 },
  ];

  wallConfigs.forEach(({ pos, rotY }) => {
    const wallGroup = new THREE.Group();
    wallGroup.position.set(pos[0], 0, pos[2]);
    wallGroup.rotation.y = rotY;

    const wall = new THREE.Mesh(wallGeo, wallMat);
    wall.position.y = ROOM_HEIGHT / 2;
    wall.receiveShadow = true;
    wallGroup.add(wall);

    const baseboard = new THREE.Mesh(baseboardGeo, trimMat);
    baseboard.position.set(0, 0.09, 0.03);
    wallGroup.add(baseboard);

    const brassBaseLine = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(ROOM_SIZE, 0.016, 0.068)),
      brassMat,
    );
    brassBaseLine.position.set(0, 0.185, 0.03);
    wallGroup.add(brassBaseLine);

    const crown = new THREE.Mesh(crownGeo, trimMat);
    crown.position.set(0, ROOM_HEIGHT - 0.07, 0.04);
    wallGroup.add(crown);

    scene.add(wallGroup);
  });

  // 4 Corner Architectural Pilasters
  const pilasterGeo = trackGeo(new THREE.BoxGeometry(0.36, ROOM_HEIGHT, 0.36));
  const corners: [number, number][] = [
    [-ROOM_HALF + 0.16, -ROOM_HALF + 0.16],
    [ROOM_HALF - 0.16, -ROOM_HALF + 0.16],
    [ROOM_HALF - 0.16, ROOM_HALF - 0.16],
    [-ROOM_HALF + 0.16, ROOM_HALF - 0.16],
  ];
  corners.forEach(([cx, cz]) => {
    const pilaster = new THREE.Mesh(pilasterGeo, trimMat);
    pilaster.position.set(cx, ROOM_HEIGHT / 2, cz);
    scene.add(pilaster);
  });

  // =========================================================================
  // Centerpiece Floor Rangoli Medallion + Ceremonial Brass Diya Sconces
  // =========================================================================
  const textureLoader = new THREE.TextureLoader();
  textureLoader.setCrossOrigin('anonymous');

  const rangoliGroup = new THREE.Group();
  // Slight Y elevation (>= 0.02) prevents floor coplanar Z-fighting
  const plinthMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x121215,
      roughness: 0.55,
      metalness: 0.15,
    }),
  );
  const plinthDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.75, 1.82, 0.05, 64)),
    plinthMat,
  );
  plinthDisc.position.y = 0.025;
  plinthDisc.receiveShadow = true;
  rangoliGroup.add(plinthDisc);

  const brassRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.76, 0.028, 16, 64)),
    brassMat,
  );
  brassRing.rotation.x = Math.PI / 2;
  brassRing.position.y = 0.055;
  rangoliGroup.add(brassRing);

  const rangoliSurfaceMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.72,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const rangoliPlane = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(1.66, 64)),
    rangoliSurfaceMat,
  );
  rangoliPlane.rotation.x = -Math.PI / 2;
  rangoliPlane.position.y = 0.056;
  rangoliGroup.add(rangoliPlane);

  textureLoader.load(rangoliImage, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    disposableTextures.push(tex);
    rangoliSurfaceMat.map = tex;
    rangoliSurfaceMat.needsUpdate = true;
    requestRender();
  });

  // 8 ceremonial brass diya lamps encircling the Rangoli floor plinth
  const diyaBowlGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.045, 0.055, 18));
  const flameGeo = trackGeo(new THREE.ConeGeometry(0.026, 0.075, 12));
  const flameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffc86b,
      emissive: 0xff9f33,
      emissiveIntensity: 3.2,
      roughness: 0.15,
    }),
  );
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rx = Math.cos(angle) * 1.92;
    const rz = Math.sin(angle) * 1.92;
    const diya = new THREE.Group();
    diya.position.set(rx, 0, rz);

    const bowl = new THREE.Mesh(diyaBowlGeo, brassMat);
    bowl.position.y = 0.028;
    diya.add(bowl);

    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.y = 0.088;
    diya.add(flame);

    rangoliGroup.add(diya);
  }
  scene.add(rangoliGroup);

  // =========================================================================
  // Multi-Part Luxury Museum Gallery Bench (Composite 7-Part Group)
  // =========================================================================
  const contactShadowTex = createContactShadowTexture();
  disposableTextures.push(contactShadowTex);

  function createGalleryBench(x: number, z: number, rotY: number): THREE.Group {
    const bench = new THREE.Group();
    bench.position.set(x, 0, z);
    bench.rotation.y = rotY;

    const walnutMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2c1f16,
        roughness: 0.45,
        metalness: 0.08,
      }),
    );
    const leatherMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x171514,
        roughness: 0.62,
        metalness: 0.06,
      }),
    );

    // Contact shadow grounding plane
    const shadowPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.8, 1.35)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: contactShadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.48,
        }),
      ),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.015;
    bench.add(shadowPlane);

    // Hardwood frame plinth
    const baseFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.15, 0.09, 0.72)),
      walnutMat,
    );
    baseFrame.position.y = 0.34;
    baseFrame.castShadow = true;
    baseFrame.receiveShadow = true;
    bench.add(baseFrame);

    // Tufted matte-black leather seat cushion
    const cushion = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.1, 0.14, 0.68)),
      leatherMat,
    );
    cushion.position.y = 0.45;
    cushion.castShadow = true;
    bench.add(cushion);

    // Brass accent trim strip
    const brassStrip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.17, 0.016, 0.74)),
      brassMat,
    );
    brassStrip.position.y = 0.385;
    bench.add(brassStrip);

    // 4 tapered dark-steel & brass-footed legs sitting flush at y = 0
    const legGeo = trackGeo(new THREE.CylinderGeometry(0.028, 0.02, 0.3, 12));
    const footGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.045, 12));
    const legOffsets: [number, number][] = [
      [-0.92, -0.25],
      [0.92, -0.25],
      [-0.92, 0.25],
      [0.92, 0.25],
    ];
    legOffsets.forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, frameOuterMat);
      leg.position.set(lx, 0.15, lz);
      leg.castShadow = true;
      bench.add(leg);

      const foot = new THREE.Mesh(footGeo, brassMat);
      foot.position.set(lx, 0.022, lz);
      bench.add(foot);
    });

    return bench;
  }

  scene.add(createGalleryBench(0, 3.45, 0));
  scene.add(createGalleryBench(0, -3.45, Math.PI));

  // =========================================================================
  // 12 Multi-Part Framed Artworks Hung Around All 4 Walls (Click-to-Inspect)
  // =========================================================================
  interface ArtworkSlotRuntime {
    spec: WallSlotSpec;
    work: GalleryWork;
    group: THREE.Group;
    artMesh: THREE.Mesh;
    artMat: THREE.MeshStandardMaterial;
    highlightFrame: THREE.Mesh;
  }

  const slotRuntimes: ArtworkSlotRuntime[] = [];
  const clickableMeshes: THREE.Mesh[] = [];
  const loadedTextureCache = new Map<string, THREE.Texture>();

  function loadArtTexture(url: string, onLoaded: (tex: THREE.Texture) => void) {
    const cached = loadedTextureCache.get(url);
    if (cached) {
      onLoaded(cached);
      return;
    }
    textureLoader.load(url, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      loadedTextureCache.set(url, tex);
      disposableTextures.push(tex);
      onLoaded(tex);
      requestRender();
    });
  }

  WALL_SLOTS.forEach((spec) => {
    const initialWork =
      works[spec.defaultWorkIndex % works.length] || works[0];

    const frameGroup = new THREE.Group();
    frameGroup.position.set(...spec.position);
    frameGroup.rotation.y = spec.rotationY;

    const frameDepth = 0.095;
    const borderThick = 0.09;
    const matPadding = 0.11;

    // 1. Backing board / frame outer silhouette
    const backing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(spec.width, spec.height, frameDepth)),
      frameOuterMat,
    );
    backing.castShadow = true;
    backing.receiveShadow = true;
    frameGroup.add(backing);

    // 2. Sculpted bevel rails (4 distinct molding bars)
    const railTop = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(spec.width + 0.04, borderThick, frameDepth + 0.025)),
      frameOuterMat,
    );
    railTop.position.set(0, spec.height / 2 - borderThick / 2, 0.01);
    const railBottom = railTop.clone();
    railBottom.position.set(0, -spec.height / 2 + borderThick / 2, 0.01);

    const railLeft = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(borderThick, spec.height, frameDepth + 0.025)),
      frameOuterMat,
    );
    railLeft.position.set(-spec.width / 2 + borderThick / 2, 0, 0.01);
    const railRight = railLeft.clone();
    railRight.position.set(spec.width / 2 - borderThick / 2, 0, 0.01);
    frameGroup.add(railTop, railBottom, railLeft, railRight);

    // 3. Fine brushed-brass inner fillet lip (accent hover highlight)
    const brassFilletMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd4bc94,
        metalness: 0.9,
        roughness: 0.22,
        emissive: 0x000000,
      }),
    );
    const fillet = new THREE.Mesh(
      trackGeo(
        new THREE.BoxGeometry(
          spec.width - borderThick * 1.85,
          spec.height - borderThick * 1.85,
          0.02,
        ),
      ),
      brassFilletMat,
    );
    fillet.position.set(0, 0, frameDepth / 2 + 0.002);
    frameGroup.add(fillet);

    // 4. Archival ivory passe-partout matboard
    const matW = spec.width - borderThick * 2.1;
    const matH = spec.height - borderThick * 2.1;
    const matboard = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(matW, matH)),
      matboardMat,
    );
    matboard.position.set(0, 0, frameDepth / 2 + 0.015);
    frameGroup.add(matboard);

    // 5. Artwork Canvas Plane (raycast target!)
    const artW = matW - matPadding * 2;
    const artH = matH - matPadding * 2;
    const artMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.58,
        metalness: 0.02,
      }),
    );
    const artMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(artW, artH)),
      artMat,
    );
    artMesh.position.set(0, 0, frameDepth / 2 + 0.022);
    artMesh.userData = { slotIndex: spec.slotIndex };
    frameGroup.add(artMesh);
    clickableMeshes.push(artMesh);

    // 6. Overhead Brass Gallery Picture-Light Fixture (3-part composite)
    const lampArm = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 10)),
      brassMat,
    );
    lampArm.rotation.x = Math.PI / 2;
    lampArm.position.set(0, spec.height / 2 + 0.22, 0.16);
    frameGroup.add(lampArm);

    const lampHood = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.56, 14)),
      brassMat,
    );
    lampHood.rotation.z = Math.PI / 2;
    lampHood.position.set(0, spec.height / 2 + 0.22, 0.33);
    frameGroup.add(lampHood);

    const lampGlow = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.018, 0.024)),
      lightBulbEmissiveMat,
    );
    lampGlow.position.set(0, spec.height / 2 + 0.195, 0.33);
    frameGroup.add(lampGlow);

    // 7. Gallery Wall Nameplate Plaque below artwork
    const plaque = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.13, 0.018)),
      brassMat,
    );
    plaque.position.set(0, -spec.height / 2 - 0.19, 0.01);
    frameGroup.add(plaque);

    scene.add(frameGroup);

    const runtime: ArtworkSlotRuntime = {
      spec,
      work: initialWork,
      group: frameGroup,
      artMesh,
      artMat,
      highlightFrame: fillet,
    };
    slotRuntimes.push(runtime);

    loadArtTexture(initialWork.image, (tex) => {
      artMat.map = tex;
      artMat.needsUpdate = true;
    });
  });

  // =========================================================================
  // Smooth Camera Transition State & Render-on-Demand Pacing
  // =========================================================================
  let transitionActive = false;
  const desiredCamPos = new THREE.Vector3(...CAMERA_PRESETS.center.pos);
  const desiredTarget = new THREE.Vector3(...CAMERA_PRESETS.center.target);
  let autoTourEnabled = false;
  let hoveredSlot: number | null = null;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let lastHoverCheck = 0;

  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;
  let disposed = false;
  const clock = new THREE.Clock();

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function requestRender() {
    if (disposed) return;
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = requestAnimationFrame(() => {
      if (disposed) return;
      renderDirty = false;
      const dt = Math.min(clock.getDelta(), 0.05);

      let keepAnimating = false;

      if (transitionActive) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          desiredCamPos.x,
          5.2,
          dt,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          desiredCamPos.y,
          5.2,
          dt,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          desiredCamPos.z,
          5.2,
          dt,
        );

        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          desiredTarget.x,
          5.6,
          dt,
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          desiredTarget.y,
          5.6,
          dt,
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          desiredTarget.z,
          5.6,
          dt,
        );

        if (
          camera.position.distanceTo(desiredCamPos) < 0.025 &&
          controls.target.distanceTo(desiredTarget) < 0.025
        ) {
          camera.position.copy(desiredCamPos);
          controls.target.copy(desiredTarget);
          transitionActive = false;
        } else {
          keepAnimating = true;
        }
      }

      // Keep camera safely inside room boundaries
      camera.position.x = THREE.MathUtils.clamp(
        camera.position.x,
        -ROOM_HALF + 0.9,
        ROOM_HALF - 0.9,
      );
      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z,
        -ROOM_HALF + 0.9,
        ROOM_HALF - 0.9,
      );
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.0, ROOM_HEIGHT - 0.7);

      const controlsChanged = controls.update();
      if (controlsChanged || (autoTourEnabled && !isSoftwareGl)) {
        keepAnimating = true;
      }

      renderer.render(scene, camera);

      const done = () => {
        renderBusy = false;
        if (renderDirty || keepAnimating) {
          requestRender();
        }
      };

      if (isSoftwareGl) afterDraw(done);
      else done();
    });
  }

  // Cancel scripted camera transitions immediately when user drags
  const onControlStart = () => {
    transitionActive = false;
    renderer.domElement.style.cursor = 'grabbing';
    if (autoTourEnabled) {
      autoTourEnabled = false;
      controls.autoRotate = false;
      onAutoTourStop();
    }
    requestRender();
  };

  const onControlEnd = () => {
    renderer.domElement.style.cursor = hoveredSlot !== null ? 'pointer' : 'grab';
    requestRender();
  };

  const onControlChange = () => {
    requestRender();
  };

  controls.addEventListener('start', onControlStart);
  controls.addEventListener('end', onControlEnd);
  controls.addEventListener('change', onControlChange);

  // Raycasting for artwork hover highlight & click-to-inspect
  const raycaster = new THREE.Raycaster();

  const updatePointerNdc = (e: PointerEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  const onPointerDown = (e: PointerEvent) => {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
  };

  const onPointerMove = (e: PointerEvent) => {
    const now = performance.now();
    if (now - lastHoverCheck < 50) return;
    lastHoverCheck = now;

    updatePointerNdc(e);
    raycaster.setFromCamera(_rayMouse, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);

    const nextHover =
      hits.length > 0 ? (hits[0].object.userData.slotIndex as number) : null;

    if (nextHover !== hoveredSlot) {
      if (hoveredSlot !== null) {
        const prevMat = slotRuntimes[hoveredSlot]?.highlightFrame
          .material as THREE.MeshPhysicalMaterial;
        if (prevMat) prevMat.emissive.setHex(0x000000);
      }
      hoveredSlot = nextHover;
      if (hoveredSlot !== null) {
        const curMat = slotRuntimes[hoveredSlot]?.highlightFrame
          .material as THREE.MeshPhysicalMaterial;
        if (curMat) curMat.emissive.setHex(0x6b5839);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        renderer.domElement.style.cursor = 'grab';
      }
      requestRender();
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
    if (dist > 6) return; // Dragged to orbit, not a click

    updatePointerNdc(e);
    raycaster.setFromCamera(_rayMouse, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0) {
      const slotIdx = hits[0].object.userData.slotIndex as number;
      const runtime = slotRuntimes[slotIdx];
      if (runtime) {
        focusArtworkSlot(slotIdx);
        onSelectArtwork(slotIdx, runtime.work);
      }
    }
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerup', onPointerUp);

  // Public controller actions
  function focusArtworkSlot(slotIndex: number) {
    const runtime = slotRuntimes[slotIndex];
    if (!runtime) return;

    const { position, rotationY } = runtime.spec;
    _tmpTargetPos.set(position[0], position[1], position[2]);
    // Step 2.65m inward along the wall normal so the painting fills the frame cleanly
    _tmpCamPos.set(
      position[0] + Math.sin(rotationY) * 2.65,
      position[1] - 0.05,
      position[2] + Math.cos(rotationY) * 2.65,
    );

    desiredTarget.copy(_tmpTargetPos);
    desiredCamPos.copy(_tmpCamPos);
    transitionActive = true;
    autoTourEnabled = false;
    controls.autoRotate = false;
    onAutoTourStop();
    clock.getDelta();
    requestRender();
  }

  function goToPreset(preset: CameraPresetId) {
    const cfg = CAMERA_PRESETS[preset];
    desiredCamPos.set(...cfg.pos);
    desiredTarget.set(...cfg.target);
    transitionActive = true;
    clock.getDelta();
    requestRender();
  }

  function setTheme(theme: RoomThemeId) {
    const p = THEME_PALETTES[theme];
    const nextWallTex = createPlasterWallTexture(
      p.wallBase,
      p.wallAccent,
      maxAnisotropy,
    );
    const nextFloorTex = createParquetFloorTexture(
      p.floorBase,
      p.floorPlankAlt,
      p.floorGroove,
      maxAnisotropy,
    );

    wallTexture.dispose();
    floorTexture.dispose();
    wallTexture = nextWallTex;
    floorTexture = nextFloorTex;
    disposableTextures.push(wallTexture, floorTexture);

    wallMat.map = wallTexture;
    wallMat.needsUpdate = true;

    floorMat.map = floorTexture;
    floorMat.needsUpdate = true;

    ceilingMat.color.setHex(p.ceilingColor);
    trimMat.color.setHex(p.trimColor);
    scene.background = new THREE.Color(p.fogColor);
    scene.fog = new THREE.FogExp2(p.fogColor, 0.022);
    hemiLight.color.setHex(p.hemiSky);
    hemiLight.groundColor.setHex(p.hemiGround);
    hemiLight.intensity = p.hemiIntensity;
    ambientLight.intensity = p.ambientIntensity;

    wallLights.forEach((l) => {
      l.intensity = theme === 'obsidian' ? 7.5 : 5.4;
    });

    requestRender();
  }

  function swapSlotArtwork(slotIndex: number, work: GalleryWork) {
    const runtime = slotRuntimes[slotIndex];
    if (!runtime) return;
    runtime.work = work;
    loadArtTexture(work.image, (tex) => {
      runtime.artMat.map = tex;
      runtime.artMat.needsUpdate = true;
    });
  }

  function setAutoTour(enabled: boolean) {
    autoTourEnabled = enabled && !isSoftwareGl;
    controls.autoRotate = autoTourEnabled;
    if (autoTourEnabled) {
      transitionActive = false;
      controls.target.set(0, 2.2, 0);
      camera.position.set(0, 2.15, 0.45);
      controls.update();
    }
    clock.getDelta();
    requestRender();
  }

  function resize() {
    if (disposed) return;
    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 320);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    requestRender();
  }

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(container);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }
  requestRender();

  function dispose() {
    disposed = true;
    cancelAnimationFrame(frameId);
    window.clearTimeout(frameId);
    resizeObserver.disconnect();
    controls.removeEventListener('start', onControlStart);
    controls.removeEventListener('end', onControlEnd);
    controls.removeEventListener('change', onControlChange);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointermove', onPointerMove);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    controls.dispose();
    disposableGeometries.forEach((g) => g.dispose());
    disposableMaterials.forEach((m) => m.dispose());
    disposableTextures.forEach((t) => t.dispose());
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  }

  return {
    setTheme,
    goToPreset,
    focusArtworkSlot,
    swapSlotArtwork,
    setAutoTour,
    resize,
    dispose,
  };
}
