import fs from 'fs';
import { yarg } from './config/plugins/args.plugin';

console.log(yarg)

let outputMessage = "";
const base = yarg.b;
const welcomeMessage = `
____________________________________________
            TABLA DEL: ${base}
--------------------------------------------\n
`;

for(let i = 1; i <= yarg.l; i++){
    outputMessage += `${base} x ${i} = ${base * i}\n`
}

if(!yarg.s){
    outputMessage = "File Created!";
}else{
    outputMessage = welcomeMessage + outputMessage;
}
console.log(outputMessage)

fs.writeFileSync(`outputs/tabla-${base}.txt`, outputMessage);