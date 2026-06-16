// Mobile navigation toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

// Scroll-to-top button
const scrollTopBtn = document.getElementById("scroll-top");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "flex";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Basic Three.js rotating box (representing a 3D product)
const hero3DContainer = document.getElementById("hero-3d");

if (hero3DContainer && window.THREE) {
  const scene = new THREE.Scene();
  const width = hero3DContainer.clientWidth || 400;
  const height = hero3DContainer.clientHeight || 300;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  hero3DContainer.appendChild(renderer.domElement);

  const geometry = new THREE.BoxGeometry(2, 1, 4); // Like a vehicle body
  const material = new THREE.MeshStandardMaterial({
    color: 0x0066ff,
    metalness: 0.6,
    roughness: 0.2
  });
  const car = new THREE.Mesh(geometry, material);
  scene.add(car);

  const ambientLight = new THREE.AmbientLight(0x404040);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(5, 5, 5);
  scene.add(dirLight);

  camera.position.z = 8;
  camera.position.y = 2;
  camera.lookAt(0, 0, 0);

  function animate() {
    requestAnimationFrame(animate);
    car.rotation.y += 0.01;
    car.rotation.x += 0.003;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    const newWidth = hero3DContainer.clientWidth;
    const newHeight = hero3DContainer.clientHeight || 300;
    renderer.setSize(newWidth, newHeight);
    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
  });
}