const treinos = {

	A: {
		titulo: "Treino A - Peito e Tríceps",
		exercicios: [
			"Supino reto - 4x12",
			"Supino inclinado - 4x10",
			"Crucifixo máquina - 3x12",
			"Tríceps pulley - 4x12",
			"Tríceps francês - 3x12"
		]
	},

	B: {
		titulo: "Treino B - Costas e Bíceps",
		exercicios: [
			"Puxada frontal - 4x12",
			"Remada baixa - 4x12",
			"Rosca direta - 3x12",
			"Rosca martelo - 3x12"
		]
	},

	C: {
		titulo: "Treino C - Pernas e Glúteos",
		exercicios: [
			"Agachamento livre - 4x12",
			"Agachamento sumô - 4x12",
			"Leg Press - 4x12",
			"Cadeira extensora - 3x15",
			"Cadeira flexora - 3x15",
			"Elevação de quadril - 4x12",
			"Stiff - 4x12"
		]
	},

	D: {
		titulo: "Treino D - Ombros e Abdômen",
		exercicios: [
			"Desenvolvimento - 4x12",
			"Elevação lateral - 3x12",
			"Elevação frontal - 3x12",
			"Abdominal reto - 4x20",
			"Prancha - 3x40s"
		]
	},

	E: {
		titulo: "Treino E - Cardio",
		exercicios: [
			"Esteira - 20 min",
			"Bicicleta - 20 min",
			"Caminhada - 30 min"
		]
	}
};

function calcularIMC() {

	const altura =
		parseFloat(document.getElementById("altura").value);

	const peso =
		parseFloat(document.getElementById("peso").value);

	if (!altura || !peso || altura <= 0 || peso <= 0) {
		alert("Preencha altura e peso.");
		return;
	}

	const alturaM = altura / 100;

	const imc =
		peso / (alturaM * alturaM);

	document.getElementById("resultadoIMC").textContent =
		imc.toFixed(1);

	const minimo =
		18.5 * (alturaM * alturaM);

	const maximo =
		24.9 * (alturaM * alturaM);

	document.getElementById("pesoIdeal").textContent =
		`${minimo.toFixed(1)} kg - ${maximo.toFixed(1)} kg`;

	salvarDados();
}

function mostrarTreino(tipo) {

	const treino = treinos[tipo];

	if (!treino) {
		return;
	}

	document.getElementById("tituloTreino").textContent =
		treino.titulo;

	const lista =
		document.getElementById("listaTreino");

	lista.innerHTML = "";

	treino.exercicios.forEach(exercicio => {

		lista.innerHTML += `
			<label class="check-item">
				<input type="checkbox">
				${exercicio}
			</label>
		`;

	});
}

function registrarPeso() {

	const peso =
		document.getElementById("peso").value;

	if (!peso || parseFloat(peso) <= 0) {
		alert("Digite um peso válido.");
		return;
	}

	const hoje =
		new Date().toLocaleDateString("pt-BR");

	const historico =
		JSON.parse(localStorage.getItem("historicoPeso")) || [];

	historico.push({
		data: hoje,
		peso: peso
	});

	localStorage.setItem(
		"historicoPeso",
		JSON.stringify(historico)
	);

	salvarDados();
	carregarHistorico();
	atualizarProgresso();
}

function excluirRegistro(indice) {

	const historico =
		JSON.parse(localStorage.getItem("historicoPeso")) || [];

	historico.splice(indice, 1);

	localStorage.setItem(
		"historicoPeso",
		JSON.stringify(historico)
	);

	carregarHistorico();
	atualizarProgresso();
}

function carregarHistorico() {

	const historico =
		JSON.parse(localStorage.getItem("historicoPeso")) || [];

	const lista =
		document.getElementById("historicoPeso");

	lista.innerHTML = "";

	historico.forEach((item, indice) => {

		lista.innerHTML += `
			<li>
				${item.data} - ${item.peso} kg
				<button
					class="btn-excluir"
					onclick="excluirRegistro(${indice})">
					❌
				</button>
			</li>
		`;

	});
}

function atualizarProgresso() {

	const historico =
		JSON.parse(localStorage.getItem("historicoPeso")) || [];

	const barra =
		document.getElementById("barraProgresso");

	if (historico.length === 0) {
		barra.style.width = "0%";
		return;
	}

	const inicial =
		parseFloat(historico[0].peso);

	const atual =
		parseFloat(document.getElementById("peso").value);

	const meta =
		parseFloat(document.getElementById("metaPeso").value);

	if (!meta || !atual || inicial === meta) {
		barra.style.width = "0%";
		return;
	}

	let progresso =
		((inicial - atual) / (inicial - meta)) * 100;

	progresso =
		Math.max(0, Math.min(100, progresso));

	barra.style.width =
		`${progresso}%`;

	document.getElementById("progressoMeta").innerHTML = `
		🎯 Meta: ${meta} kg<br>
		⚖️ Peso inicial: ${inicial} kg<br>
		📌 Peso atual: ${atual} kg<br>
		📉 Faltam: ${(atual - meta).toFixed(1)} kg<br>
		🏆 Progresso: ${progresso.toFixed(0)}%
	`;
}

function salvarDados() {

	const dados = {
		nome: document.getElementById("nome").value,
		idade: document.getElementById("idade").value,
		altura: document.getElementById("altura").value,
		peso: document.getElementById("peso").value,
		gordura: document.getElementById("gordura").value,
		massa: document.getElementById("massa").value,
		metaPeso: document.getElementById("metaPeso").value,
		anotacoes: document.getElementById("anotacoes").value
	};

	localStorage.setItem(
		"gymproDados",
		JSON.stringify(dados)
	);
}

function carregarDados() {

	const dados =
		JSON.parse(localStorage.getItem("gymproDados"));

	if (!dados) {
		return;
	}

	document.getElementById("nome").value =
		dados.nome || "";

	document.getElementById("idade").value =
		dados.idade || "";

	document.getElementById("altura").value =
		dados.altura || "";

	document.getElementById("peso").value =
		dados.peso || "";

	document.getElementById("gordura").value =
		dados.gordura || "";

	document.getElementById("massa").value =
		dados.massa || "";

	document.getElementById("metaPeso").value =
		dados.metaPeso || "";

	document.getElementById("anotacoes").value =
		dados.anotacoes || "";
}

document.addEventListener(
	"input",
	salvarDados
);

window.onload = function () {
	carregarDados();
	carregarHistorico();
	atualizarProgresso();
};
