
// // ==== MOBILE RELÓGIO ====
// function atualizarRelogio() {
//   const clock = document.getElementById("clock");
//   if (clock) {
//     const agora = new Date();
//     const h = String(agora.getHours()).padStart(2,"0");
//     const m = String(agora.getMinutes()).padStart(2,"0");
//     clock.textContent = `${h}:${m}`;
//   }
// }
// setInterval(atualizarRelogio, 1000);

// // ==== MOBILE: ENTRADA / SAÍDA ====
// let pontoEntradaRegistrado = false;

// function baterEntrada() {
//   const funcao = document.getElementById("funcao")?.value;
//   const encarregado = document.getElementById("encarregado")?.value;
//   const nome = document.getElementById("funcionario")?.value;
//   const msg = document.getElementById("mensagem");

//   if (!funcao || !encarregado || !nome) {
//     msg.innerText = "Preencha todos os campos!";
//     msg.style.color = "red";
//     return;
//   }

//   const agora = new Date();
//   const ponto = { nome, funcao, encarregado, entrada: agora.toISOString(), saida: null };

//   let pontos = JSON.parse(localStorage.getItem("pontos")) || [];
//   pontos.push(ponto);
//   localStorage.setItem("pontos", JSON.stringify(pontos));

//   pontoEntradaRegistrado = true;
//   msg.innerText = `Entrada registrada para ${nome} (${funcao}) com encarregado ${encarregado}.`;
//   msg.style.color = "limegreen";

//   document.getElementById("btnEntrada").disabled = true;
//   document.getElementById("btnSaida").disabled = false;
// }

// function baterSaida() {
//   if (!pontoEntradaRegistrado) {
//     document.getElementById("mensagem").innerText = "Você precisa bater a entrada primeiro!";
//     return;
//   }

//   const nome = document.getElementById("funcionario")?.value;
//   const agora = new Date();
//   let pontos = JSON.parse(localStorage.getItem("pontos")) || [];

//   for (let i = pontos.length-1; i>=0; i--) {
//     if(pontos[i].nome === nome && !pontos[i].saida){
//       pontos[i].saida = agora.toISOString();
//       break;
//     }
//   }
//   localStorage.setItem("pontos", JSON.stringify(pontos));

//   document.getElementById("mensagem").innerText = `Saída registrada para ${nome}.`;
//   pontoEntradaRegistrado = false;
//   document.getElementById("btnEntrada").disabled = false;
//   document.getElementById("btnSaida").disabled = true;
// }

// // ==== PAINEL ADMIN ==== 
// function atualizarPainelAdmin() {
//   const pontos = JSON.parse(localStorage.getItem("pontos")) || [];
//   const hoje = new Date().toISOString().split("T")[0];

//   document.getElementById("pontosHoje").textContent = pontos.filter(p => p.entrada.startsWith(hoje)).length;
//   document.getElementById("funcionariosAtivos").textContent = [...new Set(pontos.map(p=>p.nome))].length;
//   document.getElementById("pendencias").textContent = pontos.filter(p=>!p.saida).length;

//   const lista = document.getElementById("listaFuncionarios");
//   if(lista){
//     lista.innerHTML = "";
//     [...new Set(pontos.map(p=>p.nome))].forEach(nome=>{
//       const li = document.createElement("div");
//       li.className = "employee-item";
//       const funcionario = pontos.find(p=>p.nome===nome);
//       const status = funcionario.saida ? "status-pausado" : "status-presente";

//       li.innerHTML = `
//         <div style="font-weight:500;">${nome}</div>
//         <span class="employee-status ${status}">${status.replace('status-','')}</span>
//       `;
//       lista.appendChild(li);
//     });
//   }

//   // GRÁFICO ADMIN
//   const ctx = document.getElementById("graficoPontos");
//   if(ctx){
//     const nomes = [...new Set(pontos.map(p=>p.nome))];
//     const datasets = nomes.map(nome=>{
//       const dados = pontos.filter(p=>p.nome===nome).map(p=>{
//         if(!p.saida) return 0;
//         const entrada = new Date(p.entrada);
//         const saida = new Date(p.saida);
//         return ((saida-entrada)/3600000).toFixed(2);
//       });
//       return { label:nome, data:dados, borderColor:"#"+Math.floor(Math.random()*16777215).toString(16), fill:false };
//     });
//     new Chart(ctx,{
//       type:"line",
//       data:{ labels:pontos.map((p,i)=>`Dia ${i+1}`), datasets },
//       options:{ responsive:true, maintainAspectRatio:false }
//     });
//   }
// }

// // ==== PAINEL FUNCIONÁRIO ====
// function atualizarPainelFuncionario(nomeFuncionario){
//   const pontos = JSON.parse(localStorage.getItem("pontos")) || [];
//   const pontosFuncionario = pontos.filter(p=>p.nome===nomeFuncionario);

