import promptSync from "prompt-sync"
const prompt = promptSync()

function add(num1, num2){
    return num1 + num2;
}

function sub(num1, num2){
    return num1 - num2;
}

function molt(num1, num2){
    return num1 * num2;
}

function div(num1, num2){
    return num1 / num2;
}

function main(){
    let num1 = parseFloat(prompt("inserisci il primo numero\n"))
    let num2 = parseFloat(prompt("inserisci il secondo numero\n"))

    while(1){
        console.log("+) somma")
        console.log("-) sottrazione")
        console.log("*) moltiplicazione")
        console.log("/) divisione")

        let operazione = prompt("0) esci\n")

        switch(operazione){
            case "+":
                console.log(`${num1} ${operazione} ${num2} = ${add(num1, num2)}`)
                break
            case "-":
                console.log(`${num1} ${operazione} ${num2} = ${sub(num1, num2)}`)
                break
            case "*":
                console.log(`${num1} ${operazione} ${num2} = ${molt(num1, num2)}`)
                break
            case "/":
                console.log(`${num1} ${operazione} ${num2} = ${div(num1, num2)}`)
