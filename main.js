import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';
    velocity.add(swingDir.multiplyScalar(0.05));
  }

  // FRICTION
  velocity.multiplyScalar(0.98);

  player.position.add(velocity);

  // GROUND COLLISION
  if (player.position.y < 2) {
    player.position.y = 2;
    velocity.y = 0;
  }
}

// SUNSET TO NIGHT
let time = 0;

function updateLighting() {
  time += 0.001;

  const sunset = Math.sin(time) * 0.5 + 0.5;

  sun.color.setHSL(0.08, 1, sunset);
  ambient.intensity = 0.2 + sunset;
}

// HUD
function updateHUD() {
  document.getElementById('speed').innerText = Math.floor(
    velocity.length() * 100
  );

  document.getElementById('height').innerText = Math.floor(
    player.position.y
  );
}

// ANIMATION LOOP
function animate() {
  requestAnimationFrame(animate);

  movement();
  updateCamera();
  updateLighting();
  updateHUD();

  // RAIN ANIMATION
  const positions = rain.geometry.attributes.position.array;

  for (let i = 1; i < positions.length; i += 3) {
    positions[i] -= 5;

    if (positions[i] < 0) {
      positions[i] = 1000;
    }
  }

  rain.geometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});