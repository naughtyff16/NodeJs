const os = require("os");

console.log("Platform:", os.platform());
console.log("Platform:", os.arch());
console.log("CPU Info:", os.cpus());
console.log("Free Memory:", Math.round(os.freemem() / 1024 ** 3, "GB"));
console.log("Total Memory:", Math.round(os.totalmem() / 1024 ** 3, "GB"));
console.log("Home Directory:", os.homedir());
console.log("Uptime:", os.uptime(), "seconds");
