let rows = 6;
for (let i = 1; i <= rows; i++) {
    let num = i % 2;  
    let line = "";
    for (let j = 1; j <= i; j++) {
 line += num + " ";
 num = num === 0 ? 1 : 0;    
 }  console.log(line);
}