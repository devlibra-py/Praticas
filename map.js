const guests = [
  { name: "Italo", vipStatus: true },
  { name: "Andresa", vipStatus: true },
  { name: "Maria", vipStatus: false },
  { name: "Joao", vipStatus: false },
  { name: "Adan", vipStatus: true },
  { name: "Daniel", vipStatus: false },
  { name: "Martin", vipStatus: true },
  { name: "Aslan", vipStatus: true },
];

const vipList = guests.map((guest) => {
  return {
    name: guest.name,
    braceletColor: guest.vipStatus ? "purple" : "green",
  };
});

// console.log(vipList);

const alunos = [
  { name: "Italo", nota: Math.floor(Math.random() * 11) },
  { name: "Andresa", nota: Math.floor(Math.random() * 11) },
  { name: "Maria", nota: Math.floor(Math.random() * 11) },
  { name: "Joao", nota: Math.floor(Math.random() * 11) },
  { name: "Adan", nota: Math.floor(Math.random() * 11) },
  { name: "Daniel", nota: Math.floor(Math.random() * 11) },
  { name: "Martin", nota: Math.floor(Math.random() * 11) },
  { name: "Aslan", nota: Math.floor(Math.random() * 11) },
];

const mediaAlunos = alunos.map((aluno) => {
  if (aluno.nota >= 7) {
    return {
      nome: aluno.name,
      nota: aluno.nota,
    };
  }
});

const listaAprovados = mediaAlunos.filter((aluno) => aluno !== undefined);

console.log(listaAprovados);
