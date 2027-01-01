import * as THREE from 'three';

export const VILLAGE_EQUIPMENT_DATA = {
  lab_building: {
    name: 'Gedung Bengkel Lab',
    zone: 'Sisi Kiri Alun-Alun',
    summary: 'Bangunan bengkel berdinding krem dengan atap datar hijau sage di tepi jalan paving desa. Klik tombol Masuk ke Dalam Lab untuk masuk ke ruangan meja kerja elektronika 3D.',
    specs: [
      ['Fungsi', 'Bengkel elektronika dan ruang lab 3D'],
      ['Akses', 'Terhubung langsung ke scene Dalam Lab'],
      ['Lokasi', 'Barat daya gazebo alun-alun']
    ],
    camera: { pos: [-1.5, 6.2, 8.8], target: [-6.0, 1.2, 1.4] }
  },
  village_square: {
    name: 'Gazebo Oktagonal dan Alun-Alun',
    zone: 'Pusat Desa',
    summary: 'Gazebo oktagonal beratap merah-ungu bergaris rusuk dengan gapura pelangi, dikelilingi jalan paving bata, pohon jacaranda ungu rindang, bangku taman, pemanggang, dan taman bunga.',
    specs: [
      ['Ikon Utama', 'Gazebo oktagonal + gapura pelangi'],
      ['Vegetasi', 'Pohon jacaranda ungu dan bunga marigold'],
      ['Akses', 'Persimpangan jalan paving bata desa']
    ],
    camera: { pos: [7.8, 7.6, 9.6], target: [0.2, 1.2, 1.8] }
  },
  greenhouse: {
    name: 'Rumah Kaca dan Teras Timur',
    zone: 'Terasering Timur',
    summary: 'Rumah kaca berbingkai gelap dengan panel kaca biru muda berisi tanaman budidaya, didampingi kios pasar beratap tenda garis biru-putih, tangga kayu, dan pohon jacaranda ungu.',
    specs: [
      ['Bangunan', 'Rumah kaca tanaman + kios pasar tenda'],
      ['Medan', 'Terasering tanah terakota + tangga kayu'],
      ['Jalan', 'Promenade paving bata bertiang pagar']
    ],
    camera: { pos: [15.5, 7.2, 5.2], target: [8.4, 1.4, -1.6] }
  },
  canal_farm: {
    name: 'Kanal Sungai, Jembatan, dan Kebun',
    zone: 'Barat Laut Desa',
    summary: 'Kanal air biru toska dengan jembatan kayu melengkung, perahu bersandar di dermaga, petak kebun tanaman berbaris, silo pertanian logam, serta rumah atap merah berderet pohon palem.',
    specs: [
      ['Perairan', 'Kanal biru toska + jembatan kayu + perahu'],
      ['Pertanian', 'Petak kebun berbaris dan silo logam'],
      ['Posisi', 'Sisi barat laut desa']
    ],
    camera: { pos: [-2.2, 9.4, 1.2], target: [-9.2, 0.8, -8.5] }
  },
  houses: {
    name: 'Perumahan Warga Desa',
    zone: 'Keliling Blok Desa',
    summary: 'Kumpulan rumah warga penuh warna: pondok atap hijau, rumah atap sage, gudang seng bergelombang, balai beratap merah bata di tenggara, dan rumah atap perak dengan baling-baling angin.',
    specs: [
      ['Arsitektur', 'Atap pelana beragam warna dan gudang seng'],
      ['Animasi', 'Baling-baling atap berputar halus'],
      ['Mode Malam', 'Jendela menyala kuning hangat']
    ],
    camera: { pos: [10.8, 10.5, 13.8], target: [-0.8, 1.2, -2.5] }
  },
  lanterns: {
    name: 'Lampu Jalan dan Suasana Desa',
    zone: 'Sepanjang Jalan Paving',
    summary: 'Lampu taman klasik di sepanjang jalan paving bata dan tangga terasering yang menyala otomatis pada Mode Gelap untuk menciptakan suasana malam desa yang hangat.',
    specs: [
      ['Mode Terang', 'Sinar matahari hangat dan rumput cerah'],
      ['Mode Gelap', 'Malam berbintang dengan lentera menyala'],
      ['Kontrol', 'Ikuti Mode Gelap dan Jeda Animasi']
    ],
    camera: { pos: [11.5, 8.2, 12.4], target: [2.0, 1.2, 1.5] }
  }
};

export const VILLAGE_CAMERA_PRESETS = {
  overview: { pos: [14.8, 16.4, 17.8], target: [-0.2, 0.8, -0.4] },
  square: { pos: [7.6, 7.4, 9.8], target: [0.2, 1.2, 1.8] },
  lab_building: { pos: [-1.4, 6.2, 8.8], target: [-6.0, 1.2, 1.4] },
  greenhouse: { pos: [15.4, 7.2, 5.2], target: [8.4, 1.4, -1.6] },
  canal: { pos: [-2.0, 9.4, 1.5], target: [-9.2, 0.8, -8.4] },
  top: { pos: [0.0, 29.0, 5.0], target: [0.0, 0.0, -0.5] }
};