//   const historico = document.getElementById("historico");
//   if(historico){
//     historico.innerHTML = "";
//     pontosFuncionario.forEach((p,i)=>{
//       const entrada = new Date(p.entrada).toLocaleString();
//       const saida = p.saida ? new Date(p.saida).toLocaleString() : "Ainda não saiu";
//       const horas = p.saida ? ((new Date(p.saida)-new Date(p.entrada))/3600000).toFixed(2) : "-";
//       const li = document.createElement("li");
//       li.textContent = `Dia ${i+1}: Entrada: ${entrada} | Saída: ${saida} | Horas: ${horas} | Função: ${p.funcao} | Encarregado: ${p.encarregado}`;
//       historico.appendChild(li);
//     });
//   }

//   const ctx = document.getElementById("graficoFuncionario");
//   if(ctx){
//     const labels = pontosFuncionario.map((p,i)=>`Dia ${i+1}`);
//     const data = pontosFuncionario.map(p=>{
//       if(!p.saida) return 0;
//       const entrada = new Date(p.entrada);
//       const saida = new Date(p.saida);
//       return ((saida-entrada)/3600000).toFixed(2);
//     });
//     new Chart(ctx,{
//       type:"line",
//       data:{ labels, datasets:[{ label:"Horas Trabalhadas", data, borderColor:"#3B82F6", fill:false }] },
//       options:{ responsive:true, maintainAspectRatio:false }
//     });
//   }
// }

// // ==== RELATÓRIO TODOS FUNCIONÁRIOS ====
// function atualizarRelatorio(){
//   const pontos = JSON.parse(localStorage.getItem("pontos")) || [];
//   const resumoDiv = document.getElementById("resumoFuncionarios");
//   if(resumoDiv){
//     resumoDiv.innerHTML = "";
//     pontos.forEach(p=>{
//       const entrada = new Date(p.entrada).toLocaleString();
//       const saida = p.saida ? new Date(p.saida).toLocaleString() : "Ainda não saiu";
//       const div = document.createElement("div");
//       div.className = "employee-item";
//       div.innerHTML = `<strong>${p.nome}</strong> | Função: ${p.funcao} | Encarregado: ${p.encarregado} | Entrada: ${entrada} | Saída: ${saida}`;
//       resumoDiv.appendChild(div);
//     });
//   }

//   const ctx = document.getElementById("graficoSemana");
//   if(ctx){
//     const nomes = [...new Set(pontos.map(p=>p.nome))];
//     const datasets = nomes.map(nome=>{
//       const dados = pontos.filter(p=>p.nome===nome).map(p=>{
//         if(!p.saida) return 0;
//         const entrada = new Date(p.entrada);
//         const saida = new Date(p.saida);
//         return ((saida-entrada)/3600000).toFixed(2);
//       });
//       return { label:nome, data:dados, borderColor:"#"+Math.floor(Math.random()*16777215).toString(16), fill:false };
//     });
//     new Chart(ctx,{
//       type:"line",
//       data:{ labels:pontos.map((p,i)=>`Dia ${i+1}`), datasets },
//       options:{ responsive:true, maintainAspectRatio:false }
//     });
//   }
// }

// // ==== EXPORTAR PARA EXCEL ====
// function exportarExcel(){
//   const pontos = JSON.parse(localStorage.getItem("pontos")) || [];
//   let csv = "Nome,Função,Encarregado,Entrada,Saída\n";
//   pontos.forEach(p=>{
//     csv += `${p.nome},${p.funcao},${p.encarregado},${p.entrada},${p.saida||""}\n`;
//   });
//   const blob = new Blob([csv],{type:"text/csv"});
//   const link = document.createElement("a");
//   link.href = URL.createObjectURL(blob);
//   link.download = "relatorio.csv";
//   link.click();
// }

// // ==== INICIALIZAÇÃO ====
// window.onload = ()=>{
//   atualizarPainelAdmin();
//   atualizarRelatorio();
//   const nomeFuncionario = document.getElementById("nomeFuncionario")?.textContent;
//   if(nomeFuncionario) atualizarPainelFuncionario(nomeFuncionario);
// };



// // ==== MENU MOBILE ====
// const menuToggle = document.getElementById('menu-toggle');
// const sidebar = document.querySelector('.sidebar');

// menuToggle.addEventListener('click', () => {
//   sidebar.classList.toggle('sidebar-ativo');
//   menuToggle.classList.toggle('ativo');
// });



// // ==== FORMULÁRIO CADASTRO FUNCIONÁRIO ====
// document.getElementById("formFuncionario").addEventListener("submit", function (e) {
//   e.preventDefault();

//   const nome = document.getElementById("nome").value;
//   const cargo = document.getElementById("cargo").value;
//   const departamento = document.getElementById("departamento").value;
//   const email = document.getElementById("email").value;
//   const telefone = document.getElementById("telefone").value;

//   const rua = document.getElementById("rua").value;
//   const numero = document.getElementById("numero").value;
//   const bairro = document.getElementById("bairro").value;
//   const cidade = document.getElementById("cidade").value;
//   const estado = document.getElementById("estado").value;
//   const cep = document.getElementById("cep").value;

