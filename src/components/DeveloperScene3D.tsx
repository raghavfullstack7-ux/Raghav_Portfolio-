import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface DeveloperScene3DProps {
  autoRotate: boolean;
  resetTrigger: number;
}

const _vec3 = new THREE.Vector3();

function detectSoftwareGl(): boolean {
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

function createCodeScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0d0c12';
  ctx.fillRect(0, 0, 512, 320);

  // Top tab bar
  ctx.fillStyle = '#17151f';
  ctx.fillRect(0, 0, 512, 28);
  ctx.fillStyle = '#5eead4';
  ctx.fillRect(14, 24, 88, 3);
  ctx.fillStyle = '#eae5ec';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('App.tsx', 26, 18);
  ctx.fillStyle = '#766f7d';
  ctx.fillText('Scene3D.tsx', 122, 18);

  // Sidebar
  ctx.fillStyle = '#110f17';
  ctx.fillRect(0, 28, 84, 292);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i === 2 ? '#5eead4' : '#322d3d';
    ctx.fillRect(14, 48 + i * 24, 42 + (i % 3) * 10, 6);
  }

  // Code lines
  const palette = ['#5eead4', '#eae5ec', '#93c5fd', '#fcd34d', '#a7a0ae'];
  for (let row = 0; row < 14; row++) {
    const y = 50 + row * 18;
    const indent = (row % 4 === 0 ? 0 : row % 2 === 0 ? 20 : 38) + 104;
    let x = indent;
    const segs = 2 + (row % 3);
    for (let s = 0; s < segs; s++) {
      const w = 28 + ((row * 17 + s * 31) % 68);
      ctx.fillStyle = palette[(row + s) % palette.length];
      ctx.globalAlpha = s === 0 ? 0.92 : 0.72;
      ctx.fillRect(x, y, w, 6);
      x += w + 10;
      if (x > 470) break;
    }
  }
  ctx.globalAlpha = 1;

  // Soft accent corner glow
  const grad = ctx.createRadialGradient(420, 240, 10, 420, 240, 140);
  grad.addColorStop(0, 'rgba(94,234,212,0.16)');
  grad.addColorStop(1, 'rgba(94,234,212,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createTimelineScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0c0b10';
  ctx.fillRect(0, 0, 512, 320);

  // Preview viewport window
  ctx.fillStyle = '#14121b';
  ctx.fillRect(18, 18, 476, 152);
  const grad = ctx.createLinearGradient(18, 18, 494, 170);
  grad.addColorStop(0, 'rgba(20,184,166,0.28)');
  grad.addColorStop(0.55, 'rgba(11,8,12,0.6)');
  grad.addColorStop(1, 'rgba(242,183,5,0.26)');
  ctx.fillStyle = grad;
  ctx.fillRect(18, 18, 476, 152);

  // Play circle inside viewport
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 94, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.beginPath();
  ctx.moveTo(250, 84);
  ctx.lineTo(266, 94);
  ctx.lineTo(250, 104);
  ctx.closePath();
  ctx.fill();

  // Timeline ruler
  ctx.fillStyle = '#191622';
  ctx.fillRect(18, 182, 476, 18);
  for (let x = 28; x < 488; x += 24) {
    ctx.fillStyle = '#524b60';
    ctx.fillRect(x, 188, 1.5, 8);
  }

  // Video & audio tracks
  const tracks = [
    { y: 210, color: '#5eead4', blocks: [[24, 140], [174, 190], [374, 110]] },
    { y: 242, color: '#f2b705', blocks: [[54, 96], [220, 150], [390, 80]] },
    { y: 274, color: '#60a5fa', blocks: [[24, 440]] },
  ];

  tracks.forEach((track, idx) => {
    track.blocks.forEach(([bx, bw]) => {
      ctx.fillStyle = track.color;
      ctx.globalAlpha = idx === 2 ? 0.45 : 0.78;
      ctx.fillRect(bx, track.y, bw, 22);
    });
  });
  ctx.globalAlpha = 1;

  // Audio waveform ticks
  ctx.fillStyle = '#93c5fd';
  for (let x = 32; x < 454; x += 7) {
    const h = 4 + Math.abs(Math.sin(x * 0.14)) * 12;
    ctx.fillRect(x, 285 - h / 2, 2.5, h);
  }

  // Playhead vertical line
  ctx.fillStyle = '#f4f4f5';
  ctx.fillRect(236, 180, 2, 124);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 122);
  grad.addColorStop(0, 'rgba(0,0,0,0.68)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function DeveloperScene3D({
  autoRotate,
  resetTrigger,
}: DeveloperScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const resetGoalRef = useRef(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (resetTrigger > 0) {
      resetGoalRef.current = true;
    }
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b080c, 0.068);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    const defaultCamPos = new THREE.Vector3(0.45, 2.35, 6.2);
    const defaultTarget = new THREE.Vector3(0, 0.85, 0);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // Mandatory studio environment map for PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.minAzimuthAngle = -Math.PI * 0.45;
    controls.maxAzimuthAngle = Math.PI * 0.45;
    controls.addEventListener('start', () => {
      resetGoalRef.current = false;
    });

    // Warm/cool 3-point studio lighting rig
    const hemi = new THREE.HemisphereLight(0x8be9dc, 0x16111d, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe2be, 2.2);
    keyLight.position.set(4.5, 6.2, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5eead4, 1.9);
    rimLight.position.set(-4.2, 3.6, -3.8);
    scene.add(rimLight);

    const lampGlowLight = new THREE.PointLight(0xf6c46d, 3.5, 6, 2);
    lampGlowLight.position.set(-1.35, 1.7, 0.3);
    scene.add(lampGlowLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Shared PBR Materials with deliberate roughness/metalness contrast
    const matWalnut = new THREE.MeshStandardMaterial({
      color: 0x3b2a22,
      roughness: 0.62,
      metalness: 0.06,
    });
    const matAnodized = new THREE.MeshStandardMaterial({
      color: 0x191a22,
      roughness: 0.34,
      metalness: 0.82,
    });
    const matMatteDark = new THREE.MeshStandardMaterial({
      color: 0x141218,
      roughness: 0.88,
      metalness: 0.08,
    });
    const matTealAccent = new THREE.MeshStandardMaterial({
      color: 0x5eead4,
      emissive: 0x14b8a6,
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.1,
    });
    const matAmberBulb = new THREE.MeshStandardMaterial({
      color: 0xffdf9e,
      emissive: 0xf2b705,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.0,
    });
    const matMetalBrushed = new THREE.MeshPhysicalMaterial({
      color: 0xb7bcc6,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.35,
    });
    const matCharacterSuit = new THREE.MeshStandardMaterial({
      color: 0x1e1b26,
      roughness: 0.78,
      metalness: 0.06,
    });
    const matSkin = new THREE.MeshStandardMaterial({
      color: 0xc99c7c,
      roughness: 0.68,
      metalness: 0.04,
    });

    const codeTex = createCodeScreenTexture(maxAniso);
    const timelineTex = createTimelineScreenTexture(maxAniso);
    const matCodeScreen = new THREE.MeshStandardMaterial({
      map: codeTex,
      emissiveMap: codeTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.78,
      roughness: 0.22,
      metalness: 0.05,
    });
    const matTimelineScreen = new THREE.MeshStandardMaterial({
      map: timelineTex,
      emissiveMap: timelineTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.72,
      roughness: 0.22,
      metalness: 0.05,
    });

    // Root Studio Group pivoted flush at y = 0
    const studioGroup = new THREE.Group();
    scene.add(studioGroup);

    // Ground contact shadow plane
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 4.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.01;
    studioGroup.add(shadowPlane);

    // Subtle circular studio pedestal ring
    const ringGeo = new THREE.RingGeometry(2.65, 2.7, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const studioRing = new THREE.Mesh(ringGeo, ringMat);
    studioRing.rotation.x = -Math.PI / 2;
    studioRing.position.y = 0.02;
    studioGroup.add(studioRing);

    // Desk slab (primary silhouette)
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 1.55), matWalnut);
    deskTop.position.set(0, 0.92, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    studioGroup.add(deskTop);

    // Desk edge glowing light strip
    const edgeStrip = new THREE.Mesh(
      new THREE.BoxGeometry(3.26, 0.02, 0.02),
      matTealAccent
    );
    edgeStrip.position.set(0, 0.87, -0.77);
    studioGroup.add(edgeStrip);

    // Desk legs (4 beveled columns + crossbars)
    const legGeo = new THREE.BoxGeometry(0.08, 0.88, 0.08);
    const legCoords = [
      [-1.52, 0.44, -0.62],
      [1.52, 0.44, -0.62],
      [-1.52, 0.44, 0.62],
      [1.52, 0.44, 0.62],
    ];
    legCoords.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, matAnodized);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      studioGroup.add(leg);
    });

    const crossbar = new THREE.Mesh(
      new THREE.BoxGeometry(3.04, 0.05, 0.05),
      matAnodized
    );
    crossbar.position.set(0, 0.25, -0.62);
    studioGroup.add(crossbar);

    // Desk Mat
    const deskMat = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.014, 0.68),
      matMatteDark
    );
    deskMat.position.set(0, 0.978, 0.2);
    deskMat.receiveShadow = true;
    studioGroup.add(deskMat);

    // Main Ultrawide Monitor (Code Editor)
    const mainMonitorGroup = new THREE.Group();
    mainMonitorGroup.position.set(-0.22, 1.44, -0.34);
    studioGroup.add(mainMonitorGroup);

    const monitorBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.03, 0.34),
      matMetalBrushed
    );
    monitorBase.position.set(0, -0.455, 0);
    mainMonitorGroup.add(monitorBase);

    const monitorStem = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.48, 0.06),
      matAnodized
    );
    monitorStem.position.set(0, -0.22, -0.06);
    mainMonitorGroup.add(monitorStem);

    const mainFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.88, 0.06),
      matAnodized
    );
    mainFrame.castShadow = true;
    mainMonitorGroup.add(mainFrame);

    const mainScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.46, 0.78),
      matCodeScreen
    );
    mainScreen.position.z = 0.032;
    mainMonitorGroup.add(mainScreen);

    // Secondary Angled Monitor (Video Editing Timeline)
    const sideMonitorGroup = new THREE.Group();
    sideMonitorGroup.position.set(1.04, 1.42, -0.14);
    sideMonitorGroup.rotation.y = -0.48;
    studioGroup.add(sideMonitorGroup);

    const sideBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.025, 0.28),
      matMetalBrushed
    );
    sideBase.position.set(0, -0.435, 0);
    sideMonitorGroup.add(sideBase);

    const sideStem = new THREE.Mesh(
      new THREE.BoxGeometry(0.065, 0.44, 0.05),
      matAnodized
    );
    sideStem.position.set(0, -0.21, -0.05);
    sideMonitorGroup.add(sideStem);

    const sideFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.72, 0.05),
      matAnodized
    );
    sideFrame.castShadow = true;
    sideMonitorGroup.add(sideFrame);

    const sideScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.64),
      matTimelineScreen
    );
    sideScreen.position.z = 0.028;
    sideMonitorGroup.add(sideScreen);

    // Mechanical Keyboard (beveled chassis + keycap rows)
    const kbGroup = new THREE.Group();
    kbGroup.position.set(-0.18, 1.0, 0.25);
    kbGroup.rotation.x = 0.08;
    studioGroup.add(kbGroup);

    const kbBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.038, 0.3),
      matAnodized
    );
    kbGroup.add(kbBody);

    const keyGeo = new THREE.BoxGeometry(0.052, 0.022, 0.048);
    const keyInst = new THREE.InstancedMesh(keyGeo, matMatteDark, 36);
    const dummy = new THREE.Object3D();
    let ki = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 12; c++) {
        dummy.position.set(-0.35 + c * 0.064, 0.028, -0.075 + r * 0.068);
        dummy.updateMatrix();
        keyInst.setMatrixAt(ki++, dummy.matrix);
      }
    }
    keyInst.instanceMatrix.needsUpdate = true;
    keyInst.computeBoundingSphere();
    kbGroup.add(keyInst);

    // Wireless Mouse
    const mouseMesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.052, 0.06, 6, 14),
      matAnodized
    );
    mouseMesh.rotation.x = Math.PI / 2;
    mouseMesh.scale.set(1, 1, 0.58);
    mouseMesh.position.set(0.46, 1.005, 0.26);
    studioGroup.add(mouseMesh);

    // Architect Desk Lamp (Left side)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-1.32, 0.97, 0.06);
    studioGroup.add(lampGroup);

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.04, 24),
      matAnodized
    );
    lampGroup.add(lampBase);

    const lampArmLower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.55, 12),
      matMetalBrushed
    );
    lampArmLower.position.set(-0.04, 0.28, 0);
    lampArmLower.rotation.z = 0.22;
    lampGroup.add(lampArmLower);

    const lampArmUpper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.44, 12),
      matMetalBrushed
    );
    lampArmUpper.position.set(0.08, 0.64, 0);
    lampArmUpper.rotation.z = -0.78;
    lampGroup.add(lampArmUpper);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.15, 0.2, 24, 1, true),
      matAnodized
    );
    lampShade.position.set(0.24, 0.72, 0);
    lampShade.rotation.z = -0.35;
    lampGroup.add(lampShade);

    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 16, 16),
      matAmberBulb
    );
    lampBulb.position.set(0.26, 0.66, 0);
    lampGroup.add(lampBulb);

    // Cinema Camera Lens Prop on right front corner
    const lensGroup = new THREE.Group();
    lensGroup.position.set(1.24, 1.07, 0.4);
    studioGroup.add(lensGroup);

    const lensBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.09, 0.2, 24),
      matAnodized
    );
    lensGroup.add(lensBody);

    const lensRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.094, 0.008, 10, 32),
      matTealAccent
    );
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.y = 0.05;
    lensGroup.add(lensRing);

    const lensGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.01, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0x0e2a2c,
        metalness: 0.2,
        roughness: 0.05,
        clearcoat: 1,
        reflectivity: 1,
      })
    );
    lensGlass.position.y = 0.102;
    lensGroup.add(lensGlass);

    // Stylized Seated Developer Character & Chair
    const chairGroup = new THREE.Group();
    chairGroup.position.set(-0.22, 0, 1.18);
    studioGroup.add(chairGroup);

    const chairBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.26, 0.06, 5),
      matAnodized
    );
    chairBase.position.y = 0.05;
    chairGroup.add(chairBase);

    const chairPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.04, 0.42, 16),
      matMetalBrushed
    );
    chairPost.position.y = 0.28;
    chairGroup.add(chairPost);

    const chairSeat = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.09, 0.64),
      matMatteDark
    );
    chairSeat.position.y = 0.52;
    chairGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.86, 0.08),
      matMatteDark
    );
    chairBack.position.set(0, 0.98, 0.28);
    chairBack.rotation.x = 0.08;
    chairGroup.add(chairBack);

    // Minimalist Developer Avatar Silhouette
    const avatarGroup = new THREE.Group();
    avatarGroup.position.set(-0.22, 0.56, 1.14);
    studioGroup.add(avatarGroup);

    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.42, 8, 20),
      matCharacterSuit
    );
    torso.scale.set(1.15, 1, 0.72);
    torso.position.set(0, 0.42, 0);
    avatarGroup.add(torso);

    const shoulderL = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.075, 0.36, 6, 14),
      matCharacterSuit
    );
    shoulderL.position.set(-0.3, 0.44, -0.22);
    shoulderL.rotation.set(Math.PI * 0.42, 0, -0.22);
    avatarGroup.add(shoulderL);

    const shoulderR = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.075, 0.36, 6, 14),
      matCharacterSuit
    );
    shoulderR.position.set(0.3, 0.44, -0.22);
    shoulderR.rotation.set(Math.PI * 0.42, 0, 0.22);
    avatarGroup.add(shoulderR);

    // Head group that subtly tracks mouse pointer
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.84, -0.02);
    avatarGroup.add(headPivot);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 24, 24),
      matSkin
    );
    head.scale.set(0.95, 1.06, 0.98);
    head.position.y = 0.14;
    headPivot.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.21, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
      matMatteDark
    );
    hair.position.set(0, 0.16, 0.015);
    hair.rotation.x = 0.18;
    headPivot.add(hair);

    // Headphones worn on head
    const hpBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.022, 10, 28, Math.PI),
      matAnodized
    );
    hpBand.position.y = 0.16;
    headPivot.add(hpBand);

    const hpCupGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.04, 18);
    const hpLeft = new THREE.Mesh(hpCupGeo, matTealAccent);
    hpLeft.rotation.z = Math.PI / 2;
    hpLeft.position.set(-0.21, 0.13, 0);
    headPivot.add(hpLeft);

    const hpRight = new THREE.Mesh(hpCupGeo, matTealAccent);
    hpRight.rotation.z = Math.PI / 2;
    hpRight.position.set(0.21, 0.13, 0);
    headPivot.add(hpRight);

    // Ambient floating particles (InstancedMesh)
    const particleCount = 48;
    const pGeo = new THREE.OctahedronGeometry(0.026, 0);
    const pMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
    const pBase: { x: number; y: number; z: number; phase: number; s: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.6;
      const radius = 2.0 + Math.random() * 1.9;
      const x = Math.cos(angle) * radius;
      const y = 0.35 + Math.random() * 2.5;
      const z = Math.sin(angle) * radius;
      const s = 0.5 + Math.random() * 0.9;
      pBase.push({ x, y, z, phase: Math.random() * Math.PI * 2, s });
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
    particles.frustumCulled = false;
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax target
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle float on studio ring & avatar head tracking
      headPivot.rotation.y = THREE.MathUtils.damp(
        headPivot.rotation.y,
        pointer.x * 0.32,
        4.2,
        delta
      );
      headPivot.rotation.x = THREE.MathUtils.damp(
        headPivot.rotation.x,
        -pointer.y * 0.14,
        4.2,
        delta
      );

      // Smooth breathing idle on torso
      avatarGroup.position.y = 0.56 + Math.sin(elapsed * 1.6) * 0.014;

      // Subtle floating particles
      for (let i = 0; i < particleCount; i++) {
        const b = pBase[i];
        dummy.position.set(
          b.x,
          b.y + Math.sin(elapsed * 0.9 + b.phase) * 0.14,
          b.z
        );
        dummy.rotation.set(elapsed * 0.3 + b.phase, elapsed * 0.4, 0);
        dummy.scale.setScalar(b.s);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      // Reset camera smoothly if requested
      if (resetGoalRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 5, delta);
        if (_vec3.copy(camera.position).distanceTo(defaultCamPos) < 0.04) {
          resetGoalRef.current = false;
        }
      } else if (autoRotateRef.current && !isSoftwareGl) {
        studioGroup.rotation.y += delta * 0.18;
      } else {
        studioGroup.rotation.y = THREE.MathUtils.damp(
          studioGroup.rotation.y,
          pointer.x * 0.14,
          2.8,
          delta
        );
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      controls.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      codeTex.dispose();
      timelineTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D developer and video editor workstation"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
