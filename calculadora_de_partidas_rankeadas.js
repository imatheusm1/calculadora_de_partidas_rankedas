function calcularNivel(vitorias, derrotas) {
  const saldoVitorias = vitorias - derrotas;

  let nivel;

  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { saldoVitorias, nivel };
}

// Exemplo de uso com repetição
for (let i = 0; i < 3; i++) {
  const vitorias = Math.floor(Math.random() * 120);
  const derrotas = Math.floor(Math.random() * 50);

  const resultado = calcularNivel(vitorias, derrotas);

  console.log(`O Herói tem de saldo de ${resultado.saldoVitorias} e está no nível ${resultado.nivel}`);
}