//   const endereco = { rua, numero, bairro, cidade, estado, cep };

//   const foto = document.getElementById("foto").files[0];
//   const documentos = document.getElementById("documentos").files;

//   const reader = new FileReader();
//   reader.onload = function () {
//     const funcionario = {
//       nome,
//       cargo,
//       departamento,
//       email,
//       telefone,
//       endereco,
//       fotoBase64: reader.result,
//       documentosNomes: Array.from(documentos).map(doc => doc.name)
//     };

//     let funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];
//     funcionarios.push(funcionario);
//     localStorage.setItem("funcionarios", JSON.stringify(funcionarios));

//     exibirFuncionarios();
//     document.getElementById("formFuncionario").reset();
//   };

//   if (foto) {
//     reader.readAsDataURL(foto);
//   }
// });

// function exibirFuncionarios() {
//   const lista = document.getElementById("listaFuncionarios");
//   lista.innerHTML = "";

//   const funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];

//   funcionarios.forEach((f) => {
//     const item = document.createElement("li");
//     item.innerHTML = `
//       <strong>${f.nome}</strong> - ${f.cargo} (${f.departamento})<br>
//       Email: ${f.email} | Telefone: ${f.telefone}<br>
//       Endereço: ${f.endereco.rua}, ${f.endereco.numero} - ${f.endereco.bairro}, ${f.endereco.cidade} - ${f.endereco.estado}, CEP ${f.endereco.cep}<br>
//       <img src="${f.fotoBase64}" alt="Foto de ${f.nome}" width="100"><br>
//       Documentos: ${f.documentosNomes.join(", ")}
//     `;
//     lista.appendChild(item);
//   });
// }

// window.onload = exibirFuncionarios;

/* script.js - Sistema Web Ponto
   - Centraliza CRUD de funcionários/pontos no localStorage
   - Atualiza Painel, Funcionários, Relatório e páginas móveis
   - Cria filtros (semana, mês, range) e gráficos (Chart.js se disponível)
   - Função de deletar funcionário (remove também pontos)
*/

/* ---------- Utilitários ---------- */
const STORAGE = {
  FUNC: "funcionarios",
  PONT: "pontos"
};

function lerFuncionarios() {
  return JSON.parse(localStorage.getItem(STORAGE.FUNC) || "[]");
}
function gravarFuncionarios(funcs) {
  localStorage.setItem(STORAGE.FUNC, JSON.stringify(funcs));
}
function lerPontos() {
  return JSON.parse(localStorage.getItem(STORAGE.PONT) || "[]");
}
function gravarPontos(pontos) {
  localStorage.setItem(STORAGE.PONT, JSON.stringify(pontos));
}

function isoHoje() {
  return new Date().toISOString().split("T")[0];
}
function formatDateTime(iso) {
  if(!iso) return "";
  return new Date(iso).toLocaleString();
}
function horasEntre(entradaIso, saidaIso) {
  if(!entradaIso || !saidaIso) return 0;
  const diff = new Date(saidaIso) - new Date(entradaIso);
  return diff > 0 ? diff / 3600000 : 0;
}
function gerarId() {
  return Math.random().toString(36).slice(2, 9);
}

/* ---------- Model / CRUD ---------- */
function adicionarFuncionario(obj) {
  const funcs = lerFuncionarios();
  obj.id = gerarId();
  funcs.push(obj);
  gravarFuncionarios(funcs);
  return obj;
}
function editarFuncionario(id, novo) {
  const funcs = lerFuncionarios();
  const idx = funcs.findIndex(f => f.id === id);
  if (idx >= 0) {
    funcs[idx] = {...funcs[idx], ...novo};
    gravarFuncionarios(funcs);
    return funcs[idx];
  }
  return null;
}
function deletarFuncionario(id) {
  let funcs = lerFuncionarios();
  funcs = funcs.filter(f => f.id !== id);
  gravarFuncionarios(funcs);
  // remover pontos associados
  let pontos = lerPontos();
  pontos = pontos.filter(p => p.funcionarioId !== id);
  gravarPontos(pontos);
  // atualizar UI
  atualizarPainelAdmin();
  atualizarFuncionariosLista();
  atualizarRelatorio();
}

function adicionarPonto({ funcionarioId, nome, funcao, encarregado, entradaIso, saidaIso=null }) {
  const pontos = lerPontos();
  pontos.push({
    id: gerarId(),
    funcionarioId,
    nome,
    funcao,
    encarregado,
    entrada: entradaIso || new Date().toISOString(),
    saida: saidaIso || null
  });
  gravarPontos(pontos);
  atualizarPainelAdmin();
  atualizarRelatorio();
}

/* bate saída na última entrada sem saída do funcionário */
function registrarSaidaParaNome(nome) {
  const pontos = lerPontos();
  for (let i = pontos.length - 1; i >= 0; i--) {
    if (pontos[i].nome === nome && !pontos[i].saida) {
      pontos[i].saida = new Date().toISOString();
      gravarPontos(pontos);
      atualizarPainelAdmin();
      atualizarRelatorio();
      return true;
    }
  }
  return false;
}

