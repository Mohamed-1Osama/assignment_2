// Q1 
function showPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

showPath();

// Q2
const path = require("path");

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));

// Q3
const path1 = require("path");

function buildPath(obj) {
    return path1.join(obj.dir, obj.name + obj.ext);
}

const file = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};

console.log(buildPath(file));

// Q4
const path2 = require("path");

function getFileExtension(filePath) {
    return path2.extname(filePath);
}

console.log(getFileExtension("/docs/readme.md"));

// Q5 
const path3 = require("path");

function parseFile(filePath) {
    const parsed = path3.parse(filePath);

    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}

console.log(parseFile("/home/app/main.js"));

// Q6
const path4 = require("path");

function isAbsolutePath(filePath) {
    return path4.isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt"));

// Q7
const path5 = require("path");

function joinSegments(...segments) {
    return path5.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));

// Q8
const path6 = require("path");

function resolvePath(relativePath) {
    return path6.resolve(relativePath);
}

console.log(resolvePath("./index.js"));

// Q9
const path7 = require("path");

function joinTwoPaths(path1, path2) {
    return path7.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// Q10
const fs = require("fs");

function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error:", err.message);
            return;
        }

        console.log(`${filePath} is deleted.`);
    });
}

deleteFile("/path/to/file.txt");

// Q11
const fs2 = require("fs");

function createFolder(folderName) {
    if (!fs2.existsSync(folderName)) {
        fs2.mkdirSync(folderName);
        console.log("Success");
    } else {
        console.log("Folder already exists.");
    }
}

createFolder("MyFolder");

// Q12 
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");

// Q13 
const EventEmitter2 = require("events");

const emitter2 = new EventEmitter2();

emitter2.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

emitter2.emit("login", "Mohamed");

// Q14
const fs99 = require("fs");

function readFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, "utf8");
        console.log(`The file content => "${content}"`);
    } catch (err) {
        console.log("Error:", err.message);
    }
}

readFile("./notes.txt");

// Q15
const fs999 = require("fs");

function writeFileAsync(filePath, content) {
    fs999.writeFile(filePath, content, (err) => {
        if (err) {
            console.log("Error:", err.message);
            return;
        }

        console.log("File written successfully.");
    });
}

writeFileAsync("./async.txt", "Async save");

// Q16
const fs9999 = require("fs");

function checkDirectory(dirPath) {
    if (fs9999.existsSync(dirPath)) {
        return fs9999.statSync(dirPath).isDirectory();
    }
    return false;
}

console.log(checkDirectory("./MyFolder"));

// Q17
const os = require("os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());


