
// 1 - Mostrar a segunda cor
let cores = ["vermelho", "azul", "verde"];
console.log(cores[1]);

// 2 - Primeiro e último número
let numeros = [10, 20, 30, 40, 50];
console.log("Primeiro:", numeros[0]);
console.log("Último:", numeros[numeros.length - 1]);

// 3 - Adicionar fruta
let frutas = ["maçã", "banana"];
frutas.push("laranja");
console.log(frutas);

// 4 - Remover último nome
let nomes = ["Ana", "João", "Carlos", "Maria"];
nomes.pop();
console.log(nomes);

// 5 - Quantidade de itens
let times = ["Corinthians", "Palmeiras", "Santos"];
console.log("Quantidade:", times.length);

// 6 - Percorrer animais
let animais = ["cachorro", "gato", "pássaro"];
for (let i = 0; i < animais.length; i++) {
  console.log(animais[i]);
}

// 7 - Alterar segundo carro
let carros = ["Fusca", "Gol", "Civic"];
carros[1] = "Onix";
console.log(carros);

// 8 - Verificar se contém "JavaScript"
let linguagens = ["Python", "Java", "JavaScript"];
if (linguagens.includes("JavaScript")) {
  console.log("Contém JavaScript");
} else {
  console.log("Não contém JavaScript");
}

// 9 - Soma dos valores
let valores = [1, 2, 3, 4, 5];
let soma = 0;
for (let i = 0; i < valores.length; i++) {
  soma += valores[i];
}
console.log("Soma:", soma);

// 10 - Lista de tarefas numeradas
let tarefas = [];
tarefas.push("Estudar");
tarefas.push("Treinar");
tarefas.push("Descansar");

for (let i = 0; i < tarefas.length; i++) {
  console.log((i + 1) + " - " + tarefas[i]);
}