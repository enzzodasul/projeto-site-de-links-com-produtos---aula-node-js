const nomeAluno = "Mariana";
const curso = "Node.js";

console.log(`bem-vinda, ${nomeAluno}! Você está matriculada no curso de ${curso}.`)


const nome = "Carlos";
const idade = 17;

if (idade >= 18) {
  console.log(`${nome}, cadastro aprovado.`);
} else {
  console.log(`${nome}, cadastro negado.`);
}

let usuario = ({
    "nome":"carlos",
    "email":"carlos@gmail.com",
    "idade":17,
    "ativo":true,
});

console.log("olá, " + usuario.nome + "!\n" +  "/n seus dados cadastrados são: /n" + JSON.stringify(usuario));