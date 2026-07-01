console.log ("olá, Node.js!");

const LinkFacebook = href => {"https://www.facebook.com"};
const LinkInstagram = href => {"https://www.instagram.com"};
const LinkGoogle = href => {href="https://www.google.com.br"};

console. log(LinkFacebook, LinkInstagram, LinkGoogle);

function AbrirFacebook(){
    window.open(LinkFacebook, "_blank");
}
function AbrirInstagram(){
    window.open(LinkInstagram, "_blank");
}
function AbrirGoogle(){
    window.open(LinkGoogle, "_blank");
};


const produto = "Mouse Gamer";
const preco = 120;
const quantidade = 3;

const total = preco * quantidade;

console.log("Produto:", produto);
console.log("Preço:", preco);
console.log("Quantidade:", quantidade);
console.log("Total:", total);


function comprarProduto(produto,preco,quatidade){
    console.log(`Você comprou ${quantidade} unidades do produto ${produto} por R$${preco} cada. O total da compra é R$${total}.`);



}
let diferencaFrete={( total - 100.00) + ( " reais para frete grátis.")};
function calcularFrete(){

    if (total >= 100) {
        return console.log("Parabéns! Sua compra tem frete grátis.");

    }
    else (total <= 99 ) {
        return :
        
        console.log(`Faltam ${diferencaFrete} para você ganhar frete grátis.`);
        
    
    }
}

comprarProduto(produto, preco, quantidade);
calcularFrete();