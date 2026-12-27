// Basic GLTF Loader for Beacon Engine 145
// References: three.js GLTFLoader, issue #5524 (Loaders)

// Import three.js modules
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { LoadingManager } from 'three/src/loaders/LoadingManager.js';

// Loading manager for tracking asset loading
const loadingManager = new LoadingManager();

// GLTF loader instance
const gltfLoader = new GLTFLoader(loadingManager);

/**
 * Load a GLTF model from the specified URL
 * @param {string} url - Path to GLTF file
 * @param {function} onLoad - Callback called when model is loaded
 * @param {function} onProgress - Callback called during loading progress
 * @param {function} onError - Callback called on loading error
 * @returns {Promise<Object>} - GLTF data object
 */
async function loadGLTF(url, onLoad, onProgress, onError) {
  try {
    const gltf = await new Promise((resolve, reject) => {
      gltfLoader.load(
        url,
        // onLoad handler
        (gltf) => {
          resolve(gltf);
          if (onLoad) onLoad(gltf);
        },
        // onProgress handler
        (xhr) => {
          if (onProgress) onProgress(xr);
        },
        // onError handler
        (error) => {
          reject(error);
          if (onError) onError(error);
        }
      );
    });
    return gltf;
  } catch (error) {
    console.error('Failed to load GLTF:', error);
    throw error;
  }
}

/**
 * Create a scene with a loaded GLTF model
 * @param {string} gltfUrl - Path to GLTF file
 * @param {HTMLElement} canvasElement - Canvas element to render on
 * @returns {Promise<Object>} - Scene, camera, renderer, and GLTF data
 */
async function createSceneWithGLTF(gltfUrl, canvasElement) {
  const scene = new THREE.Scene();
  
  // Camera
  const camera = new THREE.PerspectiveCamera(
    50,
    canvasElement.clientWidth / canvasElement.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 1, 2);
  
  // Renderer
  const renderer = new THREE.WebGLRenderer({ canvas: canvasElement, antialias: true });
  renderer.setSize(canvasElement.clientWidth, canvasElement.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  
  // Load the GLTF model
  const gltf = await loadGLTF(gltfUrl, (gltf) => {
    const model = gltf.scene;
    scene.add(model);
    
    // Basic ambient light
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    // Directional light
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);
  }, undefined, (error) => {
    console.error('GLTF loading error:', error);
  });
  
  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    // Rotate the model slowly
    if (gltf && gltf.scene) {
      gltf.scene.rotation.y += 0.005;
    }
    renderer.render(scene, camera);
  }
  
  animate();
  
  // Handle resize
  window.addEventListener('resize', () => {
    const width = canvasElement.clientWidth;
    const height = canvasElement.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
  
  return { scene, camera, renderer, gltf };
}

export { loadGLTF, createSceneWithGLTF };