/* ---------- Gráficos (gerenciamento) ---------- */
let CHARTS = {};
function criarOuAtualizarChart(ctx, config, key) {
  if (!ctx) return null;
  try {
    if (CHARTS[key]) {
      CHARTS[key].data = config.data;
      CHARTS[key].options = config.options || CHARTS[key].options;
      CHARTS[key].update();
      return CHARTS[key];
    } else {
      CHARTS[key] = new Chart(ctx.getContext ? ctx.getContext('2d') : ctx, config);
      return CHARTS[key];
    }
  } catch (err) {
    console.warn("Chart.js não disponível ou erro ao criar chart:", err);
    return null;
  }
}

/* ---------- Páginas: Painel Admin ---------- */
function atualizarPainelAdmin() {
  const pontos = lerPontos();
  const funcionarios = lerFuncionarios();

  // Cards
  const hoje = isoHoje();
  const pontosHoje = pontos.filter(p => p.entrada.startsWith(hoje)).length;
  const funcionariosAtivos = [...new Set(pontos.map(p => p.nome))].length;
  const pendencias = pontos.filter(p => !p.saida).length;

  const elPontosHoje = document.getElementById('pontosHoje');
  const elFuncs = document.getElementById('funcionariosAtivos');
  const elPend = document.getElementById('pendencias');

  if (elPontosHoje) elPontosHoje.textContent = pontosHoje;
  if (elFuncs) elFuncs.textContent = funcionariosAtivos;
  if (elPend) elPend.textContent = pendencias;

  // Lista simples de funcionários (painel principal)
  const lista = document.getElementById('listaFuncionarios');
  if (lista) {
    lista.innerHTML = "";
    // vamos mostrar todos os funcionarios cadastrados (melhor que derivar só dos pontos)
    lerFuncionarios().forEach(f => {
      const div = document.createElement('div');
      div.className = 'employee-item';
      // status: presente se existir ponto sem saida hoje
      const temPontoAberto = pontos.some(p => p.funcionarioId === f.id && !p.saida);
      const statusClass = temPontoAberto ? "status-presente" : "status-pausado";
      const statusText = temPontoAberto ? "PRESENTE" : "AFASTADO";
      div.innerHTML = `
        <div style="font-weight:500;">${f.nome}</div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button onclick="verFuncionarioDetalhe('${f.id}')" class="btn small">Ver</button>
          <button onclick="abrirRelatorioFuncionario('${f.id}')" class="btn small">Relatório</button>
          <button onclick="confirmDelete('${f.id}','${f.nome}')" class="btn danger small">Excluir</button>
          <span class="employee-status ${statusClass}">${statusText}</span>
        </div>
      `;
      lista.appendChild(div);
    });
  }

  // Grafico Admin (total de horas por usuário em cada ponto)
  const graficoEl = document.getElementById('graficoPontos');
  if (graficoEl) {
    // organizar por funcionário: labels serão dias (globais), datasets por funcionário
    const diasUnicos = [...new Set(pontos.map((p) => p.entrada.split('T')[0]))].sort();
    const nomes = lerFuncionarios().map(f=>f.nome);
    const datasets = nomes.map((nome, idx) => {
      const valores = diasUnicos.map(dia=>{
        const pts = pontos.filter(p=>p.nome===nome && p.entrada.startsWith(dia) && p.saida);
        const somaHoras = pts.reduce((acc,p)=> acc + horasEntre(p.entrada, p.saida), 0);
        return +somaHoras.toFixed(2);
      });
      return {
        label: nome,
        data: valores,
        tension: 0.3,
        fill: false
      };
    });

    criarOuAtualizarChart(graficoEl, {
      type: 'line',
      data: { labels: diasUnicos.map(d=>d), datasets },
      options: { responsive: true, maintainAspectRatio: false }
    }, 'admin_grafico');
  }
}

