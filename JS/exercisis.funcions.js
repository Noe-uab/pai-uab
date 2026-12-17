function declaracio(num) {
 let answer;
    if (num%2==0 ){
        let answer = "El número és parell"
    } else {
         answer = "El número es senar"
    }
    return answer
}
num = prompt("Introdueix un número")
resposta= declaracio(num)
alert(resposta)