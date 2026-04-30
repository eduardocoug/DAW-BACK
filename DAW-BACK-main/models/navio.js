const mongoose = require('mongoose');

const navioSchema = new mongoose.Schema({
    nome: { type: String, required:[true,'Nome é Obrigatório'] },
    tipo: { type: String, required:[true,'Tipo é Obrigatório'] },
    capacidade: { type: Number, required:[true,'Capacidade é Obrigatória'] },
    bandeira: { type: String, required:[true,'Bandeira é Obrigatória'] },
    status: { type: String, required:[true,'Status é Obrigatório'], enum: ['Ativo', 'Em manutenção', 'Lendário'] },
},
{
    timestamps: true,
});

module.exports = mongoose.model('Navio', navioSchema);