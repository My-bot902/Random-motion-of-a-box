// Div element ko select karna
const box = document.getElementById("motionBox");

// Random number generate karne ka helper function
// Yeh function halke se negative aur positive numbers dono de sakta hai
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Har 1500ms (1.5 second) baad chalne wala timer
setInterval(() => {
    
    // 1. Position Tabdeel (Movements)
    let tx = getRandomNumber(-100, 100); // translateX: -100px se 100px tak
    let ty = getRandomNumber(-100, 100); // translateY: -100px se 100px tak
    
    // 2. Rotations (3D aur 2D Angles)
    let rx = getRandomNumber(-45, 45);   // rotateX: -45deg se 45deg tak
    let ry = getRandomNumber(-45, 45);   // rotateY: -45deg se 45deg tak
    let rz = getRandomNumber(-180, 180); // rotateZ: Poora wheel rotation
    
    // 3. Skewness (Stretch/Tircha)
    let sx = getRandomNumber(-15, 15);   // skewX: -15deg se 15deg tak
    let sy = getRandomNumber(-15, 15);   // skewY: -15deg se 15deg tak

    // Saari properties ko aik hi transform string mein merge kar ke apply karna
    box.style.transform = `
        translateX(${tx}px) 
        translateY(${ty}px) 
        rotateX(${rx}deg) 
        rotateY(${ry}deg) 
        rotateZ(${rz}deg) 
        skewX(${sx}deg) 
        skewY(${sy}deg)
    `;

    // Bonus: Motion ke sath random neon colors bhi change hote rahenge
    let randomHue = getRandomNumber(0, 360);
    box.style.borderColor = `hsl(${randomHue}, 100%, 50%)`;
    box.style.boxShadow = `0 0 30px hsl(${randomHue}, 100%, 50%)`;

}, 1500);
