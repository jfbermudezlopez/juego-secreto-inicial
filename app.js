    // variables se inicializan al inicio
let rango = 100;
let numeroSecreto = Math.floor(Math.random()*rango)+1;
let numeroUsuario = 0;
let numeroIntentos = 15;
let intento = 1;


console.log(numeroSecreto);
//let palabraVeces = 'vez';
while (numeroUsuario != numeroSecreto){
    //rango = prompt(`indique el rango numero que desea adivinar`)
    numeroUsuario = prompt(`Me indicas un número entre 1 y ${rango} por favor:`);
    console.log(numeroUsuario);

    if (numeroUsuario == numeroSecreto){
        // Se acerto, es verdadero
        alert(`Acertaste, el numero es: ${numeroUsuario}. Lo realizaste en ${intento} ${intento == 1 ? 'vez' : 'veces' }`) // if resumido
    }else{
        if (numeroUsuario > numeroSecreto){
            alert('El número secreto es menor')
        }else{
            alert('El numero secreto es mayor') 
        }
        // Contador al final por que suma cuando no acierta
        intento++; // aumentando el contador
        //palabraVeces = 'veces';

        if (intento > numeroIntentos){
            alert(`Llegaste al número máximo de ${numeroIntentos} intentos`)
            break; // cierra el ciclo
        }
        // No se acerto, la condicción es falsa
        // alert('Lo siento, no acertaste el número')
        // console.log('El número correcto es: ', numeroSecreto)
    }
};


