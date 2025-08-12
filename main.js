'use strict'

const imagens = [
    {
        nome: 'Please Please Me',
        url: './img/please_please_me.webp'
    },
    {
        nome: 'Beatles For Sale',
        url: './img/Beatles_for_sale.webp'
    },
    {
        nome: 'A Hard Days Night',
        url: './img/Hard_days_night.webp'
    },
    {
        nome: 'Help',
        url: './img/help.webp'
    },
    {
        nome: 'Rubber Soul',
        url: './img/Rubber_Soul.webp'
    },
    {
        nome: 'Revolver',
        url: './img/Revolver.webp'
    },
    {
        nome: 'Sgt Peppers',
        url: './img/Sgt_peppers.webp'
    },
    {
        nome: 'Magical Mystery Tour',
        url: './img/magical_mystery_tour.webp'
    },
    {
        nome: 'Yellow Submarine',
        url: './img/yellow_submarine.webp'
    },
    {
        nome: 'White Album',
        url: './img/White_album.webp'
    },
    {
        nome: 'Let it Be',
        url: './img/Ley_it_be.webp'
    },
    {
        nome: 'Abbey Road',
        url: './img/Abbey_Road.webp'
    }

]
const galeria = document.getElementById('galeria')

function criarImagem(srcImagem){
    const containerDiv = document.createElement('div')
    const imagem = document.createElement('img')
    const legenda = document.createElement('p')
    imagem.src = srcImagem.url
    legenda.textContent = srcImagem.nome

    galeria.appendChild(containerDiv)
    containerDiv.append(imagem)
    containerDiv.append(legenda)

    }


function carregarImagens(){
    imagens.forEach(criarImagem)
    
}

carregarImagens()