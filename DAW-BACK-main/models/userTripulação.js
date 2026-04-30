const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nome_do_bando: { type: String, required:[true,'Nome é Obrigatório'] },
    qntd_de_membros: { type: Number, required:[true,'Quantidade de Membros é Obrigatória'] },
    capitao: { type: String, required:[true,'Capitão é Obrigatório']},
    navio: { type: mongoose.Schema.Types.ObjectId, ref: 'Navio', required:[true,'Navio é Obrigatório']},
},
{
    timestamps: true,
});

module.exports = mongoose.model('Tripulacao', userSchema);