function createSunnyGrassTexture(makeCanvasTexture) {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#9ac63a';
    ctx.fillRect(0, 0, w, h);

    // Warm sunlit grass tufts and subtle dappled meadow tones
    for (let i = 0; i < 2400; i += 1) {
      const x = (i * 89) % w;
      const y = (i * 193 + Math.floor(i / 11) * 37) % h;
      const r = 3 + (i % 8);
      if (i % 4 === 0) ctx.fillStyle = 'rgba(181, 214, 72, 0.34)';
      else if (i % 4 === 1) ctx.fillStyle = 'rgba(122, 166, 46, 0.28)';
      else ctx.fillStyle = 'rgba(158, 200, 58, 0.24)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }).texture;
}

function createBrickPaverTexture(makeCanvasTexture) {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#7e634c';
    ctx.fillRect(0, 0, w, h);

    const rows = 8;
    const cols = 4;
    const rh = h / rows;
    const cw = w / cols;
    for (let r = 0; r < rows; r += 1) {
      const offset = (r % 2) * (cw / 2);
      for (let c = -1; c <= cols; c += 1) {
        const shade = ((r * 19 + c * 31) & 15) - 7;
        ctx.fillStyle = `rgb(${194 + shade}, ${161 + shade}, ${130 + shade})`;
        ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
  }).texture;
}

function createCorrugatedMetalTexture(makeCanvasTexture, baseHex = '#c8d2d8', lineHex = '#9ba9b2') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = lineHex;
    for (let x = 0; x < w; x += 16) {
      ctx.fillRect(x, 0, 5, h);
    }
  }).texture;
}

function createStripedAwningTexture(makeCanvasTexture) {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    for (let i = 0; i < 12; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? '#2b6cb0' : '#f4f7fa';
      ctx.fillRect((i * w) / 12, 0, w / 12 + 1, h);
    }
  }).texture;
}

function createFarmRowsTexture(makeCanvasTexture) {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#7c4f2b';
    ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r += 1) {
      ctx.fillStyle = '#5e3a1e';
      ctx.fillRect(10, r * 32 + 4, w - 20, 18);
      for (let c = 0; c < 7; c += 1) {
        ctx.fillStyle = r % 2 === 0 ? '#4d9e36' : '#c94c38';
        ctx.beginPath();
        ctx.arc(26 + c * 34, r * 32 + 13, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }).texture;
}

function createLabSignTexture(makeCanvasTexture) {
  return makeCanvasTexture(384, 96, (ctx, w, h) => {
    ctx.fillStyle = '#14332a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38b892';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#f1f7f4';
    ctx.font = 'bold 40px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LAB TEKNISI', w / 2, h / 2 + 2);
  }).texture;
}

