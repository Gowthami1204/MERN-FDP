/*
arr = [10,20,30]

console.log("-----for loop------");
for(i=0;i<3;i++){
console.log(arr[i]);
}
console.log("-----for of loop------");
for(a of arr){
    console.log(a)
}
console.log("-----for in loop------");
for(a in arr){
    console.log(a ,":",arr[a]);

}*/
vcet ={
    'it' :160,
    'cse' :120
    
}
console.log("-----for of loop for all entries----");
for(i of Object.entries(vcet)){
    console.log(i);
}
console.log("-----for of loop for all values----");
for(i of Object.values(vcet)){
    console.log(i);
}
console.log("-----for of loop for all keys----");
for(i of Object.keys(vcet)){
    console.log(i);
}
console.log("-----for in loop ----");
for(i in vcet){
console.log(i);
}
console.log("-----for in loop to print all values ----");
for(i in vcet){
console.log(vcet[i]);
}

console.log("-----for in loop to print all entries ----");
for(i in vcet){
console.log(i,vcet[i]);
}