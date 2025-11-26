import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Color3, AbstractMesh } from '@babylonjs/core';
import '@babylonjs/loaders/glTF';
import { SceneLoader } from '@babylonjs/core';

// Get the canvas element
const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement;
if (!canvas) {
  throw new Error('Canvas element not found');
}

// Create Babylon.js engine
const engine = new Engine(canvas, true);

// Create scene
const scene = new Scene(engine);

// Create camera
const camera = new ArcRotateCamera(
  'camera',
  -Math.PI / 2,
  Math.PI / 2.5,
  15,
  Vector3.Zero(),
  scene
);
camera.attachControl(canvas, true);
camera.lowerRadiusLimit = 5;
camera.upperRadiusLimit = 50;

// Create light
const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
light.intensity = 0.7;


// Create a sphere
// const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 2 }, scene);
// const sphereMaterial = new StandardMaterial('sphereMaterial', scene);
// sphereMaterial.diffuseColor = new Color3(0.4, 0.6, 1);
// sphere.material = sphereMaterial;

// Create a ground plane
const ground = MeshBuilder.CreateGround('ground', { width: 20, height: 20 }, scene);
const groundMaterial = new StandardMaterial('groundMaterial', scene);
groundMaterial.diffuseColor = new Color3(0.3, 0.3, 0.3);
ground.material = groundMaterial;

// Load Nissan GTR model
SceneLoader.ImportMesh('', './', 'nissan_gtr.glb', scene, (meshes: AbstractMesh[]) => {
  // Center the model
  if (meshes.length > 0 && meshes[0]) {
    const rootMesh = meshes[0];
    const boundingInfo = rootMesh.getBoundingInfo();
    const center = boundingInfo.boundingBox.centerWorld;
    
    // Move model to center
    meshes.forEach((mesh: AbstractMesh) => {
      mesh.position.subtractInPlace(center);
    });
    
    // Adjust camera to focus on the car
    camera.setTarget(Vector3.Zero());
    camera.radius = boundingInfo.boundingBox.extendSizeWorld.length() * 3;
  }
});

// Render loop
engine.runRenderLoop(() => {
  scene.render();
});

// Handle window resize
window.addEventListener('resize', () => {
  engine.resize();
});

