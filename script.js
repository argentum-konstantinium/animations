document.addEventListener('DOMContentLoaded', function () {
    miniMapInit();
    controlsNavInit();
    popupInit();
    mouseControlInit();

});
let cubeState = {
    coubeMenu: document.querySelector('.coube-menu'),
    rotateCounterX: 0,
    rotateCounterY: 0,
    mouseRotateY: function (dCordX) {
        cubeState.rotateCounterX = mouseRotateCubeY(cubeState.coubeMenu, cubeState.rotateCounterX, dCordX);
        if (cubeState.rotateCounterX < 0) {
            miniMapBtnState(4 + cubeState.rotateCounterX + 1);

        } else {
            miniMapBtnState(cubeState.rotateCounterX + 1);

        };
        if (cubeState.rotateCounterX == 2) {
            cubeState.rotateCounterY = 2;
        } else if (cubeState.rotateCounterX == -2) {
            cubeState.rotateCounterY = -2;
        } else {
            cubeState.rotateCounterY = 0;
        };
    },
    mouseRotateX: function (dCordY) {
        cubeState.rotateCounterY = mouseRotateCubeX(cubeState.coubeMenu, cubeState.rotateCounterY, dCordY);
        switch (cubeState.rotateCounterY) {
            case 0:
                miniMapBtnState(1);
                break;
            case 1:
                miniMapBtnState(6);
                break;

            case -1:
                miniMapBtnState(5);
                break;
            case -3:
                miniMapBtnState(6);
                break;
            case 3:
                miniMapBtnState(5);
                break;
            default:
                miniMapBtnState(3);
                break;
        };
        if (cubeState.rotateCounterY == 2) {
            cubeState.rotateCounterX = 2;
        } else if (cubeState.rotateCounterY == -2) {
            cubeState.rotateCounterX = -2;
        } else {
            cubeState.rotateCounterX = 0;
        };

    }
};
function mouseControlInit() {
    let startCordX = 0;
    let startCordY = 0;
    let finishCordX = 0;
    let finishCordY = 0;

    controlArea = select('main');
    controlArea.on('mousedown', function () {
        startCordX = event.clientX;
        startCordY = event.clientY;
    });
    controlArea.on('mouseup', function () {
        finishCordX = event.clientX;
        finishCordY = event.clientY;
        dCordX = finishCordX - startCordX;
        dCordY = finishCordY - startCordY;
        if (dCordX >= 250 || dCordX <= -250) {
            cubeState.mouseRotateY(dCordX);
        } else if (dCordY >= 250 || dCordY <= -250) {
            cubeState.mouseRotateX(dCordY);
        };

    });
};
function mouseRotateCubeY(coubeMenu, rotateCounterX, dCordX) {

    let rotateDeg = 0;
    if (dCordX > 0) {

        if (rotateCounterX == 3) {
            rotateCounterX = -1;
            rotateDeg = rotateCounterX * 90;
            setTimeout(() => {
                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg); transition: unset;';
                rotateCounterX += 1;
            }, 50);
            setTimeout(() => {
                rotateDeg = rotateCounterX * 90
                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg)';
            }, 100);
            cubeState.rotateCounterX = 2;
            return rotateCounterX + 1;
        } else {
            rotateDeg = (rotateCounterX + 1) * 90;
            coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg)';
            rotateCounterX += 1;

            return rotateCounterX;
        };

    } else {

        if (rotateCounterX == -3) {
            rotateCounterX = 1;

            rotateDeg = rotateCounterX * 90;
            setTimeout(() => {
                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg); transition: unset;';
                rotateCounterX -= 1;

            }, 50);
            setTimeout(() => {
                rotateDeg = rotateCounterX * 90;
                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg)';
            }, 100);

            return rotateCounterX - 1;
        } else {
            rotateDeg = (rotateCounterX - 1) * 90;
            coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg)';
            rotateCounterX -= 1;

            return rotateCounterX;
        };

    }
};
function mouseRotateCubeX(coubeMenu, rotateCounterY, dCordY) {
    let rotateDeg = 0;
    if (dCordY < 0) {

        if (rotateCounterY == 3) {
            rotateCounterY = -1;
            rotateDeg = rotateCounterY * 90;
            setTimeout(() => {
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg); transition: unset;';
                rotateCounterY += 1;
            }, 50);
            setTimeout(() => {
                rotateDeg = rotateCounterY * 90
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg)';
            }, 100);
            cubeState.rotateCounterX = 2;
            return rotateCounterY + 1;
        } else {
            rotateDeg = (rotateCounterY + 1) * 90;
            if (rotateCounterY + 1 == 2 || rotateCounterY + 1 == -2) {

                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg)';
            } else {
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg)';
            };
            rotateCounterY += 1;
            cubeState.rotateCounterX = 0;
            return rotateCounterY;
        };

    } else {

        if (rotateCounterY == -3) {
            rotateCounterY = 1;
            rotateDeg = rotateCounterY * 90;
            setTimeout(() => {
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg); transition: unset;';
                rotateCounterY -= 1;

            }, 50);
            setTimeout(() => {
                rotateDeg = rotateCounterY * 90;
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg)';
            }, 100);

            return rotateCounterY - 1;
        } else {
            rotateDeg = (rotateCounterY - 1) * 90;
            if (rotateCounterY - 1 == -2 || rotateCounterY - 1 == 2) {

                coubeMenu.style = 'transform: translateZ(-320px) rotateY(' + rotateDeg + 'deg);';
            } else {
                coubeMenu.style = 'transform: translateZ(-320px) rotateX(' + rotateDeg + 'deg)';
            };
            rotateCounterY -= 1;

            return rotateCounterY;
        };

    };
};
function miniMapInit() {
    let miniMapState = 'on';

    let rollBtn = select('.roll-up-btn');
    let fullScreenBtn = select('.full-screen-btn');
    let closeBtn = select('.close-btn');
    let miniMap = select('.mini-map');
    let controlsBtn = select('.mini-map-button');

    rollBtn.on('click', function () {
        if (miniMapState == 'on') {
            miniMapState = rollDown(miniMapState, miniMap);

        } else {
            miniMapState = rollUp(miniMapState, miniMap);
        };
    });

    fullScreenBtn.on('click', function () {
        if (miniMapState == 'off') {
            miniMapState = rollUp(miniMapState, miniMap);
        };
    });

    closeBtn.on('click', function (params) {
        if (miniMapState == 'on') {
            miniMapState = rollDown(miniMapState, miniMap);
        };
    });

    controlsBtn.on('click', function () {
        let side = +(this.getAttribute('data-target'));
        controlsBtn.removeClass('active-side');
        this.classList.add('active-side');
        rotateCube(side);
    });
};
function rollDown(miniMapState, miniMap) {
    miniMapState = 'off';
    miniMap.CSS('height: 25px');
    return miniMapState;
};
function rollUp(miniMapState, miniMap) {
    miniMapState = 'on';
    miniMap.CSS('height: auto');
    return miniMapState;
};

