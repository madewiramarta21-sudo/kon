import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildVillageScene, VILLAGE_CAMERA_PRESETS, VILLAGE_EQUIPMENT_DATA } from './village.js';

const EQUIPMENT_DATA = {
  oscilloscope: {
    name: 'Osiloskop Digital',
    zone: 'Rak Atas Kiri',
    summary: 'Menampilkan simulasi dua kanal sinyal gelombang pada layar graticule untuk pengujian rangkaian elektronika.',
    specs: [
      ['Tampilan', 'Simulasi CH1 sinus dan CH2 persegi'],
      ['Posisi', 'Rak instrumen atas'],
      ['Konektor', '4 port BNC depan']
    ],
    camera: { pos: [-0.55, 1.52, 1.18], target: [-0.46, 1.38, -0.32] }
  },
  psu: {
    name: 'Catu Daya DC Ganda',
    zone: 'Rak Atas Tengah',
    summary: 'Unit suplai tegangan DC meja dengan dua kanal keluaran terpisah dan terminal positif, negatif, serta ground.',
    specs: [
      ['Panel', 'Dua tampilan tegangan dan arus'],
      ['Posisi', 'Rak instrumen atas'],
      ['Terminal', 'Binding post merah, hitam, hijau']
    ],
    camera: { pos: [0.42, 1.54, 1.16], target: [0.36, 1.36, -0.34] }
  },
  solder: {
    name: 'Stasiun Solder',
    zone: 'Meja Kiri',
    summary: 'Unit kontrol suhu dengan pegangan solder pada dudukan pegas, spons pembersih ujung, dan gulungan timah.',
    specs: [
      ['Status', 'Dapat diubah dari tombol Kontrol Meja'],
      ['Kelengkapan', 'Dudukan pegas, spons, gulungan timah'],
      ['Posisi', 'Sisi kiri matras ESD']
    ],
    camera: { pos: [-1.18, 1.24, 1.02], target: [-0.74, 0.88, 0.14] }
  },
  multimeter: {
    name: 'Multimeter Digital',
    zone: 'Meja Kanan Depan',
    summary: 'Alat ukur tegangan, arus, dan resistansi dalam pelindung karet kuning lengkap dengan selektor putar dan probe ukur.',
    specs: [
      ['Posisi', 'Sisi kanan matras ESD'],
      ['Input', 'Port COM, V/Ohm, dan 10A'],
      ['Kelengkapan', 'Probe merah dan hitam']
    ],
    camera: { pos: [0.94, 1.22, 1.04], target: [0.72, 0.84, 0.24] }
  },
  arduino: {
    name: 'Arduino Uno',
    zone: 'Tengah Matras ESD',
    summary: 'Papan mikrokontroler Rev3 lengkap tanpa kabel dengan chip ATmega328P pada soket DIP-28, chip USB ATmega16U2, regulator 5V, kapasitor elektrolit, kristal 16 MHz, header digital/analog, dan 2 blok ICSP.',
    specs: [
      ['Mikrokontroler', 'ATmega328P (DIP-28) + ATmega16U2'],
      ['Daya dan Port', 'USB Type-B, DC Jack, Regulator 5V'],
      ['Antarmuka', 'Header Digital, Power, Analog, 2x ICSP']
    ],
    camera: { pos: [0.02, 1.15, 0.56], target: [-0.02, 0.85, 0.14] }
  },
  breadboard: {
    name: 'Breadboard 400 Titik',
    zone: 'Matras ESD Kanan Arduino',
    summary: 'Papan uji rangkaian tanpa solder 400 titik kosong dengan jalur daya positif-negatif dan bantalan perekat di sisi bawah. Dapat diangkat dan diputar 360 derajat.',
    specs: [
      ['Kapasitas', '400 titik kontak (kosong)'],
      ['Jalur Daya', 'Rel merah (+) dan biru (-)'],
      ['Interaksi', 'Klik untuk angkat dan putar 360 derajat']
    ],
    camera: { pos: [0.34, 1.16, 0.56], target: [0.32, 0.85, 0.095] }
  },
  jumper: {
    name: 'Kabel Jumper Dupont',
    zone: 'Matras ESD Depan Breadboard',
    summary: 'Enam kabel jumper male-to-male warna lepas dengan rumah konektor Dupont hitam dan pin logam di kedua ujungnya. Dapat diangkat dan diputar 360 derajat.',
    specs: [
      ['Jumlah', '6 kabel warna lepas'],
      ['Tipe Konektor', 'Male-to-Male Dupont 2.54 mm'],
      ['Interaksi', 'Klik untuk angkat dan putar 360 derajat']
    ],
    camera: { pos: [0.34, 1.12, 0.62], target: [0.32, 0.84, 0.258] }
  },
  led: {
    name: 'LED 5mm (4 Warna)',
    zone: 'Matras ESD Depan Kanan',
    summary: 'Empat lampu LED kubah 5mm warna merah, hijau, kuning, dan biru dalam kondisi lepas dengan kaki anoda lebih panjang dari katoda. Dapat diangkat dan diputar 360 derajat.',
    specs: [
      ['Warna', 'Merah, hijau, kuning, biru'],
      ['Polaritas Kaki', 'Anoda lebih panjang dari katoda'],
      ['Interaksi', 'Klik untuk angkat dan putar 360 derajat']
    ],
    camera: { pos: [0.34, 1.08, 0.64], target: [0.32, 0.84, 0.342] }
  },
  lamp: {
    name: 'Lampu Kerja Artikulasi',
    zone: 'Tepi Kiri Meja',
    summary: 'Lampu meja berlengan pegas dengan kap terarah untuk menerangi area penyolderan dan papan Arduino Uno secara merata.',
    specs: [
      ['Kontrol', 'Sakelar lampu pada panel kontrol'],
      ['Arah Sorot', 'Terfokus ke tengah matras ESD'],
      ['Dudukan', 'Klem penjepit tepi meja kiri']
    ],
    camera: { pos: [-1.42, 1.66, 1.28], target: [-0.62, 1.18, -0.02] }
  },
  tools: {
    name: 'Perkakas dan Kotak Komponen',
    zone: 'Meja Kanan dan Pegboard',
    summary: 'Kumpulan obeng presisi, tang potong di papan berlubang, kipas hisap asap solder, serta kotak sekat komponen.',
    specs: [
      ['Meja Kanan', 'Kotak komponen bersekat dan obeng'],
      ['Panel Belakang', 'Pegboard gantung perkakas'],
      ['Kipas Hisap', 'Berputar saat animasi aktif']
    ],
    camera: { pos: [1.32, 1.34, 1.15], target: [0.82, 0.94, -0.05] }
  },
  aux_bench: {
    name: 'Meja Kerja Perakitan',
    zone: 'Sisi Kiri Ruangan',
    summary: 'Meja kerja tambahan dengan rangka baja, matras anti-statis, catok meja mekanik, gulungan kabel hookup, rak kotak komponen atas, serta bangku teknisi.',
    specs: [
      ['Kelengkapan', 'Catok meja, dispenser kabel, kotak komponen'],
      ['Penyimpanan', 'Laci baja 2 tingkat dan rak atas'],
      ['Posisi', 'Sebelah kiri meja lab utama']
    ],
    camera: { pos: [-2.65, 1.62, 2.05], target: [-2.95, 0.92, -0.02] }
  },
  computer_desk: {
    name: 'Meja Komputer Teknisi',
    zone: 'Sisi Kanan Ruangan',
    summary: 'Stasiun komputer untuk pemrograman Arduino IDE, pembacaan Serial Monitor, desain skematik PCB, dilengkapi PC tower, monitor layar lebar, keyboard, mouse, speaker, dan kursi ergonomis.',
    specs: [
      ['Layar', 'Monitor lebar dengan tampilan Arduino IDE'],
      ['Perangkat', 'PC Tower, keyboard mekanik, mouse, speaker'],
      ['Posisi', 'Sebelah kanan meja lab utama']
    ],
    camera: { pos: [2.55, 1.52, 1.98], target: [2.85, 0.96, -0.02] }
  },
  neon_sign: {
    name: 'Papan Neon Dinding',
    zone: 'Dinding Belakang Atas',
    summary: 'Papan teks neon statis bergaya grafiti bertuliskan "Studen!" dengan bingkai aluminium gelap dan pendar cahaya hijau-cyan.',
    specs: [
      ['Teks', 'Studen! (statis, font grafiti)'],
      ['Gaya', 'Permanent Marker + neon berlapis'],
      ['Posisi', 'Dinding belakang tengah atas']
    ],
    camera: { pos: [0.0, 2.22, 1.95], target: [0.0, 2.28, -1.21] }
  }
};

const CAMERA_PRESETS = {
  overview: { pos: [0.15, 2.45, 5.25], target: [0.0, 0.94, -0.05] },
  seated: { pos: [0.0, 1.32, 1.48], target: [0.0, 1.02, -0.12] },
  aux_bench: { pos: [-2.65, 1.62, 2.05], target: [-2.95, 0.92, -0.02] },
  computer_desk: { pos: [2.55, 1.52, 1.98], target: [2.85, 0.96, -0.02] },
  solder: { pos: [-1.18, 1.24, 1.06], target: [-0.54, 0.88, 0.14] },
  instruments: { pos: [0.05, 1.56, 1.48], target: [-0.04, 1.35, -0.34] },
  top: { pos: [0.0, 4.95, 0.95], target: [0.0, 0.82, 0.04] }
};

const canvas = document.getElementById('bench-canvas');
const stageEl = document.getElementById('canvas-stage');
const loadingEl = document.getElementById('scene-loading');
const errorEl = document.getElementById('scene-error');
const errorDetailEl = document.getElementById('scene-error-detail');
const btnRetry = document.getElementById('btn-retry');
const btnTheme = document.getElementById('btn-theme');
const themeLabel = document.getElementById('theme-label');
const btnLamp = document.getElementById('btn-lamp');
const lampLabel = document.getElementById('lamp-label');
const btnSolder = document.getElementById('btn-solder');
const solderLabel = document.getElementById('solder-label');
const btnMotion = document.getElementById('btn-motion');
const motionLabel = document.getElementById('motion-label');
const btnReset = document.getElementById('btn-reset');
const cameraButtonGrid = document.getElementById('camera-button-grid');
const equipmentListEl = document.getElementById('equipment-list');
const btnSceneVillage = document.getElementById('btn-scene-village');
const btnSceneIndoor = document.getElementById('btn-scene-indoor');
const btnEnterLab = document.getElementById('btn-enter-lab');
let cameraButtons = Array.from(document.querySelectorAll('[data-camera]'));
let equipmentButtons = Array.from(document.querySelectorAll('[data-equipment]'));
const inspectorEmpty = document.getElementById('inspector-empty');
const inspectorDetail = document.getElementById('inspector-detail');
const inspectorName = document.getElementById('inspector-name');
const inspectorZone = document.getElementById('inspector-zone');
const inspectorSummary = document.getElementById('inspector-summary');
const inspectorSpecs = document.getElementById('inspector-specs');
const stageHintEl = document.getElementById('stage-hint');
const btnFocusItem = document.getElementById('btn-focus-item');
const btnClearItem = document.getElementById('btn-clear-item');
const btnLiftItem = document.getElementById('btn-lift-item');
const itemRotateControls = document.getElementById('item-rotate-controls');
const rotateLabelEl = document.getElementById('rotate-label');
const btnRotLeft = document.getElementById('btn-rot-left');
const btnRotRight = document.getElementById('btn-rot-right');
const btnRotFlip = document.getElementById('btn-rot-flip');
const btnRotReset = document.getElementById('btn-rot-reset');

const HINT_INDOOR = 'Seret untuk putar kamera, gulir untuk zoom, klik Arduino, breadboard, jumper, atau LED untuk mengangkat dan memutar.';
const HINT_VILLAGE = 'Seret untuk putar kamera, gulir untuk zoom, klik Gedung Bengkel Lab, alun-alun, rumah, jembatan, atau kincir angin untuk melihat detail.';

const INDOOR_CAMERA_LABELS = [
  ['overview', 'Seluruh Ruangan', false],
  ['seated', 'Meja Utama', false],
  ['aux_bench', 'Meja Kerja Kiri', false],
  ['computer_desk', 'Meja Komputer', false],
  ['solder', 'Area Solder', false],
  ['instruments', 'Rak Instrumen', false],
  ['top', 'Tampak Atas', true]
];

const VILLAGE_CAMERA_LABELS = [
  ['overview', 'Seluruh Desa', false],
  ['square', 'Gazebo Pusat', false],
  ['lab_building', 'Gedung Lab', false],
  ['greenhouse', 'Rumah Kaca', false],
  ['canal', 'Kanal & Kebun', false],
  ['top', 'Tampak Atas', false]
];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  activeScene: 'village', // 'village' | 'indoor'
  theme: 'light',
  lampOn: true,
  solderOn: true,
  motionPaused: prefersReducedMotion,
  selectedId: null,
  activeCamera: 'overview',
  liftedId: null
};

let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let animationFrameId = 0;

const sceneRefs = {
  ambientLight: null,
  hemiLight: null,
  keyLight: null,
  fillLight: null,
  lampSpot: null,
  lampBulbMat: null,
  wallMat: null,
  floorMat: null,
  solderLedMat: null,
  solderTipMat: null,
  solderScreenCtx: null,
  solderScreenTex: null,
  scopeScreenCtx: null,
  scopeScreenTex: null,
  neonSignCtx: null,
  neonSignTex: null,
  neonLight: null,
  fanBlades: null,
  arduinoLedMat: null,
  indoorRoot: null,
  villageController: null,
  indoorEquipmentGroups: new Map(),
  villageEquipmentGroups: new Map(),
  equipmentGroups: new Map(),
  selectionHelper: null
};

function getActiveEquipmentData() {
  return state.activeScene === 'village' ? VILLAGE_EQUIPMENT_DATA : EQUIPMENT_DATA;
}

function getActiveCameraPresets() {
  return state.activeScene === 'village' ? VILLAGE_CAMERA_PRESETS : CAMERA_PRESETS;
}

