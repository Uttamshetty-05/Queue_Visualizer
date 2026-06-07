// let queue = [];

// function renderQueue() {
//     const queueDiv = document.getElementById("queue");
//     queueDiv.innerHTML = "";

//     queue.forEach(item => {
//         const box = document.createElement("div");
//         box.className = "box";
//         box.textContent = item;
//         queueDiv.appendChild(box);
//     });
// }

// function enqueue() {
//     const input = document.getElementById("valueInput");
//     const value = input.value.trim();

//     if (value === "") {
//         showMessage("Enter a value!");
//         return;
//     }

//     queue.push(value);
//     renderQueue();

//     showMessage(value + " added to queue");
//     input.value = "";
// }

// function dequeue() {
//     if (queue.length === 0) {
//         showMessage("Queue is empty!");
//         return;
//     }

//     const removed = queue.shift();
//     renderQueue();

//     showMessage("Removed: " + removed);
// }

// function peek() {
//     if (queue.length === 0) {
//         showMessage("Queue is empty!");
//         return;
//     }

//     showMessage("Front Element: " + queue[0]);
// }

// function clearQueue() {
//     queue = [];
//     renderQueue();
//     showMessage("Queue cleared");
// }

// function showMessage(msg) {
//     document.getElementById("message").innerText = msg;
// }