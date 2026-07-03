import express from 'express';
import path from 'path'; 
import { fileURLToPath } from 'url'; 

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/arquivos', express.static('./public'));

const peixes = [
    { 
        id: 1, 
        nome: "Tzi Tzi ya-ku", 
        imagem: "http://localhost:3000/api/foto/fotografo" ,
        descricao: "parece uma criatura inocente, ele é curioso e gosta de fotografar as coisas"
    },
    {
        id: 2,
        nome: "anjanath",
        imagem: "http://localhost:3000/api/foto/anja",
        descricao: "serpe terrestre letal, passe longe mas correr nem sempre pode ajudar, caso abra suas velas localizadas no cranio e dorso se esconda em algum lugar, confronto direto não é recomendado"
    },
    {
        id: 3,
        nome: "kulu ya-ku",
        imagem: "http://localhost:3000/api/foto/dodo",
        descricao: "DODÔ"
    },
    {
        id: 4,
        nome: "odogaron",
        imagem: "http://localhost:3000/api/foto/odogaron",
        descricao: "predador letal e extremamente territorial, te rasga ao meio antes de reagir, ao contato corra!!"
    },
    {
        id: 5,
        nome: "zorah magdoros",
        imagem: "http://localhost:3000/api/foto/zorah",
        descricao: "dragão ancião com alto poder destrutivo, considerado como uma força da natureza"
    },
    {
        id: 6,
        nome: "jyuratodus",
        imagem: "http://localhost:3000/api/foto/peixe",
        descricao: "anfibio provido de guelras e nadadeiras super predador de nivel médio"
    },
    {
        id: 7,
        nome: "grande jagras",
        imagem: "http://localhost:3000/api/foto/jagras",
        descricao: "calango guloso"
    },
    {
        id: 8,
        nome: "paomulo",
        imagem: "http://localhost:3000/api/foto/pao",
        descricao: "balão de ar."
    }
];

// Rota para listar todos os peixes
app.get('/api/peixes', (req, res) => {
    res.status(200).json(peixes);
});

// Rota para buscar foto
app.get('/api/foto/:nome', (req, res) => {
    const nomeDaFoto = req.params.nome;
    const caminhoArquivo = path.join(__dirname, 'public', 'Imagens', `${nomeDaFoto}.png`);
    res.sendFile(caminhoArquivo, (err) => {
        if (err) {
            if (!res.headersSent) {
                res.status(404).json({ erro: "Imagem do peixe não encontrada" });
            }
        }
    });
});

// Rota de informações gerais
app.get('/api/info', (req, res) => {
    res.status(200).send("essa API tem muitos peixes");
});

// Rota de descrição por nome
app.get('/api/descricao/:nome', (req, res) => {
    const nomeBusca = req.params.nome.toLowerCase(); 
    const peixe = peixes.find(p => p.nome.toLowerCase() === nomeBusca);

    if (!peixe) {
        return res.status(404).json({ erro: "Peixe não encontrado para essa descrição" });
    }

    res.send(`Descrição do ${peixe.nome}: ${peixe.descricao}`);
});

// Rota para buscar por ID
app.get('/api/peixes/:id', (req, res) => {
    const { id } = req.params;
    const peixe = peixes.find(p => p.id === parseInt(id));
    
    if (!peixe) {
        return res.status(404).json({ erro: "ID não encontrado" });
    }
    res.json({ nome: peixe.nome });
});

app.listen(PORT, () => console.log(`Servidor ativo em http://localhost:${PORT}`));