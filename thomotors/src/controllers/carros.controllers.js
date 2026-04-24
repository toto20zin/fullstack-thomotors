const prisma = require("../data/prisma");


const novoCarro = async (req, res) => {
    try {
        const carro = req.body;

        const ncarro = await prisma.carros.create({
            data: carro
        });

        return res.status(201).json(ncarro);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: "Erro ao cadastrar carro" });
    }
};


const listCarros = async (req, res) => {
    try {
        const carros = await prisma.carros.findMany();
        return res.status(200).json(carros);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao listar carros" });
    }
};


const buscarCarro = async (req, res) => {
    try {
        const { id } = req.params;

        const carro = await prisma.carros.findUnique({
            where: { id: Number(id) }
        });

        return res.status(200).json(carro);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao buscar carro" });
    }
};


const apagarCarro = async (req, res) => {
    try {
        const { id } = req.params;

        const carro = await prisma.carros.delete({
            where: { id: Number(id) }
        });

        return res.json(carro);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ erro: "Erro ao deletar carro" });
    }
};


const atualizarCarro = async (req, res) => {
    try {
        const { id } = req.params;
        const dados = req.body;

        const carro = await prisma.carros.update({
            where: { id: Number(id) },
            data: dados
        });

        return res.status(200).json(carro);
    } catch (error) {
        return res.status(500).json({ erro: "Erro ao atualizar carro" });
    }
};

module.exports = {
    novoCarro,
    listCarros,
    buscarCarro,
    apagarCarro,
    atualizarCarro
};
