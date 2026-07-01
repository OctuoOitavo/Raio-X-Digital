// quiz.js — quiz "Real ou Fake?" (estado mantido em memória, sem localStorage)
document.addEventListener("DOMContentLoaded", function () {
  var panel = document.getElementById("quiz-panel");
  if (!panel) return;

  var questions = [
    {
      situation:
        "Você recebe no grupo da família um vídeo curto de um apresentador de telejornal anunciando um 'novo auxílio emergencial' com link para cadastro. A voz e o rosto parecem normais, mas os lábios ficam levemente fora de sincronia com o áudio em alguns trechos.",
      options: [
        "É real — apresentadores de TV sempre anunciam esse tipo de programa.",
        "Pode ser um deepfake — desincronia labial e um link de cadastro suspeito são sinais de alerta.",
        "Não importa, o importante é garantir a vaga rápido.",
      ],
      correct: 1,
      feedback:
        "Vídeos que pedem cadastro urgente em link externo, combinados com pequenas falhas de sincronia labial ou áudio 'robótico', são um padrão comum em golpes com deepfake. Antes de clicking, busque a notícia em fontes oficiais.",
    },
    {
      situation:
        "Uma foto viral mostra uma autoridade pública em uma situação constrangedora. As mãos da pessoa têm dedos em número e formato estranhos, e o fundo da imagem parece 'derretido' perto do cabelo.",
      options: [
        "É real — fotos não mentem.",
        "Provavelmente é gerada por IA — mãos e bordas malformadas são erros clássicos de geração de imagem.",
        "Só uma perícia policial pode dizer, não vale a pena olhar os detalhes.",
      ],
      correct: 1,
      feedback:
        "Modelos de geração de imagem ainda erram bastante em mãos, dentes, joias e nas bordas onde um objeto encontra o fundo. Esses detalhes valem mais do que a 'sensação geral' da imagem.",
    },
    {
      situation:
        "Uma notícia é publicada às 3h da manhã em um site desconhecido, sem nome de autor, alegando um escândalo enorme envolvendo uma empresa famosa. Em poucas horas, milhares de contas repetem exatamente a mesma frase de manchete.",
      options: [
        "É real, porque está bombando nas redes.",
        "O volume e a repetição idêntica de texto são sinais de propagação automatizada, não de veracidade.",
        "Se muita gente compartilhou, alguém já deve ter verificado.",
      ],
      correct: 1,
      feedback:
        "Redes de bots e contas automatizadas costumam replicar a mesma frase quase sem variação, em curto espaço de tempo, para simular consenso. Popularidade não é sinônimo de veracidade.",
    },
    {
      situation:
        "Você quer confirmar se um áudio de voz de um político pedindo doações via Pix é verdadeiro.",
      options: [
        "Envia o áudio para mais pessoas para 'ver o que elas acham'.",
        "Procura o assunto em sites de checagem de fatos e nos canais oficiais do político antes de repassar.",
        "Ignora completamente e não faz nada.",
      ],
      correct: 1,
      feedback:
        "Antes de repassar, o caminho mais seguro é buscar em agências de checagem de fatos e nos canais oficiais da pessoa citada. Pedidos de pagamento por Pix ou chave desconhecida são um forte sinal de golpe.",
    },
    {
      situation:
        "Um perfil novo, criado há 3 dias, com poucos seguidores, publica um 'furo de reportagem' exclusivo com fotos dramáticas antes de qualquer veículo de imprensa tradicional noticiar o fato.",
      options: [
        "Compartilha na hora, porque ser o primeiro a saber é importante.",
        "Verifica a idade do perfil, o histórico de publicações e se outras fontes confiáveis confirmam a informação antes de compartilhar.",
        "Comenta perguntando se é verdade e compartilha de qualquer forma.",
      ],
      correct: 1,
      feedback:
        "Perfis novos, sem histórico e sem outras fontes confirmando a informação, são um padrão clássico de desinformação coordenada. Checar a origem custa poucos segundos e evita espalhar boatos.",
    },
  ];

  var current = 0;
  var score = 0;
  var answered = false;

  var progressEl = panel.querySelector(".quiz-progress-text");
  var barFill = panel.querySelector(".bar-fill");
  var questionBox = panel.querySelector(".quiz-question");
  var optionsBox = panel.querySelector(".quiz-options");
  var feedbackBox = panel.querySelector(".quiz-feedback");
  var actionsBox = panel.querySelector(".quiz-actions");
  var resultBox = panel.querySelector(".quiz-result");
  var quizBody = panel.querySelector(".quiz-body");

  function renderQuestion() {
    answered = false;
    var q = questions[current];
    progressEl.textContent = "Caso " + (current + 1) + " de " + questions.length;
    barFill.style.width = (current / questions.length) * 100 + "%";

    questionBox.innerHTML = "<h3>Caso " + (current + 1) + "</h3><p>" + q.situation + "</p>";
    optionsBox.innerHTML = "";
    feedbackBox.textContent = "";
    actionsBox.innerHTML = "";

    q.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.type = "button";
      btn.textContent = opt;
      btn.addEventListener("click", function () { selectOption(idx, btn); });
      optionsBox.appendChild(btn);
    });
  }

  function selectOption(idx, btn) {
    if (answered) return;
    answered = true;
    var q = questions[current];
    var allBtns = optionsBox.querySelectorAll(".quiz-option");
    allBtns.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
      if (i === idx && idx !== q.correct) b.classList.add("wrong");
    });

    if (idx === q.correct) score++;
    feedbackBox.textContent = q.feedback;

    var nextBtn = document.createElement("button");
    nextBtn.className = "btn btn-solid";
    nextBtn.type = "button";
    nextBtn.textContent = current < questions.length - 1 ? "Próximo caso →" : "Ver resultado →";
    nextBtn.addEventListener("click", function () {
      current++;
      if (current < questions.length) {
        renderQuestion();
      } else {
        renderResult();
      }
    });
    actionsBox.appendChild(nextBtn);
  }

  function renderResult() {
    barFill.style.width = "100%";
    progressEl.textContent = "Concluído";
    questionBox.innerHTML = "";
    optionsBox.innerHTML = "";
    feedbackBox.textContent = "";
    actionsBox.innerHTML = "";

    var pct = Math.round((score / questions.length) * 100);
    var msg;
    if (pct === 100) {
      msg = "Olho treinado. Você identificou todos os sinais de alerta corretamente.";
    } else if (pct >= 60) {
      msg = "Bom faro. Revise os casos que errou para fixar os sinais de alerta.";
    } else {
      msg = "Vale revisar a seção de Deepfakes e Fake News antes de continuar navegando por aí.";
    }

    resultBox.hidden = false;
    resultBox.innerHTML =
      '<p class="mono" style="color:var(--text-faint);letter-spacing:.08em;text-transform:uppercase;">Resultado final</p>' +
      '<div class="score">' + score + "/" + questions.length + "</div>" +
      "<p>" + msg + "</p>" +
      '<button class="btn btn-solid" id="quiz-restart" type="button">Refazer o teste</button>';

    document.getElementById("quiz-restart").addEventListener("click", function () {
      current = 0;
      score = 0;
      resultBox.hidden = true;
      renderQuestion();
    });
  }

  renderQuestion();
});
