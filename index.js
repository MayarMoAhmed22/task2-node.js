//question 1
const path = require("path");
const fs = require("fs");
const { EventEmitter } = require("events");
const events = new EventEmitter();
function dirAndpath() {
  console.log(`file : ${__filename} , dir: ${__dirname}`);
}
// dirAndpath();

// question 2

function NameFile() {
  let fileNmae = __filename;
  let name = path.basename(fileNmae);
  return name;
}
// const res = NameFile()
// console.log(res);

//question 3
function AddFile() {
  const file = {
    dir: "/folder",
    name: "app",
    ext: ".js",
  };
  const FormatFile = path.format(file);
  return FormatFile;
}
// const res = AddFile()
// console.log(res);

// question 4
function Ext() {
  let fileNmae = "/docs/readme.md";
  let Exten = path.extname(fileNmae);
  return Exten;
}
// const res = Ext();
// console.log(res);

// question 5
function ExtAndName() {
  let fileNmae = "/docs/readme.md";
  let Exten = path.extname(fileNmae);
  let name = path.basename(fileNmae);
  let res = `Name: ${name} Ext: ${Exten}`;
  return res;
}
// const res = ExtAndName();
// console.log(res);

// question 6
function Checker() {
  let p = "/home/user/file.txt";
  let re = path.isAbsolute(p);
  return re;
}
// const res = Checker();
// console.log(res);

// question 7

function Joiner(a, b, c) {
  let re = path.join(a, b, c);
  return re;
}
// const res = Joiner("src", "components", "App.js");
// console.log(res);

//question 8

function FigPath() {
  let myPath = "./index.js";
  let res = path.resolve(myPath);
  return res;
}
const res = FigPath();
console.log(res);

//question 9

function Joiner(a, b) {
  let re = path.join(a, b);
  return re;
}
// const resu = Joiner("/folder1", "folder2/file.txt");
// console.log(resu);

// question 10

function DeleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("something went wrong");
    } else {
      console.log(filePath);
    }
  });
}
// DeleteFile("D:\\assignment2-backend-course\\test.txt");

// question 11

function createdir(dir) {
  fs.mkdir(dir, (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("success");
    }
  });
}
// createdir("D:\\assignment2-backend-course\\test")

// question 12
// events.on("start", (msg) => {
//   console.log(msg);
// });

// events.emit("start", "Welcome event triggered!");

// question 13

// function login(name) {
//   console.log(`User Logged in : ${name}`);
// }
// events.on("login", login);

// events.emit("login", "ahmed");

// question 14

// const user =fs.readFileSync("node.txt" ,"utf8")
// console.log(user);

// question 15

function writeAsync(path, content) {
  fs.writeFile(path, content, "utf8", (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log("Async save");
    }
  });
}

// writeAsync("./async.txt", "Async save");

// question 16
// function checkDirectory(path) {
//   return fs.statSync(path).isDirectory();
// }
// console.log(checkDirectory("./node"));

// question 17
// const os = require("os");

// function systemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// }

// console.log(systemInfo());
