const API = "http://localhost:3000/carros";

let carros = [];
let carroAtual = null;


const carrosMock = [
    {
        id: -1, 
        nome: "Civic",
        marca: "Honda",
        ano: 2022,
        preco: 120000,
        imagem: "https://image1.mobiauto.com.br/images/api/images/v1.0/346267825/transform/fl_progressive,f_webp,q_100,w_1200"
    },
    {
        id: -2,
        nome: "Corolla",
        marca: "Toyota",
        ano: 2023,
        preco: 130000,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR7emHW0V8gqWZsgOGLZBSWX4SwCu2ge0rJw&s"
    },
    {
        id: -3,
        nome: "Onix",
        marca: "Chevrolet",
        ano: 2021,
        preco: 75000,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2iHwwIZClkR8FDWM3uzNxx84XOiiiOZYwFA&s"
    },
    {
        id: -4,
        nome: "HB20",
        marca: "Hyundai",
        ano: 2022,
        preco: 80000,
        imagem: "https://cdn.motor1.com/images/mgl/1mNE7/s1/hyundai-hb20-1.0t-evolution-2022.jpg"
    },
    {
        id: -5,
        nome: "Golf GTI",
        marca: "Volkswagen",
        ano: 2020,
        preco: 180000,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI64IBV5lnTZ2GRdxQuNA4PvNf1AwtWO4jQQ&s"
    },
    {
        id: -6,
        nome: "BMW 320i",
        marca: "BMW",
        ano: 2023,
        preco: 280000,
        imagem: "https://cdn.motor1.com/images/mgl/rKn4zV/s1/bmw-serie-3-2023-lancamento-no-brasil---em-movimento-na-pista.jpg"
    },
    {
        id: -7,
        nome: "Audi A3",
        marca: "Audi",
        ano: 2022,
        preco: 260000,
        imagem: "https://cdn.motor1.com/images/mgl/nRVvk/s3/audi-a3-sportback-2020-on-location.jpg"
    },
    {
        id: -8,
        nome: "Compass",
        marca: "Jeep",
        ano: 2023,
        preco: 190000,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnsbhRqXo5fCRyGmy7Hwhtrp8gTvR3yeCnNQ&s"
    },
    {
        id: -9,
        nome: "Ranger",
        marca: "Ford",
        ano: 2022,
        preco: 220000,
        imagem: "https://uploads.automaistv.com.br/2022/02/ford_ranger_raptor_305_edited-750x450.jpg"
    },
    {
        id: -10,
        nome: "Hilux",
        marca: "Toyota",
        ano: 2023,
        preco: 250000,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaV0_fEgfpC6kkKdx5BbOJNUBjnbhnAdvhEg&s"
    }
];


async function carregar() {
    try {
        const res = await fetch(`${API}/listar`);
        carros = await res.json();


        if (!carros || carros.length === 0) {
            carros = carrosMock;
        }

    } catch (err) {
        console.warn("Usando dados mock (backend off)");
        carros = carrosMock;
    }

    render();
}


function render() {
    const cards = document.getElementById("cards");
    cards.innerHTML = "";

    carros.forEach(c => {
        cards.innerHTML += `
            <div class="box" onclick="abrir(${c.id})">
                <img src="${c.imagem}">
                <div class="info">
                    <span class="nome">${c.nome}</span>
                    <span>${c.marca} • ${c.ano}</span>
                    <span class="valor">
                        R$ ${Number(c.preco).toLocaleString("pt-BR")}
                    </span>
                </div>
            </div>
        `;
    });
}


document.getElementById("formCad").addEventListener("submit", async (e) => {
    e.preventDefault();

    const carro = {
        nome: nome.value,
        marca: marca.value,
        ano: Number(ano.value),
        preco: Number(preco.value),
        imagem: imagem.value
    };

    try {
        await fetch(`${API}/cadastrar`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(carro)
        });

        carregar();

    } catch {
       
        carro.id = Date.now();
        carros.push(carro);
        render();
    }

    cadastro.classList.add("oculto");
    formCad.reset();
});


function abrir(id) {
    carroAtual = carros.find(c => c.id == id);

    titulo.innerText = carroAtual.nome;
    img.src = carroAtual.imagem;

    nomeEdit.value = carroAtual.nome;
    marcaEdit.value = carroAtual.marca;
    anoEdit.value = carroAtual.ano;
    precoEdit.value = carroAtual.preco;
    imgEdit.value = carroAtual.imagem;

    detalhes.classList.remove("oculto");
}


async function salvarEdicao() {
    const atualizado = {
        nome: nomeEdit.value,
        marca: marcaEdit.value,
        ano: Number(anoEdit.value),
        preco: Number(precoEdit.value),
        imagem: imgEdit.value
    };

    try {
        await fetch(`${API}/atualizar/${carroAtual.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(atualizado)
        });

    } catch {
        Object.assign(carroAtual, atualizado);
    }

    detalhes.classList.add("oculto");
    render();
}


async function excluirCarro() {
    try {
        await fetch(`${API}/excluir/${carroAtual.id}`, {
            method: "DELETE"
        });

    } catch {
        carros = carros.filter(c => c.id !== carroAtual.id);
    }

    detalhes.classList.add("oculto");
    render();
}


carregar();