let disciplinas = [
  { id: 1, nome: "Matemática" },
  { id: 2, nome: "Português" }
];

// GET ALL
export const listarDisciplinas = (req, res) => {
  return res.status(200).json(disciplinas);
};

// GET BY ID
export const buscarDisciplinaPorId = (req, res) => {
  const { id } = req.params;

  const disciplina = disciplinas.find(d => d.id == id);

  if (!disciplina) {
    return res.status(404).json({ message: "Disciplina não encontrada" });
  }

  return res.status(200).json(disciplina);
};

// POST
export const criarDisciplina = (req, res) => {
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ message: "Nome obrigatório" });
  }

  const nova = {
    id: disciplinas.length + 1,
    nome
  };

  disciplinas.push(nova);

  return res.status(201).json(nova);
};

// PUT
export const atualizarDisciplina = (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;

  const index = disciplinas.findIndex(d => d.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Disciplina não encontrada" });
  }

  disciplinas[index] = {
    ...disciplinas[index],
    nome
  };

  return res.status(200).json(disciplinas[index]);
};

// DELETE
export const deletarDisciplina = (req, res) => {
  const { id } = req.params;

  const index = disciplinas.findIndex(d => d.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Disciplina não encontrada" });
  }

  const removida = disciplinas.splice(index, 1);

  return res.status(200).json(removida[0]);
};