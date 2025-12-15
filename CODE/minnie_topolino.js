let v = [];    
function salvan(){
let n = parseInt(document.getElementById('num').value);
let n1 = parseInt(document.getElementById('num1').value);

if(v.length >= n){
    document.getElementById("salvanumero").disabled = true;
        return;  
}
v.push(n1); //salva nel vettore v il numero n1
    document.getElementById('num1').value = ""; 
    
}
function somma(n1){
let s = 0;
for(let i = 0; i<v.length;i++){
    s = s + v[i];
}
document.getElementById('somma').innerHTML = "Somma:" + " " + s;
}
function media(){
    let s = 0;
    for(let i = 0; i < v.length; i++){  
        s += v[i];
    }
    let m = s / v.length;  
    document.getElementById('media').innerHTML = "Media:" + "  " + m.toFixed(2);
}
