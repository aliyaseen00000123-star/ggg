```javascript
function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();
    let chat = document.getElementById("chatBox");

    if (message === "") {
        alert("Please type something!");
        return;
    }

    let user = document.createElement("p");
    user.textContent = "You: " + message;
    chat.appendChild(user);

    let msg = message.toLowerCase();
    let reply = "Sorry! Please try another question.";

    if (msg.includes("hello") || msg.includes("hi")) {
        reply = "Hello Ali! Welcome to Smart Hub.";
    } else if (msg.includes("name")) {
        reply = "My name is Ali Smart Bot!";
    } else if (msg.includes("marksheet")) {
        reply = "Go to the Marksheet section to calculate your result.";
    } else if (msg.includes("how are you")) {
        reply = "I am doing great! Thanks for asking.";
    } else if (msg.includes("bye")) {
        reply = "Goodbye! Have a great day.";
    }

    let bot = document.createElement("p");
    bot.textContent = "Bot: " + reply;
    chat.appendChild(bot);

    input.value = "";
}

function calculateMarks() {
    let name = document.getElementById("student").value.trim();
    let roll = document.getElementById("roll").value.trim();

    let subjects = ["english", "math", "computer", "science", "urdu"];

    let marks = subjects.map(id =>
        Number(document.getElementById(id).value)
    );

    if (!name || !roll || subjects.some(id =>
        document.getElementById(id).value === ""
    )) {
        alert("Please fill all fields!");
        return;
    }

    if (marks.some(mark => !Number.isFinite(mark) ||
        mark < 0 || mark > 100)) {
        alert("Enter marks between 0 and 100!");
        return;
    }

    let total = marks.reduce((a, b) => a + b, 0);
    let percentage = total / 5;

    let grade =
        percentage >= 80 ? "A+" :
        percentage >= 70 ? "A" :
        percentage >= 60 ? "B" :
        percentage >= 50 ? "C" :
        percentage >= 33 ? "D" : "F";

    let status = marks.every(mark => mark >= 33)
        ? "PASS" : "FAIL";

    document.getElementById("result").innerHTML = `
        <h2>ALI SMART HUB RESULT</h2>
        <p>Student Name: ${name}</p>
        <p>Roll Number: ${roll}</p>
        <p>Total Marks: ${total}/500</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
        <p>Grade: ${grade}</p>
        <h2>${status}</h2>
    `;
}
```