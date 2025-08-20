function parseValor(valorStr) {
  // Aceita frações tipo "4/3"
  if (valorStr.includes("/")) {
    let partes = valorStr.split("/");
    return parseFloat(partes[0]) / parseFloat(partes[1]);
  }
  return parseFloat(valorStr);
}

function transformarPiRadianoEmAngulo(piRadiano) {
  return piRadiano * 180; // 1π rad = 180°
}

function verificarQuadranteELevarAoPrimeiro(angulo) {
  angulo = angulo % 360;
  if (angulo < 0) angulo += 360;

  if (angulo <= 90) return { quadrante: "primeiro", anguloNoPrimeiroQuadrante: angulo };
  if (angulo <= 180) return { quadrante: "segundo", anguloNoPrimeiroQuadrante: 180 - angulo };
  if (angulo <= 270) return { quadrante: "terceiro", anguloNoPrimeiroQuadrante: angulo - 180 };
  return { quadrante: "quarto", anguloNoPrimeiroQuadrante: 360 - angulo };
}

function transformAnguloEmSenoOuCos(angulo) {
  if (angulo == 0) return { seno: "0", cos: "1" };
  if (angulo == 30) return { seno: "1/2", cos: "√3/2" };
  if (angulo == 45) return { seno: "√2/2", cos: "√2/2" };
  if (angulo == 60) return { seno: "√3/2", cos: "1/2" };
  if (angulo == 90) return { seno: "1", cos: "0" };
  return { seno: "?", cos: "?" };
}

function executar() {
  let valorStr = document.getElementById("valor").value.trim();
  let tipoEntrada = document.getElementById("tipoEntrada").value;
  let funcao = document.getElementById("funcao").value;
  let resultadoEl = document.getElementById("resultado");

  if (!valorStr) {
    resultadoEl.textContent = "Digite um valor!";
    return;
  }

  let valor = parseValor(valorStr);
  let angulo;

  if (tipoEntrada === "PiRad") {
    angulo = transformarPiRadianoEmAngulo(valor);
  } else {
    angulo = valor;
  }

  let { quadrante, anguloNoPrimeiroQuadrante } = verificarQuadranteELevarAoPrimeiro(angulo);
  let { seno, cos } = transformAnguloEmSenoOuCos(anguloNoPrimeiroQuadrante);

  const sinais = {
    seno: { primeiro: "+", segundo: "+", terceiro: "-", quarto: "-" },
    cos: { primeiro: "+", segundo: "-", terceiro: "-", quarto: "+" }
  };

  let sinal = sinais[funcao][quadrante];
  let valorFinal = funcao === "seno" ? seno : cos;

  resultadoEl.textContent = `${funcao}(${valorStr}${tipoEntrada === "PiRad" ? "π" : "°"}) = ${sinal}${valorFinal}`;
}