function getActiveEquipmentGroups() {
  return state.activeScene === 'village' ? sceneRefs.villageEquipmentGroups : sceneRefs.indoorEquipmentGroups;
}

const liftableItems = new Map();
const liftDrag = {
  dragging: false,
  lastX: 0,
  lastY: 0,
  dragMoved: 0
};

function registerLiftableItem(id, group, restPos, liftedPos, defaultEuler, cameraOffset) {
  liftableItems.set(id, {
    group,
    restPos: restPos.clone(),
    liftedPos: liftedPos.clone(),
    restQuat: new THREE.Quaternion(),
    defaultLiftQuat: new THREE.Quaternion().setFromEuler(defaultEuler),
    targetQuat: new THREE.Quaternion(),
    liftProgress: 0,
    cameraOffset
  });
}

const cameraTransition = {
  active: false,
  startPos: new THREE.Vector3(),
  endPos: new THREE.Vector3(),
  startTarget: new THREE.Vector3(),
  endTarget: new THREE.Vector3(),
  progress: 1,
  duration: 0.55
};

function showError(message) {
  loadingEl.hidden = true;
  errorDetailEl.textContent = message;
  errorEl.hidden = false;
}

function makeCanvasTexture(width, height, drawFn) {
  const texCanvas = document.createElement('canvas');
  texCanvas.width = width;
  texCanvas.height = height;
  const ctx = texCanvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(texCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { texture, ctx, canvas: texCanvas };
}

function createPegboardTexture() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#3b4240';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1e2321';
    for (let y = 16; y < h; y += 22) {
      for (let x = 16; x < w; x += 22) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#505956';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  }).texture;
}

function createWoodTopTexture() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c8aa82';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 42; i += 1) {
      const y = (i / 42) * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 96, 56, 0.14)' : 'rgba(255, 240, 215, 0.12)';
      ctx.fillRect(0, y, w, h / 42 + 1);
    }
  }).texture;
}

function createArduinoTexture() {
  return makeCanvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#007b80';
    ctx.fillRect(0, 0, w, h);

    // Copper traces radiating from ATmega328P area to headers
    ctx.strokeStyle = '#0a959a';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 14; i += 1) {
      const tx = 186 + i * 18;
      ctx.beginPath();
      ctx.moveTo(tx, 36);
      ctx.lineTo(tx, 148);
      ctx.lineTo(tx + 8, 178);
      ctx.lineTo(tx + 8, 226);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(tx, 268);
      ctx.lineTo(tx, 350);
      ctx.stroke();
    }

    // Horizontal bus traces near USB and regulator
    for (let y = 115; y <= 175; y += 15) {
      ctx.beginPath();
      ctx.moveTo(110, y);
      ctx.lineTo(240, y);
      ctx.stroke();
    }

    // Silkscreen outer frame
    ctx.strokeStyle = '#e7f4f4';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Silkscreen branding and section labels
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px Segoe UI, sans-serif';
    ctx.fillText('ARDUINO', 246, 142);
    ctx.font = 'bold 34px Segoe UI, sans-serif';
    ctx.fillText('UNO', 368, 144);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(360, 112, 86, 42);

    ctx.font = 'bold 14px Consolas, monospace';
    ctx.fillText('DIGITAL (PWM~)', 225, 58);
    ctx.fillText('POWER', 214, 336);
    ctx.fillText('ANALOG IN', 348, 336);
    ctx.fillText('ICSP', 452, 166);
    ctx.fillText('RESET', 52, 62);

    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText('L', 194, 96);
    ctx.fillText('TX', 192, 128);
    ctx.fillText('RX', 192, 154);
    ctx.fillText('ON', 370, 188);

    // Tiny pin tick labels
    ctx.font = '10px Consolas, monospace';
    const topLabels = ['SCL', 'SDA', 'AREF', 'GND', '13', '12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'];
    topLabels.forEach((lbl, idx) => {
      const px = 148 + idx * 17.5 + (idx >= 10 ? 10 : 0);
      ctx.fillText(lbl, px, 42);
    });
    const botLabels = ['IOREF', 'RST', '3.3V', '5V', 'GND', 'GND', 'Vin', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5'];
    botLabels.forEach((lbl, idx) => {
      const px = 178 + idx * 21.5 + (idx >= 7 ? 12 : 0);
      ctx.fillText(lbl, px, 354);
    });

    // Four gold plated mounting holes
    const holes = [[96, 32], [474, 48], [474, 336], [104, 352]];
    for (const [hx, hy] of holes) {
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.arc(hx, hy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#186650';
      ctx.beginPath();
      ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }).texture;
}

function createArduinoBackTexture() {
  return makeCanvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#006d72';
    ctx.fillRect(0, 0, w, h);

    // Subtle underside copper pour and traces
    ctx.strokeStyle = '#09878d';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i += 1) {
      const x = 156 + i * 24;
      ctx.beginPath();
      ctx.moveTo(x, 34);
      ctx.lineTo(x, 350);
      ctx.stroke();
    }

    ctx.strokeStyle = '#d8ecec';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Through-hole solder pads along top and bottom headers
    function drawSolderRow(count, startX, y, step) {
      for (let i = 0; i < count; i += 1) {
        const px = startX + i * step;
        ctx.fillStyle = '#cfd8d6';
        ctx.beginPath();
        ctx.arc(px, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4c5754';
        ctx.beginPath();
        ctx.arc(px, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawSolderRow(10, 146, 30, 17);
    drawSolderRow(8, 336, 30, 17);
    drawSolderRow(8, 198, 354, 17);
    drawSolderRow(6, 354, 354, 17);

    // 28 DIP-28 ATmega328P solder pads on underside
    drawSolderRow(14, 224, 224, 14.5);
    drawSolderRow(14, 224, 266, 14.5);

    // USB and DC jack anchor solder tabs
    ctx.fillStyle = '#cfd8d6';
    ctx.fillRect(38, 102, 24, 12);
    ctx.fillRect(38, 168, 24, 12);
    ctx.fillRect(44, 286, 16, 16);
    ctx.fillRect(78, 294, 16, 16);

    // Back silkscreen markings
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Segoe UI, sans-serif';
    ctx.fillText('ARDUINO UNO REV3', 138, 146);
    ctx.font = '14px Consolas, monospace';
    ctx.fillText('OPEN-SOURCE ELECTRONICS PLATFORM', 122, 176);
    ctx.fillText('WWW.ARDUINO.CC', 194, 200);

    // Gold mounting holes
    const holes = [[96, 32], [474, 48], [474, 336], [104, 352]];
    for (const [hx, hy] of holes) {
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.arc(hx, hy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f201e';
      ctx.beginPath();
      ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }).texture;
}

function createBreadboardTexture() {
  return makeCanvasTexture(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#eff2ef';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#cfd5cf';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    // Top power rail stripes (red + and blue -)
    ctx.strokeStyle = '#cc3b32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(22, 16);
    ctx.lineTo(w - 22, 16);
    ctx.stroke();

    ctx.strokeStyle = '#2567a8';
    ctx.beginPath();
    ctx.moveTo(22, 56);
    ctx.lineTo(w - 22, 56);
    ctx.stroke();

    // Bottom power rail stripes (red + and blue -)
    ctx.strokeStyle = '#cc3b32';
    ctx.beginPath();
    ctx.moveTo(22, h - 56);
    ctx.lineTo(w - 22, h - 56);
    ctx.stroke();

    ctx.strokeStyle = '#2567a8';
    ctx.beginPath();
    ctx.moveTo(22, h - 16);
    ctx.lineTo(w - 22, h - 16);
    ctx.stroke();

    // Plus / minus signs
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.fillStyle = '#cc3b32';
    ctx.fillText('+', 8, 22);
    ctx.fillText('+', 8, h - 50);
    ctx.fillStyle = '#2567a8';
    ctx.fillText('-', 8, 60);
    ctx.fillText('-', 8, h - 12);

    // Center IC channel groove
    ctx.fillStyle = '#dce1dc';
    ctx.fillRect(14, h / 2 - 10, w - 28, 20);
    ctx.strokeStyle = '#c4cbc4';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, h / 2 - 10, w - 28, 20);

    // Pin tie-point holes: power rails (grouped in 5s)
    ctx.fillStyle = '#242927';
    const powerRows = [28, 44, h - 44, h - 28];
    for (const ry of powerRows) {
      for (let grp = 0; grp < 5; grp += 1) {
        const gx = 36 + grp * 90;
        for (let i = 0; i < 5; i += 1) {
          ctx.fillRect(gx + i * 14, ry - 3, 6, 6);
        }
      }
    }

    // Main terminal area holes (30 columns x 5 rows above & below center groove)
    const upperRows = [80, 94, 108, 122, 136];
    const lowerRows = [184, 198, 212, 226, 240];
    for (let col = 0; col < 30; col += 1) {
      const cx = 28 + col * 15.5;
      for (const ry of upperRows) ctx.fillRect(cx, ry - 3, 5.5, 5.5);
      for (const ry of lowerRows) ctx.fillRect(cx, ry - 3, 5.5, 5.5);
    }

    // Column numbering every 5 columns
    ctx.fillStyle = '#5c6662';
    ctx.font = '10px Consolas, monospace';
    for (let col = 1; col <= 30; col += 5) {
      const cx = 26 + (col - 1) * 15.5;
      ctx.fillText(String(col), cx, 72);
      ctx.fillText(String(col), cx, 256);
    }
  }).texture;
}

function createBreadboardBackTexture() {
  return makeCanvasTexture(512, 320, (ctx, w, h) => {
    // Classic yellow-cream double-sided foam adhesive liner on breadboard bottom
    ctx.fillStyle = '#e7d79a';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#cbb874';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.strokeStyle = '#d8c788';
    ctx.lineWidth = 1.5;
    for (let x = 32; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, h - 12);
      ctx.stroke();
    }

    ctx.fillStyle = '#6f6132';
    ctx.font = 'bold 20px Consolas, monospace';
    ctx.fillText('400 TIE-POINT BREADBOARD', 102, 146);
    ctx.font = '15px Consolas, monospace';
    ctx.fillText('SELF-ADHESIVE BACKING TAPE', 132, 178);
  }).texture;
}

function createPsuScreenTexture() {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0f1614';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#283632';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.beginPath();
    ctx.moveTo(w / 2, 8);
    ctx.lineTo(w / 2, h - 8);
    ctx.stroke();

    ctx.font = 'bold 26px Consolas, monospace';
    ctx.fillStyle = '#56e39f';
    ctx.fillText('12.0V', 18, 48);
    ctx.fillText('05.0V', 142, 48);

    ctx.font = 'bold 22px Consolas, monospace';
    ctx.fillStyle = '#f2b84b';
    ctx.fillText('0.45A', 18, 92);
    ctx.fillText('0.12A', 142, 92);
  }).texture;
}

function createMultimeterScreenTexture() {
  return makeCanvasTexture(160, 96, (ctx, w, h) => {
    ctx.fillStyle = '#9aa88c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1b221a';
    ctx.font = 'bold 34px Consolas, monospace';
    ctx.fillText('5.02', 20, 56);
    ctx.font = 'bold 16px Consolas, monospace';
    ctx.fillText('DC V', 102, 80);
  }).texture;
}

function createComputerScreenTexture() {
  return makeCanvasTexture(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#111917';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1b2724';
    ctx.fillRect(0, 0, w, 30);
    ctx.fillStyle = '#146c53';
    ctx.fillRect(10, 6, 132, 24);
    ctx.fillStyle = '#eef5f2';
    ctx.font = 'bold 13px Consolas, monospace';
    ctx.fillText('lab_arduino.ino', 20, 22);
    ctx.fillStyle = '#8fa69e';
    ctx.font = '12px Consolas, monospace';
    ctx.fillText('Arduino Uno on COM3', 352, 20);

    ctx.fillStyle = '#16201e';
    ctx.fillRect(0, 30, 38, 174);

    const codeLines = [
      ['1', 'const int LED_PIN = 13;', '#6ee7b7'],
      ['2', 'void setup() {', '#93c5fd'],
      ['3', '  pinMode(LED_PIN, OUTPUT);', '#e2ece8'],
      ['4', '  Serial.begin(115200);', '#e2ece8'],
      ['5', '}', '#93c5fd'],
      ['6', 'void loop() {', '#93c5fd'],
      ['7', '  digitalWrite(LED_PIN, HIGH);', '#fde68a'],
      ['8', '  Serial.println("CH1: 5.00V");', '#a7f3d0'],
      ['9', '  delay(500);', '#e2ece8']
    ];
    ctx.font = '13px Consolas, monospace';
    codeLines.forEach(([num, text, color], idx) => {
      const y = 50 + idx * 17;
      ctx.fillStyle = '#60736d';
      ctx.fillText(num, 14, y);
      ctx.fillStyle = color;
      ctx.fillText(text, 48, y);
    });

    ctx.fillStyle = '#24332f';
    ctx.fillRect(0, 204, w, 22);
    ctx.fillStyle = '#b4c9c2';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText('SERIAL MONITOR (115200 baud)', 12, 219);

    ctx.fillStyle = '#0c1311';
    ctx.fillRect(0, 226, w, h - 226);
    ctx.fillStyle = '#38d9a9';
    ctx.font = '12px Consolas, monospace';
    ctx.fillText('[OK] Board synced: ATmega328P @ 16MHz', 12, 245);
    ctx.fillText('[MEAS] CH1: 5.00V | I_LED: 13.6mA | TEMP: 27C', 12, 263);
    ctx.fillStyle = '#8fa69e';
    ctx.fillText('> Menunggu pembacaan berikutnya...', 12, 279);
  }).texture;
}

function drawSolderScreen(ctx, active) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  ctx.fillStyle = '#101413';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2b3431';
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.font = 'bold 34px Consolas, monospace';
  ctx.fillStyle = active ? '#ff6b4a' : '#7b8a84';
  ctx.fillText(active ? '350C' : 'STBY', 18, 48);
}