/* ---------- Páginas: Funcionários (usuario.html) ---------- */
function atualizarFuncionariosLista() {
  // Se a página tem uma tabela (vamos criar se não existir)
  const main = document.querySelector('main');
  if (!main) return;
  // criar tabela se não existir
  let tabela = document.getElementById('tabelaFuncionarios');
  if (!tabela) {
    const section = document.createElement('section');
    section.className = 'card';
    section.innerHTML = `
      <h2>Funcionários Cadastrados</h2>
      <div style="margin-bottom:10px;">
        <label>Filtrar por: </label>
        <select id="filtroPeriodoFuncionarios">
          <option value="all">Todos</option>
          <option value="semana">Esta Semana</option>
          <option value="mes">Este Mês</option>
          <option value="range">Intervalo</option>
        </select>
        <span id="filtroRangeContainer" style="display:none; margin-left:8px;">
          <input type="date" id="filtroDataInicio"> até <input type="date" id="filtroDataFim">
          <button id="aplicarRangeFunc" class="btn small">Aplicar</button>
        </span>
      </div>
      <table id="tabelaFuncionarios" style="width:100%;border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left">Nome</th>
            <th>Cargo</th>
            <th>Departamento</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    `;
    main.prepend(section);
    tabela = document.getElementById('tabelaFuncionarios');

    // listeners do filtro
    document.getElementById('filtroPeriodoFuncionarios').addEventListener('change', (e)=>{
      const val = e.target.value;
      const cont = document.getElementById('filtroRangeContainer');
      if (val === 'range') cont.style.display = 'inline-block'; else cont.style.display = 'none';
      renderTabelaFuncionarios(val);
    });
    document.getElementById('aplicarRangeFunc')?.addEventListener('click', ()=> renderTabelaFuncionarios('range'));
  }
  // primeira render
  renderTabelaFuncionarios(document.getElementById('filtroPeriodoFuncionarios')?.value || 'all');
}