function controlsNavInit() {
    let navBtns = select('.menu-btn');

    navBtns.on('click', function () {
        let side = +(this.getAttribute('data-target'));

        miniMapBtnState(side);
        rotateCube(side);

    });
};
function miniMapBtnState(side) {
    document.querySelector('.mini-map-button.active-side').classList.remove('active-side');
    document.querySelector('.mini-map-button[data-target="' + side + '"]').classList.add('active-side');
};
function popupInit() {
    let popup = select('.popup');
    let popupBtns = select('.popup-btn-activate');
    let popupCloseBtn = select('.popup-close-btn');

    popupBtns.on('click', function () {
        popup.toggleClass('active-popup');
    });

    popupCloseBtn.on('click', function () {
        popup.removeClass('active-popup');
    });
};

function select(elem) {
    let elements = document.querySelectorAll(elem);
    return new methods(elements);
};

class methods {
    constructor(elements) {
        this.elements = elements;

        this.on = function (eventname, f) {
            for (let i of elements) {
                i.addEventListener(eventname, f);
            };

        };

        this.addClass = function (name) {
            for (let i of elements) {
                i.classList.add(name);

            };
        };

        this.removeClass = function (name) {
            for (let i of elements) {
                i.classList.remove(name);

            };
        };

        this.toggleClass = function (name) {
            for (let i of elements) {
                i.classList.toggle(name);

            };
        };

        this.CSS = function (style) {
            for (let i of elements) {
                i.style = style;
            };
        };
    };
};




function rotateCube(side) {
    let sideToRotate = side;
    let cubeMenu = cubeState.coubeMenu;
    let state = cubeMenu.style.transform;

    switch (sideToRotate) {
        case 1:
            cubeState.rotateCounterX = 0;
            cubeState.rotateCounterY = 0;
            cubeMenu.style = 'transform: translateZ(-320px) rotateY(0deg)';
            break;
        case 2:
            cubeState.rotateCounterX = 1;
            cubeState.rotateCounterY = 0;
            if (state == 'translateZ(-320px) rotateY(-180deg)') {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(180deg); transition: unset';
                setTimeout(() => {
                    cubeMenu.style = 'transform: translateZ(-320px) rotateY(90deg)';
                }, 50);
                break;
            } else {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(90deg)';
                break;
            };
        case 3:

            if (state == 'translateZ(-320px) rotateY(-90deg)' || state == 'translateZ(-320px) rotateY(-270deg)') {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(-180deg)';
                cubeState.rotateCounterX = -2;
                cubeState.rotateCounterY = -2;
                break;
            } else {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(180deg)';
                cubeState.rotateCounterX = 2;
                cubeState.rotateCounterY = -2;
                break;
            };
        case 4:
            cubeState.rotateCounterX = -1;
            cubeState.rotateCounterY = 0;
            if (state == 'translateZ(-320px) rotateY(180deg)') {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(-180deg); transition: unset';
                setTimeout(() => {
                    cubeMenu.style = 'transform: translateZ(-320px) rotateY(-90deg)';
                }, 50);
                break;
            } else {
                cubeMenu.style = 'transform: translateZ(-320px) rotateY(-90deg)';
                break;
            };
        case 5:
            cubeMenu.style = 'transform: translateZ(-320px) rotateX(-90deg)';
            cubeState.rotateCounterY = -1;
            break;
        case 6:
            cubeMenu.style = 'transform: translateZ(-320px) rotateX(90deg)';
            cubeState.rotateCounterY = 1;
            break;
    }
};