function drawOscilloscopeScreen(ctx, phase) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  ctx.fillStyle = '#0b1815';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#183830';
  ctx.lineWidth = 1;
  for (let x = 32; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 24; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Channel 1 sine wave
  ctx.strokeStyle = '#3ef0a2';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 4) {
    const t = (x / w) * Math.PI * 4 + phase;
    const y = h * 0.34 + Math.sin(t) * 26;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Channel 2 square wave
  ctx.strokeStyle = '#f5be4f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 4) {
    const t = (x / w) * Math.PI * 4 + phase * 0.7;
    const y = h * 0.72 + (Math.sin(t) >= 0 ? -16 : 16);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.fillStyle = '#a4c8bc';
  ctx.font = '12px Consolas, monospace';
  ctx.fillText('CH1 2.0V', 10, 16);
  ctx.fillText('CH2 5.0V', 110, 16);
}

function drawNeonWallSign(ctx) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  // Deep dark acrylic backing so neon pops cleanly in both light and dark themes
  ctx.fillStyle = '#09110f';
  ctx.fillRect(0, 0, w, h);

  // Subtle recessed texture lines
  ctx.strokeStyle = '#10201c';
  ctx.lineWidth = 1;
  for (let y = 16; y < h; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Thin glowing neon tube border inside bezel
  ctx.save();
  ctx.strokeStyle = '#1cd8a0';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#18e0a5';
  ctx.shadowBlur = 10;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.restore();

  // Centered static graffiti neon text "Studen!"
  const text = 'Studen!';
  ctx.save();
  ctx.translate(w / 2, h / 2 + 2);
  ctx.rotate(-0.045);
  ctx.font = '120px "Permanent Marker", "Comic Sans MS", Impact, cursive';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  // Stylized graffiti swoosh underline
  ctx.save();
  ctx.strokeStyle = '#16c993';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.shadowColor = '#14f0b0';
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(-250, 62);
  ctx.quadraticCurveTo(-20, 46, 255, 58);
  ctx.stroke();
  ctx.restore();

  // Stylized paint drips under letters
  const drips = [
    [-190, 46, 24],
    [-42, 48, 30],
    [138, 45, 22]
  ];
  ctx.save();
  ctx.fillStyle = '#25e8ad';
  ctx.shadowColor = '#14f0b0';
  ctx.shadowBlur = 10;
  for (const [dx, dy, len] of drips) {
    ctx.beginPath();
    ctx.moveTo(dx - 3, dy);
    ctx.lineTo(dx + 3, dy);
    ctx.lineTo(dx + 1.5, dy + len);
    ctx.arc(dx, dy + len, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3D graffiti block shadow layer
  ctx.fillStyle = '#073d2f';
  ctx.strokeStyle = '#041f18';
  ctx.lineWidth = 14;
  ctx.strokeText(text, 7, 7);
  ctx.fillText(text, 7, 7);

  // Outer neon bloom pass
  ctx.shadowColor = '#14f0b0';
  ctx.shadowBlur = 30;
  ctx.strokeStyle = '#18d99f';
  ctx.lineWidth = 9;
  ctx.strokeText(text, 0, 0);

  // Mid bright graffiti glow pass
  ctx.shadowColor = '#66ffd4';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#52f7c6';
  ctx.fillText(text, 0, 0);

  // Crisp inner white-mint neon highlight core
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#eafff8';
  ctx.strokeText(text, 0, 0);
  ctx.restore();
}

function tagEquipment(group, id, targetMap = sceneRefs.indoorEquipmentGroups) {
  group.userData.equipmentId = id;
  group.traverse((child) => {
    if (child.isMesh) {
      child.userData.equipmentId = id;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  targetMap.set(id, group);
}

function buildWorkbenchScene() {
  const root = new THREE.Group();

  const steelDark = new THREE.MeshStandardMaterial({ color: 0x353b3a, roughness: 0.45, metalness: 0.65 });
  const steelLight = new THREE.MeshStandardMaterial({ color: 0x8d9693, roughness: 0.35, metalness: 0.75 });
  const cabinetMat = new THREE.MeshStandardMaterial({ color: 0x2c3432, roughness: 0.52, metalness: 0.4 });
  const woodMat = new THREE.MeshStandardMaterial({ map: createWoodTopTexture(), roughness: 0.62, metalness: 0.05 });
  const esdMat = new THREE.MeshStandardMaterial({ color: 0x186650, roughness: 0.78, metalness: 0.04 });
  const plasticGrey = new THREE.MeshStandardMaterial({ color: 0xd2d7d4, roughness: 0.45, metalness: 0.1 });
  const plasticDark = new THREE.MeshStandardMaterial({ color: 0x232927, roughness: 0.55, metalness: 0.12 });
  const yellowRubber = new THREE.MeshStandardMaterial({ color: 0xdba622, roughness: 0.65, metalness: 0.05 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb9372e, roughness: 0.45, metalness: 0.1 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x2c6496, roughness: 0.45, metalness: 0.1 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xc28a49, roughness: 0.32, metalness: 0.8 });

  // Room floor and rear wall
  sceneRefs.floorMat = new THREE.MeshStandardMaterial({ color: 0xd8ddd7, roughness: 0.9, metalness: 0.0 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), sceneRefs.floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  sceneRefs.wallMat = new THREE.MeshStandardMaterial({ color: 0xe6eae5, roughness: 0.92, metalness: 0.0 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(28, 10), sceneRefs.wallMat);
  backWall.position.set(0, 5, -1.25);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Side walls and rear baseboard trim for laboratory room framing
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), sceneRefs.wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-5.2, 5, 5.75);
  leftWall.receiveShadow = true;
  root.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), sceneRefs.wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(5.2, 5, 5.75);
  rightWall.receiveShadow = true;
  root.add(rightWall);

  const baseboard = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.11, 0.03), steelDark);
  baseboard.position.set(0, 0.055, -1.23);
  root.add(baseboard);

  // Workbench Desk Frame
  const deskGroup = new THREE.Group();
  const topY = 0.8;
  const benchW = 2.6;
  const benchD = 1.24;

  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(benchW, 0.065, benchD), woodMat);
  tabletop.position.set(0, topY, 0);
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  deskGroup.add(tabletop);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(benchW + 0.015, 0.04, benchD + 0.015), plasticDark);
  trim.position.set(0, topY - 0.012, 0);
  deskGroup.add(trim);

  // Four legs
  const legGeo = new THREE.BoxGeometry(0.06, topY - 0.03, 0.06);
  const legOffsets = [
    [-benchW / 2 + 0.08, -benchD / 2 + 0.08],
    [benchW / 2 - 0.08, -benchD / 2 + 0.08],
    [-benchW / 2 + 0.08, benchD / 2 - 0.08],
    [benchW / 2 - 0.08, benchD / 2 - 0.08]
  ];
  for (const [lx, lz] of legOffsets) {
    const leg = new THREE.Mesh(legGeo, steelDark);
    leg.position.set(lx, (topY - 0.03) / 2, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    deskGroup.add(leg);
  }

  // Lower crossbars
  const rearBar = new THREE.Mesh(new THREE.BoxGeometry(benchW - 0.16, 0.045, 0.045), steelDark);
  rearBar.position.set(0, 0.22, -benchD / 2 + 0.08);
  deskGroup.add(rearBar);

  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, benchD - 0.16), steelDark);
  leftBar.position.set(-benchW / 2 + 0.08, 0.22, 0);
  deskGroup.add(leftBar);

  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, benchD - 0.16), steelDark);
  rightBar.position.set(benchW / 2 - 0.08, 0.22, 0);
  deskGroup.add(rightBar);

  // Drawer unit on right under tabletop
  const drawerBody = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.56, 0.94), cabinetMat);
  drawerBody.position.set(0.86, 0.48, 0.04);
  drawerBody.castShadow = true;
  drawerBody.receiveShadow = true;
  deskGroup.add(drawerBody);

  for (let i = 0; i < 3; i += 1) {
    const dy = 0.65 - i * 0.175;
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.15, 0.025), steelDark);
    face.position.set(0.86, dy, 0.52);
    deskGroup.add(face);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.03), steelLight);
    handle.position.set(0.86, dy + 0.02, 0.545);
    deskGroup.add(handle);
  }

  // Riser posts + upper instrument shelf + pegboard
  const riserH = 0.72;
  for (const rx of [-benchW / 2 + 0.1, benchW / 2 - 0.1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.048, riserH, 0.048), steelDark);
    post.position.set(rx, topY + riserH / 2, -benchD / 2 + 0.08);
    post.castShadow = true;
    deskGroup.add(post);
  }

  const upperShelf = new THREE.Mesh(new THREE.BoxGeometry(benchW - 0.08, 0.038, 0.42), woodMat);
  upperShelf.position.set(0, topY + 0.48, -benchD / 2 + 0.24);
  upperShelf.castShadow = true;
  upperShelf.receiveShadow = true;
  deskGroup.add(upperShelf);

  const pegboardMat = new THREE.MeshStandardMaterial({ map: createPegboardTexture(), roughness: 0.75, metalness: 0.2 });
  const pegboard = new THREE.Mesh(new THREE.BoxGeometry(benchW - 0.24, 0.4, 0.022), pegboardMat);
  pegboard.position.set(0, topY + 0.24, -benchD / 2 + 0.08);
  pegboard.receiveShadow = true;
  deskGroup.add(pegboard);

  // Built-in AC power strip below upper shelf
  const powerStrip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.055, 0.055), plasticDark);
  powerStrip.position.set(-0.22, topY + 0.42, -benchD / 2 + 0.15);
  deskGroup.add(powerStrip);
  for (let i = 0; i < 4; i += 1) {
    const socket = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.032, 0.012), steelLight);
    socket.position.set(-0.46 + i * 0.13, topY + 0.42, -benchD / 2 + 0.18);
    deskGroup.add(socket);
  }
  const stripSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.024, 0.018), redMat);
  stripSwitch.position.set(0.08, topY + 0.42, -benchD / 2 + 0.18);
  deskGroup.add(stripSwitch);

  // ESD Anti-Static Mat on tabletop
  const matMesh = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.01, 0.78), esdMat);
  matMesh.position.set(-0.04, topY + 0.037, 0.14);
  matMesh.receiveShadow = true;
  deskGroup.add(matMesh);

  // Small molded tray ridge along back edge of ESD mat
  for (let i = 0; i < 5; i += 1) {
    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, 0.11), esdMat);
    divider.position.set(-0.56 + i * 0.26, topY + 0.044, -0.18);
    deskGroup.add(divider);
  }

  root.add(deskGroup);

  const surfaceY = topY + 0.033;
  const shelfY = topY + 0.5;

  // 1. Oscilloscope (Upper shelf left-center)
  const scopeGroup = new THREE.Group();
  scopeGroup.position.set(-0.46, shelfY, -0.34);

  const scopeBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.24), plasticGrey);
  scopeBody.position.set(0, 0.12, 0);
  scopeGroup.add(scopeBody);

  const scopeBezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.015), plasticDark);
  scopeBezel.position.set(0, 0.12, 0.12);
  scopeGroup.add(scopeBezel);

  const scopeScreenData = makeCanvasTexture(256, 160, (ctx) => drawOscilloscopeScreen(ctx, 0));
  sceneRefs.scopeScreenCtx = scopeScreenData.ctx;
  sceneRefs.scopeScreenTex = scopeScreenData.texture;
  const scopeScreenMat = new THREE.MeshBasicMaterial({ map: scopeScreenData.texture });
  const scopeScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.15), scopeScreenMat);
  scopeScreen.position.set(-0.07, 0.125, 0.129);
  scopeGroup.add(scopeScreen);

  // Knobs and BNC jacks
  const knobGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.02, 16);
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const knob = new THREE.Mesh(knobGeo, plasticGrey);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(0.09 + col * 0.045, 0.165 - row * 0.055, 0.132);
      scopeGroup.add(knob);
    }
  }
  const bncGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.022, 12);
  for (let i = 0; i < 4; i += 1) {
    const bnc = new THREE.Mesh(bncGeo, steelLight);
    bnc.rotation.x = Math.PI / 2;
    bnc.position.set(0.08 + i * 0.036, 0.052, 0.133);
    scopeGroup.add(bnc);
  }
  tagEquipment(scopeGroup, 'oscilloscope');
  root.add(scopeGroup);

  // 2. Dual Bench DC Power Supply (Upper shelf center-right)
  const psuGroup = new THREE.Group();
  psuGroup.position.set(0.36, shelfY, -0.34);

  const psuBody = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.25), plasticGrey);
  psuBody.position.set(0, 0.11, 0);
  psuGroup.add(psuBody);

  const psuFront = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.19, 0.012), plasticDark);
  psuFront.position.set(0, 0.11, 0.125);
  psuGroup.add(psuFront);

  const psuScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.09),
    new THREE.MeshBasicMaterial({ map: createPsuScreenTexture() })
  );
  psuScreen.position.set(0, 0.145, 0.133);
  psuGroup.add(psuScreen);

  for (let i = 0; i < 4; i += 1) {
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.016, 0.02, 14), steelLight);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(-0.12 + i * 0.08, 0.068, 0.136);
    psuGroup.add(dial);
  }

  const postColors = [redMat, plasticDark, esdMat, redMat, plasticDark];
  for (let i = 0; i < postColors.length; i += 1) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.022, 10), postColors[i]);
    post.rotation.x = Math.PI / 2;
    post.position.set(-0.12 + i * 0.06, 0.032, 0.136);
    psuGroup.add(post);
  }
  tagEquipment(psuGroup, 'psu');
  root.add(psuGroup);

  // 3. Soldering Station + Iron Holder + Solder Spool (Left side of tabletop)
  const solderGroup = new THREE.Group();
  solderGroup.position.set(-0.74, surfaceY, 0.14);

  const stationBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.24), blueMat);
  stationBase.position.set(0, 0.065, -0.04);
  solderGroup.add(stationBase);

  const solderScreenData = makeCanvasTexture(128, 64, (ctx) => drawSolderScreen(ctx, true));
  sceneRefs.solderScreenCtx = solderScreenData.ctx;
  sceneRefs.solderScreenTex = solderScreenData.texture;
  const solderScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.11, 0.055),
    new THREE.MeshBasicMaterial({ map: solderScreenData.texture })
  );
  solderScreen.position.set(-0.02, 0.085, 0.082);
  solderGroup.add(solderScreen);

  const tempKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.022, 16), plasticDark);
  tempKnob.rotation.x = Math.PI / 2;
  tempKnob.position.set(0.065, 0.075, 0.086);
  solderGroup.add(tempKnob);

  sceneRefs.solderLedMat = new THREE.MeshStandardMaterial({
    color: 0xff5a36,
    emissive: 0xff451f,
    emissiveIntensity: 0.9
  });
  const solderLed = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 10), sceneRefs.solderLedMat);
  solderLed.position.set(0.065, 0.112, 0.082);
  solderGroup.add(solderLed);

  // Iron stand + sponge tray
  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.028, 0.2), steelDark);
  standBase.position.set(0.22, 0.014, 0.04);
  solderGroup.add(standBase);

  const sponge = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.016, 0.07), yellowRubber);
  sponge.position.set(0.22, 0.032, 0.08);
  solderGroup.add(sponge);

  const ironHolderTube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.12, 14), steelLight);
  ironHolderTube.position.set(0.22, 0.08, -0.01);
  ironHolderTube.rotation.x = -0.58;
  solderGroup.add(ironHolderTube);

  // Soldering iron resting inside holder
  const ironHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.16, 12), blueMat);
  ironHandle.position.set(0.22, 0.155, -0.06);
  ironHandle.rotation.x = -0.58;
  solderGroup.add(ironHandle);

  sceneRefs.solderTipMat = new THREE.MeshStandardMaterial({
    color: 0xb8c0be,
    emissive: 0x8a3418,
    emissiveIntensity: 0.35,
    metalness: 0.85,
    roughness: 0.28
  });
  const ironShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.11, 10), sceneRefs.solderTipMat);
  ironShaft.position.set(0.22, 0.058, 0.006);
  ironShaft.rotation.x = -0.58;
  solderGroup.add(ironShaft);

  // Solder wire spool
  const spoolFlangeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.008, 18), plasticDark);
  spoolFlangeTop.position.set(-0.18, 0.072, 0.08);
  solderGroup.add(spoolFlangeTop);
  const spoolCore = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.062, 18), steelLight);
  spoolCore.position.set(-0.18, 0.038, 0.08);
  solderGroup.add(spoolCore);
  const spoolFlangeBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.008, 18), plasticDark);
  spoolFlangeBottom.position.set(-0.18, 0.006, 0.08);
  solderGroup.add(spoolFlangeBottom);

  tagEquipment(solderGroup, 'solder');
  root.add(solderGroup);

  // 4. Digital Multimeter (Right front of ESD mat, nudged right to give room for breadboard)
  const meterGroup = new THREE.Group();
  meterGroup.position.set(0.74, surfaceY + 0.01, 0.24);
  meterGroup.rotation.y = -0.34;

  const meterTilt = new THREE.Group();
  meterTilt.rotation.x = -0.26;
  meterTilt.position.set(0, 0.045, 0);

  const meterHolster = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.042, 0.23), yellowRubber);
  meterTilt.add(meterHolster);

  const meterFace = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.01, 0.205), plasticDark);
  meterFace.position.set(0, 0.022, 0);
  meterTilt.add(meterFace);

  const meterScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.092, 0.052),
    new THREE.MeshBasicMaterial({ map: createMultimeterScreenTexture() })
  );
  meterScreen.rotation.x = -Math.PI / 2;
  meterScreen.position.set(0, 0.029, -0.056);
  meterTilt.add(meterScreen);

  const meterDial = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.018, 18), steelDark);
  meterDial.position.set(0, 0.031, 0.018);
  meterTilt.add(meterDial);

  const dialPointer = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.01, 0.052), plasticGrey);
  dialPointer.position.set(0, 0.041, 0.018);
  dialPointer.rotation.y = 0.55;
  meterTilt.add(dialPointer);

  const jackColors = [redMat, plasticDark, redMat];
  for (let i = 0; i < 3; i += 1) {
    const jack = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 12), jackColors[i]);
    jack.position.set(-0.034 + i * 0.034, 0.027, 0.076);
    meterTilt.add(jack);
  }
  meterGroup.add(meterTilt);

  // Two multimeter probes tucked neatly beside meter
  const redProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.14, 10), redMat);
  redProbe.rotation.z = Math.PI / 2;
  redProbe.rotation.y = 0.72;
  redProbe.position.set(-0.12, 0.012, 0.1);
  meterGroup.add(redProbe);

  const blackProbe = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.14, 10), plasticDark);
  blackProbe.rotation.z = Math.PI / 2;
  blackProbe.rotation.y = 0.52;
  blackProbe.position.set(-0.13, 0.012, 0.14);
  meterGroup.add(blackProbe);

  tagEquipment(meterGroup, 'multimeter');
  root.add(meterGroup);

  // 5. Complete Arduino Uno Rev3 Board (Center of ESD mat, no jumper wires)
  const arduinoGroup = new THREE.Group();
  const arduinoRestPos = new THREE.Vector3(-0.02, surfaceY + 0.008, 0.14);
  const arduinoLiftedPos = new THREE.Vector3(-0.02, surfaceY + 0.35, 0.24);
  arduinoGroup.position.copy(arduinoRestPos);
  registerLiftableItem(
    'arduino',
    arduinoGroup,
    arduinoRestPos,
    arduinoLiftedPos,
    new THREE.Euler(0.72, 0.0, 0.0),
    [0, 0.09, 0.44]
  );

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.28, metalness: 0.85 });
  const smdWhite = new THREE.MeshStandardMaterial({ color: 0xe9eeec, roughness: 0.4, metalness: 0.08 });
  const smdBrown = new THREE.MeshStandardMaterial({ color: 0x8b5e34, roughness: 0.5, metalness: 0.12 });
  const darkRecess = new THREE.MeshStandardMaterial({ color: 0x0e1211, roughness: 0.85, metalness: 0.05 });
  const pcbEdgeMat = new THREE.MeshStandardMaterial({ color: 0x005d61, roughness: 0.55, metalness: 0.1 });

  const unoBoardMaterials = [
    pcbEdgeMat,
    pcbEdgeMat,
    new THREE.MeshStandardMaterial({ map: createArduinoTexture(), roughness: 0.36, metalness: 0.14 }),
    new THREE.MeshStandardMaterial({ map: createArduinoBackTexture(), roughness: 0.42, metalness: 0.18 }),
    pcbEdgeMat,
    pcbEdgeMat
  ];
  const unoBoard = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.007, 0.214), unoBoardMaterials);
  unoBoard.position.set(0, 0.004, 0);
  arduinoGroup.add(unoBoard);

  // USB Type-B port with recessed cavity and contact tongue (left-back edge)
  const usbShell = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.038, 0.044), steelLight);
  usbShell.position.set(-0.128, 0.024, -0.044);
  arduinoGroup.add(usbShell);
  const usbRecess = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.026, 0.032), darkRecess);
  usbRecess.position.set(-0.156, 0.024, -0.044);
  arduinoGroup.add(usbRecess);
  const usbTongue = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.008, 0.018), smdWhite);
  usbTongue.position.set(-0.153, 0.024, -0.044);
  arduinoGroup.add(usbTongue);

  // Resettable gold/green polyfuse right behind USB port
  const polyfuse = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.012), goldMat);
  polyfuse.position.set(-0.088, 0.01, -0.012);
  arduinoGroup.add(polyfuse);

  // Black DC Power Barrel Jack with bore and brass center pin (left-front edge)
  const dcJack = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.036, 0.034), plasticDark);
  dcJack.position.set(-0.126, 0.023, 0.064);
  arduinoGroup.add(dcJack);
  const dcBore = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 14), darkRecess);
  dcBore.rotation.z = Math.PI / 2;
  dcBore.position.set(-0.151, 0.024, 0.064);
  arduinoGroup.add(dcBore);
  const dcPin = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.012, 10), goldMat);
  dcPin.rotation.z = Math.PI / 2;
  dcPin.position.set(-0.148, 0.024, 0.064);
  arduinoGroup.add(dcPin);

  // Reset tactile switch (metallic body + cap near top-left)
  const resetFrame = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.008, 0.016), steelLight);
  resetFrame.position.set(-0.112, 0.011, -0.084);
  arduinoGroup.add(resetFrame);
  const resetCap = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.009, 12), redMat);
  resetCap.position.set(-0.112, 0.017, -0.084);
  arduinoGroup.add(resetCap);

  // Helper to build female header strips with individual pin sockets
  function addHeaderStrip(pinCount, centerX, zPos) {
    const pitch = 0.0092;
    const len = pinCount * pitch + 0.004;
    const housing = new THREE.Mesh(new THREE.BoxGeometry(len, 0.024, 0.012), plasticDark);
    housing.position.set(centerX, 0.019, zPos);
    arduinoGroup.add(housing);
    const startX = centerX - ((pinCount - 1) * pitch) / 2;
    for (let i = 0; i < pinCount; i += 1) {
      const hole = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.003, 0.004), darkRecess);
      hole.position.set(startX + i * pitch, 0.0315, zPos);
      arduinoGroup.add(hole);
    }
  }

  // Top female headers: 10-pin (SCL..8) + 8-pin (7..0)
  addHeaderStrip(10, -0.018, -0.094);
  addHeaderStrip(8, 0.072, -0.094);
  // Bottom female headers: 8-pin Power + 6-pin Analog A0..A5
  addHeaderStrip(8, 0.002, 0.094);
  addHeaderStrip(6, 0.078, 0.094);

  // Helper to build 2x3 ICSP metal pin header blocks
  function addIcspHeader(cx, cz) {
    const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.006, 0.02), plasticDark);
    shroud.position.set(cx, 0.01, cz);
    arduinoGroup.add(shroud);
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.0024, 0.02, 0.0024), goldMat);
        pin.position.set(cx - 0.0035 + r * 0.007, 0.018, cz - 0.0065 + c * 0.0065);
        arduinoGroup.add(pin);
      }
    }
  }

  // Main ICSP header (right edge) + Secondary ATmega16U2 ICSP header (near USB)
  addIcspHeader(0.122, 0.004);
  addIcspHeader(-0.072, -0.072);

  // ATmega328P DIP-28 Microcontroller inside 28-pin IC Socket + 28 metallic legs
  const icSocket = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.009, 0.032), plasticDark);
  icSocket.position.set(0.036, 0.012, 0.036);
  arduinoGroup.add(icSocket);

  const mcuBody = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.01, 0.025), steelDark);
  mcuBody.position.set(0.036, 0.02, 0.036);
  arduinoGroup.add(mcuBody);

  const mcuNotch = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.011, 10), darkRecess);
  mcuNotch.position.set(-0.018, 0.02, 0.036);
  arduinoGroup.add(mcuNotch);

  for (let p = 0; p < 14; p += 1) {
    const px = -0.014 + p * 0.0076;
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.0024, 0.014, 0.0024), steelLight);
      leg.position.set(px, 0.015, 0.036 + side * 0.014);
      arduinoGroup.add(leg);
    }
  }

  // ATmega16U2 USB-to-Serial SMD TQFP-32 chip (45 deg rotation behind USB)
  const usbMcuGroup = new THREE.Group();
  usbMcuGroup.position.set(-0.064, 0.01, -0.036);
  usbMcuGroup.rotation.y = Math.PI / 4;
  const usbMcuPad = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.0025, 0.025), steelLight);
  usbMcuGroup.add(usbMcuPad);
  const usbMcuChip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.0055, 0.02), plasticDark);
  usbMcuChip.position.y = 0.002;
  usbMcuGroup.add(usbMcuChip);
  arduinoGroup.add(usbMcuGroup);

  // 5V Voltage Regulator (SOT-223 package with metal heatsink tab + 3 leads)
  const vregBody = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.007, 0.014), plasticDark);
  vregBody.position.set(-0.088, 0.011, 0.026);
  arduinoGroup.add(vregBody);
  const vregTab = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, 0.007), steelLight);
  vregTab.position.set(-0.088, 0.0095, 0.016);
  arduinoGroup.add(vregTab);
  for (let l = -1; l <= 1; l += 1) {
    const lead = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.0035, 0.006), steelLight);
    lead.position.set(-0.088 + l * 0.007, 0.009, 0.035);
    arduinoGroup.add(lead);
  }

  // LM358 Dual Op-Amp (SOIC-8) + 3.3V LDO Regulator (SOT-23)
  const opAmp = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0055, 0.012), plasticDark);
  opAmp.position.set(-0.052, 0.01, 0.006);
  arduinoGroup.add(opAmp);
  const ldo33 = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.0045, 0.007), plasticDark);
  ldo33.position.set(-0.036, 0.01, 0.024);
  arduinoGroup.add(ldo33);

  // Two Aluminum Electrolytic Capacitors near DC Jack (with polarity band)
  function addElectroCap(cx, cz) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.003, 0.018), plasticDark);
    base.position.set(cx, 0.009, cz);
    arduinoGroup.add(base);
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.018, 16), steelLight);
    can.position.set(cx, 0.019, cz);
    arduinoGroup.add(can);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.002, 0.005), plasticDark);
    band.position.set(cx, 0.0285, cz - 0.0035);
    arduinoGroup.add(band);
  }
  addElectroCap(-0.072, 0.068);
  addElectroCap(-0.044, 0.068);

  // 16 MHz Quartz Crystal Oscillator (silver metallic oval canister)
  const crystal = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.01, 0.013), steelLight);
  crystal.position.set(-0.056, 0.012, -0.008);
  arduinoGroup.add(crystal);

  // Small 16 MHz ceramic resonator beside ATmega328P
  const resonator = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.005, 0.007), steelLight);
  resonator.position.set(-0.018, 0.01, 0.004);
  arduinoGroup.add(resonator);

  // SMD Resistor Networks & Ceramic Bypass Capacitors across the board
  const smdPositions = [
    [-0.088, -0.058, plasticDark],
    [-0.036, -0.056, plasticDark],
    [-0.012, -0.062, smdBrown],
    [-0.012, -0.048, smdBrown],
    [0.016, -0.056, smdBrown],
    [0.068, -0.044, plasticDark],
    [0.086, -0.014, smdBrown],
    [-0.024, 0.068, smdBrown],
    [0.088, 0.062, smdBrown],
    [0.044, -0.004, plasticDark]
  ];
  for (const [sx, sz, smat] of smdPositions) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.0038, 0.005), smat);
    body.position.set(sx, 0.0095, sz);
    arduinoGroup.add(body);
    for (const end of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.0022, 0.004, 0.0052), steelLight);
      cap.position.set(sx + end * 0.0042, 0.0095, sz);
      arduinoGroup.add(cap);
    }
  }

  // Four SMD Status LEDs: ON (green), L (amber blink), TX (amber), RX (amber)
  function addSmdLed(lx, lz, mat) {
    const carrier = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.003, 0.006), smdWhite);
    carrier.position.set(lx, 0.009, lz);
    arduinoGroup.add(carrier);
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.0055, 0.0032, 0.0042), mat);
    lens.position.set(lx, 0.0108, lz);
    arduinoGroup.add(lens);
  }

  const onLedMat = new THREE.MeshStandardMaterial({ color: 0x38e07c, emissive: 0x26c466, emissiveIntensity: 1.15 });
  addSmdLed(0.072, -0.008, onLedMat);

  sceneRefs.arduinoLedMat = new THREE.MeshStandardMaterial({
    color: 0xf5b335,
    emissive: 0xf5a623,
    emissiveIntensity: 0.95
  });
  addSmdLed(-0.022, -0.044, sceneRefs.arduinoLedMat);

  const txRxMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, emissive: 0xc28315, emissiveIntensity: 0.25 });
  addSmdLed(-0.022, -0.028, txRxMat);
  addSmdLed(-0.022, -0.014, txRxMat);

  tagEquipment(arduinoGroup, 'arduino');
  root.add(arduinoGroup);

  // 5b. Empty Breadboard 400 Tie-Points (Separate liftable & 360-rotatable object)
  const breadboardGroup = new THREE.Group();
  const bbRestPos = new THREE.Vector3(0.32, surfaceY + 0.008, 0.095);
  const bbLiftedPos = new THREE.Vector3(0.18, surfaceY + 0.35, 0.24);
  breadboardGroup.position.copy(bbRestPos);

  const bbSideMat = new THREE.MeshStandardMaterial({ color: 0xe6eae5, roughness: 0.45, metalness: 0.05 });
  const bbMaterials = [
    bbSideMat,
    bbSideMat,
    new THREE.MeshStandardMaterial({ map: createBreadboardTexture(), roughness: 0.42, metalness: 0.05 }),
    new THREE.MeshStandardMaterial({ map: createBreadboardBackTexture(), roughness: 0.65, metalness: 0.02 }),
    bbSideMat,
    bbSideMat
  ];
  const breadboardBody = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.015, 0.142), bbMaterials);
  breadboardBody.position.set(0, 0.0075, 0);
  breadboardGroup.add(breadboardBody);

  tagEquipment(breadboardGroup, 'breadboard');
  registerLiftableItem(
    'breadboard',
    breadboardGroup,
    bbRestPos,
    bbLiftedPos,
    new THREE.Euler(0.76, 0.0, 0.0),
    [0, 0.08, 0.38]
  );
  root.add(breadboardGroup);

  // 5c. Loose Dupont Jumper Wires (Separate liftable & 360-rotatable object)
  const jumperGroup = new THREE.Group();
  const jumperRestPos = new THREE.Vector3(0.32, surfaceY + 0.008, 0.258);
  const jumperLiftedPos = new THREE.Vector3(0.18, surfaceY + 0.34, 0.26);
  jumperGroup.position.copy(jumperRestPos);

  const greenWireMat = new THREE.MeshStandardMaterial({ color: 0x2a8f58, roughness: 0.48, metalness: 0.08 });
  const orangeWireMat = new THREE.MeshStandardMaterial({ color: 0xd96b27, roughness: 0.48, metalness: 0.08 });
  const wirePalette = [redMat, plasticDark, yellowRubber, blueMat, greenWireMat, orangeWireMat];

  wirePalette.forEach((wMat, idx) => {
    const zPos = (idx - 2.5) * 0.016;
    const xShift = idx % 2 === 0 ? -0.008 : 0.008;
    const wireLen = 0.145;

    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-wireLen / 2 + xShift, 0.0045, zPos),
      new THREE.Vector3(xShift, 0.006, zPos + (idx % 2 === 0 ? 0.006 : -0.005)),
      new THREE.Vector3(wireLen / 2 + xShift, 0.0045, zPos)
    );
    const wireMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0024, 8, false), wMat);
    jumperGroup.add(wireMesh);

    for (const end of [-1, 1]) {
      const endX = end * (wireLen / 2) + xShift;
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.0065, 0.0065), plasticDark);
      housing.position.set(endX + end * 0.009, 0.0045, zPos);
      jumperGroup.add(housing);

      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.0018, 0.0018), steelLight);
      pin.position.set(endX + end * 0.025, 0.0045, zPos);
      jumperGroup.add(pin);
    }
  });

  tagEquipment(jumperGroup, 'jumper');
  registerLiftableItem(
    'jumper',
    jumperGroup,
    jumperRestPos,
    jumperLiftedPos,
    new THREE.Euler(0.88, 0.0, 0.0),
    [0, 0.06, 0.32]
  );
  root.add(jumperGroup);

  // 5d. Four Loose 5mm LEDs (Separate liftable & 360-rotatable object)
  const ledGroup = new THREE.Group();
  const ledRestPos = new THREE.Vector3(0.32, surfaceY + 0.008, 0.342);
  const ledLiftedPos = new THREE.Vector3(0.18, surfaceY + 0.34, 0.28);
  ledGroup.position.copy(ledRestPos);

  const looseLedSpecs = [
    { x: -0.075, z: -0.004, rotY: 0.35, color: 0xd92d20 },
    { x: -0.025, z: 0.003, rotY: -0.22, color: 0x16a34a },
    { x: 0.025, z: -0.006, rotY: 0.48, color: 0xeab308 },
    { x: 0.078, z: 0.005, rotY: -0.38, color: 0x2563eb }
  ];

  for (const led of looseLedSpecs) {
    const ledUnit = new THREE.Group();
    ledUnit.position.set(led.x, 0.0085, led.z);
    ledUnit.rotation.y = led.rotY;

    const domeMat = new THREE.MeshStandardMaterial({
      color: led.color,
      roughness: 0.18,
      metalness: 0.05,
      transparent: true,
      opacity: 0.86
    });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.013, 14), domeMat);
    body.rotation.z = Math.PI / 2;
    ledUnit.add(body);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 12), domeMat);
    tip.position.set(0.0065, 0, 0);
    ledUnit.add(tip);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0078, 0.0025, 14), domeMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(-0.007, 0, 0);
    ledUnit.add(rim);

    const anodeLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.028, 6), steelLight);
    anodeLeg.rotation.z = Math.PI / 2;
    anodeLeg.position.set(-0.021, 0, -0.0026);
    ledUnit.add(anodeLeg);

    const cathodeLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.022, 6), steelLight);
    cathodeLeg.rotation.z = Math.PI / 2;
    cathodeLeg.position.set(-0.018, 0, 0.0026);
    ledUnit.add(cathodeLeg);

    ledGroup.add(ledUnit);
  }

  tagEquipment(ledGroup, 'led');
  registerLiftableItem(
    'led',
    ledGroup,
    ledRestPos,
    ledLiftedPos,
    new THREE.Euler(0.78, 0.12, 0.0),
    [0, 0.05, 0.28]
  );
  root.add(ledGroup);

  // 6. Articulated Workbench Lamp (Left edge of bench, clear of upper shelf instruments)
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-1.18, surfaceY, 0.16);

  const clampBase = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.065, 0.09), steelDark);
  clampBase.position.set(0, 0.032, 0);
  lampGroup.add(clampBase);

  const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.42, 0.024), steelDark);
  lowerArm.position.set(-0.04, 0.24, 0);
  lowerArm.rotation.z = 0.22;
  lampGroup.add(lowerArm);

  const joint = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.042, 14), steelLight);
  joint.rotation.x = Math.PI / 2;
  joint.position.set(-0.085, 0.44, 0);
  lampGroup.add(joint);

  const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.5, 0.022), steelDark);
  upperArm.position.set(0.15, 0.515, 0);
  upperArm.rotation.z = -1.26;
  lampGroup.add(upperArm);

  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.135, 20, 1, false), steelDark);
  shade.position.set(0.39, 0.535, 0);
  shade.rotation.z = 0.34;
  lampGroup.add(shade);

  sceneRefs.lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff7dc,
    emissive: 0xffe4a0,
    emissiveIntensity: 1.5,
    roughness: 0.2
  });
  const lampDiffuser = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.014, 18), sceneRefs.lampBulbMat);
  lampDiffuser.position.set(0.412, 0.475, 0);
  lampDiffuser.rotation.z = 0.34;
  lampGroup.add(lampDiffuser);

  tagEquipment(lampGroup, 'lamp');
  root.add(lampGroup);

  // Real SpotLight coming from lamp diffuser onto PCB/ESD mat
  const lampSpot = new THREE.SpotLight(0xfff1d0, 4.6, 4.5, Math.PI / 3.2, 0.52, 1.3);
  lampSpot.position.set(-0.76, surfaceY + 0.47, 0.16);
  lampSpot.target.position.set(-0.06, surfaceY, 0.14);
  lampSpot.castShadow = true;
  lampSpot.shadow.mapSize.set(1024, 1024);
  lampSpot.shadow.bias = -0.0005;
  root.add(lampSpot);
  root.add(lampSpot.target);
  sceneRefs.lampSpot = lampSpot;

  // 7. Tools, Component Organizer, Storage Bins, and Fume Extractor
  const toolsGroup = new THREE.Group();

  // Translucent component organizer box on right side
  const orgBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.048, 0.22),
    new THREE.MeshStandardMaterial({ color: 0xd9e1dd, roughness: 0.3, metalness: 0.05 })
  );
  orgBox.position.set(0.96, surfaceY + 0.024, -0.08);
  toolsGroup.add(orgBox);

  const compColors = [redMat, blueMat, yellowRubber, copperMat];
  for (let i = 0; i < 4; i += 1) {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.07), compColors[i]);
    slot.position.set(0.86 + i * 0.068, surfaceY + 0.05, -0.08);
    toolsGroup.add(slot);
  }

  // Precision screwdrivers on right-front
  const driverPositions = [
    { x: 0.94, z: 0.24, mat: redMat },
    { x: 1.0, z: 0.22, mat: blueMat },
    { x: 1.06, z: 0.25, mat: yellowRubber }
  ];
  for (const drv of driverPositions) {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.1, 10), drv.mat);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(drv.x, surfaceY + 0.012, drv.z + 0.05);
    toolsGroup.add(handle);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.12, 8), steelLight);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(drv.x, surfaceY + 0.012, drv.z - 0.06);
    toolsGroup.add(shaft);
  }

  // Hanging pliers on pegboard
  for (let i = 0; i < 3; i += 1) {
    const hx = 0.54 + i * 0.18;
    const gripL = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.11, 0.016), i === 1 ? blueMat : redMat);
    gripL.position.set(hx - 0.014, topY + 0.22, -benchD / 2 + 0.11);
    gripL.rotation.z = 0.12;
    toolsGroup.add(gripL);
    const gripR = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.11, 0.016), i === 1 ? blueMat : redMat);
    gripR.position.set(hx + 0.014, topY + 0.22, -benchD / 2 + 0.11);
    gripR.rotation.z = -0.12;
    toolsGroup.add(gripR);
    const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 6), steelLight);
    jaw.position.set(hx, topY + 0.3, -benchD / 2 + 0.11);
    toolsGroup.add(jaw);
  }

  // Stackable parts bins on far right of upper shelf
  const binColors = [blueMat, redMat, yellowRubber];
  for (let i = 0; i < 3; i += 1) {
    const bin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.2), binColors[i]);
    bin.position.set(0.84 + i * 0.155, shelfY + 0.05, -0.34);
    toolsGroup.add(bin);
  }

  // Bench Fume Extractor Fan (back-left near PCB)
  const fanHousing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.075), plasticDark);
  fanHousing.position.set(-0.36, surfaceY + 0.1, -0.22);
  fanHousing.rotation.y = 0.38;
  toolsGroup.add(fanHousing);

  const fanBladesGroup = new THREE.Group();
  fanBladesGroup.position.set(-0.345, surfaceY + 0.1, -0.184);
  fanBladesGroup.rotation.y = 0.38;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.014, 12), steelLight);
  hub.rotation.x = Math.PI / 2;
  fanBladesGroup.add(hub);
  for (let b = 0; b < 5; b += 1) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.054, 0.005), steelLight);
    const angle = (b / 5) * Math.PI * 2;
    blade.position.set(Math.cos(angle) * 0.036, Math.sin(angle) * 0.036, 0);
    blade.rotation.z = angle + 0.35;
    fanBladesGroup.add(blade);
  }
  toolsGroup.add(fanBladesGroup);
  sceneRefs.fanBlades = fanBladesGroup;

  tagEquipment(toolsGroup, 'tools');
  root.add(toolsGroup);

  // 8. Secondary Assembly Workbench (Left side of room)
  const auxBenchGroup = new THREE.Group();
  auxBenchGroup.position.set(-2.95, 0, 0.04);

  const auxW = 2.05;
  const auxD = 1.12;
  const auxTopY = 0.8;
  const auxSurfaceY = auxTopY + 0.033;

  const auxTop = new THREE.Mesh(new THREE.BoxGeometry(auxW, 0.065, auxD), woodMat);
  auxTop.position.set(0, auxTopY, 0);
  auxTop.castShadow = true;
  auxTop.receiveShadow = true;
  auxBenchGroup.add(auxTop);

  const auxTrim = new THREE.Mesh(new THREE.BoxGeometry(auxW + 0.015, 0.038, auxD + 0.015), plasticDark);
  auxTrim.position.set(0, auxTopY - 0.012, 0);
  auxBenchGroup.add(auxTrim);

  const auxLegGeo = new THREE.BoxGeometry(0.055, auxTopY - 0.03, 0.055);
  for (const [lx, lz] of [
    [-auxW / 2 + 0.08, -auxD / 2 + 0.08],
    [auxW / 2 - 0.08, -auxD / 2 + 0.08],
    [-auxW / 2 + 0.08, auxD / 2 - 0.08],
    [auxW / 2 - 0.08, auxD / 2 - 0.08]
  ]) {
    const leg = new THREE.Mesh(auxLegGeo, steelDark);
    leg.position.set(lx, (auxTopY - 0.03) / 2, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    auxBenchGroup.add(leg);
  }

  const auxRearBar = new THREE.Mesh(new THREE.BoxGeometry(auxW - 0.16, 0.04, 0.04), steelDark);
  auxRearBar.position.set(0, 0.22, -auxD / 2 + 0.08);
  auxBenchGroup.add(auxRearBar);

  // Under-desk 2-drawer cabinet (left underside)
  const auxCab = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.46, 0.84), cabinetMat);
  auxCab.position.set(-0.62, 0.52, 0.02);
  auxCab.castShadow = true;
  auxCab.receiveShadow = true;
  auxBenchGroup.add(auxCab);
  for (let i = 0; i < 2; i += 1) {
    const dy = 0.62 - i * 0.2;
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.17, 0.024), steelDark);
    face.position.set(-0.62, dy, 0.44);
    auxBenchGroup.add(face);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.028), steelLight);
    handle.position.set(-0.62, dy + 0.02, 0.462);
    auxBenchGroup.add(handle);
  }

  // Upper riser posts, pegboard, and storage shelf
  for (const rx of [-auxW / 2 + 0.09, auxW / 2 - 0.09]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.68, 0.045), steelDark);
    post.position.set(rx, auxTopY + 0.34, -auxD / 2 + 0.08);
    post.castShadow = true;
    auxBenchGroup.add(post);
  }
  const auxShelf = new THREE.Mesh(new THREE.BoxGeometry(auxW - 0.08, 0.036, 0.36), woodMat);
  auxShelf.position.set(0, auxTopY + 0.46, -auxD / 2 + 0.22);
  auxShelf.castShadow = true;
  auxShelf.receiveShadow = true;
  auxBenchGroup.add(auxShelf);

  const auxPeg = new THREE.Mesh(new THREE.BoxGeometry(auxW - 0.22, 0.38, 0.02), pegboardMat);
  auxPeg.position.set(0, auxTopY + 0.23, -auxD / 2 + 0.08);
  auxBenchGroup.add(auxPeg);

  // Storage bins on upper shelf
  const auxBinColors = [blueMat, plasticGrey, redMat, blueMat];
  auxBinColors.forEach((bMat, idx) => {
    const bin = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.22), bMat);
    bin.position.set(-0.64 + idx * 0.36, auxTopY + 0.55, -auxD / 2 + 0.22);
    bin.castShadow = true;
    auxBenchGroup.add(bin);
    const labelSlot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.045, 0.01), plasticGrey);
    labelSlot.position.set(-0.64 + idx * 0.36, auxTopY + 0.56, -auxD / 2 + 0.332);
    auxBenchGroup.add(labelSlot);
  });

  // Blue-slate ESD mat on secondary bench
  const auxMatMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.008, 0.68),
    new THREE.MeshStandardMaterial({ color: 0x264c61, roughness: 0.78, metalness: 0.04 })
  );
  auxMatMesh.position.set(0.12, auxSurfaceY + 0.004, 0.1);
  auxMatMesh.receiveShadow = true;
  auxBenchGroup.add(auxMatMesh);

  // Bench vise mounted at front-left edge
  const viseGroup = new THREE.Group();
  viseGroup.position.set(-0.76, auxSurfaceY, 0.36);
  const viseBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.14), blueMat);
  viseBase.position.set(0, 0.0125, 0);
  viseGroup.add(viseBase);
  const viseFixedJaw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.05), blueMat);
  viseFixedJaw.position.set(0, 0.075, -0.04);
  viseGroup.add(viseFixedJaw);
  const viseMoveJaw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.045), blueMat);
  viseMoveJaw.position.set(0, 0.075, 0.045);
  viseGroup.add(viseMoveJaw);
  const viseScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 12), steelLight);
  viseScrew.rotation.x = Math.PI / 2;
  viseScrew.position.set(0, 0.065, 0.08);
  viseGroup.add(viseScrew);
  const viseHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.15, 10), steelLight);
  viseHandle.rotation.z = Math.PI / 2;
  viseHandle.position.set(0, 0.065, 0.15);
  viseGroup.add(viseHandle);
  auxBenchGroup.add(viseGroup);

  // Dual wire spool rack on back-left of tabletop
  const spoolRack = new THREE.Group();
  spoolRack.position.set(-0.62, auxSurfaceY, -0.18);
  for (const sx of [-0.14, 0.14]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.15, 0.1), steelDark);
    side.position.set(sx, 0.075, 0);
    spoolRack.add(side);
  }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 10), steelLight);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, 0.105, 0);
  spoolRack.add(axle);
  for (const [rx, rMat] of [
    [-0.065, redMat],
    [0.065, yellowRubber]
  ]) {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.09, 18), rMat);
    roll.rotation.z = Math.PI / 2;
    roll.position.set(rx, 0.105, 0);
    spoolRack.add(roll);
  }
  auxBenchGroup.add(spoolRack);

  // Project aluminum enclosure + steel ruler on mat
  const projectBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.065, 0.16), steelLight);
  projectBox.position.set(0.08, auxSurfaceY + 0.04, 0.08);
  projectBox.rotation.y = 0.14;
  projectBox.castShadow = true;
  auxBenchGroup.add(projectBox);

  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.004, 0.03), steelLight);
  ruler.position.set(0.18, auxSurfaceY + 0.01, 0.28);
  ruler.rotation.y = -0.08;
  auxBenchGroup.add(ruler);

  // Red steel toolbox on right side of secondary bench
  const toolbox = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.18), redMat);
  toolbox.position.set(0.72, auxSurfaceY + 0.09, -0.14);
  toolbox.rotation.y = -0.12;
  toolbox.castShadow = true;
  auxBenchGroup.add(toolbox);
  const tbHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.018, 0.02), steelLight);
  tbHandle.position.set(0.72, auxSurfaceY + 0.195, -0.14);
  tbHandle.rotation.y = -0.12;
  auxBenchGroup.add(tbHandle);

  // Lab stool in front of secondary bench
  const stoolGroup = new THREE.Group();
  stoolGroup.position.set(0.18, 0, 0.78);
  const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.055, 22), plasticDark);
  stoolSeat.position.set(0, 0.56, 0);
  stoolSeat.castShadow = true;
  stoolGroup.add(stoolSeat);
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.55, 8), steelDark);
    leg.position.set(Math.cos(angle) * 0.14, 0.275, Math.sin(angle) * 0.14);
    leg.rotation.z = Math.cos(angle) * 0.12;
    leg.rotation.x = -Math.sin(angle) * 0.12;
    stoolGroup.add(leg);
  }
  const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.01, 8, 22), steelLight);
  footRing.rotation.x = Math.PI / 2;
  footRing.position.set(0, 0.2, 0);
  stoolGroup.add(footRing);
  auxBenchGroup.add(stoolGroup);

  tagEquipment(auxBenchGroup, 'aux_bench');
  root.add(auxBenchGroup);

  // 9. Computer Desk Station (Right side of room)
  const computerDeskGroup = new THREE.Group();
  computerDeskGroup.position.set(2.85, 0, 0.06);

  const pcW = 1.9;
  const pcD = 1.02;
  const pcTopY = 0.76;
  const pcSurfaceY = pcTopY + 0.028;

  const pcTop = new THREE.Mesh(new THREE.BoxGeometry(pcW, 0.052, pcD), woodMat);
  pcTop.position.set(0, pcTopY, 0);
  pcTop.castShadow = true;
  pcTop.receiveShadow = true;
  computerDeskGroup.add(pcTop);

  const pcTrim = new THREE.Mesh(new THREE.BoxGeometry(pcW + 0.012, 0.032, pcD + 0.012), plasticDark);
  pcTrim.position.set(0, pcTopY - 0.01, 0);
  computerDeskGroup.add(pcTrim);

  // Sleek steel frame legs + modesty panel
  for (const lx of [-pcW / 2 + 0.08, pcW / 2 - 0.08]) {
    for (const lz of [-pcD / 2 + 0.08, pcD / 2 - 0.08]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, pcTopY - 0.025, 0.05), steelDark);
      leg.position.set(lx, (pcTopY - 0.025) / 2, lz);
      leg.castShadow = true;
      computerDeskGroup.add(leg);
    }
    const bottomFoot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.032, pcD - 0.1), steelDark);
    bottomFoot.position.set(lx, 0.016, 0);
    computerDeskGroup.add(bottomFoot);
  }
  const modestyPanel = new THREE.Mesh(new THREE.BoxGeometry(pcW - 0.22, 0.34, 0.022), cabinetMat);
  modestyPanel.position.set(0, pcTopY - 0.2, -pcD / 2 + 0.09);
  computerDeskGroup.add(modestyPanel);

  // Desktop PC Tower on right floor stand
  const towerGroup = new THREE.Group();
  towerGroup.position.set(0.64, 0, 0.04);
  const towerChassis = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.46), cabinetMat);
  towerChassis.position.set(0, 0.26, 0);
  towerChassis.castShadow = true;
  towerChassis.receiveShadow = true;
  towerGroup.add(towerChassis);

  const towerFront = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.45, 0.016), plasticDark);
  towerFront.position.set(0, 0.26, 0.232);
  towerGroup.add(towerFront);

  for (let i = 0; i < 6; i += 1) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.014, 0.01), steelDark);
    slat.position.set(0, 0.12 + i * 0.036, 0.241);
    towerGroup.add(slat);
  }

  const pcLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.038, 0.01, 0.01),
    new THREE.MeshStandardMaterial({ color: 0x38b892, emissive: 0x25a37e, emissiveIntensity: 1.1 })
  );
  pcLed.position.set(-0.055, 0.435, 0.241);
  towerGroup.add(pcLed);
  computerDeskGroup.add(towerGroup);

  // Wide desk mat under keyboard and mouse
  const deskMat = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.005, 0.36), plasticDark);
  deskMat.position.set(-0.06, pcSurfaceY + 0.0025, 0.18);
  deskMat.receiveShadow = true;
  computerDeskGroup.add(deskMat);

  // 27-inch Widescreen Monitor with Arduino IDE Canvas Screen
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(-0.06, pcSurfaceY, -0.22);

  const monBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.014, 0.2), steelDark);
  monBase.position.set(0, 0.007, 0.02);
  monitorGroup.add(monBase);

  const monNeck = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.032), steelDark);
  monNeck.position.set(0, 0.12, -0.04);
  monitorGroup.add(monNeck);

  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.39, 0.028), plasticDark);
  monFrame.position.set(0, 0.31, 0.0);
  monFrame.castShadow = true;
  monitorGroup.add(monFrame);

  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.625, 0.352),
    new THREE.MeshBasicMaterial({ map: createComputerScreenTexture() })
  );
  monScreen.position.set(0, 0.312, 0.0155);
  monitorGroup.add(monScreen);
  computerDeskGroup.add(monitorGroup);

  // Compact studio desk speakers (left and right of monitor)
  for (const sx of [-0.52, 0.4]) {
    const spk = new THREE.Group();
    spk.position.set(sx, pcSurfaceY, -0.18);
    spk.rotation.y = sx < 0 ? 0.18 : -0.18;
    const spkBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.12), cabinetMat);
    spkBox.position.set(0, 0.09, 0);
    spkBox.castShadow = true;
    spk.add(spkBox);
    const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.01, 16), steelDark);
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(0, 0.065, 0.06);
    spk.add(woofer);
    const tweeter = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 14), steelLight);
    tweeter.rotation.x = Math.PI / 2;
    tweeter.position.set(0, 0.135, 0.06);
    spk.add(tweeter);
    computerDeskGroup.add(spk);
  }

  // Mechanical Keyboard
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-0.16, pcSurfaceY + 0.005, 0.16);
  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.018, 0.14), steelDark);
  kbBase.position.set(0, 0.009, 0);
  kbBase.rotation.x = 0.07;
  kbGroup.add(kbBase);

  const keyRowMat = new THREE.MeshStandardMaterial({ color: 0x3b4441, roughness: 0.55 });
  const accentKeyMat = new THREE.MeshStandardMaterial({ color: 0x146c53, roughness: 0.45 });
  for (let r = 0; r < 4; r += 1) {
    const kz = -0.042 + r * 0.028;
    const rowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.009, 0.019), keyRowMat);
    rowStrip.position.set(0, 0.021 - r * 0.0018, kz);
    rowStrip.rotation.x = 0.07;
    kbGroup.add(rowStrip);
  }
  const escKey = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.011, 0.02), accentKeyMat);
  escKey.position.set(-0.16, 0.024, -0.042);
  kbGroup.add(escKey);
  computerDeskGroup.add(kbGroup);

  // Mouse on right side of desk mat
  const mouseBody = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.026, 0.108), steelDark);
  mouseBody.position.set(0.18, pcSurfaceY + 0.016, 0.17);
  mouseBody.rotation.y = -0.08;
  computerDeskGroup.add(mouseBody);

  // Notebook and pen cup on far right of computer desk
  const notebook = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.014, 0.24), plasticGrey);
  notebook.position.set(0.66, pcSurfaceY + 0.007, 0.12);
  notebook.rotation.y = 0.09;
  computerDeskGroup.add(notebook);

  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.035, 0.095, 16), esdMat);
  mug.position.set(0.72, pcSurfaceY + 0.048, -0.18);
  mug.castShadow = true;
  computerDeskGroup.add(mug);

  // Ergonomic Swivel Office Chair in front of computer desk
  const chairGroup = new THREE.Group();
  chairGroup.position.set(-0.06, 0, 0.72);
  chairGroup.rotation.y = -0.22;

  const chairCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.36, 12), steelDark);
  chairCenter.position.set(0, 0.24, 0);
  chairGroup.add(chairCenter);

  for (let i = 0; i < 5; i += 1) {
    const a = (i * Math.PI * 2) / 5;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.024, 0.034), steelDark);
    arm.position.set(Math.cos(a) * 0.14, 0.07, Math.sin(a) * 0.14);
    arm.rotation.y = -a;
    chairGroup.add(arm);

    const caster = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.022, 10), plasticDark);
    caster.rotation.z = Math.PI / 2;
    caster.position.set(Math.cos(a) * 0.26, 0.025, Math.sin(a) * 0.26);
    chairGroup.add(caster);
  }

  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.068, 0.45), plasticDark);
  chairSeat.position.set(0, 0.44, 0);
  chairSeat.castShadow = true;
  chairGroup.add(chairSeat);

  const chairBackPost = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.36, 0.035), steelDark);
  chairBackPost.position.set(0, 0.62, 0.21);
  chairGroup.add(chairBackPost);

  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.48, 0.055), plasticDark);
  chairBack.position.set(0, 0.76, 0.2);
  chairBack.rotation.x = 0.08;
  chairBack.castShadow = true;
  chairGroup.add(chairBack);

  for (const ax of [-0.24, 0.24]) {
    const armPost = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.18, 0.032), steelDark);
    armPost.position.set(ax, 0.54, 0.02);
    chairGroup.add(armPost);
    const armPad = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.026, 0.26), plasticDark);
    armPad.position.set(ax, 0.64, -0.02);
    chairGroup.add(armPad);
  }
  computerDeskGroup.add(chairGroup);

  tagEquipment(computerDeskGroup, 'computer_desk');
  root.add(computerDeskGroup);

  // 10. Wall-Mounted Scrolling Neon Sign ("Studen!")
  const neonSignGroup = new THREE.Group();
  neonSignGroup.position.set(0, 2.28, -1.21);

  const neonHousing = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.56, 0.06), cabinetMat);
  neonHousing.castShadow = true;
  neonSignGroup.add(neonHousing);

  // Four metal wall standoffs behind housing
  for (const [bx, by] of [
    [-1.4, 0.2],
    [1.4, 0.2],
    [-1.4, -0.2],
    [1.4, -0.2]
  ]) {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.04, 12), steelLight);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(bx, by, -0.035);
    neonSignGroup.add(bolt);
  }

  const neonData = makeCanvasTexture(1024, 192, (ctx) => drawNeonWallSign(ctx));
  sceneRefs.neonSignCtx = neonData.ctx;
  sceneRefs.neonSignTex = neonData.texture;
  if (document.fonts && document.fonts.load) {
    document.fonts
      .load('120px "Permanent Marker"')
      .then(() => {
        if (sceneRefs.neonSignCtx && sceneRefs.neonSignTex) {
          drawNeonWallSign(sceneRefs.neonSignCtx);
          sceneRefs.neonSignTex.needsUpdate = true;
        }
      })
      .catch(() => {});
  }
  const neonFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.96, 0.48),
    new THREE.MeshBasicMaterial({ map: neonData.texture })
  );
  neonFace.position.set(0, 0, 0.032);
  neonSignGroup.add(neonFace);

  const neonLight = new THREE.PointLight(0x28e8af, 1.1, 3.6, 1.8);
  neonLight.position.set(0, 0, 0.26);
  neonSignGroup.add(neonLight);
  sceneRefs.neonLight = neonLight;

  tagEquipment(neonSignGroup, 'neon_sign');
  root.add(neonSignGroup);

  return root;
}

