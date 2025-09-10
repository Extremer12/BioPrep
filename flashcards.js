import React, { useState } from 'react';

const Flashcards = ({ flashcards }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    const handleNext = () => {
        setShowAnswer(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % flashcards.length);
    };

    const handlePrev = () => {
        setShowAnswer(false);
        setCurrentIndex((prevIndex) => (prevIndex - 1 + flashcards.length) % flashcards.length);
    };

    const handleShowAnswer = () => {
        setShowAnswer(true);
    };

    return (
        <div className="flashcard-container">
            <div className="flashcard-display">
                <div className="flashcard-text">
                    {flashcards[currentIndex].question}
                </div>
                {showAnswer && (
                    <div className="flashcard-answer">
                        {flashcards[currentIndex].answer}
                    </div>
                )}
            </div>
            <div className="flashcard-controls">
                <button className="btn-nav" onClick={handlePrev} disabled={currentIndex === 0}>
                    Anterior
                </button>
                <button className="btn-nav" onClick={handleNext}>
                    Siguiente
                </button>
                <button className="btn-answer" onClick={handleShowAnswer}>
                    Mostrar Respuesta
                </button>
            </div>
        </div>
    );
};

export default Flashcards;

// Reemplazo: versión en JS puro (sin React / JSX)
export function createFlashcards(containerIdOrTopic, maybeFlashcards) {
    let container = null;
    let flashcards = [];

    if (typeof containerIdOrTopic === 'string') {
        container = document.getElementById(containerIdOrTopic);
        flashcards = Array.isArray(maybeFlashcards) ? maybeFlashcards : (maybeFlashcards?.flashcards || []);
    } else if (containerIdOrTopic && typeof containerIdOrTopic === 'object') {
        flashcards = containerIdOrTopic.flashcards || [];
        container = document.getElementById('topicPage') || document.getElementById('homePage');
    }

    if (!container) return;
    container.innerHTML = '';

    if (!flashcards.length) {
        const wrap = document.createElement('div');
        wrap.className = 'flashcard-display';
        wrap.textContent = 'No hay flashcards disponibles.';
        container.appendChild(wrap);
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'flashcard-container';

    const display = document.createElement('div');
    display.className = 'flashcard-display';
    const text = document.createElement('div');
    text.className = 'flashcard-text';
    display.appendChild(text);
    wrapper.appendChild(display);

    let idx = 0;
    let showAnswer = false;

    const controls = document.createElement('div');
    controls.className = 'flashcard-controls';

    const prev = document.createElement('button');
    prev.className = 'btn-nav';
    prev.textContent = 'Anterior';
    prev.disabled = true;

    const next = document.createElement('button');
    next.className = 'btn-nav';
    next.textContent = 'Siguiente';

    const showBtn = document.createElement('button');
    showBtn.className = 'btn-answer';
    showBtn.textContent = 'Mostrar Respuesta';

    prev.addEventListener('click', () => {
        idx = Math.max(0, idx - 1);
        showAnswer = false;
        update();
    });
    next.addEventListener('click', () => {
        idx = Math.min(flashcards.length - 1, idx + 1);
        showAnswer = false;
        update();
    });
    showBtn.addEventListener('click', () => {
        showAnswer = true;
        update();
    });

    controls.appendChild(prev);
    controls.appendChild(next);
    controls.appendChild(showBtn);
    wrapper.appendChild(controls);
    container.appendChild(wrapper);

    function update() {
        const card = flashcards[idx];
        text.textContent = card?.question || `Tarjeta ${idx + 1}`;
        prev.disabled = idx === 0;
        next.disabled = idx === flashcards.length - 1;

        let ans = wrapper.querySelector('.flashcard-answer');
        if (showAnswer) {
            if (!ans) {
                ans = document.createElement('div');
                ans.className = 'flashcard-answer';
                ans.style.marginTop = '8px';
                ans.style.color = 'var(--muted)';
                wrapper.appendChild(ans);
            }
            ans.textContent = card?.answer || 'Sin respuesta.';
        } else if (ans) {
            ans.remove();
        }
    }

    update();
    return { container, updateState: update };
}