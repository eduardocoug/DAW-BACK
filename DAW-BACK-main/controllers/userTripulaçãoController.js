const Tripulacao = require('../models/userTripulação');
const Navio = require('../models/navio');

const criarTripulação = async (req, res) => {
    const { nome_do_bando, qntd_de_membros, capitao, navio } = req.body;

    if (!nome_do_bando || qntd_de_membros === undefined || !capitao || !navio) {
        return res.status(400).json({ msg: "Preencha todos os campos" });
    }

    try {
        const navioExistente = await Navio.findById(navio);
        if (!navioExistente) {
            return res.status(400).json({ msg: "Navio não encontrado" });
        }

        const existeTripulação = await Tripulacao.findOne({ nome_do_bando });
        if (existeTripulação) {
            return res.status(400).json({ msg: "Tripulação já existe no sistema" });
        }

        const novaTripulação = await Tripulacao.create({ nome_do_bando, qntd_de_membros, capitao, navio });

        res.status(201).json({
            msg: "Tripulação criada com sucesso",
            usuario: {
                id: novaTripulação._id,
                nome_do_bando: novaTripulação.nome_do_bando,
                qntd_de_membros: novaTripulação.qntd_de_membros,
                capitao: novaTripulação.capitao,
                navio: novaTripulação.navio,
            }
        });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao adicionar nova tripulação", error: error.message });
    }
};

const listarTripulação = async (req, res) => {
    const { search } = req.query;

    try {
        const filter = search ? { nome_do_bando: { $regex: search, $options: 'i' } } : {};
        const tripulações = await Tripulacao.find(filter)
            .populate('navio', 'nome tipo')
            .select('-__v');
        res.json(tripulações);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar tripulações", error: error.message });
    }
};

const obterTripulação = async (req, res) => {
    const { id } = req.params;

    try {
        const tripulação = await Tripulacao.findById(id)
            .populate('navio', 'nome tipo')
            .select('-__v');
        if (!tripulação) {
            return res.status(404).json({ msg: "Tripulação não encontrada" });
        }
        res.json(tripulação);
    } catch (error) {
        res.status(500).json({ msg: "Erro ao buscar tripulação", error: error.message });
    }
};

const editarTripulação = async (req, res) => {
    const { id } = req.params;
    const { nome_do_bando, qntd_de_membros, capitao, navio } = req.body;

    try {
        const tripulação = await Tripulacao.findById(id);

        if (!tripulação) {
            return res.status(404).json({ msg: "Tripulação não existe no banco" });
        }

        if (navio) {
            const navioExistente = await Navio.findById(navio);
            if (!navioExistente) {
                return res.status(400).json({ msg: "Navio não encontrado" });
            }
            tripulação.navio = navio;
        }

        if (nome_do_bando !== undefined) tripulação.nome_do_bando = nome_do_bando;
        if (qntd_de_membros !== undefined) tripulação.qntd_de_membros = qntd_de_membros;
        if (capitao !== undefined) tripulação.capitao = capitao;

        await tripulação.save();

        res.json({
            msg: "Tripulação atualizada com sucesso",
            usuario: {
                id: tripulação._id,
                nome_do_bando: tripulação.nome_do_bando,
                qntd_de_membros: tripulação.qntd_de_membros,
                capitao: tripulação.capitao,
                navio: tripulação.navio,
            }
        });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao atualizar tripulação", error: error.message });
    }
};

const deletarTripulação = async (req, res) => {
    const { id } = req.params;

    try {
        const tripulação = await Tripulacao.findById(id);
        if (!tripulação) {
            return res.status(404).json({ msg: "Tripulação não existe no banco" });
        }
        await tripulação.deleteOne();
        res.json({ msg: "Tripulação deletada com sucesso" });
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar tripulação", error: error.message });
    }
};

module.exports = {
    criarTripulação,
    listarTripulação,
    obterTripulação,
    editarTripulação,
    deletarTripulação
};