function applyThemeToScene() {
  if (!scene) return;
  const isDark = state.theme === 'dark';
  const isVillage = state.activeScene === 'village';

  if (isVillage) {
    const skyHex = isDark ? 0x0d1522 : 0xc6e6f7;
    scene.background = new THREE.Color(skyHex);
    scene.fog = new THREE.Fog(skyHex, isDark ? 26 : 34, isDark ? 72 : 92);
    sceneRefs.ambientLight.intensity = isDark ? 0.26 : 0.68;
    sceneRefs.hemiLight.intensity = isDark ? 0.28 : 0.78;
    sceneRefs.keyLight.intensity = isDark ? 0.45 : 1.75;
    sceneRefs.keyLight.color.setHex(isDark ? 0x9bb8e8 : 0xfff3d4);
    sceneRefs.fillLight.intensity = isDark ? 0.16 : 0.36;
  } else {
    scene.background = new THREE.Color(isDark ? 0x121615 : 0xe4e8e3);
    scene.fog = null;
    sceneRefs.wallMat.color.setHex(isDark ? 0x1c2321 : 0xe7ebe6);
    sceneRefs.floorMat.color.setHex(isDark ? 0x151a19 : 0xd6dcd5);
    sceneRefs.ambientLight.intensity = isDark ? 0.34 : 0.68;
    sceneRefs.hemiLight.intensity = isDark ? 0.36 : 0.62;
    sceneRefs.keyLight.intensity = isDark ? 0.85 : 1.35;
    sceneRefs.keyLight.color.setHex(0xfffaf0);
    sceneRefs.fillLight.intensity = isDark ? 0.28 : 0.45;
  }

  if (sceneRefs.neonLight) {
    sceneRefs.neonLight.intensity = !isVillage ? (isDark ? 1.8 : 0.85) : 0;
  }
  if (sceneRefs.villageController) {
    sceneRefs.villageController.applyTheme(isDark);
  }
  updateLampState();
}

