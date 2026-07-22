/* ================= THREE.JS HERO: floating 3D elements ================= */
document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('heroCanvasWrap');
  if(!wrap || !window.THREE) return;
  
  const scene = new THREE.Scene();
  // Using a slightly wider FOV for a more cinematic look
  const camera = new THREE.PerspectiveCamera(60, wrap.clientWidth/wrap.clientHeight, 0.1, 100);
  camera.position.z = 10;
  
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  wrap.appendChild(renderer.domElement);

  const gold = 0xC9A227, crimson = 0xC4172E, ice = 0x5FD3F3, dark = 0x151518;

  // lights - richer lighting setup for a premium feel
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const pl1 = new THREE.PointLight(gold, 3.5, 50); pl1.position.set(6,5,6); scene.add(pl1);
  const pl2 = new THREE.PointLight(crimson, 4, 50); pl2.position.set(-6,-4,5); scene.add(pl2);
  const dl = new THREE.DirectionalLight(ice, 1.0); dl.position.set(0, 10, -10); scene.add(dl);

  // 1. "boxing glove" abstraction
  function makeGlove(color){
    const g = new THREE.Group();
    const bodyGeo = new THREE.SphereGeometry(1, 64, 64);
    const bodyMat = new THREE.MeshStandardMaterial({
        color, 
        roughness:0.3, 
        metalness:0.6,
        clearcoat: 0.8,
        clearcoatRoughness: 0.2
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.scale.set(1,1.15,0.9);
    
    const cuffGeo = new THREE.CylinderGeometry(0.55,0.7,0.9,32);
    const cuffMat = new THREE.MeshStandardMaterial({color:0x111111, roughness:0.8, metalness: 0.1});
    const cuff = new THREE.Mesh(cuffGeo, cuffMat);
    cuff.position.y = -1.05;
    g.add(body, cuff);
    return g;
  }
  
  // Position gloves far to the sides so they frame the screen and don't block the text
  const glove1 = makeGlove(crimson); 
  glove1.position.set(-6.5, 1, 1); 
  glove1.scale.setScalar(1.3); 
  scene.add(glove1);
  
  const glove2 = makeGlove(gold); 
  glove2.position.set(6.5, -0.5, 2); 
  glove2.scale.setScalar(1.4); 
  scene.add(glove2);

  // Particles (sparks) - dynamic sizing for depth
  const pCount = 500;
  const pGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(pCount*3);
  
  for(let i=0;i<pCount;i++){
    positions[i*3] = (Math.random()-0.5)*30;
    positions[i*3+1] = (Math.random()-0.5)*20;
    positions[i*3+2] = (Math.random()-0.5)*15 - 2;
  }
  
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions,3));
  const pMat = new THREE.PointsMaterial({
      color:ice, 
      size:0.08, 
      transparent:true, 
      opacity:0.8,
      blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Mouse interaction
  let mouseX=0, mouseY=0;
  let targetX=0, targetY=0;
  
  window.addEventListener('mousemove', e=>{
    mouseX = (e.clientX/window.innerWidth - 0.5);
    mouseY = (e.clientY/window.innerHeight - 0.5);
  });

  function animate(){
    requestAnimationFrame(animate);
    const t = Date.now()*0.001;
    
    // Floating animations
    glove1.position.y = 1 + Math.sin(t*0.8)*0.4;
    glove1.rotation.z = Math.sin(t*0.5)*0.2;
    glove1.rotation.x = Math.cos(t*0.6)*0.1;
    
    glove2.position.y = -0.5 + Math.cos(t*0.7)*0.4;
    glove2.rotation.z = Math.cos(t*0.5)*0.2;
    glove2.rotation.y = Math.sin(t*0.4)*0.15;
    
    particles.rotation.y += 0.001;
    particles.rotation.x = Math.sin(t*0.1)*0.05;

    // Smooth camera movement based on mouse
    targetX = mouseX * 2;
    targetY = -mouseY * 2;
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0,0,0);

    renderer.render(scene, camera);
  }
  
  // Start animation loop
  animate();

  window.addEventListener('resize', ()=>{
    camera.aspect = wrap.clientWidth/wrap.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  });
});
