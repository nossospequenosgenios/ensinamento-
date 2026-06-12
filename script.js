// ========== QUIZ MODAL ==========
function initQuiz() {
    const modal = document.getElementById('quizModal');
    const screens = document.querySelectorAll('.quiz-screen');
    const startBtn = document.getElementById('quizStart');
    const continueBtn = document.getElementById('quizContinue');
    const restartBtn = document.getElementById('quizRestart');
    const progressBar = document.getElementById('quizBar');
    const stepCounter = document.getElementById('quizStep');
    const loading = document.querySelector('.quiz-loading');
    const landing = document.getElementById('landing');

    if (!modal) return;

    const TOTAL_STEPS = 4;
    const answers = {};

    function showScreen(name) {
        screens.forEach(s => s.classList.remove('active'));
        const target = document.querySelector(`.quiz-screen[data-screen="${name}"]`);
        if (target) target.classList.add('active');

        // Esconder todas as perguntas 4 e mostrar a correta
        if (name === 'steps') {
            document.querySelectorAll('.quiz-step[data-step="4"]').forEach(s => s.classList.remove('active'));
            const persona = answers.publico;
            const personaStep = document.querySelector(`.quiz-step[data-step="4"][data-persona="${persona}"]`);
            if (personaStep) personaStep.classList.add('active');
        }
    }

    function goToStep(stepNumber) {
        document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));

        if (stepNumber === 4) {
            const persona = answers.publico;
            const target = document.querySelector(`.quiz-step[data-step="4"][data-persona="${persona}"]`);
            if (target) target.classList.add('active');
        } else {
            const target = document.querySelector(`.quiz-step[data-step="${stepNumber}"]`);
            if (target) target.classList.add('active');
        }

        progressBar.style.width = (stepNumber / TOTAL_STEPS) * 100 + '%';
        progressBar.style.background = ['var(--coral)', 'var(--sun)', 'var(--green)', 'var(--blue)'][stepNumber - 1] || 'var(--coral)';
        stepCounter.textContent = stepNumber;
    }

    function showLoading() {
        document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
        if (loading) loading.classList.add('active');
        progressBar.style.width = '100%';
    }

    function showResult() {
        const resultTitle = document.getElementById('resultTitle');
        const resultText = document.getElementById('resultText');

        const { publico, idade, desafio, futuro } = answers;
        let title = 'Plano perfeito para você!';
        let text = 'O kit tem exatamente o que você precisa.';

        // Mensagens baseadas na persona
        if (publico === 'professor' || publico === 'escola') {
            title = 'Kit ideal para a sua turma';
            text = 'Com base no seu perfil, você vai economizar horas de planejamento.';
        } else if (publico === 'mae' || publico === 'cuidador') {
            title = 'Plano ideal para sua família';
            text = 'Você vai ter em mãos meses de atividades prontas para aplicar em casa.';
        }

        if (desafio === 'telas') {
            text = 'Centenas de atividades testadas para tirar as crianças das telas de forma divertida.';
        } else if (desafio === 'planejamento') {
            text = 'Tudo organizado por idade e objetivo pedagógico. Imprime e aplica, sem perder tempo.';
        } else if (desafio === 'ideias') {
            text = 'São mais de 200 atividades variadas. Você nunca mais vai ouvir "estou entediado".';
        } else if (desafio === 'familia') {
            text = 'Brincadeiras em família que criam memórias inesquecíveis — longe das telas.';
        }

        // Mensagens específicas da última pergunta (variam por persona)
        // MÃE/PAI — "O que mais te frustra no dia a dia?"
        if (futuro === 'mae-cuida') {
            text = 'A tela virou "babá" porque não tinha alternativa melhor. Com 200 atividades prontas, você substitui o tablet sem crise — e ainda vê seu filho aprendendo de verdade.';
        } else if (futuro === 'mae-culpa') {
            text = 'Quando a criança não se engaja, a mãe se sente falhando. Esse kit tem atividades testadas que prendem a atenção — você aplica em 5 minutos e ele fica focado.';
        } else if (futuro === 'mae-aprende') {
            text = 'Ensinar em casa e não ver resultado é frustrante. Esse kit cobre coordenação, alfabetização e matemática por idade — você vê a evolução semana a semana.';
        }
        // PROFESSOR — "No fim de semana, o que mais te consome?"
        else if (futuro === 'prof-planeja') {
            text = 'Planejamento no fim de semana vira coisa de 15 minutos com material pronto. Você ganha o sábado de volta e entra em sala mais preparado.';
        } else if (futuro === 'prof-arquivos') {
            text = 'Aquela pasta cheia de PDF sem ordem acaba com seu tempo. Esse kit tem mais de 200 atividades organizadas por idade e tema — você acha o que precisa em segundos.';
        } else if (futuro === 'prof-invista') {
            text = 'Turma dispersa é o que mais cansa o professor. Esse kit tem atividades variadas e envolventes — você prende a atenção sem precisar brigar pelo foco.';
        }
        // CUIDADOR — "O que mais pega em você no trabalho?"
        else if (futuro === 'cuida-uma') {
            text = 'Falta de ideia é o problema número 1 de quem cuida. Esse kit garante meses de conteúdo novo — você nunca mais vai ficar sem o que fazer com a criança.';
        } else if (futuro === 'cuida-poucas') {
            text = 'Não precisa ser pedagoga pra oferecer atividades boas. Esse kit tem tudo organizado com objetivo claro — você aplica sem pensar, e a criança aprende enquanto brinca.';
        } else if (futuro === 'cuida-muitas') {
            text = 'Material pronto é o que economiza o seu tempo. Em 5 minutos você imprime e aplica — sobra tempo pra você também.';
        }
        // ESCOLA — "Qual é o maior desafio hoje?"
        else if (futuro === 'esc-orcamento') {
            text = 'Por R$ 27,80 (pagamento único) a escola tem mais de 200 atividades — equivale a 10 apostilas compradas separadamente. Custo por aluno ridiculamente baixo.';
        } else if (futuro === 'esc-planejamento') {
            text = 'Equipe sobrecarregada é o primeiro sinal de rotatividade. Esse kit devolve o tempo do professor — material pronto, planejamento em minutos.';
        } else if (futuro === 'esc-diferentes') {
            text = 'Idades misturadas é o cenário mais comum em creches. O material é organizado por faixa etária — cada professor acha o que precisa na hora.';
        }

        resultTitle.textContent = title;
        resultText.textContent = text;
        showScreen('result');
    }

    function finishQuiz() {
        modal.classList.add('hide');
        document.body.classList.remove('locked');
        setTimeout(() => {
            modal.style.display = 'none';
            landing.classList.add('visible');
            window.scrollTo({ top: 0 });
        }, 500);
    }

    function reset() {
        Object.keys(answers).forEach(k => delete answers[k]);
        document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        if (loading) loading.classList.remove('active');
        progressBar.style.width = '25%';
        showScreen('steps');
        goToStep(1);
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        showScreen('steps');
        goToStep(1);
    });

    document.querySelectorAll('.quiz-screen[data-screen="steps"] .quiz-option').forEach(option => {
        option.addEventListener('click', function () {
            const step = this.closest('.quiz-step');
            if (!step) return;
            const stepNum = parseInt(step.dataset.step, 10);
            const value = this.dataset.value;

            step.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');

            const field = stepNum === 1 ? 'publico' : stepNum === 2 ? 'idade' : stepNum === 3 ? 'desafio' : 'futuro';
            answers[field] = value;

            setTimeout(() => {
                if (stepNum < TOTAL_STEPS) {
                    goToStep(stepNum + 1);
                } else {
                    showLoading();
                    setTimeout(showResult, 1400);
                }
            }, 280);
        });
    });

    if (continueBtn) continueBtn.addEventListener('click', finishQuiz);
    if (restartBtn) restartBtn.addEventListener('click', reset);
}

initQuiz();

// ========== FADE-IN ==========
function initFadeIn() {
    const elements = document.querySelectorAll('.offer-card, .faq-item');
    elements.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
}

initFadeIn();

// ========== SCROLL SUAVE ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#topo') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 20;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });
}

initSmoothScroll();

// ========== FAQ ==========
function initFaq() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                items.forEach(other => {
                    if (other !== item && other.open) other.open = false;
                });
            }
        });
    });
}

initFaq();
