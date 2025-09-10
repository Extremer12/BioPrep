export function createConceptMap(containerId, topic = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // limpias el contenedor
    container.innerHTML = '';
    container.style.position = 'relative';

    // If cytoscape is available and the data uses elements, use it
    if (window.cytoscape && (topic.elements || topic.nodes)) {
        try {
            const elements = topic.elements || topic.nodes;
            // create a new cy instance inside the container
            const cy = window.cytoscape({
                container,
                elements,
                style: [
                    {
                        selector: 'node',
                        style: {
                            'background-color': '#6FB1FC',
                            'label': 'data(label)',
                            'color': '#fff',
                            'text-valign': 'center',
                            'text-halign': 'center',
                            'font-size': 12,
                            'border-width': 2,
                            'border-color': '#fff'
                        }
                    },
                    {
                        selector: 'edge',
                        style: {
                            'width': 2,
                            'line-color': '#9b8cff',
                            'target-arrow-color': '#9b8cff',
                            'target-arrow-shape': 'triangle'
                        }
                    }
                ],
                layout: { name: 'cose', padding: 10 }
            });
            return cy;
        } catch (err) {
            console.warn('cytoscape init failed, falling back to DOM layout', err);
        }
    }

    // Fallback: simple radial DOM map using topic.title + topic.resources (no external lib)
    const nodes = [];
    // center node
    nodes.push({ id: 'center', label: topic.title || 'Tema' });
    // child nodes from conceptMap, elements, or resources
    if (Array.isArray(topic.conceptMap) && topic.conceptMap.length) {
        topic.conceptMap.forEach((n, i) => nodes.push({ id: `n${i}`, label: n.text || n.label || String(n) }));
    } else if (Array.isArray(topic.resources) && topic.resources.length) {
        topic.resources.forEach((r, i) => nodes.push({ id: `r${i}`, label: r.type || `Recurso ${i+1}` }));
    } else {
        // fallback demo nodes
        for (let i = 1; i <= 4; i++) nodes.push({ id: `d${i}`, label: `Concepto ${i}` });
    }

    // create svg for lines
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    container.appendChild(svg);

    // node layer
    const layer = document.createElement('div');
    layer.style.position = 'relative';
    layer.style.width = '100%';
    layer.style.minHeight = '320px';
    container.appendChild(layer);

    // layout
    const rect = layer.getBoundingClientRect();
    const width = Math.max(rect.width, 600);
    const height = Math.max(rect.height, 360);
    const cx = width / 2;
    const cyPos = height / 2.6;

    const positions = {};
    const total = nodes.length;
    nodes.forEach((n, idx) => {
        const angle = (idx / total) * Math.PI * 2;
        const r = idx === 0 ? 0 : 90 + (idx % 6) * 30;
        const x = cx + Math.cos(angle) * r;
        const y = cyPos + Math.sin(angle) * r;
        positions[n.id] = { x, y, label: n.label };
    });

    // create DOM nodes and store refs
    Object.keys(positions).forEach(id => {
        const p = positions[id];
        const el = document.createElement('div');
        el.className = id === 'center' ? 'concept-node center' : `concept-node`;
        el.dataset.id = id;
        el.textContent = p.label;
        el.style.position = 'absolute';
        el.style.left = `${p.x}px`;
        el.style.top = `${p.y}px`;
        layer.appendChild(el);
    });

    // draw simple straight lines from center to others
    const containerRect = container.getBoundingClientRect();
    const centerEl = layer.querySelector('[data-id="center"]');
    const centerRect = centerEl.getBoundingClientRect();
    const centerX = centerRect.left + centerRect.width / 2 - containerRect.left;
    const centerY = centerRect.top + centerRect.height / 2 - containerRect.top;

    Object.keys(positions).forEach(id => {
        if (id === 'center') return;
        const el = layer.querySelector(`[data-id="${id}"]`);
        const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2 - containerRect.left;
        const y = r.top + r.height / 2 - containerRect.top;
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', centerX);
        line.setAttribute('y1', centerY);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y);
        line.setAttribute('class', 'concept-line');
        svg.appendChild(line);
    });

    return { container, layer, svg };
}