function updateLampState() {
  const showIndoorLamp = state.activeScene === 'indoor' && state.lampOn;
  if (sceneRefs.lampSpot) {
    const baseIntensity = state.theme === 'dark' ? 6.2 : 4.2;
    sceneRefs.lampSpot.intensity = showIndoorLamp ? baseIntensity : 0;
  }
  if (sceneRefs.lampBulbMat) {
    sceneRefs.lampBulbMat.emissiveIntensity = showIndoorLamp ? 1.5 : 0;
    sceneRefs.lampBulbMat.color.setHex(showIndoorLamp ? 0xfff7dc : 0x6f7572);
  }
  btnLamp.setAttribute('aria-pressed', String(state.lampOn));
  lampLabel.textContent = state.lampOn ? 'Lampu: Menyala' : 'Lampu: Padam';
}

function updateSolderState() {
  if (sceneRefs.solderLedMat) {
    sceneRefs.solderLedMat.emissiveIntensity = state.solderOn ? 0.95 : 0.05;
    sceneRefs.solderLedMat.color.setHex(state.solderOn ? 0xff5a36 : 0x4b5350);
  }
  if (sceneRefs.solderTipMat) {
    sceneRefs.solderTipMat.emissiveIntensity = state.solderOn ? 0.38 : 0;
  }
  if (sceneRefs.solderScreenCtx && sceneRefs.solderScreenTex) {
    drawSolderScreen(sceneRefs.solderScreenCtx, state.solderOn);
    sceneRefs.solderScreenTex.needsUpdate = true;
  }
  btnSolder.setAttribute('aria-pressed', String(state.solderOn));
  solderLabel.textContent = state.solderOn ? 'Solder: Aktif' : 'Solder: Siaga';
}

