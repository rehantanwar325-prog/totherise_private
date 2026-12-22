import { useEffect, useRef } from 'react';

// Builds the animated WebGL ribbons on top of the static background image.
// Three.js is loaded separately only on capable devices, after first paint.
function initScene(THREE, mount) {
  let width = window.innerWidth;
  let height = window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 100;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  mount.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x8b5cf6, 1.5, 400);
  pointLight.position.set(50, 50, 50);
  scene.add(pointLight);

  const pinkLight = new THREE.PointLight(0xd946ef, 1.2, 400);
  pinkLight.position.set(-50, -50, 50);
  scene.add(pinkLight);

  const ribbonCount = 5;
  const ribbons = [];
  const ribbonMaterials = [];

  for (let i = 0; i < ribbonCount; i++) {
    const points = [];
    for (let j = 0; j < 10; j++) {
      points.push(
        new THREE.Vector3(
          (j - 5) * 60,
          Math.sin(j * 0.4 + i) * 25,
          Math.cos(j * 0.2 + i) * 20
        )
      );
    }

    const curve = new THREE.CatmullRomCurve3(points);
    const geometry = new THREE.TubeGeometry(curve, 100, 1.2, 12, false);

    const material = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0x888888 : 0x8b5cf6,
      metalness: 1,
      roughness: 0,
      transparent: true,
      opacity: 0.25,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = (Math.PI / ribbonCount) * i;
    scene.add(mesh);
    ribbons.push({ mesh, curve, points, offset: i * 2, speed: 0.1 + Math.random() * 0.2 });
    ribbonMaterials.push(material);
  }

  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 800; i++) {
    starPos.push((Math.random() - 0.5) * 600);
    starPos.push((Math.random() - 0.5) * 600);
    starPos.push((Math.random() - 0.5) * 600);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, transparent: true, opacity: 0.4 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const handleMouseMove = (event) => {
    mouseX = (event.clientX - width / 2) / 100;
    mouseY = (event.clientY - height / 2) / 100;
  };
  window.addEventListener('mousemove', handleMouseMove, { passive: true });

  let frameId;
  let time = 0;
  const animate = () => {
    time += 0.005;
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    ribbons.forEach((r) => {
      r.mesh.rotation.y = time * r.speed;
      r.mesh.position.y = Math.sin(time + r.offset) * 5;
    });

    renderer.render(scene, camera);
    frameId = requestAnimationFrame(animate);
  };
  frameId = requestAnimationFrame(animate);

  const handleResize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };
  window.addEventListener('resize', handleResize);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('mousemove', handleMouseMove);
    if (renderer.domElement.parentNode === mount) {
      mount.removeChild(renderer.domElement);
    }
    renderer.dispose();
    ribbons.forEach((r) => r.mesh.geometry.dispose());
    ribbonMaterials.forEach((m) => m.dispose());
    starGeo.dispose();
    starMat.dispose();
  };
}

const Background3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const saveData = navigator.connection?.saveData === true;

    // Mobile devices and data-saver users keep the lighter static background.
    if (reduceMotion || coarsePointer || saveData || window.innerWidth < 900) {
      return undefined;
    }

    let disposed = false;
    let cleanup = () => {};
    let idleId;
    let timeoutId;

    const start = () => {
      import('three')
        .then((THREE) => {
          if (disposed) return;
          try {
            cleanup = initScene(THREE, mount);
          } catch {
            // If WebGL is unavailable the static background image still shows.
          }
        })
        .catch(() => {});
    };

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(start, { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(start, 1500);
    }

    return () => {
      disposed = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -1,
        background: 'url("/bg-3d.jpg") no-repeat center center fixed',
        backgroundSize: 'cover',
      }}
    />
  );
};

export default Background3D;
