const Navio = require('../models/navio');
const Tripulacao = require('../models/userTripulacao');

const listarNavios = async (req, res) => {
    const { search } = req.query;

    try {
        const filter = search ? { nome: { $regex: search, $options: 'i' } } : {};
        const navios = await Navio.find(filter).select('-__v');
        res.json(navios);
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao listar navios', error: error.message });
    }
};

const obterNavio = async (req, res) => {
    const { id } = req.params;

    try {
        const navio = await Navio.findById(id).select('-__v');
        if (!navio) {
            return res.status(404).json({ msg: 'Navio não encontrado' });
        }
        res.json(navio);
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao buscar navio', error: error.message });
    }
};

const criarNavio = async (req, res) => {
    const { nome, tipo, capacidade, bandeira, status } = req.body;

    if (!nome || !tipo || capacidade === undefined || !bandeira || !status) {
        return res.status(400).json({ msg: 'Preencha todos os campos' });
    }

    try {
        const existeNavio = await Navio.findOne({ nome });
        if (existeNavio) {
            return res.status(400).json({ msg: 'Navio já existe no sistema' });
        }

        const novoNavio = await Navio.create({ nome, tipo, capacidade, bandeira, status });
        res.status(201).json({
            msg: 'Navio criado com sucesso',
            navio: {
                id: novoNavio._id,
                nome: novoNavio.nome,
                tipo: novoNavio.tipo,
                capacidade: novoNavio.capacidade,
                bandeira: novoNavio.bandeira,
                status: novoNavio.status,
            }
        });
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao adicionar navio', error: error.message });
    }
};

const editarNavio = async (req, res) => {
    const { id } = req.params;
    const { nome, tipo, capacidade, bandeira, status } = req.body;

    try {
        const navio = await Navio.findById(id);
        if (!navio) {
            return res.status(404).json({ msg: 'Navio não encontrado' });
        }

        if (nome !== undefined) navio.nome = nome;
        if (tipo !== undefined) navio.tipo = tipo;
        if (capacidade !== undefined) navio.capacidade = capacidade;
        if (bandeira !== undefined) navio.bandeira = bandeira;
        if (status !== undefined) navio.status = status;

        await navio.save();

        res.json({
            msg: 'Navio atualizado com sucesso',
            navio: {
                id: navio._id,
                nome: navio.nome,
                tipo: navio.tipo,
                capacidade: navio.capacidade,
                bandeira: navio.bandeira,
                status: navio.status,
            }
        });
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao atualizar navio', error: error.message });
    }
};

const deletarNavio = async (req, res) => {
    const { id } = req.params;

    try {
        const navio = await Navio.findById(id);
        if (!navio) {
            return res.status(404).json({ msg: 'Navio não encontrado' });
        }

        const tripulacaoAssociada = await Tripulacao.findOne({ navio: id });
        if (tripulacaoAssociada) {
            return res.status(400).json({ msg: 'Não é possível excluir navio com tripulação associada' });
        }

        await navio.deleteOne();
        res.json({ msg: 'Navio deletado com sucesso' });
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao deletar navio', error: error.message });
    }
};

module.exports = { listarNavios, obterNavio, criarNavio, editarNavio, deletarNavio };