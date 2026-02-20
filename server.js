const helmet = require("helmet");
app.use(helmet());
const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let users = {};

io.on("connection", (socket) => {

    socket.on("joinRoom", ({ username, room }) => {
        socket.join(room);
        users[socket.id] = { username, room };

        io.to(room).emit("message", {
            user: "System",
            text: username + " joined the room"
        });

        updateUsers(room);
    });

    socket.on("chatMessage", (msg) => {
        const user = users[socket.id];
        if (user) {
            io.to(user.room).emit("message", {
                user: user.username,
                text: msg
            });
        }
    });

    socket.on("disconnect", () => {
        const user = users[socket.id];
        if (user) {
            io.to(user.room).emit("message", {
                user: "System",
                text: user.username + " left the room"
            });
            delete users[socket.id];
            updateUsers(user.room);
        }
    });

    function updateUsers(room) {
        const roomUsers = [];
        for (let id in users) {
            if (users[id].room === room) {
                roomUsers.push(users[id].username);
            }
        }
        io.to(room).emit("roomUsers", roomUsers);
    }
});

const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});

