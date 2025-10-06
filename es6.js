// let - crea una variabile riassegnabile
let dog = "Fido";
dog = "Pluto";
// const, crea una costante, non sovrascrivibile
const URL = "https.//www.epicode.com";
// URL = 'https.//www.google.com' è SBAGLIATO

const funzioneGiusta = function () {
  // una fuzione dichiarata così NON è accessibile prima di questa riga
};

// ARROW FUNCTIONS

const funzioneFreccia = () => {
  console.log("EVVIVA LE FUNZIONI FRECCIA");
};

funzioneFreccia();
//L'invocazione non subisce modifiche
// - in alcune funzioni non si possono usare ( ex:costruttori delle classi)
//le funzioni FRECCIA hanno una scorciatoia per RITORNARE dei lavori
const stefify = function (str) {
  return "stefano" + str;
};
//

const stefifyArrow = (str) => "stefano" + str;
// stefifyArrow fa la stessa cosa ma in una sola riga!
stefifyArrow("casasola"); // ritorna stefanocasasola

//SPREAD OPERATOR
//è una tecnica per clonare strutture dati complesse come array e oggetti
let a = 10;
let b = a; // crea una variabile b con un valore separato dal valore a
a = 1; // b è rimasto 10

let objA = { counter: 10 };
let objB = objA;
objA.counter = 1;
//objB.counter anche lui è diventato = 1, il valore era lo stesso condiviso

//SPREAD OPERATOR
let objectA = { name: "stefano" };
let objectB = { ...objectA }; //copia di tutte le proprietà di objectA

objectb.name = "Piero"; // objectA è rimasto Stefano

let objectC = { ...objectA, ...objectB }; // {name: 'Stefano', name : 'Piero'}
// in JS non si può avere un oggetto in cui due proprietà hanno lo stesso nome
// risultato : {name:'Piero'}

//TEMPLATE LITERAL
("");
""`cioaooowdwi`;

//Metodi delle strighe
const str1 = "Hello World!";
str1.length; //12
str1.slice(0, 5); // primi 5 caratteri : 'Hello'
str1.includes("!"); // true
str1.charAt(11); // '!'
str1.indexOf("!"); // 11
str1.trim(); // 'HelloWorld!'

//ARRAY
//lista di valori contenutio in un'unica allocazione
const arr1 = [50, 1, 1500];
const arr2 = [
  [4, 5],
  [true, false],
  ["ciao", "hello"],
];
//per esplorare arr1
for (let i = 0; i < arr1.length; i++) {
  // i diventa un numero da 0 fino a 2 (3-1)
  // i cambia valore ad ogni iterazione
  console.log(arr1[i]);
}
//.pop() fa saltare l'ultimo elemento di un array
//.shift() "" posizione iniziale
//.push() aggiunge un elemento in posizione finale
//.unshift() "" in posizione iniziale
//.splice() agg/rimuove elementi in una det. posizione

//NOVITA DI ES6:
const numeri = [45, 60, 70, 95];
// aggiungiamo 7 ad ogni valore
for (let i = 0; i < numeri.length; i++) {
  numeri[i] = numeri[i] + 7;
}
// per semplificare l'operazione si aggiunge il metodo FOREACH
const numeri2 = [45, 60, 70, 95];
numeri2.forEach(function (element) {
  element = element + 7;
});

// una funzione passata come parametro ad un'altra si chiama CALLBACK

//altro esempio FOREACH
const names = ["matteo", "giorgio", "alberto", "silvia"];
names.forEach((name) => {
  name = name.charAt(0).toUpperCase() + name.slice(1);
  console.log(name);
});

//MAP

//map trasforma un array in un altro di pari lunghezza
// vogliamo creare un nuovo array con solamente i NOMI di dogs
const dogsNames = dogs.map((cane) => {
  //ci vuole sempre un return
  return cane.name; // da un oggetto ritorno una stringa, il suo nome
});
console.log(dogsNames); // è un array di STRINGHE
// versione pro
const dogsNamesPro = dogs.map((cane) => cane.name);

//FILTER
// il metodo filter serve a filtrare un array.
//un array filtrato, è un array in cui non è detto che ci siano
// tutti gli elementi che aveva in partenza
// tutto ciò che viene filtrato e rimane, è uguale all'originale
