let SCENE;
let sceneState = 'off';
let CAMERA;
let RENDERER;
let LOADING_MANAGER;
let IMAGE_LOADER;
let OBJ_LOADER;
let fieldView = document.querySelector('body');
let canvasContainer = document.querySelector('.canvas-container');
let width = canvasContainer.offsetWidth;
let height = canvasContainer.offsetHeight;
let posX = 0;
let posY = 0;
let angleX = 0;
let angleY = 0;
let RAYCASTER;
let mtlLoader = new THREE.MTLLoader();
let TEXTURE;
let OBJECT;





main();

function main() {
    init();
    animate();
}

function init() {
    initScene();
    initCamera();
    initRenderer();

    initLoaders();
    initRaycaster();



    loadModel();




    bla = document.documentElement;
    document.querySelector('.canvas-container').appendChild(RENDERER.domElement);

    mouseMoveEvent();

}

function mouseMoveEvent() {
    const canvasXorigin = document.documentElement.clientWidth / 2;
    const canvasYorigin = document.documentElement.clientHeight / 2;
    bla.onmousemove = function () {

        sceneState = 'active';
        posX = event.clientX;
        posY = event.clientY;
        angleY = OBJECT.rotation.y;
        let dX = 0;
        let dY = 0;
        rotateObject(canvasXorigin, canvasYorigin, dY, dX);

    };
}

function rotateObjectSensor(canvasXorigin, canvasYorigin, dY, dX) {
    dX = event.targetTouches[0].clientX - canvasXorigin;
    dY = event.targetTouches[0].clientY - canvasYorigin;
    angleY = Math.atan(dX / canvasYorigin);
    angleX = Math.atan(dY / canvasXorigin);
}

function initScene() {
    SCENE = new THREE.Scene();

    initLights();
}

function initLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 1);
    SCENE.add(ambient);
}

function initCamera() {
    CAMERA = new THREE.PerspectiveCamera(65, 1140 / 304, 1);
    CAMERA.position.z = 100;
    CAMERA.lookAt(SCENE.position);
    CAMERA.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
    CAMERA.updateProjectionMatrix();
}

function initRenderer() {
    RENDERER = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    RENDERER.setClearColor(0x000000, 0);


    RENDERER.shadowMapSort = true;
    RENDERER.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
   
}


function initLoaders() {
    LOADING_MANAGER = new THREE.LoadingManager();
    IMAGE_LOADER = new THREE.ImageLoader(LOADING_MANAGER);
    OBJ_LOADER = new THREE.OBJLoader(LOADING_MANAGER);
}

function initRaycaster() {
    RAYCASTER = new THREE.Raycaster();
}



function loadModel() {
    let material = new THREE.MeshStandardMaterial({
        color: 0x8654AFF,
        wireframe: true
    });
    let eyesMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        side: THREE.DoubleSide
    })
    OBJ_LOADER.load('./wolf-head.obj', (object) => {
        SCENE.add(object);
        OBJECT = object;
        object.scale.x = 1;
        object.scale.y = 1;
        object.scale.z = 0.9;
        object.position.y = 10;
        object.traverse(function (child) {
            switch(child.name) {
                case 'eyes':
                    child.material = eyesMaterial;
                    break;
                case 'Object002':
                    child.material = material;
                    break;
            }
        })
    })


}

function rotateObject(canvasXorigin, canvasYorigin, dY, dX) {
    dX = event.clientX - canvasXorigin;
    dY = event.clientY - canvasYorigin;
    angleY = Math.atan(dX / canvasYorigin);
    angleX = Math.atan(dY / canvasXorigin);
    OBJECT.rotation.x = angleX;
    OBJECT.rotation.y = angleY;
}

function onWindowResize() {
    CAMERA.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
    CAMERA.updateProjectionMatrix();
}

function animate() {
    requestAnimationFrame(animate);
    render();
    animateCanvas();
    drawLineMainBackground();
}




function render() {
    

    RENDERER.render(SCENE, CAMERA);




   

}
