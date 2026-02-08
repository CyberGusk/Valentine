
import * as THREE from 'https://cdn.skypack.dev/three@0.136.0';

class ValentineCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.isConfirmed = false;

    const wrapper = document.createElement('div');
    wrapper.style.position = 'relative';

    const canvas = document.createElement('canvas');
    wrapper.appendChild(canvas);

    const message = document.createElement('p');
    message.textContent = this.getAttribute('message') || 'Happy Valentine\'s Day!';
    message.style.textAlign = 'center';
    message.style.fontSize = '1.5rem';
    message.style.marginTop = '1rem';
    wrapper.appendChild(message);

    const button = document.createElement('button');
    button.textContent = 'Yes!';
    button.style.all = 'unset';
    button.style.backgroundColor = 'oklch(70% 0.25 15)';
    button.style.color = 'white';
    button.style.padding = '0.5rem 1rem';
    button.style.borderRadius = '0.5rem';
    button.style.cursor = 'pointer';
    button.style.marginTop = '1rem';
    wrapper.appendChild(button);

    button.addEventListener('click', () => {
        this.isConfirmed = true;
        message.textContent = 'I knew you would say yes! ';
        button.style.display = 'none';
    });
    
    this.shadowRoot.append(wrapper);
    
    this.init3D(canvas);
  }

  init3D(canvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });

    const heartShape = new THREE.Shape();
    heartShape.moveTo(0.25, 0.25);
    heartShape.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
    heartShape.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
    heartShape.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
    heartShape.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
    heartShape.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
    heartShape.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);

    const extrudeSettings = {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 2,
      bevelSize: 0.1,
      bevelThickness: 0.1
    };

    const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    const material = new THREE.MeshStandardMaterial({ color: 'oklch(70% 0.25 15)', metalness: 0.5, roughness: 0.5 });
    const heart = new THREE.Mesh(geometry, material);
    heart.scale.set(3,3,3);
    heart.position.set(-1.2, -1.2, 0);
    scene.add(heart);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 0, 5);
    scene.add(light);

    const pointLight = new THREE.PointLight(0xffffff, 1, 100 );
    pointLight.position.set( 0, 0, 2 );
    scene.add( pointLight );
    
    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;
      let scale;
      if(this.isConfirmed) {
        scale = 1 + 0.2 * Math.abs(Math.sin(time * 10));
      } else {
        scale = 1 + 0.1 * Math.sin(time * 5);
      }
      heart.scale.set(3*scale, 3*scale, 3*scale);
      
      pointLight.position.x = Math.sin( time * 0.7 ) * 3;
      pointLight.position.y = Math.cos( time * 0.5 ) * 4;
      pointLight.position.z = Math.cos( time * 0.3 ) * 3;

      renderer.render(scene, camera);
    };

    const resize = () => {
        const size = this.shadowRoot.querySelector('div').getBoundingClientRect();
        renderer.setSize(size.width, size.width);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', resize);
    
    animate();
    resize();
  }
}

customElements.define('valentine-card', ValentineCard);