export function buildVillageScene({ makeCanvasTexture, tagEquipment }) {
  const root = new THREE.Group();
  const windowMats = [];
  const lanternBulbMats = [];
  const lanternLights = [];
  const clouds = [];
  let roofVaneBlades = null;
  let canalBoat = null;
  let boatBaseY = 0.08;
  let animTime = 0;

  // Shared vibrant stylized materials matching the sunlit diorama reference
  const grassTex = createSunnyGrassTexture(makeCanvasTexture);
  grassTex.wrapS = THREE.RepeatWrapping;
  grassTex.wrapT = THREE.RepeatWrapping;
  grassTex.repeat.set(10, 10);

  const brickTex = createBrickPaverTexture(makeCanvasTexture);
  brickTex.wrapS = THREE.RepeatWrapping;
  brickTex.wrapT = THREE.RepeatWrapping;
  brickTex.repeat.set(1, 1);

  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.0 });
  const earthTerraceMat = new THREE.MeshStandardMaterial({ color: 0xc26e37, roughness: 0.9, metalness: 0.0 });
  const earthDarkMat = new THREE.MeshStandardMaterial({ color: 0x9b5428, roughness: 0.92, metalness: 0.0 });
  const woodWarmMat = new THREE.MeshStandardMaterial({ color: 0xc48a52, roughness: 0.78, metalness: 0.04 });
  const woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x6c462b, roughness: 0.82, metalness: 0.04 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9ca39f, roughness: 0.86, metalness: 0.05 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x2d3538, roughness: 0.55, metalness: 0.55 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x38b3b6, roughness: 0.16, metalness: 0.24 });

  // Roof & building materials from the reference palette
  const gazeboRoofMat = new THREE.MeshStandardMaterial({ color: 0xb05368, roughness: 0.7, metalness: 0.06 });
  const gazeboRibMat = new THREE.MeshStandardMaterial({ color: 0x6b3242, roughness: 0.72, metalness: 0.08 });
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xe9e1c9, roughness: 0.85 });
  const whiteWallMat = new THREE.MeshStandardMaterial({ color: 0xedece6, roughness: 0.84 });
  const darkShedWallMat = new THREE.MeshStandardMaterial({ color: 0x4b565c, roughness: 0.8 });
  const sageRoofMat = new THREE.MeshStandardMaterial({ color: 0x9fb391, roughness: 0.74 });
  const emeraldRoofMat = new THREE.MeshStandardMaterial({ color: 0x4c9e6c, roughness: 0.74 });
  const redRoofMat = new THREE.MeshStandardMaterial({ color: 0xc9423a, roughness: 0.72 });
  const hallRoofMat = new THREE.MeshStandardMaterial({
    map: createCorrugatedMetalTexture(makeCanvasTexture, '#9a473e', '#74322b'),
    roughness: 0.68,
    metalness: 0.18
  });
  const silverRoofMat = new THREE.MeshStandardMaterial({
    map: createCorrugatedMetalTexture(makeCanvasTexture, '#cdd8df', '#9fb0ba'),
    roughness: 0.45,
    metalness: 0.38
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x95d1e3,
    roughness: 0.12,
    metalness: 0.18,
    transparent: true,
    opacity: 0.68
  });
  const awningMat = new THREE.MeshStandardMaterial({
    map: createStripedAwningTexture(makeCanvasTexture),
    roughness: 0.78
  });

  // Foliage palette (bright greens + iconic purple Jacaranda!)
  const leafBrightMat = new THREE.MeshStandardMaterial({ color: 0x6eb835, roughness: 0.84 });
  const leafMidMat = new THREE.MeshStandardMaterial({ color: 0x4c9432, roughness: 0.86 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x356947, roughness: 0.88 });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x5ca632, roughness: 0.82 });
  const jacarandaDeepMat = new THREE.MeshStandardMaterial({ color: 0x7a42d6, roughness: 0.82 });
  const jacarandaLightMat = new THREE.MeshStandardMaterial({ color: 0x9e63f7, roughness: 0.8 });
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfbfdff, roughness: 0.95 });

  function makeWindowMat() {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x89b7cc,
      emissive: 0xffcf6e,
      emissiveIntensity: 0.08,
      roughness: 0.22,
      metalness: 0.16
    });
    windowMats.push(mat);
    return mat;
  }

  function makeBrickPatch(w, d, x, y, z, rotY = 0) {
    const tex = brickTex.clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(w / 1.5)), Math.max(1, Math.round(d / 1.5)));
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.06, d),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 })
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.receiveShadow = true;
    return mesh;
  }

  function makeWoodenStairs(x, yBottom, z, width, steps, height, depth, rotY = 0) {
    const sg = new THREE.Group();
    sg.position.set(x, yBottom, z);
    sg.rotation.y = rotY;
    const stepH = height / steps;
    const stepD = depth / steps;
    for (let i = 0; i < steps; i += 1) {
      const riserH = stepH * (i + 1);
      const tread = new THREE.Mesh(new THREE.BoxGeometry(width, riserH, stepD + 0.04), woodWarmMat);
      tread.position.set(0, riserH / 2, -depth / 2 + stepD * (i + 0.5));
      tread.castShadow = true;
      tread.receiveShadow = true;
      sg.add(tread);
    }
    return sg;
  }

  // 1. Base Earth + Sunlit Meadow + Stepped Terracotta Terraces
  const earthBase = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), earthTerraceMat);
  earthBase.rotation.x = -Math.PI / 2;
  earthBase.position.y = -0.35;
  earthBase.receiveShadow = true;
  root.add(earthBase);

  const mainMeadow = new THREE.Mesh(new THREE.BoxGeometry(56, 0.4, 56), grassMat);
  mainMeadow.position.set(0, -0.2, 0);
  mainMeadow.receiveShadow = true;
  root.add(mainMeadow);

  // Elevated East-Right Terrace (where the promenade, greenhouse, and purple trees sit)
  const eastTerraceY = 0.62;
  const eastCliff = new THREE.Mesh(new THREE.BoxGeometry(15.5, eastTerraceY, 24), earthTerraceMat);
  eastCliff.position.set(12.2, eastTerraceY / 2 - 0.02, -1.5);
  eastCliff.receiveShadow = true;
  eastCliff.castShadow = true;
  root.add(eastCliff);

  const eastGrassTop = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.08, 23.6), grassMat);
  eastGrassTop.position.set(12.2, eastTerraceY, -1.5);
  eastGrassTop.receiveShadow = true;
  root.add(eastGrassTop);

  // Elevated North-East Upper Terrace (upper right houses + jacaranda + mushroom umbrella)
  const upperTerraceY = 0.68;
  const northCliff = new THREE.Mesh(new THREE.BoxGeometry(15, upperTerraceY, 10.5), earthTerraceMat);
  northCliff.position.set(7.5, upperTerraceY / 2 - 0.02, -11.5);
  northCliff.receiveShadow = true;
  root.add(northCliff);

  const northGrassTop = new THREE.Mesh(new THREE.BoxGeometry(14.7, 0.08, 10.2), grassMat);
  northGrassTop.position.set(7.5, upperTerraceY, -11.5);
  northGrassTop.receiveShadow = true;
  root.add(northGrassTop);

  // Brick Paved Village Roads (matching the grid walkways around gazebo & east promenade)
  const roadsGroup = new THREE.Group();
  // Main lower cross-street running NW-to-SE in front of gazebo & lab
  roadsGroup.add(makeBrickPatch(16.5, 2.2, -1.6, 0.02, 5.4, 0));
  // West street running north from lower road toward canal bridge
  roadsGroup.add(makeBrickPatch(2.2, 13.5, -3.6, 0.02, -1.2, 0));
  // Central street curving around gazebo north side
  roadsGroup.add(makeBrickPatch(9.8, 2.0, 0.8, 0.02, -2.1, 0));
  // Promenade on East Terrace with wooden stairs at south end
  roadsGroup.add(makeBrickPatch(2.6, 13.2, 6.2, eastTerraceY + 0.05, 2.2, 0));
  // Upper East cross walkway connecting promenade to greenhouse & upper terrace
  roadsGroup.add(makeBrickPatch(6.8, 2.1, 9.2, eastTerraceY + 0.05, -5.2, 0));
  // Stairs from lower main road up to East Promenade
  roadsGroup.add(makeWoodenStairs(6.2, 0.0, 9.3, 2.6, 4, eastTerraceY + 0.05, 1.3, Math.PI));
  // Small stairs up to Upper North-East terrace near market stall
  roadsGroup.add(makeWoodenStairs(7.4, eastTerraceY, -5.9, 1.5, 3, 0.4, 0.9, 0));

  // Wooden post-and-rope bollards lining the East Promenade (iconic detail in reference!)
  for (let i = 0; i < 8; i += 1) {
    const bz = -2.2 + i * 1.45;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.72, 8), woodWarmMat);
    post.position.set(5.35, eastTerraceY + 0.4, bz);
    post.castShadow = true;
    roadsGroup.add(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), woodDarkMat);
    cap.position.set(5.35, eastTerraceY + 0.76, bz);
    roadsGroup.add(cap);
    if (i < 7) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.45, 6), woodDarkMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.set(5.35, eastTerraceY + 0.56, bz + 0.725);
      roadsGroup.add(rope);
    }
  }
  root.add(roadsGroup);

  // 2. Central Plaza: Large Octagonal Burgundy Gazebo + Rainbow Arch + Benches + Grill
  const squareGroup = new THREE.Group();

  // Octagonal tiled base under gazebo
  const plazaPad = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.35, 0.16, 8), stoneMat);
  plazaPad.position.set(0.7, 0.08, 1.5);
  plazaPad.receiveShadow = true;
  squareGroup.add(plazaPad);

  const gazebo = new THREE.Group();
  gazebo.position.set(0.7, 0.16, 1.5);

  // 8 white slender perimeter columns + low balustrade rail
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 2.25, 10), whiteWallMat);
    col.position.set(Math.cos(a) * 2.65, 1.12, Math.sin(a) * 2.65);
    col.castShadow = true;
    gazebo.add(col);
  }
  const railRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.06, 8, 8), whiteWallMat);
  railRing.rotation.x = Math.PI / 2;
  railRing.rotation.z = Math.PI / 8;
  railRing.position.y = 0.72;
  gazebo.add(railRing);

  // Iconic Octagonal Burgundy Roof with dark ribs & finial
  const roofCone = new THREE.Mesh(new THREE.ConeGeometry(3.45, 1.45, 8), gazeboRoofMat);
  roofCone.position.y = 2.95;
  roofCone.rotation.y = Math.PI / 8;
  roofCone.castShadow = true;
  gazebo.add(roofCone);

  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 3.6), gazeboRibMat);
    rib.position.set(Math.cos(a) * 1.68, 2.95, Math.sin(a) * 1.68);
    rib.rotation.y = -a + Math.PI / 2;
    rib.rotation.x = 0.39;
    gazebo.add(rib);
  }
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), gazeboRibMat);
  finial.position.y = 3.7;
  gazebo.add(finial);
  squareGroup.add(gazebo);

  // Cheerful Rainbow Arch right beside Gazebo northwest entry (seen in reference!)
  const rainbowGroup = new THREE.Group();
  rainbowGroup.position.set(-1.35, 0.05, 0.25);
  rainbowGroup.rotation.y = 0.52;
  const rainbowColors = [0xef4444, 0xf59e0b, 0xfacc15, 0x22c55e, 0x3b82f6];
  rainbowColors.forEach((hex, idx) => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(1.15 - idx * 0.09, 0.055, 8, 22, Math.PI),
      new THREE.MeshStandardMaterial({ color: hex, roughness: 0.45 })
    );
    arc.position.y = 0.65;
    arc.castShadow = true;
    rainbowGroup.add(arc);
  });
  for (const sx of [-1.15, 1.15]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.16), woodWarmMat);
    pillar.position.set(sx, 0.36, 0);
    rainbowGroup.add(pillar);
  }
  squareGroup.add(rainbowGroup);

  // Wooden Park Bench & Barbecue Grill near plaza
  const bench = new THREE.Group();
  bench.position.set(1.2, 0.04, 4.35);
  bench.rotation.y = -0.32;
  const bSeat = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.45), woodWarmMat);
  bSeat.position.y = 0.44;
  bSeat.castShadow = true;
  bench.add(bSeat);
  const bBack = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.38, 0.07), woodWarmMat);
  bBack.position.set(0, 0.68, -0.18);
  bench.add(bBack);
  for (const lx of [-0.55, 0.55]) {
    const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.4), ironMat);
    bLeg.position.set(lx, 0.22, 0);
    bench.add(bLeg);
  }
  squareGroup.add(bench);

  const grill = new THREE.Group();
  grill.position.set(-1.35, 0.04, 2.55);
  const grillBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.68, 0.52), stoneMat);
  grillBody.position.y = 0.34;
  grillBody.castShadow = true;
  grill.add(grillBody);
  const grillHood = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.62, 12, 1, false, 0, Math.PI), ironMat);
  grillHood.rotation.z = Math.PI / 2;
  grillHood.position.y = 0.72;
  grill.add(grillHood);
  squareGroup.add(grill);

  tagEquipment(squareGroup, 'village_square');
  root.add(squareGroup);

  // 3. Gedung Bengkel Lab (Cream-walled workshop with flat sage-green roof, left of plaza)
  const labGroup = new THREE.Group();
  labGroup.position.set(-6.1, 0, 1.35);
  labGroup.rotation.y = 0.12;

  const labBase = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 3.5), stoneMat);
  labBase.position.y = 0.12;
  labBase.receiveShadow = true;
  labGroup.add(labBase);

  const labBody = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.25, 3.25), creamWallMat);
  labBody.position.y = 1.36;
  labBody.castShadow = true;
  labBody.receiveShadow = true;
  labGroup.add(labBody);

  // Parapet + Flat Sage-Green Workshop Roof (matches left building in reference!)
  const labRoof = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.26, 3.52), sageRoofMat);
  labRoof.position.y = 2.6;
  labRoof.castShadow = true;
  labGroup.add(labRoof);

  const labSkylight = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 1.4), sageRoofMat);
  labSkylight.position.set(0, 2.8, -0.2);
  labGroup.add(labSkylight);

  // Front windows + door facing street
  const labWinMat = makeWindowMat();
  for (const wx of [-1.2, 0.1]) {
    const wf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.92, 0.08), ironMat);
    wf.position.set(wx, 1.32, 1.63);
    labGroup.add(wf);
    const wp = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.78, 0.1), labWinMat);
    wp.position.set(wx, 1.32, 1.64);
    labGroup.add(wp);
  }
  const labDoor = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.72, 0.08), woodDarkMat);
  labDoor.position.set(1.38, 1.08, 1.63);
  labGroup.add(labDoor);

  // Crisp "LAB TEKNISI" Signboard
  const labSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.44, 0.08),
    [
      ironMat,
      ironMat,
      ironMat,
      ironMat,
      new THREE.MeshBasicMaterial({ map: createLabSignTexture(makeCanvasTexture) }),
      ironMat
    ]
  );
  labSign.position.set(0.35, 2.18, 1.68);
  labGroup.add(labSign);

  tagEquipment(labGroup, 'lab_building');
  root.add(labGroup);

  // 4. Glass Greenhouse & Market Stall on East Terrace
  const greenGroup = new THREE.Group();

  const gh = new THREE.Group();
  gh.position.set(10.6, eastTerraceY + 0.04, -1.8);
  gh.rotation.y = -0.28;

  const ghPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 2.6), stoneMat);
  ghPlinth.position.y = 0.225;
  ghPlinth.castShadow = true;
  gh.add(ghPlinth);

  const ghGlassWalls = new THREE.Mesh(new THREE.BoxGeometry(3.25, 1.65, 2.45), glassMat);
  ghGlassWalls.position.y = 1.25;
  gh.add(ghGlassWalls);

  // Gable Glass Roof
  const ghRoofL = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.08, 1.6), glassMat);
  ghRoofL.position.set(0, 2.45, -0.68);
  ghRoofL.rotation.x = -0.52;
  gh.add(ghRoofL);

  const ghRoofR = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.08, 1.6), glassMat);
  ghRoofR.position.set(0, 2.45, 0.68);
  ghRoofR.rotation.x = 0.52;
  gh.add(ghRoofR);

  // Dark steel mullions framing the greenhouse
  for (const mx of [-1.62, -0.54, 0.54, 1.62]) {
    for (const mz of [-1.22, 1.22]) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.72, 0.08), ironMat);
      mullion.position.set(mx, 1.28, mz);
      gh.add(mullion);
    }
  }
  const ghRidge = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.09, 0.09), ironMat);
  ghRidge.position.set(0, 2.86, 0);
  gh.add(ghRidge);

  // Plants visible inside greenhouse
  for (let i = 0; i < 6; i += 1) {
    const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), i % 2 === 0 ? leafBrightMat : leafMidMat);
    plant.position.set(-1.0 + (i % 3) * 1.0, 0.72, i < 3 ? -0.55 : 0.55);
    gh.add(plant);
  }
  greenGroup.add(gh);

  // Market Stall with Blue-and-White Striped Awning (beside greenhouse)
  const stall = new THREE.Group();
  stall.position.set(7.4, eastTerraceY + 0.04, -2.1);
  stall.rotation.y = 0.14;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.82, 0.95), woodWarmMat);
  counter.position.y = 0.41;
  counter.castShadow = true;
  stall.add(counter);
  for (const sx of [-0.8, 0.8]) {
    for (const sz of [-0.42, 0.42]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.95, 0.08), woodDarkMat);
      p.position.set(sx, 0.98, sz);
      stall.add(p);
    }
  }
  const awning = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 1.35), awningMat);
  awning.position.set(0, 1.96, 0.06);
  awning.rotation.x = 0.24;
  awning.castShadow = true;
  stall.add(awning);
  // Yellow produce crates on counter
  for (let c = 0; c < 3; c += 1) {
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.22, 0.48),
      new THREE.MeshStandardMaterial({ color: c === 1 ? 0xef4444 : 0xeab308, roughness: 0.75 })
    );
    crate.position.set(-0.5 + c * 0.5, 0.92, 0.04);
    stall.add(crate);
  }
  greenGroup.add(stall);

  // Cute White Mushroom Umbrella on Upper-North Terrace
  const mush = new THREE.Group();
  mush.position.set(4.5, upperTerraceY + 0.04, -7.8);
  const mushStem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.15, 10), whiteWallMat);
  mushStem.position.y = 0.58;
  mush.add(mushStem);
  const mushCap = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), whiteWallMat);
  mushCap.position.y = 1.02;
  mushCap.castShadow = true;
  mush.add(mushCap);
  greenGroup.add(mush);

  tagEquipment(greenGroup, 'greenhouse');
  root.add(greenGroup);

  // 5. Northwest Canal, Arched Wooden Bridge, Moored Boat, Farm Plots, & Silo
  const canalGroup = new THREE.Group();

  // Diagonal turquoise canal running across upper-left
  const canalWater = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 34), waterMat);
  canalWater.position.set(-9.5, -0.06, -8.5);
  canalWater.rotation.y = -0.78;
  canalWater.receiveShadow = true;
  canalGroup.add(canalWater);

  // Terracotta canal banks
  for (const bankOffset of [-2.45, 2.45]) {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.34, 34), earthDarkMat);
    const angle = -0.78;
    bank.position.set(-9.5 + Math.cos(angle) * bankOffset, -0.05, -8.5 - Math.sin(angle) * bankOffset);
    bank.rotation.y = angle;
    canalGroup.add(bank);
  }

  // Arched Wooden Bridge crossing the canal
  const bridge = new THREE.Group();
  bridge.position.set(-7.8, 0, -6.8);
  bridge.rotation.y = 0.78;
  const planks = 14;
  for (let i = 0; i < planks; i += 1) {
    const t = i / (planks - 1) - 0.5;
    const bx = t * 5.2;
    const by = 0.14 + Math.cos(t * Math.PI) * 0.52;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 2.2), woodWarmMat);
    plank.position.set(bx, by, 0);
    plank.rotation.z = -Math.sin(t * Math.PI) * 0.25;
    plank.castShadow = true;
    plank.receiveShadow = true;
    bridge.add(plank);
  }
  for (const bz of [-1.04, 1.04]) {
    for (const bx of [-2.3, -0.8, 0.8, 2.3]) {
      const t = bx / 5.2;
      const by = 0.14 + Math.cos(t * Math.PI) * 0.52;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.11), woodDarkMat);
      post.position.set(bx, by + 0.38, bz);
      post.castShadow = true;
      bridge.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.09, 0.09), woodWarmMat);
    rail.position.set(0, 1.12, bz);
    bridge.add(rail);
  }
  canalGroup.add(bridge);

  // Small Moored Boat on the left stretch of the canal
  canalBoat = new THREE.Group();
  canalBoat.position.set(-12.2, boatBaseY, -3.5);
  canalBoat.rotation.y = -0.78;
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.42, 3.1),
    new THREE.MeshStandardMaterial({ color: 0x3a5d8c, roughness: 0.55 })
  );
  hull.castShadow = true;
  canalBoat.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 2.75), woodWarmMat);
  deck.position.y = 0.2;
  canalBoat.add(deck);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.52, 0.9), whiteWallMat);
  cabin.position.set(0, 0.46, -0.45);
  canalBoat.add(cabin);
  canalGroup.add(canalBoat);

  // Farm Crop Plots + Tall Metal Silo across the canal (upper-left corner!)
  const farmMat = new THREE.MeshStandardMaterial({
    map: createFarmRowsTexture(makeCanvasTexture),
    roughness: 0.9
  });
  for (const [fx, fz] of [
    [-14.5, -10.8],
    [-11.4, -13.8]
  ]) {
    const plot = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 2.8), farmMat);
    plot.position.set(fx, 0.07, fz);
    plot.rotation.y = -0.78;
    plot.receiveShadow = true;
    canalGroup.add(plot);
  }

  const silo = new THREE.Group();
  silo.position.set(-10.2, 0, -15.5);
  const siloCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.92, 3.6, 16), silverRoofMat);
  siloCyl.position.y = 1.8;
  siloCyl.castShadow = true;
  silo.add(siloCyl);
  const siloDome = new THREE.Mesh(new THREE.SphereGeometry(0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), stoneMat);
  siloDome.position.y = 3.6;
  silo.add(siloDome);
  canalGroup.add(silo);

  tagEquipment(canalGroup, 'canal_farm');
  root.add(canalGroup);

  // 6. Varied Village Houses & Sheds matching the reference composition
  const housesGroup = new THREE.Group();

  function addGableHouse({ x, y = 0, z, rotY = 0, w, h, d, wallMat, roofMat, hasChimney = false }) {
    const hg = new THREE.Group();
    hg.position.set(x, y, z);
    hg.rotation.y = rotY;

    const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.24, d + 0.16), stoneMat);
    base.position.y = 0.12;
    base.receiveShadow = true;
    hg.add(base);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = 0.24 + h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    hg.add(body);

    // Gable pitched roof (two slanted planes + gable ends)
    const roofH = h * 0.56;
    const slopeLen = Math.hypot(d / 2 + 0.26, roofH);
    const slopeAngle = Math.atan2(roofH, d / 2 + 0.26);

    const rLeft = new THREE.Mesh(new THREE.BoxGeometry(w + 0.36, 0.12, slopeLen), roofMat);
    rLeft.position.set(0, 0.24 + h + roofH / 2 - 0.04, -(d / 4 + 0.1));
    rLeft.rotation.x = -slopeAngle;
    rLeft.castShadow = true;
    hg.add(rLeft);

    const rRight = new THREE.Mesh(new THREE.BoxGeometry(w + 0.36, 0.12, slopeLen), roofMat);
    rRight.position.set(0, 0.24 + h + roofH / 2 - 0.04, d / 4 + 0.1);
    rRight.rotation.x = slopeAngle;
    rRight.castShadow = true;
    hg.add(rRight);

    const triShape = new THREE.Shape();
    triShape.moveTo(-d / 2, 0);
    triShape.lineTo(d / 2, 0);
    triShape.lineTo(0, roofH);
    triShape.closePath();
    const triGeo = new THREE.ExtrudeGeometry(triShape, { depth: w - 0.04, bevelEnabled: false });
    triGeo.rotateY(Math.PI / 2);
    triGeo.translate(-(w - 0.04) / 2, 0.24 + h, 0);
    const gable = new THREE.Mesh(triGeo, wallMat);
    hg.add(gable);

    if (hasChimney) {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.0, 0.36), stoneMat);
      ch.position.set(w * 0.28, 0.24 + h + roofH * 0.65, -d * 0.15);
      ch.castShadow = true;
      hg.add(ch);
    }

    // Door & windows
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.38, 0.08), woodDarkMat);
    door.position.set(0, 0.24 + 0.69, d / 2 + 0.02);
    hg.add(door);

    const wm = makeWindowMat();
    for (const wx of [-w * 0.28, w * 0.28]) {
      const wf = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.07), woodDarkMat);
      wf.position.set(wx, 0.24 + h * 0.56, d / 2 + 0.02);
      hg.add(wf);
      const wp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.09), wm);
      wp.position.set(wx, 0.24 + h * 0.56, d / 2 + 0.025);
      hg.add(wp);
    }

    housesGroup.add(hg);
    return hg;
  }

  // Red-roofed cottage near the canal (left-mid, surrounded by palm trees)
  addGableHouse({ x: -10.4, z: -0.6, rotY: 0.72, w: 3.1, h: 1.8, d: 2.5, wallMat: creamWallMat, roofMat: redRoofMat });

  // Emerald-green roof cottage just north of canal bridge
  addGableHouse({ x: -6.4, z: -9.8, rotY: 0.65, w: 2.8, h: 1.75, d: 2.2, wallMat: woodWarmMat, roofMat: emeraldRoofMat });

  // Sage-green tall cottage north-center behind gazebo
  addGableHouse({ x: -1.8, z: -5.8, rotY: 0.16, w: 3.4, h: 2.15, d: 2.7, wallMat: creamWallMat, roofMat: sageRoofMat, hasChimney: true });

  // Dark corrugated metal sloped-roof shed beside the sage cottage
  const shed = new THREE.Group();
  shed.position.set(2.2, 0, -6.4);
  shed.rotation.y = 0.08;
  const shedBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.85, 2.2), darkShedWallMat);
  shedBody.position.y = 0.92;
  shedBody.castShadow = true;
  shed.add(shedBody);
  const shedRoof = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.12, 2.5), silverRoofMat);
  shedRoof.position.y = 2.02;
  shedRoof.rotation.x = 0.24;
  shedRoof.castShadow = true;
  shed.add(shedRoof);
  housesGroup.add(shed);

  // Two cute upper-back cottages on the north terrace
  addGableHouse({ x: 3.4, y: upperTerraceY, z: -12.6, rotY: -0.1, w: 2.5, h: 1.7, d: 2.1, wallMat: whiteWallMat, roofMat: redRoofMat });
  addGableHouse({ x: 8.6, y: upperTerraceY, z: -12.2, rotY: -0.22, w: 2.6, h: 1.7, d: 2.1, wallMat: stoneMat, roofMat: sageRoofMat });

  // Large Red-Brown Pitched Hall on Bottom-Right foreground (on East Terrace)
  addGableHouse({
    x: 11.4,
    y: eastTerraceY + 0.04,
    z: 6.0,
    rotY: -1.42,
    w: 5.8,
    h: 2.5,
    d: 4.4,
    wallMat: woodWarmMat,
    roofMat: hallRoofMat
  });

  // Silver Corrugated-Roof L-Shaped House in Bottom-Left foreground + tiny spinning wind vane
  const fgHouse = addGableHouse({
    x: -4.2,
    z: 8.8,
    rotY: 2.62,
    w: 4.2,
    h: 2.1,
    d: 3.0,
    wallMat: whiteWallMat,
    roofMat: silverRoofMat
  });
  const vanePost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8), ironMat);
  vanePost.position.set(0.8, 3.6, 0);
  fgHouse.add(vanePost);
  roofVaneBlades = new THREE.Group();
  roofVaneBlades.position.set(0.8, 4.05, 0.08);
  for (let i = 0; i < 6; i += 1) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.02), ironMat);
    fin.rotation.z = (i * Math.PI) / 3;
    fin.position.set(Math.sin((i * Math.PI) / 3) * 0.2, Math.cos((i * Math.PI) / 3) * 0.2, 0);
    roofVaneBlades.add(fin);
  }
  fgHouse.add(roofVaneBlades);

  tagEquipment(housesGroup, 'houses');
  root.add(housesGroup);

  // 7. Signature Trees (Purple Jacarandas, Pine Row, Tropical Palms, Lush Green Trees) & Flowers
  const foliageGroup = new THREE.Group();

  function addJacarandaTree(x, y, z, scale = 1.0) {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.scale.setScalar(scale);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.0, 8), woodDarkMat);
    trunk.position.y = 1.0;
    trunk.castShadow = true;
    tg.add(trunk);

    const blossoms = [
      [0, 2.85, 0, 1.45, jacarandaDeepMat],
      [-1.05, 2.45, 0.55, 1.05, jacarandaLightMat],
      [1.08, 2.55, -0.35, 1.12, jacarandaLightMat],
      [0.15, 2.5, 1.05, 0.98, jacarandaDeepMat],
      [-0.45, 3.25, -0.55, 0.95, jacarandaLightMat],
      [0.65, 3.15, 0.45, 0.9, jacarandaLightMat]
    ];
    for (const [bx, by, bz, br, bm] of blossoms) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 1), bm);
      puff.position.set(bx, by, bz);
      puff.castShadow = true;
      tg.add(puff);
    }
    foliageGroup.add(tg);
  }

  function addGreenTree(x, y, z, scale = 1.0) {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 1.55, 8), woodDarkMat);
    trunk.position.y = 0.78;
    trunk.castShadow = true;
    tg.add(trunk);
    for (const [cx, cy, cz, cr, cm] of [
      [0, 2.2, 0, 1.05, leafMidMat],
      [-0.62, 1.95, 0.35, 0.76, leafBrightMat],
      [0.64, 2.0, -0.25, 0.78, leafBrightMat],
      [0.05, 2.75, 0.1, 0.7, leafBrightMat]
    ]) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(cr, 1), cm);
      puff.position.set(cx, cy, cz);
      puff.castShadow = true;
      tg.add(puff);
    }
    foliageGroup.add(tg);
  }

  function addPineTree(x, y, z, scale = 1.0) {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 1.0, 8), woodDarkMat);
    trunk.position.y = 0.5;
    trunk.castShadow = true;
    tg.add(trunk);
    for (let i = 0; i < 4; i += 1) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.12 - i * 0.2, 1.1 - i * 0.08, 8), pineMat);
      cone.position.y = 1.3 + i * 0.62;
      cone.castShadow = true;
      tg.add(cone);
    }
    foliageGroup.add(tg);
  }

  function addPalmTree(x, y, z, scale = 1.0) {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 2.2, 8), woodWarmMat);
    trunk.position.y = 1.1;
    trunk.rotation.z = 0.08;
    trunk.castShadow = true;
    tg.add(trunk);
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      const frond = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 1.35), palmMat);
      frond.position.set(Math.sin(a) * 0.58, 2.15, Math.cos(a) * 0.58);
      frond.rotation.y = a;
      frond.rotation.x = 0.36;
      frond.castShadow = true;
      tg.add(frond);
    }
    foliageGroup.add(tg);
  }

  // Hero Purple Jacaranda Trees (matching exact visual anchors in reference!)
  addJacarandaTree(-2.7, 0, -1.2, 1.25); // Giant purple tree beside gazebo
  addJacarandaTree(10.6, upperTerraceY, -9.8, 1.12); // Upper-right terrace
  addJacarandaTree(14.0, eastTerraceY, -5.2, 1.0); // Far right behind greenhouse

  // Row of 4 Pine Trees along north-east edge of gazebo plaza
  for (let i = 0; i < 4; i += 1) {
    addPineTree(2.8 + i * 1.4, 0, -3.5 + i * 0.25, 0.92 + (i % 2) * 0.12);
  }

  // Palm Trees clustered around the red-roofed canal cottage
  addPalmTree(-8.4, 0, -1.4, 1.05);
  addPalmTree(-10.8, 0, 1.8, 0.95);
  addPalmTree(-8.8, 0, 1.5, 0.9);

  // Lush Green Trees framing foreground & village perimeter
  const greenTrees = [
    [-0.1, 0, 2.9, 0.95],
    [2.4, 0, 3.6, 0.85],
    [-8.4, 0, 6.6, 1.35],
    [-10.4, 0, 4.4, 1.05],
    [-4.8, 0, -7.8, 0.95],
    [7.4, eastTerraceY, 9.8, 1.15],
    [13.4, eastTerraceY, 2.2, 1.05],
    [-14.2, 0, -5.6, 1.0],
    [0.2, 0, -10.8, 1.1]
  ];
  for (const [gx, gy, gz, gs] of greenTrees) {
    addGreenTree(gx, gy, gz, gs);
  }

  // Colorful Flower Clusters (yellow marigolds, white daisies, pink/purple blooms)
  const flowerMats = [
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.7 }),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.7 }),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }),
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.7 })
  ];
  const flowerBeds = [
    [-1.2, 0.08, 3.5],
    [-0.3, 0.08, 3.9],
    [-2.6, 0.08, 2.2],
    [3.8, 0.08, 2.8],
    [-4.4, 0.08, 4.1],
    [-7.8, 0.08, 3.4],
    [7.8, eastTerraceY + 0.08, 7.6],
    [8.2, eastTerraceY + 0.08, -0.2],
    [-4.4, 0.08, -3.8]
  ];
  flowerBeds.forEach(([fx, fy, fz], bIdx) => {
    for (let k = 0; k < 5; k += 1) {
      const a = (k * Math.PI * 2) / 5;
      const bloom = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.18, 0),
        flowerMats[(bIdx + k) % flowerMats.length]
      );
      bloom.position.set(fx + Math.cos(a) * 0.35, fy + 0.08, fz + Math.sin(a) * 0.35);
      foliageGroup.add(bloom);
    }
  });

  root.add(foliageGroup);

  // 8. Street Lanterns along the walkways
  const lanternsGroup = new THREE.Group();
  const lanternCoords = [
    [-2.2, 0, 4.1],
    [2.6, 0, -0.8],
    [-4.8, 0, -3.4],
    [4.6, 0, 4.2],
    [7.5, eastTerraceY, 4.2],
    [7.6, eastTerraceY, -4.4]
  ];
  for (const [lx, ly, lz] of lanternCoords) {
    const lg = new THREE.Group();
    lg.position.set(lx, ly, lz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.2, 8), ironMat);
    pole.position.y = 1.1;
    pole.castShadow = true;
    lg.add(pole);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff3c4,
      emissive: 0xffbc4d,
      emissiveIntensity: 0.2,
      roughness: 0.2
    });
    lanternBulbMats.push(bulbMat);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), bulbMat);
    bulb.position.y = 2.28;
    lg.add(bulb);

    const pt = new THREE.PointLight(0xffbe5c, 0, 8.5, 1.7);
    pt.position.y = 2.25;
    lg.add(pt);
    lanternLights.push(pt);
    lanternsGroup.add(lg);
  }
  tagEquipment(lanternsGroup, 'lanterns');
  root.add(lanternsGroup);

  // 9. Soft Drifting Clouds & Night Starfield
  for (const [cx, cy, cz, cs] of [
    [-12, 13.5, -15, 1.2],
    [3, 14.2, -16, 1.35],
    [15, 13.2, -11, 1.05],
    [-16, 12.8, 4, 1.0]
  ]) {
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    cg.scale.setScalar(cs);
    for (const [px, py, pz, pr] of [
      [0, 0, 0, 1.2],
      [-1.05, -0.15, 0.1, 0.85],
      [1.05, -0.1, -0.1, 0.9],
      [0.2, 0.48, 0.08, 0.8]
    ]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(pr, 12, 10), cloudMat);
      puff.position.set(px, py, pz);
      cg.add(puff);
    }
    clouds.push({ group: cg, speed: 0.25 + (cs - 0.9) * 0.2 });
    root.add(cg);
  }

  const starCount = 180;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const theta = ((i * 137.5) % 360) * (Math.PI / 180);
    const radius = 26 + (i % 20);
    const y = 13 + ((i * 19) % 16);
    starPositions[i * 3] = Math.cos(theta) * radius;
    starPositions[i * 3 + 1] = y;
    starPositions[i * 3 + 2] = Math.sin(theta) * radius;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starField = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xe6f0ff, size: 0.26, sizeAttenuation: true })
  );
  starField.visible = false;
  root.add(starField);

  function applyTheme(isDark) {
    for (const wm of windowMats) {
      wm.emissiveIntensity = isDark ? 1.4 : 0.08;
      wm.color.setHex(isDark ? 0xffdc8c : 0x89b7cc);
    }
    for (const bm of lanternBulbMats) {
      bm.emissiveIntensity = isDark ? 2.3 : 0.2;
    }
    for (const pt of lanternLights) {
      pt.intensity = isDark ? 3.4 : 0;
    }
    cloudMat.color.setHex(isDark ? 0x253246 : 0xfbfdff);
    starField.visible = isDark;
  }

  function update(delta, motionPaused) {
    if (motionPaused) return;
    animTime += delta;
    if (roofVaneBlades) {
      roofVaneBlades.rotation.z -= delta * 2.2;
    }
    if (canalBoat) {
      canalBoat.position.y = boatBaseY + Math.sin(animTime * 1.8) * 0.03;
    }
    for (const c of clouds) {
      c.group.position.x += delta * c.speed;
      if (c.group.position.x > 26) c.group.position.x = -26;
    }
  }

  return { group: root, applyTheme, update };
}
