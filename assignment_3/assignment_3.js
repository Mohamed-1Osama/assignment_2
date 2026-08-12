/*
Part1: Node Internals 

Q1
the mechanism that allows Node.js to perform non-blocking asynchronous operations even though 
JavaScript runs on a single main thread.

Q2
libuv is a C library used by Node.js to provide the infrastructure
 for asynchronous, non-blocking I/O.

 Q3
 Node.js uses V8 to execute JavaScript and libuv to provide the Event Loop and asynchronous I/O
  infrastructure. When an asynchronous operation is initiated Node.js delegates it to the appropriate system mechanism or libuv s thread pool.
   Meanwhile the JavaScript main thread continues executing other code. Once the operation completes its callback or Promise continuation is queued
    and the Event Loop eventually schedules it for execution on the Call Stack.

 Q4
 The difference between them > who executes, who waits, and who organizes the execution
 Call Stack > Executes the current JavaScript code
Event Queue > Stores callbacks ready for execution
Event Loop > It monitors the call stack and when it becomes empty it moves the callbacks from the queue to the stack

 Q5
 The thread pool is a collection of threads within libuv that Node.js uses to execute certain operations
  that cannot be performed directly in a non-blocking manner

Examples include:

File system operations

DNS operations

Certain cryptographic operations


Q6
Blocking code: The operation halts the call stack until it completes thereby preventing Node.js from executing other code on the same thread
Non-blocking code: Node.js initiates the operation and proceeds to execute the rest of the code once the operation finishes the result is handled via the event loop

Blocking = Wait and then continue
Non-blocking = Start > Continue > Handle result later

*/

//Part2:
// Q1 

const express = require("express");
const fs = require("fs").promises;

const app = express();

app.use(express.json());

app.post("/user", async (req, res) => {
    const { name, age, email } = req.body;

    try {
        // Read users.json
        const data = await fs.readFile("users.json", "utf8");

        const users = JSON.parse(data);

        // Check if email already exists
        if (users[email]) {
            return res.json({
                message: "Email already exists"
            });
        }

        // Add new user
        users[email] = {
            name,
            age,
            email
        };

        // Write updated data
        await fs.writeFile(
            "users.json",
            JSON.stringify(users, null, 2)
        );

        res.json({
            message: "User added successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

// Q2
app.patch("/user/:id", async (req, res) => {
    const { id } = req.params;
    const { name, age, email } = req.body;

    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        // Check if ID exists
        if (!users[id]) {
            return res.status(404).json({
                message: "User ID not found."
            });
        }

        // Update only the values sent in the request
        if (name !== undefined) {
            users[id].name = name;
        }

        if (age !== undefined) {
            users[id].age = age;
        }

        if (email !== undefined) {
            users[id].email = email;
        }

        // Save changes to JSON file
        await fs.writeFile(
            "users.json",
            JSON.stringify(users, null, 2)
        );

        res.json({
            message: "User updated successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Q3
app.delete("/user/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        // Check if user exists
        if (!users[id]) {
            return res.status(404).json({
                message: "User ID not found."
            });
        }

        // Delete user
        delete users[id];

        // Update JSON file
        await fs.writeFile(
            "users.json",
            JSON.stringify(users, null, 2)
        );

        res.json({
            message: "User deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Q4 
app.get("/user/getByName", async (req, res) => {
    const { name } = req.query;

    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        const user = Object.values(users).find(
            user => user.name === name
        );

        if (!user) {
            return res.status(404).json({
                message: "User name not found."
            });
        }

        res.json(user);

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Q5
app.get("/user", async (req, res) => {
    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Q6
app.get("/user/filter", async (req, res) => {
    const { minAge } = req.query;

    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        const filteredUsers = Object.entries(users)
            .filter(([id, user]) => user.age >= Number(minAge))
            .map(([id, user]) => ({
                id: Number(id),
                ...user
            }));

        if (filteredUsers.length === 0) {
            return res.json({
                message: "no user found"
            });
        }

        res.json(filteredUsers);

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// Q7
app.get("/user/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const data = await fs.readFile("users.json", "utf8");
        const users = JSON.parse(data);

        if (!users[id]) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.json({
            id: Number(id),
            ...users[id]
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});