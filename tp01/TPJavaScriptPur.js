console.log("hello world");

// exo 1.1
// question 1
// fonction minimum
const minimum = (a, b) => {
  if (a > b) {
    return b;
  } else {
    return a;
  }
};

const maximum = (a, b) => {
  if (a > b) {
    return a;
  } else {
    return b;
  }
};

console.log(" minimum (75 ,93) = " + minimum(75, 93)); // affiche minimum (75 ,93) = 75
console.log(" minimum (54 ,35) = " + minimum(54, 35)); // affiche minimum (54 ,35) = 35
console.log(" maximum (75 ,93) = " + maximum(75, 93)); // affiche maximum (75 ,93) = 93

// question 2
const afficheNombres = () => {
  for (let i = 1; i <= 100; i++) {
    console.log(i);
    if (i % 3 == 0) {
      console.log("divisible par 3");
    }
    if (i % 5 == 0) {
      console.log("divisible par 5");
    }
    if (i == 93) {
      console.log("Seine-Saint-Denis !");
    }
  }
};

afficheNombres();

// exo 1.2
// question 1
const creerMultiplicateur = (n) => {
  return (x) => {
    return x * n;
  };
};
// Exemple 1
let multipli4 = creerMultiplicateur(4);
console.log(" Test : creerMultiplicateur (4) (3) = " + multipli4(3)); //affiche 12
// Exemple 2
console.log(
  " Test : creerMultiplicateur (93) (22) = " + creerMultiplicateur(93)(22),
); // affiche 2046

// question 2

let creerSequence = (init, step) => {
  return () => {
    let res = init;
    init = init + step;
    return res;
  };
};

let seq43 = creerSequence(4, 3); // une premi ère fonction sé quence
let seq21 = creerSequence(2, 1); // une deuxi ème fonction sé quence
console.log(" Test : creerSequence (4 , 3) appel 1 : " + seq43()); // 4
console.log(" Test : creerSequence (2 , 1) appel 1 : " + seq21()); // 2
console.log(" Test : creerSequence (4 , 3) appel 2 : " + seq43()); // 7
console.log(" Test : creerSequence (4 , 3) appel 3 : " + seq43()); // 10
console.log(" Test : creerSequence (2 , 1) appel 2 : " + seq21()); // 3

// question 3
const fibonacci = (u0, u1) => {
  return () => {
    let res = u1 + u0;
    u0 = u1;
    u1 = res;
    return res;
  };
};

let fibolapins = fibonacci(1, 1);
console.log(" fibolapins appel 1 : " + fibolapins()); // affiche 2
console.log(" fibolapins appel 2 : " + fibolapins()); // affiche 3
console.log(" fibolapins appel 3 : " + fibolapins()); // affiche 5
console.log(" fibolapins appel 4 : " + fibolapins()); // affiche 8

// question 4
const creerMultiplicateur2 = (...args) => {
  if (args.length == 2) {
    let [arg1, arg2] = args;
    return arg1 * arg2;
  } else {
    return (x) => {
      return x * args;
    };
  }
};

let multipli5 = creerMultiplicateur2(5);
console.log(" creerMultiplicateur (5) (2) = " + multipli5(2)); // affiche 10
console.log(" creerMultiplicateur2 (3 ,4) = " + creerMultiplicateur2(3, 4)); // affiche 12

// question 5
const formatter = (numero_initial) => {
  return (msg) => {
    res = numero_initial;
    numero_initial++;
    console.log(`${res} : ${msg}`);
  };
};

let f = formatter(10); // on num é rote à partir de 10
console.log(f("il fait beau ")); // affiche "10: il fait beau "
console.log(f("il fait chaud ")); // affiche "11: il fait chaud "

// question 6

const logger = (form, aff) => {
  return (chaine) => {
    aff(form(chaine));
  };
};

let nb = 1;
let monlogger = logger(
  (chaine) => " message " + nb++ + " : " + chaine,
  console.log,
);
monlogger("coucou "); // Affiche sur la console 'message 1 : coucou '
monlogger("ça va ?"); // Affiche sur la console 'message 2 : ça va ?'

// exo 1.3
// question 1

const rang = (a, b) => {
  let res = [];
  if (a <= b) {
    for (let i = a; i <= b; i++) {
      res.push(i);
    }
  } else {
    for (let i = b; i <= a; i++) {
      res.push(i);
    }
  }
  return res;
};

console.log(rang(4, 10));
console.log(rang(7, 1));
console.log(rang(4, 4));

// question 2 (optionnel)

const rang2 = (a, b) => {
  let res = [];
  for (let i = Math.min(a, b); i <= Math.max(a, b); i++) {
    res.push(i);
  }
  return res;
};

console.log(rang2(4, 10));
console.log(rang2(7, 1));
console.log(rang2(4, 4));

// question 3

//v1
const somme = (args) => {
  let res = 0;
  for (let i = 0; i < args.length; i++) {
    res = res + args[i];
  }
  return res;
};
console.log(somme([1, 2, 3]));
console.log(somme([1, 2, 3, 4]));
