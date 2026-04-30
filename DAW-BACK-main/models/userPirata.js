const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nome: { type: String, required:[true,'Nome é Obrigatório'] },
    role: { type: String, required:[true,'Função é Obrigatória'] },
    habilidade: { type: String, required:[true,'Habilidade é Obrigatória'] },
    recompensa: { type: Number, required:[true,'Recompensa é Obrigatória'] },
    tripulacao: { type: mongoose.Schema.Types.ObjectId, ref: 'Tripulacao', required:[true,'Tripulação é Obrigatória'] },
},
{
    timestamps: true,
});

module.exports = mongoose.model('User', userSchema);