import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Play, Pause, RotateCcw } from "lucide-react";

// Open Pit Mine Simulation (React + Three.js)
const MineSimulation3D = () => {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const animationRef = useRef(null);

  const [ui, setUi] = useState({ running: true, speed: 1, time: 0 });
  const uiRef = useRef(ui);
  useEffect(() => {
    uiRef.current = ui;
  }, [ui]);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0xa0a0a0, 200, 1000);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 2000);
    camera.position.set(0, 200, 500);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.25;
    controls.enablePan = true;
    controls.screenSpacePanning = false;
    controls.minDistance = 50;
    controls.maxDistance = 1200;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.rotateSpeed = 0.9;
    controls.zoomSpeed = 1.2;
    controls.panSpeed = 0.9;
    controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN,
    };
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "none";
    renderer.domElement.tabIndex = 0;
    renderer.domElement.addEventListener("contextmenu", (e) =>
      e.preventDefault()
    );
    renderer.domElement.style.pointerEvents = "auto";
    renderer.domElement.addEventListener("pointerdown", () => {
      renderer.domElement.style.cursor = "grabbing";
      controls.autoRotate = false;
    });
    window.addEventListener("pointerup", () => {
      renderer.domElement.style.cursor = "grab";
      controls.autoRotate = true;
    });

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
    hemiLight.position.set(0, 200, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(100, 200, 100);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 500;
    dirLight.shadow.camera.left = -500;
    dirLight.shadow.camera.right = 500;
    dirLight.shadow.camera.top = 500;
    dirLight.shadow.camera.bottom = -500;
    scene.add(dirLight);

    // Perlin + FBM
    class Perlin {
      constructor() {
        this.p = new Array(512);
        this.permutation = [
          151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225,
          140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148,
          247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32,
          57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68,
          175, 74, 165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231, 83, 111,
          229, 122, 60, 211, 133, 230, 220, 105, 92, 41, 55, 46, 245, 40, 244,
          102, 143, 54, 65, 25, 63, 161, 1, 216, 80, 73, 209, 76, 132, 187, 208,
          89, 18, 169, 200, 196, 135, 130, 116, 188, 159, 86, 164, 100, 109,
          198, 173, 186, 3, 64, 52, 217, 226, 250, 124, 123, 5, 202, 38, 147,
          118, 126, 255, 82, 85, 212, 207, 206, 59, 227, 47, 16, 58, 17, 182,
          189, 28, 42, 223, 183, 170, 213, 119, 248, 152, 2, 44, 154, 163, 70,
          221, 153, 101, 155, 167, 43, 172, 9, 129, 22, 39, 253, 19, 98, 108,
          110, 79, 113, 224, 232, 178, 185, 112, 104, 218, 246, 97, 228, 251,
          34, 242, 193, 238, 210, 144, 12, 191, 179, 162, 241, 81, 51, 145, 235,
          249, 14, 239, 107, 49, 192, 214, 31, 181, 199, 106, 157, 184, 84, 204,
          176, 115, 121, 50, 45, 127, 4, 150, 254, 138, 236, 205, 93, 222, 114,
          67, 29, 24, 72, 243, 141, 128, 195, 78, 66, 215, 61, 156, 180,
        ];
        for (let i = 0; i < 256; i++)
          this.p[256 + i] = this.p[i] = this.permutation[i];
      }
      fade(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
      }
      lerp(t, a, b) {
        return a + t * (b - a);
      }
      grad(hash, x, y) {
        switch (hash & 3) {
          case 0:
            return x + y;
          case 1:
            return -x + y;
          case 2:
            return x - y;
          case 3:
            return -x - y;
          default:
            return 0;
        }
      }
      noise(x, y) {
        let X = Math.floor(x) & 255;
        let Y = Math.floor(y) & 255;
        x -= Math.floor(x);
        y -= Math.floor(y);
        let u = this.fade(x);
        let v = this.fade(y);
        let a = this.p[X] + Y;
        let aa = this.p[a];
        let ab = this.p[a + 1];
        let b = this.p[X + 1] + Y;
        let ba = this.p[b];
        let bb = this.p[b + 1];
        return this.lerp(
          v,
          this.lerp(
            u,
            this.grad(this.p[aa], x, y),
            this.grad(this.p[ba], x - 1, y)
          ),
          this.lerp(
            u,
            this.grad(this.p[ab], x, y - 1),
            this.grad(this.p[bb], x - 1, y - 1)
          )
        );
      }
    }
    const perlin = new Perlin();
    function fbm(
      x,
      y,
      octaves = 6,
      persistence = 0.5,
      frequency = 0.005,
      amplitude = 50
    ) {
      let total = 0;
      let amp = amplitude;
      let freq = frequency;
      for (let i = 0; i < octaves; i++) {
        total += perlin.noise(x * freq, y * freq) * amp;
        amp *= persistence;
        freq *= 2;
      }
      return total;
    }

    // Terrain parameters
    const terrainSize = 1000;
    const segments = 200;
    const benchWidth = 20;
    const benchHeight = 10;
    const pitMaxRadius = 400;
    const numBenches = 20;

    // Terrain geometry
    const geometry = new THREE.PlaneGeometry(
      terrainSize,
      terrainSize,
      segments,
      segments
    );
    geometry.rotateX(-Math.PI / 2);
    const positions = geometry.attributes.position;
    const colors = new Float32Array(positions.count * 3);
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const distance = Math.sqrt(x * x + z * z);
      let height = 0;
      if (distance < pitMaxRadius) {
        const normalizedDist = distance / pitMaxRadius;
        const bench = Math.floor(normalizedDist * numBenches);
        height = -bench * benchHeight;
        height += fbm(x, z, 4, 0.5, 0.05, 2);
      } else {
        height = fbm(x, z, 6, 0.5, 0.005, 50);
      }
      positions.setY(i, height);
    }
    geometry.computeVertexNormals();
    // Color by height and slope
    const normals = geometry.attributes.normal;
    let minY = Infinity,
      maxY = -Infinity;
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const rangeY = Math.max(1e-3, maxY - minY);
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      const ny = normals.getY(i);
      const slope = Math.acos(Math.min(1, Math.max(-1, ny))) / Math.PI; // 0 flat, 1 steep
      const t = (y - minY) / rangeY;
      // Height-based gradient: water->sand->grass->rock
      let r = 0.2 + 0.6 * t;
      let g = 0.35 + 0.5 * (1 - Math.abs(t - 0.5) * 2);
      let b = 0.2 + 0.3 * (1 - t);
      // Darken on steep slopes
      const shade = 1 - slope * 0.5;
      r *= shade;
      g *= shade;
      b *= shade;
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Procedural noise texture (avoids external URL) for extra detail
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const n = (perlin.noise(x * 0.05, y * 0.05) * 0.5 + 0.5) * 255;
        const i = (y * size + x) * 4;
        img.data[i] = n * 0.9;
        img.data[i + 1] = n * 0.85;
        img.data[i + 2] = n * 0.8;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const noiseTexture = new THREE.CanvasTexture(canvas);
    noiseTexture.wrapS = noiseTexture.wrapT = THREE.RepeatWrapping;
    noiseTexture.repeat.set(16, 16);

    // Terrain material with vertex colors + procedural map
    const groundMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: noiseTexture,
      roughness: 0.9,
      metalness: 0.05,
    });
    const terrain = new THREE.Mesh(geometry, groundMat);
    terrain.receiveShadow = true;
    terrain.castShadow = true;
    scene.add(terrain);

    // Bench contour rings
    for (let b = 1; b < numBenches; b++) {
      const radius = (b / numBenches) * pitMaxRadius;
      const ringPoints = [];
      const y = -b * benchHeight + 0.5;
      const segmentsRing = 128;
      for (let i = 0; i <= segmentsRing; i++) {
        const t = (i / segmentsRing) * Math.PI * 2;
        const x = Math.cos(t) * radius;
        const z = Math.sin(t) * radius;
        ringPoints.push(new THREE.Vector3(x, y, z));
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
      const ringMat = new THREE.LineDashedMaterial({
        color: 0x333333,
        dashSize: 8,
        gapSize: 4,
      });
      const ring = new THREE.Line(ringGeo, ringMat);
      ring.computeLineDistances();
      ring.renderOrder = 1;
      scene.add(ring);
    }

    // Water at bottom
    const waterGeometry = new THREE.PlaneGeometry(
      pitMaxRadius * 0.2,
      pitMaxRadius * 0.2
    );
    waterGeometry.rotateX(-Math.PI / 2);
    const waterMaterial = new THREE.MeshStandardMaterial({
      color: 0x0000ff,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.position.y = -(numBenches * benchHeight) + 1;
    scene.add(water);

    // Excavator
    const excavatorGroup = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(20, 10, 20);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xffff00 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    const baseH = fbm(100, 100, 6, 0.5, 0.005, 50);
    base.position.set(100, -40 + baseH, 100);
    base.castShadow = true;
    base.receiveShadow = true;
    excavatorGroup.add(base);
    const armGeo = new THREE.BoxGeometry(5, 30, 5);
    const arm = new THREE.Mesh(armGeo, baseMat);
    arm.position.set(0, 20, 0);
    arm.rotation.z = Math.PI / 4;
    arm.castShadow = true;
    excavatorGroup.add(arm);
    scene.add(excavatorGroup);

    // Truck
    const truckGroup = new THREE.Group();
    const truckBodyGeo = new THREE.BoxGeometry(10, 5, 20);
    const truckBodyMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const truckBody = new THREE.Mesh(truckBodyGeo, truckBodyMat);
    truckBody.position.y = 2.5;
    truckBody.castShadow = true;
    truckBody.receiveShadow = true;
    truckGroup.add(truckBody);
    const wheelGeo = new THREE.CylinderGeometry(2, 2, 2, 24);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x000000 });
    for (let i = 0; i < 4; i++) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(i % 2 === 0 ? -6 : 6, 0, i < 2 ? -8 : 8);
      wheel.castShadow = true;
      truckGroup.add(wheel);
    }
    truckGroup.position.set(200, -80 + fbm(200, 0, 6, 0.5, 0.005, 50), 0);
    truckGroup.castShadow = true;
    scene.add(truckGroup);

    // Trees outside pit
    const treesGroup = new THREE.Group();
    function createTree(position) {
      const treeGroup = new THREE.Group();
      const trunkGeo = new THREE.CylinderGeometry(2, 2, 10, 16);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 5;
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      treeGroup.add(trunk);
      const foliageGeo = new THREE.ConeGeometry(5, 10, 16);
      const foliageMat = new THREE.MeshStandardMaterial({ color: 0x228b22 });
      const foliage1 = new THREE.Mesh(foliageGeo, foliageMat);
      foliage1.position.y = 10;
      foliage1.castShadow = true;
      treeGroup.add(foliage1);
      const foliage2 = new THREE.Mesh(foliageGeo, foliageMat);
      foliage2.position.y = 15;
      foliage2.scale.set(0.8, 0.8, 0.8);
      foliage2.castShadow = true;
      treeGroup.add(foliage2);
      treeGroup.position.copy(position);
      treeGroup.castShadow = true;
      return treeGroup;
    }
    for (let i = 0; i < 60; i++) {
      const x = (Math.random() - 0.5) * terrainSize;
      const z = (Math.random() - 0.5) * terrainSize;
      const dist = Math.sqrt(x * x + z * z);
      if (dist > pitMaxRadius + 50) {
        const height = fbm(x, z, 6, 0.5, 0.005, 50);
        treesGroup.add(createTree(new THREE.Vector3(x, height, z)));
      }
    }
    scene.add(treesGroup);

    // Dust particles
    const particleCount = 1000;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlesPositions[i] = (Math.random() - 0.5) * 100 + 100;
      particlesPositions[i + 1] = Math.random() * 20 - 40;
      particlesPositions[i + 2] = (Math.random() - 0.5) * 100 + 100;
    }
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlesPositions, 3)
    );
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xaaaaaa,
      size: 0.5,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Grid helper
    const gridHelper = new THREE.GridHelper(
      terrainSize,
      50,
      0x444444,
      0x444444
    );
    gridHelper.position.y = -numBenches * benchHeight - 0.01;
    scene.add(gridHelper);

    // Animation state
    let time = 0;
    const truckRadius = 200;
    const truckBaseY =
      -Math.floor(truckRadius / benchWidth) * benchHeight + 2.5;

    function animateParticles() {
      const arr = particles.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        // Gentle upward drift and slight horizontal turbulence
        arr[i] += (Math.random() - 0.5) * 0.05; // x
        arr[i + 1] += Math.random() * 0.12 - 0.02; // y
        arr[i + 2] += (Math.random() - 0.5) * 0.05; // z
        if (arr[i + 1] > -30) arr[i + 1] = -50 + Math.random() * 2;
      }
      particles.geometry.attributes.position.needsUpdate = true;
    }

    // Resize
    const resize = () => {
      const { clientWidth, clientHeight } = mountRef.current;
      const w = clientWidth || 800;
      const h = clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener("resize", resize);

    // Animate
    let last = performance.now();
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Sync auto-rotate speed with UI speed
      controls.autoRotateSpeed = 0.5 * uiRef.current.speed;

      if (uiRef.current.running) {
        setUi((prev) => ({
          ...prev,
          time: prev.time + dt * uiRef.current.speed,
        }));
        time += 0.01 * uiRef.current.speed;
        truckGroup.position.x = truckRadius * Math.cos(time);
        truckGroup.position.z = truckRadius * Math.sin(time);
        truckGroup.position.y = truckBaseY;
        animateParticles();

        // Animate excavator arm
        arm.rotation.z = Math.PI / 4 + Math.sin(now * 0.002) * 0.3;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Save refs
    rendererRef.current = renderer;

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      controls.dispose();
      renderer.dispose();
      if (mountRef.current && renderer.domElement)
        mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
        <button
          className={`px-4 py-2 rounded-md text-white flex items-center gap-2 ${
            ui.running ? "bg-yellow-500" : "bg-green-600"
          }`}
          onClick={() => setUi((p) => ({ ...p, running: !p.running }))}
        >
          {ui.running ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {ui.running ? "Pause" : "Play"}
        </button>
        <button
          className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-800 flex items-center gap-2"
          onClick={() => setUi({ running: true, speed: 1, time: 0 })}
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Speed</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={ui.speed}
            onChange={(e) =>
              setUi((p) => ({ ...p, speed: parseFloat(e.target.value) }))
            }
            className="w-24"
          />
          <span className="text-sm">{ui.speed}x</span>
        </div>
        <div className="ml-auto text-sm text-gray-600">
          Time: {ui.time.toFixed(1)}s
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg border-2 border-gray-200 overflow-hidden relative">
        <div ref={mountRef} className="w-full h-[500px]" />
        <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm pointer-events-none select-none">
          Orbit: drag to rotate, wheel to zoom
        </div>
      </div>
    </div>
  );
};

export default MineSimulation3D;
