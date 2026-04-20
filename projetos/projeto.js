let listaCarros = [
    {
        "nome": "Fiat Uno",
        "img": "img/fiat-uno.webp",
        "descricao": "............"
    },
    {
        "nome": "HB20",
        "img": "img/hb20.jpg",
        "descricao": "............"
    },
    {
        "nome": "Monza",
        "img": "img/monza.webp",
        "descricao": "............"
    },
    {
        "nome": "Porsche",
        "img": "img/porsche.jpg",
        "descricao": "............"
    },
    {
        "nome": "Toyota Hilux",
        "img": "img/toyota-hilux.webp",
        "descricao": "............"
    },
    {
        "nome": "Volkswagen Golf",
        "img": "img/volkswagen-golf32.jpg",
        "descricao": "............"
    }
]

listaCarros.map((carro, posicao)=>{
    let cardCarro = document.getElementById("cards");

    cardCarro.innerHTML += `
    <div class="col-md-4">
        <div class="card">
            <img src="${carro.img}" class="card-img-top" alt="">
            <div class="card-body">
                <h5 class="card-title">${carro.nome}</h5>
                <p class="card-text">${carro.descricao}</p>
                <a href="#" class="btn btn-primary" onclick="zoomImg(${posicao})"><i class="bi bi-zoom-in"></i></a>
            </div>
        </div>
    </div>
    `
})

function zoomImg(posicao){
    let carro = listaCarros[posicao];
    document.getElementById("nomeCarro").innerHTML = carro.nome;
    document.getElementById("descricaoCarro").innerHTML = carro.descricao;
    document.getElementById("modal").src = carro.img;

    new bootstrap.Modal('#zoomImg').show();
}