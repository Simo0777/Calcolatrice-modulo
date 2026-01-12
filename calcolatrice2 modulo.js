import promptSync from "prompt-sync"
const inputUtente = promptSync()

function add(primoNumero, secondoNumero){
    return primoNumero + secondoNumero;
}

function sub(primoNumero, secondoNumero){
    return primoNumero - secondoNumero;
}

function molt(primoNumero, secondoNumero){
    return primoNumero * secondoNumero;
}

function div(primoNumero, secondoNumero){
    return primoNumero / secondoNumero;
}

function main(){
    let primoNumero = parseFloat(inputUtente("inserisci il primo numero\n"))
    let secondoNumero = parseFloat(inputUtente("inserisci il secondo numero\n"))

    while(1){
        console.log("+) somma")
        console.log("-) sottrazione")
        console.log("*) moltiplicazione")
        console.log("/) divisione")

        let sceltaOperazione = inputUtente("0) esci\n")

        switch(sceltaOperazione){
            case "+":
                console.log(`${primoNumero} ${sceltaOperazione} ${secondoNumero} = ${add(primoNumero, secondoNumero)}`)
                break
            case "-":
                console.log(`${primoNumero} ${sceltaOperazione} ${secondoNumero} = ${sub(primoNumero, secondoNumero)}`)
                break
            case "*":
                console.log(`${primoNumero} ${sceltaOperazione} ${secondoNumero} = ${molt(primoNumero, secondoNumero)}`)
                break
            case "/":
                console.log(`${primoNumero} ${sceltaOperazione} ${secondoNumero} = ${div(primoNumero, secondoNumero)}`)
                break
        }

        if (sceltaOperazione == 0)
            break
    }
}

main();
