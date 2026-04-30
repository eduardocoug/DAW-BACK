const User = require('../models/userPirata');
const Tripulacao = require('../models/userTripulacao');
const Navio = require('../models/navio');

const obterEstatisticas = async (req, res) => {
    try {
        const totalPiratas = await User.countDocuments();
        const totalTripulacoes = await Tripulacao.countDocuments();
        const totalNavios = await Navio.countDocuments();

        const maioresRecompensas = await User.find()
            .sort({ recompensa: -1 })
            .limit(5)
            .populate('tripulacao', 'nome_do_bando')
            .select('nome role habilidade recompensa tripulacao');

        const maioresTripulacoes = await Tripulacao.find()
            .sort({ qntd_de_membros: -1 })
            .limit(5)
            .populate('navio', 'nome')
            .select('nome_do_bando qntd_de_membros capitao navio');

        const naviosPorCapacidade = await Navio.find()
            .sort({ capacidade: -1 })
            .limit(5)
            .select('nome tipo capacidade bandeira status');

        res.json({
            totalPiratas,
            totalTripulacoes,
            totalNavios,
            maioresRecompensas,
            maioresTripulacoes,
            naviosPorCapacidade,
        });
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao buscar estatísticas', error: error.message });
    }
};

module.exports = { obterEstatisticas };