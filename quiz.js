import React, { useState, useEffect } from 'react';

const Quiz = ({ questions, onQuizComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [quizCompleted, setQuizCompleted] = useState(false);

    const handleAnswer = (answer) => {
        setUserAnswers([...userAnswers, answer]);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setQuizCompleted(true);
            onQuizComplete(userAnswers);
        }
    };

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="quiz-container">
            {quizCompleted ? (
                <div className="quiz-results">
                    <h2>Resultados del Cuestionario</h2>
                    <p>Has completado el cuestionario.</p>
                    <p>Respuestas: {JSON.stringify(userAnswers)}</p>
                </div>
            ) : (
                <div className="quiz-question">
                    <h3>{currentQuestion.question}</h3>
                    <div className="quiz-options">
                        {currentQuestion.options.map((option, index) => (
                            <button key={index} onClick={() => handleAnswer(option)}>
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Quiz;

// Reemplazo: versión en JS puro (sin React / JSX)
export function createQuiz(containerIdOrTopic, maybeQuestions) {
    let container = null;
    let questions = [];

    if (typeof containerIdOrTopic === 'string') {
        container = document.getElementById(containerIdOrTopic);
        questions = Array.isArray(maybeQuestions) ? maybeQuestions : (maybeQuestions?.questions || []);
    } else if (containerIdOrTopic && typeof containerIdOrTopic === 'object') {
        questions = containerIdOrTopic.questions || [];
        container = document.getElementById('topicPage') || document.getElementById('homePage');
    }

    if (!container) return;
    if (!questions.length) {
        const el = document.createElement('div');
        el.className = 'quiz-container';
        el.textContent = 'No hay preguntas disponibles.';
        container.appendChild(el);
        return;
    }

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'quiz-container';

    let idx = 0;
    const result = [];

    const qTitle = document.createElement('div');
    qTitle.className = 'quiz-question-text';
    wrap.appendChild(qTitle);

    const opts = document.createElement('div');
    opts.className = 'quiz-options';
    wrap.appendChild(opts);

    const controls = document.createElement('div');
    controls.className = 'quiz-controls';
    const prev = document.createElement('button');
    prev.className = 'btn-nav';
    prev.textContent = 'Anterior';
    prev.disabled = true;
    const next = document.createElement('button');
    next.className = 'btn-nav';
    next.textContent = 'Siguiente';
    controls.appendChild(prev);
    controls.appendChild(next);
    wrap.appendChild(controls);

    prev.addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
    next.addEventListener('click', () => { idx = Math.min(questions.length - 1, idx + 1); render(); });

    container.appendChild(wrap);

    function render() {
        const q = questions[idx];
        qTitle.textContent = q.question || `Pregunta ${idx+1}`;
        opts.innerHTML = '';
        (q.options || []).forEach((opt, i) => {
            const b = document.createElement('button');
            b.className = 'quiz-option';
            b.textContent = opt;
            b.addEventListener('click', () => {
                result[idx] = opt;
                Array.from(opts.children).forEach(ch => ch.classList.remove('selected'));
                b.classList.add('selected');
            });
            opts.appendChild(b);
        });
        prev.disabled = idx === 0;
        next.disabled = idx === questions.length - 1;
    }
    render();
    return { getAnswers: () => result };
}