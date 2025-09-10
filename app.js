// This file initializes the application and manages user interactions.

import { createConceptMap } from './components/concept-map.js';
import { createFlashcards } from './components/flashcards.js';
import { createQuiz } from './components/quiz.js';

document.addEventListener('DOMContentLoaded', async () => {
    // cargar topics.json de forma segura
    let topics = [];
    try {
        const resp = await fetch('./data/topics.json');
        topics = await resp.json();
    } catch (err) {
        console.error('No se pudo cargar topics.json', err);
        topics = [];
    }

    const homePage = document.getElementById('homePage');
    const ejePage = document.getElementById('ejePage');
    const topicPage = document.getElementById('topicPage');
    const examPage = document.getElementById('examPage');
    const progressPage = document.getElementById('progressPage');

    // util: añade listener sólo si el elemento existe
    const safeAddListener = (el, evt, fn) => { if (el) el.addEventListener(evt, fn); };

    const examBtn = document.getElementById('examBtn');
    const progressBtn = document.getElementById('progressBtn');

    safeAddListener(examBtn, 'click', () => {
        homePage.style.display = 'none';
        examPage.style.display = 'block';
    });

    safeAddListener(progressBtn, 'click', () => {
        homePage.style.display = 'none';
        progressPage.style.display = 'block';
    });

    // Ejes (tarjetas) - si existen
    const eje1Card = document.getElementById('eje1Card');
    const eje2Card = document.getElementById('eje2Card');

    const showEje = (ejeIndex) => {
        // ocultar home y mostrar eje
        homePage.style.display = 'none';
        ejePage.style.display = 'block';
        topicPage.style.display = 'none';

        // simple agrupación: eje 1 => topics id 1..2, eje 2 => id >=3
        const ejeTopics = topics.filter(t => ejeIndex === 1 ? t.id <= 2 : t.id >= 3);

        // construir contenido
        ejePage.innerHTML = `
            <div class="home-card" style="margin-bottom:12px;">
                <button id="backToHomeDynamic" class="btn btn-progress">← Volver</button>
                <h2 style="margin-top:8px;">Eje N°${ejeIndex}</h2>
                <p class="section-subtitle">Temas del eje ${ejeIndex}</p>
            </div>
            <div class="home-grid" id="ejeTopicsList"></div>
        `;

        const backBtn = document.getElementById('backToHomeDynamic');
        safeAddListener(backBtn, 'click', () => {
            ejePage.style.display = 'none';
            homePage.style.display = 'block';
        });

        const list = document.getElementById('ejeTopicsList');
        if (!list) return;
        list.innerHTML = '';
        if (!ejeTopics.length) {
            list.innerHTML = '<div class="home-card">No hay temas disponibles.</div>';
            return;
        }

        ejeTopics.forEach(t => {
            const card = document.createElement('div');
            card.className = 'home-card topic-card';
            card.dataset.topicId = t.id;
            card.innerHTML = `
                <div style="display:flex;align-items:center;gap:12px">
                    <div class="icon-display">📚</div>
                    <div>
                        <h3 style="margin:0;">${t.title}</h3>
                        <p style="margin:6px 0 0;color:var(--muted);font-size:13px">${t.description}</p>
                    </div>
                </div>
            `;
            list.appendChild(card);

            // abrir topic al click
            safeAddListener(card, 'click', () => showTopic(t));
        });
    };

    const showTopic = (topic) => {
        // hide other pages
        homePage.style.display = 'none';
        ejePage.style.display = 'none';
        topicPage.style.display = 'block';

        topicPage.innerHTML = `
            <div class="home-card" style="margin-bottom:12px;">
                <button id="backToEjeDynamic" class="btn btn-progress">← Volver al eje</button>
                <h2 style="margin-top:8px;">${topic.title}</h2>
                <p class="section-subtitle">${topic.description}</p>
            </div>

            <div class="summary-card">
                <h3>Recursos</h3>
                <ul id="resourceList" class="feature-list"></ul>
            </div>

            <div class="concept-map">
                <h4>Mapa conceptual</h4>
                <div id="conceptMap"></div>
            </div>
        `;

        const backToEjeBtn = document.getElementById('backToEjeDynamic');
        safeAddListener(backToEjeBtn, 'click', () => {
            topicPage.style.display = 'none';
            ejePage.style.display = 'block';
        });

        // recursos
        const resourceList = document.getElementById('resourceList');
        if (resourceList && Array.isArray(topic.resources)) {
            topic.resources.forEach(r => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${r.link}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-blue)">${r.type}: ${r.link}</a>`;
                resourceList.appendChild(li);
            });
        }

        // inicializar mapa conceptual si la función existe y la librería está disponible
        try {
            if (typeof createConceptMap === 'function') {
                // createConceptMap should accept (containerId, topic) or similar
                // try common signatures
                createConceptMap('conceptMap', topic);
            } else {
                // fallback: mostrar texto
                const cm = document.getElementById('conceptMap');
                if (cm) cm.innerHTML = '<div style="color:var(--muted);padding:8px">Mapa no disponible: createConceptMap no está implementado.</div>';
            }
        } catch (err) {
            console.error('Error al inicializar createConceptMap', err);
            const cm = document.getElementById('conceptMap');
            if (cm) cm.innerHTML = '<div style="color:var(--muted);padding:8px">Error al renderizar mapa.</div>';
        }
    };

    // registrar clicks en tarjetas de ejes (si existen)
    safeAddListener(eje1Card, 'click', () => showEje(1));
    safeAddListener(eje2Card, 'click', () => showEje(2));

    // Initialize components if available (guardado para evitar excepciones)
    try { if (typeof createConceptMap === 'function') createConceptMap(); } catch(e){ console.warn(e); }
    try { if (typeof createFlashcards === 'function') createFlashcards(); } catch(e){ console.warn(e); }
    try { if (typeof createQuiz === 'function') createQuiz(); } catch(e){ console.warn(e); }
});