let canvas = document.querySelector('.contact-background');
let ctx = canvas.getContext('2d');

let contactFormSide = document.querySelector('.contact-form');
let kal = window.innerWidth / 2 - 320;
let kal2 = window.innerHeight / 2 - 320;
let x = 320;
let y = 320;
ctx.strokeStyle = '#5e5ef1';
ctx.lineWidth = '1';

contactFormSide.addEventListener('mousemove', function (event) {

    x = event.clientX - kal;
    y = event.clientY - kal2;

});

function animateCanvas() {
    let cordStep = 0;

    drawLine();
    cordStep = 0;
    for (let i = 0; i <= 640; i += 64) {

        let cordY = i;
        let randomStepX = 0;
        let randomStepY = 0 + cordY;
        let deviationX = x / 30;
        let deviationY = y / 30;
        let stepX = x / 20;
        let stepY = y / 20;

        ctx.beginPath()
        ctx.moveTo(0, i);
        for (let i = 0; i < 20; i += 1) {
            randomFirstInt = getRandomInt(randomStepX, randomStepX + deviationX);
            randomSecondInt = getRandomInt(randomStepY, randomStepY + deviationY);
            randomStepX += stepX;
            randomStepY += stepY - cordStep;
            ctx.lineTo(randomFirstInt, randomSecondInt);
        };
        ctx.lineTo(x, y);
        ctx.stroke();

        randomStepX = 0;
        randomStepY = 0 + cordY;
        deviationX = (640 - x) / 30;
        stepX = (640 - x) / 20;
        ctx.beginPath()
        ctx.moveTo(640, i);
        for (let i = 0; i < 20; i += 1) {
            randomFirstInt = getRandomInt(randomStepX, randomStepX + deviationX);
            randomSecondInt = getRandomInt(randomStepY, randomStepY + deviationY);
            randomStepX += stepX;
            randomStepY += stepY - cordStep;
            ctx.lineTo(640 - randomFirstInt, randomSecondInt);
        };
        ctx.lineTo(x, y);
        ctx.stroke();

        randomStepX = 0 + cordY;
        randomStepY = 0;
        deviationX = x / 30;
        stepX = x / 20;
        ctx.beginPath()
        ctx.moveTo(i, 0);
        for (let i = 0; i < 20; i += 1) {
            randomFirstInt = getRandomInt(randomStepX, randomStepX + deviationX);
            randomSecondInt = getRandomInt(randomStepY, randomStepY + deviationY);
            randomStepX += stepX - cordStep;
            randomStepY += stepY;
            ctx.lineTo(randomFirstInt, randomSecondInt);
        };
        ctx.lineTo(x, y);
        ctx.stroke();


        randomStepX = 0 + cordY;
        randomStepY = 0;
        deviationY = (640 - y) / 30;
        stepY = (640 - y) / 20;
        ctx.beginPath()
        ctx.moveTo(i, 640);
        for (let i = 0; i < 20; i += 1) {
            randomFirstInt = getRandomInt(randomStepX, randomStepX + deviationX);
            randomSecondInt = getRandomInt(randomStepY, randomStepY + deviationY);
            randomStepX += stepX - cordStep;
            randomStepY += stepY;
            ctx.lineTo(randomFirstInt, 640 - randomSecondInt);
        };
        ctx.lineTo(x, y);
        ctx.stroke();
        cordStep += 3.2;
    };
};
function getRandomInt(min, max) {
    return Math.random() * (max - min) + min;
};
function drawLine() {

    ctx.clearRect(0, 0, 640, 640);

};





let mainCanvas = document.querySelector('#canvas-background');
let mainCtx = mainCanvas.getContext('2d');

mainCanvas.width = mainCanvas.offsetWidth;
mainCanvas.height = mainCanvas.offsetHeight;





window.addEventListener('resize', () => {
    mainCanvas.width =  mainCanvas.offsetWidth;
    mainCanvas.height = mainCanvas.offsetHeight;
});



let dY = 0;
function drawLineMainBackground() {
    let y = 0;
    let endY = 375;

    mainCtx.strokeStyle = '#5e5ef1';
    mainCtx.lineWidth = '1';
    mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
    for (let i = 0; i <= 1920; i += 1920 / 20) {
        mainCtx.beginPath();

        mainCtx.moveTo(i, y);
        mainCtx.lineTo(i, endY);
        mainCtx.stroke();
    };
    for (let i = y; i <= 375; i += 375 / 10) {
        mainCtx.beginPath();
        mainCtx.moveTo(0, i + dY);
        mainCtx.lineTo(mainCanvas.width, i + dY);
        mainCtx.stroke();
    };
    if (dY >= 36) {
        dY = 0;
    } else {
        dY += 0.8;
    };


};


