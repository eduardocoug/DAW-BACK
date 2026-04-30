const User = require('../models/userPirata');
const Tripulacao = require('../models/userTripulacao');

const criarPirata = async (req, res) => {
    const { nome, role, habilidade, recompensa, tripulacao } = req.body;

    if (!nome || !role || !habilidade || recompensa === undefined || !tripulacao) {
        return res.status(400).json({ msg: "Preencha todos os campos" });
    }

    try {
        const existePirata = await User.findOne({ nome });
        if (existePirata) {
            return res.status(400).json({ msg: "Nome de pirata já existe no sistema" });
        }

        const crew = await Tripulacao.findById(tripulacao);
        if (!crew) {
            return res.status(400).json({ msg: "Tripulação não encontrada" });
        }

        const novoPirata = await User.create({ nome, role, habilidade, recompensa, tripulacao });

        res.status(201).json({
            msg: "Pirata criado com sucesso",
            usuario: {
                id: novoPirata._id,
                nome: novoPirata.nome,
                role: novoPirata.role,
                habilidade: novoPirata.habilidade,
                recompensa: novoPirata.recompensa,
                tripulacao: novoPirata.tripulacao,
            }
        });
    } catch (error) {
        // Se der erro de "email", apague o índice no MongoDB Compass como orientado antes
        res.status(500).json({ msg: "Erro ao adicionar novo pirata", error: error.message });
    }
};

const listarPiratas = async (req, res) => {
    const { search } = req.query;

    try {
        const filter = search ? {
            $or: [
                { nome: { $regex: search, $options: 'i' } },
                { role: { $regex: search, $options: 'i' } },
                { habilidade: { $regex: search, $options: 'i' } }
            ]
        } : {};

        const piratas = await User.find(filter)
            .populate('tripulacao', 'nome_do_bando')
            .select('-__v');
        res.json(piratas);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar piratas", error: error.message });
    }
};

const obterPirata = async (req, res) => {
    const { id } = req.params;

    try {
        const pirata = await User.findById(id)
            .populate('tripulacao', 'nome_do_bando')
            .select('-__v');
        if (!pirata) {
            return res.status(404).json({ msg: "Pirata não encontrado" });
        }
        res.json(pirata);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao buscar pirata", error: error.message });
    }
};

const editarPirata = async (req, res) => {
    const { id } = req.params;
    const { nome, role, habilidade, recompensa, tripulacao } = req.body;

    try {
        const pirata = await User.findById(id);

        if (!pirata) {
            return res.status(404).json({ msg: "Pirata não existe no banco" });
        }

        if (nome && nome !== pirata.nome) {
            const nomeExistente = await User.findOne({ nome });
            if (nomeExistente) {
                return res.status(400).json({ msg: "Nome de pirata já cadastrado" });
            }
        }

        if (tripulacao) {
            const crew = await Tripulacao.findById(tripulacao);
            if (!crew) {
                return res.status(400).json({ msg: "Tripulação não encontrada" });
            }
            pirata.tripulacao = tripulacao;
        }

        if (nome !== undefined) pirata.nome = nome;
        if (role !== undefined) pirata.role = role;
        if (habilidade !== undefined) pirata.habilidade = habilidade;
        if (recompensa !== undefined) pirata.recompensa = recompensa;

        await pirata.save();

        res.json({
            msg: "Pirata atualizado com sucesso",
            usuario: {
                id: pirata._id,
                nome: pirata.nome,
                role: pirata.role,
                habilidade: pirata.habilidade,
                recompensa: pirata.recompensa,
                tripulacao: pirata.tripulacao,
            },
        });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao atualizar pirata", error: error.message });
    }
};

const deletarPirata = async (req, res) => {
    const { id } = req.params;

    try {
        const pirata = await User.findByIdAndDelete(id);

        if (!pirata) {
            return res.status(404).json({ msg: "Pirata não encontrado" });
        }

        res.json({ msg: "Pirata deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar pirata", error: error.message });
    }
};

module.exports = { criarPirata, listarPiratas, obterPirata, editarPirata, deletarPirata };