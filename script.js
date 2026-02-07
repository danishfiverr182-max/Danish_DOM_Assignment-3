// Task 1: Get an Attribute Value
console.log("=== TASK 1: Get Attribute Value ===");

const myImage = document.getElementById('myImage');

const imageSrc = myImage.getAttribute('src');

console.log("Image src attribute:", imageSrc);
console.log("");


// Task 2: Change Image Source
console.log("=== TASK 2: Change Image Source ===");

const changeableImage = document.getElementById('changeableImage');
const changeImageBtn = document.getElementById('changeImageBtn');

changeImageBtn.addEventListener('click', function() {
    changeableImage.setAttribute('src', 'https://wallpapercave.com/wp/wp1862047.jpg');
    console.log("Image source changed to:", changeableImage.getAttribute('src'));
});


// Task 3: Set Attribute to Input Field
console.log("=== TASK 3: Set Attribute to Input ===");

const nameInput = document.getElementById('nameInput');

nameInput.setAttribute('placeholder', 'Enter your name');
console.log("Placeholder added:", nameInput.getAttribute('placeholder'));
console.log("");


// Task 4: Remove an Attribute
console.log("=== TASK 4: Remove an Attribute ===");

const disabledInput = document.getElementById('disabledInput');
const enableBtn = document.getElementById('enableBtn');

enableBtn.addEventListener('click', function() {
    disabledInput.removeAttribute('disabled');
    console.log("Disabled attribute removed!");
    console.log("Input is now enabled");
});


// Task 5: Check if Attribute Exists
console.log("=== TASK 5: Check if Attribute Exists ===");

const myParagraph = document.getElementById('myParagraph');

const hasClass = myParagraph.hasAttribute('class');

console.log("Does paragraph have 'class' attribute?", hasClass);

const hasId = myParagraph.hasAttribute('id');
console.log("Does paragraph have 'id' attribute?", hasId);
console.log("");


// Task 6: Change Link Destination
console.log("=== TASK 6: Change Link Destination ===");

const myLink = document.getElementById('myLink');
const changeLinkBtn = document.getElementById('changeLinkBtn');

changeLinkBtn.addEventListener('click', function() {
    myLink.setAttribute('href', 'https://www.youtube.com');
    
    myLink.textContent = 'Visit YouTube';
    
    console.log("Link href changed to:", myLink.getAttribute('href'));
});


// Summary of Methods Used
console.log("=== SUMMARY ===");
console.log("Methods practiced:");
console.log("1. getAttribute() - Get attribute value");
console.log("2. setAttribute() - Set/change attribute value");
console.log("3. removeAttribute() - Remove an attribute");
console.log("4. hasAttribute() - Check if attribute exists");
console.log("");
console.log("✓ All tasks completed! Open the HTML file and interact with the buttons.");