'use strict'

const imagens = [
    {
        nome: 'Imagem1',
        url: './img/please_please_me.webp'
    },
    {
        nome: 'Imagem2',
        url: './img/Beatles_for_sale.webp'
    },
    {
        nome: 'Imagem3',
        url: './img/Hard_days_night.webp'
    },
    {
        nome: 'Imagem4',
        url: './img/help.webp'
    },
    {
        nome: 'Imagem5',
        url: './img/Rubber_Soul.webp'
    },
    {
        nome: 'Imagem6',
        url: './img/Revolver.webp'
    },
    {
        nome: 'Imagem7',
        url: './img/Sgt_peppers.webp'
    },
    {
        nome: 'Imagem8',
        url: './img/magical_mystery_tour.webp'
    },
    {
        nome: 'Imagem9',
        url: './img/yellow_submarine.webp'
    },
    {
        nome: 'Imagem10',
        url: './img/White_album.webp'
    },
    {
        nome: 'Imagem11',
        url: './img/Ley_it_be.webp'
    },
    {
        nome: 'Imagem12',
        url: './img/Abbey_Road.webp'
    }

]

function criarImagem(srcImagem){
    const galeria = document.getElementById('galeria')
    const imagem = document.createElement('img')
    imagem.src = srcImagem.url
    galeria.appendChild(imagem)

}

function criarLegenda(srcLegenda){
    const galeria = document.getElementById('galeria')
    const legenda = document.createElement('figcaption')
    legenda.src = srcLegenda.nome
    imagem.appendChild(legenda)

}

function carregarImagens(){
    imagens.forEach(criarImagem)
    imagens.forEach(criarLegenda)
    
}

carregarImagens()