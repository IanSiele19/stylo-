// Get the message paragraph element
const messageElement = document.getElementById('message');

// Function for innerHTML button
function revealInnerHTML() {
    messageElement.innerHTML = '<h2>JavaScript is Powerful!</h2>';
}

// Function for innerText button
function revealInnerText() {
    messageElement.innerText = '<h2>This is innerText</h2>';
}

// Function for textContent button
function revealTextContent() {
    messageElement.textContent = '<h2>This is textContent</h2>';
}
