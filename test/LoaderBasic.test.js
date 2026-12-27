// Basic GLTF Loader Test for Beacon Engine 145
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { LoadingManager } from 'three/src/loaders/LoadingManager.js';

describe('Basic GLTF Loader', () => {
  let loadingManager;
  let gltfLoader;

  beforeEach(() => {
    loadingManager = new LoadingManager();
    gltfLoader = new GLTFLoader(loadingManager);
  });

  test('GLTFLoader can be instantiated', () => {
    expect(gltfLoader).toBeDefined();
    expect(gltfLoader).toBeInstanceOf(GLTFLoader);
  });

  test('Loading manager is created', () => {
    expect(loadingManager).toBeDefined();
  });

  test('GLTF loader handles url parameter', () => {
    // Test that loader accepts a URL
    const testUrl = 'test/models/sample.gltf';
    expect(() => gltfLoader.load(testUrl, () => {}, () => {}, () => {})).not.toThrow();
  });
});
