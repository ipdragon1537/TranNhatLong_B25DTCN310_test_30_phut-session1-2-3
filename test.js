let n = parseInt(prompt("Nhập n:"))
if(n%2===0){
    console.log(`Số ${n} là số chẵn`);
}else {
    console.log(`Số ${n} là số lẻ`);
}
if (n > 0){
    for(let i = 1;i<=n;i++){
        console.log(`Các số từ 1 đến ${n} là :${n[i]}`); 
    }
} else if(n<=0){
    console.log(`Giá trị ${n} không hợp lệ để tạo dãy số:`);
}