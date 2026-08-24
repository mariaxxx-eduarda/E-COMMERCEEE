//Conectar com API utilizando fetch 

fetch('produto.json').then(resposta => resposta.json()).then(corpo => {
    console.log(corpo)

    document.getElementById('imagem').innerHTML = corpo.image
    document.getElementById('nome').innerHTML = corpo.name
    document.getElementById('preco').innerHTML = corpo.price

    document.getElementById('imagem2').innerHTML = corpo.image2
    document.getElementById('nome2').innerHTML = corpo.name2
    document.getElementById('preco2').innerHTML = corpo.price2

    document.getElementById('imagem3').innerHTML = corpo.image3
    document.getElementById('nome3').innerHTML = corpo.name3
    document.getElementById('preco3').innerHTML = corpo.price3
    
})

function comprar() {
    alert("Você Comprou o pedido!")
}