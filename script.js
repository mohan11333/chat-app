const socket = io();

const username = localStorage.getItem("username");
const room = localStorage.getItem("room");

document.getElementById("roomName").textContent = "Room: " + room;

socket.emit("joinRoom", { username, room });

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const userList = document.getElementById("userList");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value) {
        socket.emit("chatMessage", sanitize(input.value));

        input.value = "";
    }
});

function sanitize(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

    messages.appendChild(li);
    messages.scrollTop = messages.scrollHeight;
});

socket.on("roomUsers", (users) => {
    userList.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = user;
        userList.appendChild(li);
    });
});
