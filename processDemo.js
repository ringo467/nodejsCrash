console.log(process.argv);

console.log(process.env.LOGNAME);

console.log(process.pid)    ;

console.log(process.cwd());

console.log(process.title);

console.log(process.memoryUsage());

console.log(process.uptime());

process.exitCode = 1;
console.log(process.exitCode);