function updateMotionButton() {
  btnMotion.setAttribute('aria-pressed', String(state.motionPaused));
  motionLabel.textContent = state.motionPaused ? 'Lanjutkan Animasi' : 'Jeda Animasi';
}

function updateThemeUI() {
  const isDark = state.theme === 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  btnTheme.setAttribute('aria-pressed', String(isDark));
  themeLabel.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
  applyThemeToScene();
}

function moveCameraTo(posArr, targetArr, presetKey = null) {
  state.activeCamera = presetKey;
  for (const btn of cameraButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.camera === presetKey));
  }
  if (!camera || !controls) return;

  if (prefersReducedMotion || state.motionPaused) {
    camera.position.set(posArr[0], posArr[1], posArr[2]);
    controls.target.set(targetArr[0], targetArr[1], targetArr[2]);
    controls.update();
    cameraTransition.active = false;
    return;
  }

  cameraTransition.startPos.copy(camera.position);
  cameraTransition.endPos.set(posArr[0], posArr[1], posArr[2]);
  cameraTransition.startTarget.copy(controls.target);
  cameraTransition.endTarget.set(targetArr[0], targetArr[1], targetArr[2]);
  cameraTransition.progress = 0;
  cameraTransition.active = true;
}

function updateLiftUI() {
  const canLift = Boolean(state.activeScene === 'indoor' && state.selectedId && liftableItems.has(state.selectedId));
  const isCurrentLifted = Boolean(canLift && state.liftedId === state.selectedId);
  btnLiftItem.hidden = !canLift;
  btnLiftItem.textContent = isCurrentLifted ? 'Letakkan di Meja' : 'Angkat dan Putar';
  btnLiftItem.setAttribute('aria-pressed', String(isCurrentLifted));
  itemRotateControls.hidden = !isCurrentLifted;
  btnFocusItem.hidden = isCurrentLifted;
  btnEnterLab.hidden = !(state.activeScene === 'village' && state.selectedId === 'lab_building');

  if (state.liftedId && EQUIPMENT_DATA[state.liftedId]) {
    const liftedName = EQUIPMENT_DATA[state.liftedId].name;
    rotateLabelEl.textContent = 'Putar ' + liftedName + ' (Mode Angkat)';
    stageHintEl.textContent = 'Mode Angkat (' + liftedName + '): seret atau gunakan tombol panah untuk memutar 360 derajat, gulir untuk zoom, tekan Escape untuk meletakkan.';
  } else {
    stageHintEl.textContent = state.activeScene === 'village' ? HINT_VILLAGE : HINT_INDOOR;
  }
}

