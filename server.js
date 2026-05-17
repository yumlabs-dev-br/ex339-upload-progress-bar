const express = require('express');
const multer = require('multer');
const app = express();

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } });

app.use(express.static('public'));
app.use(express.json());

app.post('/upload', upload.single('arquivo'), (req, res) => {
  if (!req.file) return res.status(400).json({ erro: 'Arquivo obrigatório' });
  // Simula processamento
  const resultado = {
    nome: req.file.originalname,
    tamanho: req.file.size,
    tipo: req.file.mimetype,
    processado: true,
  };
  res.json(resultado);
});

// TODO: criar public/index.html com:
// - Input de arquivo
// - Botão de upload
// - Barra de progresso (progress element ou div com width%)
// - Texto mostrando X% / X MB de Y MB
// - Usar XMLHttpRequest com evento 'progress' para atualizar a barra
// - Mostrar resultado após conclusão

app.listen(3000);