function renderTabelaFuncionarios(filtro) {
  const tbody = document.querySelector('#tabelaFuncionarios tbody');
  if(!tbody) return;
  tbody.innerHTML = "";
  const funcs = lerFuncionarios();
  const pontos = lerPontos();

  // calcular intervalo de filtragem
  let inicio=null, fim=null;
  if (filtro === 'semana') {
    const hoje = new Date();
    const primeiro = new Date(hoje);
    primeiro.setDate(hoje.getDate() - (hoje.getDay() || 7) + 1); // inicio da semana (segunda)
    inicio = new Date(primeiro.setHours(0,0,0,0));
    fim = new Date(); fim.setHours(23,59,59,999);
  } else if (filtro === 'mes') {
    const hoje = new Date();
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    fim = new Date(hoje.getFullYear(), hoje.getMonth()+1, 0, 23,59,59,999);
  } else if (filtro === 'range') {
    const di = document.getElementById('filtroDataInicio')?.value;
    const df = document.getElementById('filtroDataFim')?.value;
    if (di && df) {
      inicio = new Date(di); inicio.setHours(0,0,0,0);
      fim = new Date(df); fim.setHours(23,59,59,999);
    }
  }

  funcs.forEach(f => {
    // calcular total de horas no periodo (ou total geral)
    let pontosDoFunc = pontos.filter(p => p.funcionarioId === f.id && p.saida);
    if (inicio && fim) {
      pontosDoFunc = pontosDoFunc.filter(p => {
        const d = new Date(p.entrada);
        return d >= inicio && d <= fim;
      });
    }
    const totalHoras = pontosDoFunc.reduce((acc,p)=> acc + horasEntre(p.entrada, p.saida), 0);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${f.nome}</td>
      <td>${f.cargo}</td>
      <td>${f.departamento}</td>
      <td style="white-space:nowrap;">
        <button class="btn small" onclick="verFuncionarioDetalhe('${f.id}')">Ver</button>
        <button class="btn small" onclick="abrirRelatorioFuncionario('${f.id}')">Relatório</button>
        <button class="btn danger small" onclick="confirmDelete('${f.id}','${f.nome}')">Excluir</button>
        <span style="margin-left:8px;font-weight:600;">${totalHoras.toFixed(2)} h</span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/* abre a página de usuário com detalhe (ou apenas mostra modal). Aqui redirecionamos para usuario.html e setamos um valor temporário em localStorage */
function abrirRelatorioFuncionario(id) {
  localStorage.setItem('verFuncionarioId', id);
  // redireciona para usuario.html (assumindo mesmo nível do index)
  window.location.href = './usuario/usuario.html';
}

/* função usada pelo panel para abrir modal/ver detalhe */
function verFuncionarioDetalhe(id) {
  // similar a abrirRelatorioFuncionario
  abrirRelatorioFuncionario(id);
}

/* ---------- Página do Funcionário (usuario.html) ---------- */
function atualizarPainelFuncionarioPagina() {
  const nomeTitulo = document.getElementById('nomeFuncionario');
  const info = document.getElementById('infoFuncionario');
  const historico = document.getElementById('historico');
  const graficoEl = document.getElementById('graficoFuncionario');

  const id = localStorage.getItem('verFuncionarioId');
  if (!id) {
    // se não tiver id, mostrar lista geral (chamar atualizarFuncionariosLista)
    atualizarFuncionariosLista();
    return;
  }
  const funcs = lerFuncionarios();
  const f = funcs.find(x => x.id === id);
  if (!f) {
    if (nomeTitulo) nomeTitulo.textContent = "Funcionário não encontrado";
    return;
  }
  if (nomeTitulo) nomeTitulo.textContent = f.nome;
  if (info) info.textContent = `${f.cargo} — ${f.departamento}`;

  const pontos = lerPontos().filter(p=>p.funcionarioId === id).sort((a,b)=> new Date(a.entrada)-new Date(b.entrada));
  if (historico) {
    historico.innerHTML = "";
    pontos.forEach((p,i)=>{
      const entrada = formatDateTime(p.entrada);
      const saida = p.saida ? formatDateTime(p.saida) : "Ainda não saiu";
      const horas = p.saida ? horasEntre(p.entrada, p.saida).toFixed(2) : "-";
      const li = document.createElement('li');
      li.textContent = `#${i+1} — Entrada: ${entrada} | Saída: ${saida} | Horas: ${horas} | Função: ${p.funcao} | Encarregado: ${p.encarregado}`;
      historico.appendChild(li);
    });
  }

  if (graficoEl) {
    const labels = pontos.map((p,i)=> new Date(p.entrada).toLocaleDateString());
    const data = pontos.map(p => p.saida ? +horasEntre(p.entrada, p.saida).toFixed(2) : 0);
    criarOuAtualizarChart(graficoEl, {
      type: 'bar',
      data: { labels, datasets: [{ label: "Horas trabalhadas (h)", data, barPercentage:0.6 }]},
      options: { responsive:true, maintainAspectRatio:false }
    }, `graf_func_${id}`);
  }

  // adicionar controles de filtro nessa página (dia/semana/mês/range)
  inserirFiltrosFuncionario(id);
}

function inserirFiltrosFuncionario(id) {
  const main = document.querySelector('main');
  if(!main) return;
  if (document.getElementById('filtrosFuncionarioContainer')) return; // já inserido

  const container = document.createElement('div');
  container.id = 'filtrosFuncionarioContainer';
  container.style.margin = '8px 0';
  container.innerHTML = `
    <label>Filtro período:</label>
    <select id="filtroPeriodoFuncionario">
      <option value="all">Todos</option>
      <option value="semana">Esta Semana</option>
      <option value="mes">Este Mês</option>
      <option value="range">Intervalo</option>
    </select>
    <span id="rangeFuncionario" style="display:none; margin-left:8px;">
      <input type="date" id="filtroFuncionarioInicio"> até <input type="date" id="filtroFuncionarioFim">
      <button id="aplicarFiltroFuncionario" class="btn small">Aplicar</button>
    </span>
  `;
  main.insertBefore(container, main.querySelector('.card'));

  document.getElementById('filtroPeriodoFuncionario').addEventListener('change',(e)=>{
    const v = e.target.value;
    document.getElementById('rangeFuncionario').style.display = v==='range' ? 'inline-block' : 'none';
    aplicarFiltroFuncionario(id, v);
  });
  document.getElementById('aplicarFiltroFuncionario').addEventListener('click', ()=> aplicarFiltroFuncionario(id,'range'));
}

function aplicarFiltroFuncionario(id, tipo) {
  let inicio=null, fim=null;
  if (tipo === 'semana') {
    const hoje = new Date();
    const primeiro = new Date(hoje);
    primeiro.setDate(hoje.getDate() - (hoje.getDay() || 7) + 1);
    inicio = new Date(primeiro.setHours(0,0,0,0));
    fim = new Date(); fim.setHours(23,59,59,999);
  } else if (tipo === 'mes') {
    const hoje = new Date();
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    fim = new Date(hoje.getFullYear(), hoje.getMonth()+1, 0, 23,59,59,999);
  } else if (tipo === 'range') {
    const di = document.getElementById('filtroFuncionarioInicio')?.value;
    const df = document.getElementById('filtroFuncionarioFim')?.value;
    if (di && df) {
      inicio = new Date(di); inicio.setHours(0,0,0,0);
      fim = new Date(df); fim.setHours(23,59,59,999);
    }
  }
  // filtrar e redesenhar historico + grafico
  const pontos = lerPontos().filter(p=>p.funcionarioId === id);
  const filtrados = inicio && fim ? pontos.filter(p => new Date(p.entrada) >= inicio && new Date(p.entrada) <= fim) : pontos;
  // redesenhar histórico
  const historico = document.getElementById('historico');
  if (historico) {
    historico.innerHTML = "";
    filtrados.forEach((p,i)=>{
      const entrada = formatDateTime(p.entrada);
      const saida = p.saida ? formatDateTime(p.saida) : "Ainda não saiu";
      const horas = p.saida ? horasEntre(p.entrada, p.saida).toFixed(2) : "-";
      const li = document.createElement('li');
      li.textContent = `#${i+1} — Entrada: ${entrada} | Saída: ${saida} | Horas: ${horas} | Função: ${p.funcao}`;
      historico.appendChild(li);
    });
  }
  // redesenhar grafico
  const graficoEl = document.getElementById('graficoFuncionario');
  if (graficoEl) {
    const labels = filtrados.map(p => new Date(p.entrada).toLocaleDateString());
    const data = filtrados.map(p => p.saida ? +horasEntre(p.entrada, p.saida).toFixed(2) : 0);
    criarOuAtualizarChart(graficoEl, {
      type:'bar',
      data: { labels, datasets:[{ label: "Horas (h)", data }] },
      options: { responsive:true, maintainAspectRatio:false }
    }, `graf_func_${id}`);
  }
}

/* ---------- Página Relatório (relatorio.html) ---------- */
function atualizarRelatorio() {
  const pontos = lerPontos();
  const resumoDiv = document.getElementById('resumoFuncionarios');
  const pontosTotaisEl = document.getElementById('pontosTotais');
  const funcsPresentesEl = document.getElementById('funcionariosPresentes');
  const pendenciasEl = document.getElementById('pendenciasRelatorio');

  if (pontosTotaisEl) pontosTotaisEl.textContent = pontos.length;
  if (funcsPresentesEl) funcsPresentesEl.textContent = [...new Set(pontos.filter(p => p.saida).map(p=>p.nome))].length;
  if (pendenciasEl) pendenciasEl.textContent = pontos.filter(p=>!p.saida).length;

  if (resumoDiv) {
    resumoDiv.innerHTML = "";
    const funcs = lerFuncionarios();
    // mostrar por funcionario (últimos pontos)
    funcs.forEach(f=>{
      const pts = pontos.filter(p=>p.funcionarioId===f.id).slice(-5).reverse();
      const div = document.createElement('div');
      div.className = 'employee-item';
      div.innerHTML = `<strong>${f.nome}</strong> | Últimos: ${pts.map(p=> (p.entrada ? new Date(p.entrada).toLocaleString() : '') ).join(' ; ')}`;
      resumoDiv.appendChild(div);
    });
  }

  // grafico semanal (horas por dia para todos)
  const graf = document.getElementById('graficoSemana');
  if (!graf) return;
  // agrupar por dia
  const dias = {};
  pontos.forEach(p=>{
    const d = p.entrada.split('T')[0];
    if(!dias[d]) dias[d] = 0;
    if(p.saida) dias[d] += horasEntre(p.entrada, p.saida);
  });
  const labels = Object.keys(dias).sort();
  const data = labels.map(l => +dias[l].toFixed(2));
  criarOuAtualizarChart(graf, {
    type: 'line',
    data: { labels, datasets:[{ label: "Horas totais por dia", data }]},
    options: { responsive:true, maintainAspectRatio:false }
  }, 'rel_graf_semana');
}

/* ---------- Export CSV ---------- */
function exportarExcel() {
  const pontos = lerPontos();
  let csv = "Nome,Função,Encarregado,Entrada,Saída,Horas\n";
  pontos.forEach(p=>{
    const horas = p.saida ? horasEntre(p.entrada,p.saida).toFixed(2) : "";
    csv += `"${p.nome}","${p.funcao}","${p.encarregado}","${p.entrada}","${p.saida||''}","${horas}"\n`;
  });
  const blob = new Blob([csv],{type:"text/csv"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "relatorio.csv";
  link.click();
}

/* ---------- Mobile: Relógio / Entrada / Saída ---------- */
function atualizarRelogio() {
  const clock = document.getElementById("clock");
  if (clock) {
    const agora = new Date();
    const h = String(agora.getHours()).padStart(2,"0");
    const m = String(agora.getMinutes()).padStart(2,"0");
    clock.textContent = `${h}:${m}`;
  }
}
setInterval(atualizarRelogio, 1000);

let pontoEntradaRegistrado = false;

function baterEntradaMobile() {
  const funcao = document.getElementById("funcao")?.value;
  const encarregado = document.getElementById("encarregado")?.value;
  const nome = document.getElementById("funcionario")?.value;
  const msg = document.getElementById("mensagem");

  if (!funcao || !encarregado || !nome) {
    if (msg) { msg.innerText = "Preencha todos os campos!"; msg.style.color = "red"; }
    return;
  }

  // procurar funcionario cadastrado (opcional)
  const funcs = lerFuncionarios();
  let f = funcs.find(x => x.nome.toLowerCase() === nome.toLowerCase());
  if (!f) {
    // criar um registro mínimo para autorrelacionar
    f = adicionarFuncionario({ nome, cargo: "Não informado", departamento: "", email:"", telefone:"", endereco:{}, fotoBase64:"", documentosNomes:[] });
  }

  const agora = new Date().toISOString();
  adicionarPonto({ funcionarioId: f.id, nome: f.nome, funcao, encarregado, entradaIso: agora });

  pontoEntradaRegistrado = true;
  if (msg) { msg.innerText = `Entrada registrada para ${nome} (${funcao}).`; msg.style.color = "limegreen"; }

  const btnE = document.getElementById("btnEntrada");
  const btnS = document.getElementById("btnSaida");
  if (btnE) btnE.disabled = true;
  if (btnS) btnS.disabled = false;
}

function baterSaidaMobile() {
  if (!pontoEntradaRegistrado) {
    const msg = document.getElementById("mensagem");
    if (msg) msg.innerText = "Você precisa bater a entrada primeiro!";
    return;
  }
  const nome = document.getElementById("funcionario")?.value;
  const ok = registrarSaidaParaNome(nome);
  const msg = document.getElementById("mensagem");
  if (ok) {
    if (msg) { msg.innerText = `Saída registrada para ${nome}.`; msg.style.color = "limegreen"; }
    pontoEntradaRegistrado = false;
    document.getElementById("btnEntrada").disabled = false;
    document.getElementById("btnSaida").disabled = true;
  } else {
    if (msg) { msg.innerText = `Nenhuma entrada aberta encontrada para ${nome}.`; msg.style.color = "red"; }
  }
}

/* ---------- Formulário de cadastro (form.html) ---------- */
function initFormularioCadastro() {
  const form = document.getElementById("formFuncionario");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const cargo = document.getElementById("cargo").value;
    const departamento = document.getElementById("departamento").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const rua = document.getElementById("rua").value;
    const numero = document.getElementById("numero").value;
    const bairro = document.getElementById("bairro").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;
    const cep = document.getElementById("cep").value;

    const endereco = { rua, numero, bairro, cidade, estado, cep };

    const foto = document.getElementById("foto")?.files[0];
    const documentos = document.getElementById("documentos")?.files || [];

    const reader = new FileReader();
    reader.onload = function () {
      const funcionario = {
        nome,
        cargo,
        departamento,
        email,
        telefone,
        endereco,
        fotoBase64: reader.result || "",
        documentosNomes: Array.from(documentos).map(doc => doc.name || "")
      };
      adicionarFuncionario(funcionario);
      // mostrar lista atualizada
      exibirFuncionariosNoForm();
      form.reset();
    };
    if (foto) {
      reader.readAsDataURL(foto);
    } else {
      // sem foto
      const funcionario = {
        nome,
        cargo,
        departamento,
        email,
        telefone,
        endereco,
        fotoBase64: "",
        documentosNomes: Array.from(documentos).map(doc => doc.name || "")
      };
      adicionarFuncionario(funcionario);
      exibirFuncionariosNoForm();
      form.reset();
    }
  });
}

function exibirFuncionariosNoForm() {
  const lista = document.getElementById("listaFuncionarios");
  if (!lista) return;
  lista.innerHTML = "";
  const funcs = lerFuncionarios();
  funcs.forEach(f => {
    const item = document.createElement("li");
    item.innerHTML = `
      <strong>${f.nome}</strong> - ${f.cargo} (${f.departamento})<br>
      Email: ${f.email} | Telefone: ${f.telefone}<br>
      Endereço: ${f.endereco.rua || ''}, ${f.endereco.numero || ''} - ${f.endereco.bairro || ''}, ${f.endereco.cidade || ''} - ${f.endereco.estado || ''}, CEP ${f.endereco.cep || ''}<br>
      ${f.fotoBase64 ? `<img src="${f.fotoBase64}" alt="Foto de ${f.nome}" width="100"><br>` : ''}
      Documentos: ${f.documentosNomes ? f.documentosNomes.join(", ") : ''}
      <div style="margin-top:6px;">
        <button class="btn small" onclick="verFuncionarioDetalhe('${f.id}')">Ver</button>
        <button class="btn danger small" onclick="confirmDelete('${f.id}','${f.nome}')">Excluir</button>
      </div>
    `;
    lista.appendChild(item);
  });
}

/* ---------- Deleção com confirmação ---------- */
function confirmDelete(id, nome) {
  if (confirm(`Deseja realmente excluir o funcionário ${nome}? Isso removerá também todos os pontos associados.`)) {
    deletarFuncionario(id);
    alert(`Funcionário ${nome} removido.`);
  }
}

/* ---------- Inicialização ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar formulários/listas se existirem
  initFormularioCadastro();
  exibirFuncionariosNoForm?.();

  // ligar botões mobile se existirem
  const btnE = document.getElementById("btnEntrada");
  const btnS = document.getElementById("btnSaida");
  if (btnE) { btnE.addEventListener('click', baterEntradaMobile); }
  if (btnS) { btnS.addEventListener('click', baterSaidaMobile); }

  // Ativa funções conforme página
  if (document.getElementById('pontosHoje') || document.getElementById('graficoPontos')) {
    atualizarPainelAdmin();
  }
  if (document.getElementById('tabelaFuncionarios') || document.querySelector('main') && window.location.pathname.includes('/usuario/')) {
    atualizarFuncionariosLista();
  }
  if (document.getElementById('nomeFuncionario') || window.location.pathname.includes('/usuario/')) {
    atualizarPainelFuncionarioPagina();
  }
  if (document.getElementById('pontosTotais') || document.getElementById('graficoSemana')) {
    atualizarRelatorio();
  }
});

/* Expor funções para uso em HTML inline handlers */
window.baterEntrada = baterEntradaMobile;
window.baterSaida = baterSaidaMobile;
window.exportarExcel = exportarExcel;
window.confirmDelete = confirmDelete;
window.verFuncionarioDetalhe = verFuncionarioDetalhe;
window.abrirRelatorioFuncionario = abrirRelatorioFuncionario;