function rotateLiftedItem(deltaYaw, deltaPitch) {
  if (!state.liftedId || !camera) return;
  const item = liftableItems.get(state.liftedId);
  if (!item) return;
  const camRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
  const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion).normalize();
  const qYaw = new THREE.Quaternion().setFromAxisAngle(camUp, deltaYaw);
  const qPitch = new THREE.Quaternion().setFromAxisAngle(camRight, deltaPitch);
  item.targetQuat.premultiply(qYaw);
  item.targetQuat.premultiply(qPitch);
  item.targetQuat.normalize();
  if (prefersReducedMotion || state.motionPaused) {
    item.group.quaternion.copy(item.targetQuat);
  }
}

function setLiftedItem(id, restoreCamera = false) {
  const nextId = id && liftableItems.has(id) ? id : null;
  if (state.liftedId === nextId) {
    updateLiftUI();
    return;
  }

  const prevId = state.liftedId;
  state.liftedId = nextId;
  liftDrag.dragging = false;

  if (prevId && liftableItems.has(prevId)) {
    const prev = liftableItems.get(prevId);
    prev.targetQuat.copy(prev.restQuat);
    if (prefersReducedMotion || state.motionPaused) {
      prev.liftProgress = 0;
      prev.group.position.copy(prev.restPos);
      prev.group.quaternion.copy(prev.restQuat);
    }
  }

  if (controls) {
    controls.enableRotate = !nextId;
    controls.enablePan = !nextId;
    controls.enableZoom = true;
  }

  if (nextId) {
    if (sceneRefs.selectionHelper) {
      scene.remove(sceneRefs.selectionHelper);
      sceneRefs.selectionHelper.dispose();
      sceneRefs.selectionHelper = null;
    }
    const next = liftableItems.get(nextId);
    next.targetQuat.copy(next.defaultLiftQuat);
    if (prefersReducedMotion || state.motionPaused) {
      next.liftProgress = 1;
      next.group.position.copy(next.liftedPos);
      next.group.quaternion.copy(next.targetQuat);
    }
    const [ox, oy, oz] = next.cameraOffset;
    moveCameraTo(
      [next.liftedPos.x + ox, next.liftedPos.y + oy, next.liftedPos.z + oz],
      [next.liftedPos.x, next.liftedPos.y, next.liftedPos.z],
      null
    );
  } else if (restoreCamera) {
    moveCameraTo(CAMERA_PRESETS.seated.pos, CAMERA_PRESETS.seated.target, 'seated');
  }

  updateLiftUI();
}

function selectEquipment(id, focusCamera = false) {
  if (state.liftedId && state.liftedId !== id) {
    setLiftedItem(null, false);
  }
  state.selectedId = id;

  if (sceneRefs.selectionHelper) {
    scene.remove(sceneRefs.selectionHelper);
    sceneRefs.selectionHelper.dispose();
    sceneRefs.selectionHelper = null;
  }

  for (const btn of equipmentButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.equipment === id));
  }

  const dataMap = getActiveEquipmentData();
  if (!id || !dataMap[id]) {
    inspectorEmpty.hidden = false;
    inspectorDetail.hidden = true;
    updateLiftUI();
    return;
  }

  const info = dataMap[id];
  inspectorName.textContent = info.name;
  inspectorZone.textContent = info.zone;
  inspectorSummary.textContent = info.summary;
  inspectorSpecs.innerHTML = '';
  for (const [label, value] of info.specs) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    inspectorSpecs.append(dt, dd);
  }

  inspectorEmpty.hidden = true;
  inspectorDetail.hidden = false;
  updateLiftUI();

  const group = getActiveEquipmentGroups().get(id);
  if (group && scene && state.liftedId !== id) {
    const accentHex = state.theme === 'dark' ? 0x38b892 : 0x146c53;
    sceneRefs.selectionHelper = new THREE.BoxHelper(group, accentHex);
    scene.add(sceneRefs.selectionHelper);
  }

  if (focusCamera && state.liftedId !== id) {
    moveCameraTo(info.camera.pos, info.camera.target, null);
  }
}

