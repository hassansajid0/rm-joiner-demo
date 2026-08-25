// Three.js Interactive 3D Timber Architectural Hero Visualization
(function() {
  const container = document.getElementById('threejs-hero-canvas');
  if (!container || typeof THREE === 'undefined') return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 18);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Group for all rotating 3D architectural elements
  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // Materials with warm oak craftsman tones
  const oakMaterial = new THREE.MeshStandardMaterial({
    color: 0xc28b38,
    roughness: 0.35,
    metalness: 0.15
  });

  const darkTimberMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.5,
    metalness: 0.2
  });

  const goldAccentMaterial = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.2,
    metalness: 0.6
  });

  // Construct 3D Architectural Pergola & Precision Timber Frame
  // Main columns
  const colGeo = new THREE.BoxGeometry(0.5, 9, 0.5);
  const colPositions = [
    [-5, 0, -3],
    [5, 0, -3],
    [-5, 0, 3],
    [5, 0, 3],
    [-2, 0, 0],
    [2, 0, 0]
  ];

  colPositions.forEach(pos => {
    const col = new THREE.Mesh(colGeo, darkTimberMaterial);
    col.position.set(pos[0], pos[1], pos[2]);
    mainGroup.add(col);
  });

  // Cross beams (Oak)
  const beamLongGeo = new THREE.BoxGeometry(12, 0.45, 0.45);
  for (let y = 1.5; y <= 4.5; y += 1.5) {
    const beamFront = new THREE.Mesh(beamLongGeo, oakMaterial);
    beamFront.position.set(0, y, 3);
    mainGroup.add(beamFront);

    const beamBack = new THREE.Mesh(beamLongGeo, oakMaterial);
    beamBack.position.set(0, y, -3);
    mainGroup.add(beamBack);
  }

  // Transverse rafters
  const rafterGeo = new THREE.BoxGeometry(0.3, 0.3, 7.5);
  for (let x = -5.5; x <= 5.5; x += 1.1) {
    const rafter = new THREE.Mesh(rafterGeo, oakMaterial);
    rafter.position.set(x, 4.75, 0);
    mainGroup.add(rafter);

    // Decorative brass joint pins
    const pinGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.35, 12);
    const pin1 = new THREE.Mesh(pinGeo, goldAccentMaterial);
    pin1.position.set(x, 4.95, 2.9);
    mainGroup.add(pin1);

    const pin2 = new THREE.Mesh(pinGeo, goldAccentMaterial);
    pin2.position.set(x, 4.95, -2.9);
    mainGroup.add(pin2);
  }

  // Floating ambient craftsman wood flakes / golden dust particles
  const particleCount = 75;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 20;
    particlePositions[i + 1] = (Math.random() - 0.5) * 14;
    particlePositions[i + 2] = (Math.random() - 0.5) * 12;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd97706,
    size: 0.12,
    transparent: true,
    opacity: 0.65
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const warmSpot = new THREE.PointLight(0xf59e0b, 2.5, 40);
  warmSpot.position.set(8, 8, 10);
  scene.add(warmSpot);

  const coolFill = new THREE.DirectionalLight(0x60a5fa, 0.8);
  coolFill.position.set(-8, -5, 5);
  scene.add(coolFill);

  // Mouse Interaction Variables
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0.15;
  let targetRotationY = -0.35;

  function onMouseMove(event) {
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX = (x / container.clientWidth) * 2 - 1;
    mouseY = -(y / container.clientHeight) * 2 + 1;
    targetRotationY = mouseX * 0.45;
    targetRotationX = mouseY * 0.25 + 0.15;
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });

  // Handle Window Resize
  function onResize() {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }

  window.addEventListener('resize', onResize);

  // Animation Loop with smooth lerp
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Gentle constant floating motion
    mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.05;
    mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.05;
    mainGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.25;

    // Particles gentle drift
    particles.rotation.y = elapsedTime * 0.03;
    particles.rotation.x = Math.sin(elapsedTime * 0.02) * 0.1;

    renderer.render(scene, camera);
  }

  animate();
})();
