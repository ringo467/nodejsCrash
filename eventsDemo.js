import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

function greetHandler (name) {
    console.log(`Hello, ${name}!`);
}

function goodbyeHandler (name) {
    console.log(`Goodbye, ${name}!`);
}

myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodbyeHandler);

myEmitter.emit('greet', 'Alice');
myEmitter.emit('goodbye', 'Bob');

myEmitter.on('error', (err) => {
    console.log(`Error occurred: ${err.message}`);
});