function rebuildScenePanelUI() {
  const isVillage = state.activeScene === 'village';
  btnSceneVillage.setAttribute('aria-selected', String(isVillage));
  btnSceneIndoor.setAttribute('aria-selected', String(!isVillage));
  btnLamp.hidden = isVillage;
  btnSolder.hidden = isVillage;

  // Rebuild camera preset buttons for the active scene
  const camList = isVillage ? VILLAGE_CAMERA_LABELS : INDOOR_CAMERA_LABELS;
  cameraButtonGrid.innerHTML = '';
  for (const [key, label, spanFull] of camList) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = spanFull ? 'btn-control btn-span-full' : 'btn-control';
    btn.dataset.camera = key;
    btn.setAttribute('aria-pressed', String(key === 'overview'));
    btn.textContent = label;
    btn.addEventListener('click', () => {
      if (state.liftedId) setLiftedItem(null, false);
      const preset = getActiveCameraPresets()[key];
      if (preset) moveCameraTo(preset.pos, preset.target, key);
    });
    cameraButtonGrid.appendChild(btn);
  }
  cameraButtons = Array.from(cameraButtonGrid.querySelectorAll('[data-camera]'));

  // Rebuild equipment / landmark list for the active scene
  const dataMap = getActiveEquipmentData();
  equipmentListEl.innerHTML = '';
  for (const [id, info] of Object.entries(dataMap)) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-item';
    btn.dataset.equipment = id;
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = info.name;
    btn.addEventListener('click', () => selectEquipment(id, true));
    li.appendChild(btn);
    equipmentListEl.appendChild(li);
  }
  equipmentButtons = Array.from(equipmentListEl.querySelectorAll('[data-equipment]'));
}

function setActiveScene(sceneName, immediateCamera = false) {
  const next = sceneName === 'indoor' ? 'indoor' : 'village';
  state.activeScene = next;
  if (state.liftedId) setLiftedItem(null, false);
  selectEquipment(null, false);

  const isVillage = next === 'village';
  if (sceneRefs.indoorRoot) sceneRefs.indoorRoot.visible = !isVillage;
  if (sceneRefs.villageController) sceneRefs.villageController.group.visible = isVillage;

  if (sceneRefs.keyLight) {
    if (isVillage) {
      sceneRefs.keyLight.position.set(18, 26, 12);
      sceneRefs.keyLight.shadow.camera.near = 2;
      sceneRefs.keyLight.shadow.camera.far = 75;
      sceneRefs.keyLight.shadow.camera.left = -24;
      sceneRefs.keyLight.shadow.camera.right = 24;
      sceneRefs.keyLight.shadow.camera.top = 22;
      sceneRefs.keyLight.shadow.camera.bottom = -22;
    } else {
      sceneRefs.keyLight.position.set(3.2, 5.2, 3.8);
      sceneRefs.keyLight.shadow.camera.near = 0.5;
      sceneRefs.keyLight.shadow.camera.far = 18;
      sceneRefs.keyLight.shadow.camera.left = -5.8;
      sceneRefs.keyLight.shadow.camera.right = 5.8;
      sceneRefs.keyLight.shadow.camera.top = 3.6;
      sceneRefs.keyLight.shadow.camera.bottom = -2.4;
    }
    sceneRefs.keyLight.shadow.camera.updateProjectionMatrix();
  }

  if (controls) {
    controls.minDistance = isVillage ? 3.2 : 0.75;
    controls.maxDistance = isVillage ? 36 : 10.8;
  }

  rebuildScenePanelUI();
  applyThemeToScene();
  updateLiftUI();

  const overview = getActiveCameraPresets().overview;
  if (immediateCamera && camera && controls) {
    camera.position.set(...overview.pos);
    controls.target.set(...overview.target);
    controls.update();
    cameraTransition.active = false;
  } else {
    moveCameraTo(overview.pos, overview.target, 'overview');
  }
}

function resizeRenderer() {
  if (!renderer || !camera) return;
  const rect = stageEl.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

function setupPointerPicking() {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  function getHitEquipmentId(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const roots = Array.from(getActiveEquipmentGroups().values());
    const hits = raycaster.intersectObjects(roots, true);
    for (const hit of hits) {
      if (hit.object.userData && hit.object.userData.equipmentId) {
        return hit.object.userData.equipmentId;
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (event) => {
    downX = event.clientX;
    downY = event.clientY;
    canvas.classList.add('is-dragging');
    if (state.liftedId) {
      liftDrag.dragging = true;
      liftDrag.lastX = event.clientX;
      liftDrag.lastY = event.clientY;
      liftDrag.dragMoved = 0;
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(event.pointerId); } catch {}
      }
    }
  });

  window.addEventListener('pointerup', (event) => {
    canvas.classList.remove('is-dragging');
    if (liftDrag.dragging) {
      liftDrag.dragging = false;
      if (canvas.releasePointerCapture) {
        try { canvas.releasePointerCapture(event.pointerId); } catch {}
      }
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (state.liftedId && liftDrag.dragging) {
      const dx = event.clientX - liftDrag.lastX;
      const dy = event.clientY - liftDrag.lastY;
      liftDrag.lastX = event.clientX;
      liftDrag.lastY = event.clientY;
      liftDrag.dragMoved += Math.hypot(dx, dy);
      rotateLiftedItem(dx * 0.011, dy * 0.011);
      return;
    }
    if (canvas.classList.contains('is-dragging')) return;
    const hitId = getHitEquipmentId(event);
    canvas.classList.toggle('is-hovering-item', Boolean(hitId));
  });

  canvas.addEventListener('click', (event) => {
    const moved = Math.hypot(event.clientX - downX, event.clientY - downY);
    if (moved > 6) return;
    const hitId = getHitEquipmentId(event);
    if (state.activeScene === 'indoor' && hitId && liftableItems.has(hitId)) {
      selectEquipment(hitId, false);
      if (state.liftedId !== hitId) {
        setLiftedItem(hitId, false);
      }
      return;
    }
    if (state.liftedId) {
      if (hitId) {
        setLiftedItem(null, false);
        selectEquipment(hitId, false);
      }
      return;
    }
    selectEquipment(hitId, false);
  });
}

function initScene() {
  window.__benchReady = true;
  loadingEl.hidden = false;
  errorEl.hidden = true;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
  } catch (err) {
    showError('WebGL tidak tersedia pada peramban ini. Pastikan akselerasi perangkat keras aktif lalu coba lagi.');
    return;
  }

  scene = new THREE.Scene();

  const rect = stageEl.getBoundingClientRect();
  camera = new THREE.PerspectiveCamera(44, Math.max(1, rect.width) / Math.max(1, rect.height), 0.1, 140);
  camera.position.set(...VILLAGE_CAMERA_PRESETS.overview.pos);

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.75;
  controls.maxDistance = 10.8;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.target.set(...CAMERA_PRESETS.overview.target);
  controls.update();

  controls.addEventListener('start', () => {
    cameraTransition.active = false;
  });

  // Balanced lighting
  sceneRefs.ambientLight = new THREE.AmbientLight(0xffffff, 0.68);
  scene.add(sceneRefs.ambientLight);

  sceneRefs.hemiLight = new THREE.HemisphereLight(0xf6faf7, 0x8a928d, 0.62);
  scene.add(sceneRefs.hemiLight);

  sceneRefs.keyLight = new THREE.DirectionalLight(0xfffaf0, 1.35);
  sceneRefs.keyLight.position.set(3.2, 5.2, 3.8);
  sceneRefs.keyLight.castShadow = true;
  sceneRefs.keyLight.shadow.mapSize.set(2048, 2048);
  sceneRefs.keyLight.shadow.camera.near = 0.5;
  sceneRefs.keyLight.shadow.camera.far = 18;
  sceneRefs.keyLight.shadow.camera.left = -5.8;
  sceneRefs.keyLight.shadow.camera.right = 5.8;
  sceneRefs.keyLight.shadow.camera.top = 3.6;
  sceneRefs.keyLight.shadow.camera.bottom = -2.4;
  sceneRefs.keyLight.shadow.bias = -0.0005;
  scene.add(sceneRefs.keyLight);

  sceneRefs.fillLight = new THREE.DirectionalLight(0xd9e8f5, 0.45);
  sceneRefs.fillLight.position.set(-2.5, 2.2, -1.2);
  scene.add(sceneRefs.fillLight);

  const workbench = buildWorkbenchScene();
  sceneRefs.indoorRoot = workbench;
  scene.add(workbench);

  const village = buildVillageScene({
    makeCanvasTexture,
    tagEquipment: (group, id) => tagEquipment(group, id, sceneRefs.villageEquipmentGroups)
  });
  sceneRefs.villageController = village;
  scene.add(village.group);

  updateSolderState();
  updateMotionButton();
  setActiveScene(state.activeScene, true);
  resizeRenderer();
  setupPointerPicking();

  const clock = new THREE.Clock();
  let wavePhase = 0;
  let frameAccumulator = 0;

  function renderLoop() {
    animationFrameId = requestAnimationFrame(renderLoop);
    const delta = Math.min(clock.getDelta(), 0.05);

    if (cameraTransition.active) {
      cameraTransition.progress = Math.min(1, cameraTransition.progress + delta / cameraTransition.duration);
      const t = 1 - Math.pow(1 - cameraTransition.progress, 3);
      camera.position.lerpVectors(cameraTransition.startPos, cameraTransition.endPos, t);
      controls.target.lerpVectors(cameraTransition.startTarget, cameraTransition.endTarget, t);
      if (cameraTransition.progress >= 1) {
        cameraTransition.active = false;
      }
    }

    if (!state.motionPaused) {
      if (state.activeScene === 'village' && sceneRefs.villageController) {
        sceneRefs.villageController.update(delta, state.motionPaused);
      } else {
        wavePhase += delta * 2.8;
        frameAccumulator += delta;
        if (frameAccumulator >= 0.06 && sceneRefs.scopeScreenCtx && sceneRefs.scopeScreenTex) {
          frameAccumulator = 0;
          drawOscilloscopeScreen(sceneRefs.scopeScreenCtx, wavePhase);
          sceneRefs.scopeScreenTex.needsUpdate = true;
        }
        if (sceneRefs.fanBlades) {
          sceneRefs.fanBlades.rotation.z -= delta * 5.2;
        }
        if (sceneRefs.arduinoLedMat) {
          sceneRefs.arduinoLedMat.emissiveIntensity = Math.sin(wavePhase * 1.4) > 0 ? 1.1 : 0.08;
        }
      }
    }

    // Smooth lift, lower, and 360 rotation for all liftable items (Arduino, Breadboard, Jumper, LED)
    const instant = prefersReducedMotion || state.motionPaused;
    for (const [id, item] of liftableItems.entries()) {
      const isLifted = state.liftedId === id;
      const targetLift = isLifted ? 1 : 0;
      if (instant) {
        item.liftProgress = targetLift;
      } else {
        const diff = targetLift - item.liftProgress;
        if (Math.abs(diff) > 0.001) {
          item.liftProgress += diff * Math.min(1, delta * 9);
        } else {
          item.liftProgress = targetLift;
        }
      }

      const ease = 1 - Math.pow(1 - item.liftProgress, 3);
      item.group.position.lerpVectors(item.restPos, item.liftedPos, ease);

      const desiredQuat = isLifted ? item.targetQuat : item.restQuat;
      if (instant) {
        item.group.quaternion.copy(desiredQuat);
      } else {
        item.group.quaternion.slerp(desiredQuat, Math.min(1, delta * 12));
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  renderer.render(scene, camera);
  loadingEl.hidden = true;
  renderLoop();
}

// Wire UI Events
btnTheme.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  updateThemeUI();
  if (state.selectedId) {
    selectEquipment(state.selectedId, false);
  }
});

btnLamp.addEventListener('click', () => {
  state.lampOn = !state.lampOn;
  updateLampState();
});

btnSolder.addEventListener('click', () => {
  state.solderOn = !state.solderOn;
  updateSolderState();
});

btnMotion.addEventListener('click', () => {
  state.motionPaused = !state.motionPaused;
  updateMotionButton();
});

btnReset.addEventListener('click', () => {
  if (state.liftedId) {
    setLiftedItem(null, false);
  }
  selectEquipment(null, false);
  const overview = getActiveCameraPresets().overview;
  moveCameraTo(overview.pos, overview.target, 'overview');
});

btnSceneVillage.addEventListener('click', () => {
  if (state.activeScene !== 'village') {
    setActiveScene('village', false);
  }
});

btnSceneIndoor.addEventListener('click', () => {
  if (state.activeScene !== 'indoor') {
    setActiveScene('indoor', false);
  }
});

btnEnterLab.addEventListener('click', () => {
  setActiveScene('indoor', false);
});

btnLiftItem.addEventListener('click', () => {
  if (!state.selectedId || !liftableItems.has(state.selectedId)) return;
  const shouldLift = state.liftedId !== state.selectedId;
  setLiftedItem(shouldLift ? state.selectedId : null, !shouldLift);
});

btnRotLeft.addEventListener('click', () => rotateLiftedItem(-Math.PI / 4, 0));
btnRotRight.addEventListener('click', () => rotateLiftedItem(Math.PI / 4, 0));
btnRotFlip.addEventListener('click', () => rotateLiftedItem(0, Math.PI));
btnRotReset.addEventListener('click', () => {
  if (!state.liftedId) return;
  const item = liftableItems.get(state.liftedId);
  if (!item) return;
  item.targetQuat.copy(item.defaultLiftQuat);
  if (prefersReducedMotion || state.motionPaused) {
    item.group.quaternion.copy(item.targetQuat);
  }
});

btnFocusItem.addEventListener('click', () => {
  if (!state.selectedId) return;
  const info = getActiveEquipmentData()[state.selectedId];
  if (info) {
    moveCameraTo(info.camera.pos, info.camera.target, null);
  }
});

btnClearItem.addEventListener('click', () => {
  if (state.liftedId) {
    setLiftedItem(null, true);
  }
  selectEquipment(null, false);
});

btnRetry.addEventListener('click', () => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  initScene();
});

window.addEventListener('keydown', (event) => {
  if (state.liftedId) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      rotateLiftedItem(-0.22, 0);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      rotateLiftedItem(0.22, 0);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      rotateLiftedItem(0, -0.22);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      rotateLiftedItem(0, 0.22);
      return;
    }
    if (event.key === 'Escape') {
      setLiftedItem(null, true);
      return;
    }
  }
  if (event.key === 'Escape' && state.selectedId) {
    selectEquipment(null, false);
  }
});

window.addEventListener('resize', resizeRenderer);
const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(stageEl);

initScene();
