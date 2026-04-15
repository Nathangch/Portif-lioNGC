// --- Typing Effect ---
const textsToType = [
    "Desenvolvedor Web Front-end.",
    "Criando interfaces interativas.",
    "Apaixonado por UI/UX e Games.",
    "Transformando ideias em código."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedTextElement = document.getElementById("typed-text");
const typingSpeed = 100;
const deletingSpeed = 50;
const delayBetweenTexts = 2000;

function typeEffect() {
    const currentText = textsToType[textIndex];
    
    if (isDeleting) {
        typedTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentText.length) {
        speed = delayBetweenTexts;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textsToType.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeEffect, 1000);
});

// --- Scroll Animation (Intersection Observer) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.section-fade').forEach(section => {
    observer.observe(section);
});

// --- Particles Background (Tech Vibe) ---
const canvas = document.getElementById('particles-bg');
const ctx = canvas.getContext('2d');

let particlesArray = [];
let w, h;

function initCanvas() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

initCanvas();
window.addEventListener('resize', initCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = Math.random() > 0.5 ? 'rgba(0, 255, 204, 0.4)' : 'rgba(176, 38, 255, 0.4)';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > w) this.speedX *= -1;
        if (this.y < 0 || this.y > h) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (w * h) / 10000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, w, h);
    
    // Draw lines between nearby particles
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 - distance/1000})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// --- Smooth Scrolling for Navbar Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute('href'));
        if(targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// --- Sidebar Tools ---
const sidebar = document.getElementById('tools-sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const closeSidebar = document.getElementById('close-sidebar');

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.add('open');
});

closeSidebar.addEventListener('click', () => {
    sidebar.classList.remove('open');
});

// Sidebar Tabs Logic
const toolTabs = document.querySelectorAll('.tool-tab');
const toolPanels = document.querySelectorAll('.tool-panel');

toolTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        toolTabs.forEach(t => t.classList.remove('active'));
        toolPanels.forEach(p => p.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(`tool-${tab.dataset.target}`).classList.add('active');
    });
});

// --- Calculator Logic ---
let calcDisplay = document.getElementById('calc-display');
window.calcAppend = function(val) {
    if (calcDisplay.value === 'Erro') calcDisplay.value = '';
    calcDisplay.value += val;
}
window.calcClear = function() {
    calcDisplay.value = '';
}
window.calcEval = function() {
    try {
        calcDisplay.value = eval(calcDisplay.value) || '';
    } catch (e) {
        calcDisplay.value = 'Erro';
    }
}

// --- Notepad Logic ---
const notepad = document.getElementById('notepad');
const noteTitle = document.getElementById('note-title');
const saveNotesBtn = document.getElementById('save-notes');
const savedNotesList = document.getElementById('saved-notes-list');

let savedNotes = JSON.parse(localStorage.getItem('nathan_multi_notas')) || [];

function renderSavedNotes() {
    savedNotesList.innerHTML = '';
    
    if (savedNotes.length === 0) {
        savedNotesList.innerHTML = '<span style="color:var(--text-muted); font-size:0.8rem;">Nenhuma nota salva.</span>';
        return;
    }
    
    savedNotes.forEach((note, index) => {
        const div = document.createElement('div');
        div.className = 'saved-note-item';
        div.innerHTML = `
            <div class="saved-note-info" onclick="loadNote(${index})">
                <div class="saved-note-title">${note.title || 'Sem título'} <i class="fa-regular fa-file-lines"></i></div>
                <div class="saved-note-date">${note.date}</div>
            </div>
            <div class="saved-note-actions">
                <button onclick="deleteNote(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        savedNotesList.appendChild(div);
    });
}

window.loadNote = function(index) {
    noteTitle.value = savedNotes[index].title;
    notepad.value = savedNotes[index].content;
};

window.deleteNote = function(index) {
    savedNotes.splice(index, 1);
    localStorage.setItem('nathan_multi_notas', JSON.stringify(savedNotes));
    renderSavedNotes();
};

saveNotesBtn.addEventListener('click', () => {
    const titleVal = noteTitle.value.trim();
    const contentVal = notepad.value.trim();
    
    if (!contentVal) return; // avoid saving empty notes
    
    const now = new Date();
    const dateStr = now.toLocaleDateString() + ' às ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    savedNotes.unshift({
        title: titleVal,
        content: contentVal,
        date: dateStr
    });
    
    localStorage.setItem('nathan_multi_notas', JSON.stringify(savedNotes));
    
    noteTitle.value = '';
    notepad.value = '';
    
    const originalText = saveNotesBtn.innerHTML;
    saveNotesBtn.innerHTML = '<i class="fa-solid fa-check"></i> Nota Salva!';
    renderSavedNotes();
    
    setTimeout(() => { saveNotesBtn.innerHTML = originalText; }, 2000);
});

renderSavedNotes();

// --- Task List Logic ---
const taskInput = document.getElementById('new-task');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('nathan_tarefas')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');
        
        li.innerHTML = `
            <div>
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
                <span style="cursor:pointer" onclick="toggleTask(${index})">${task.text}</span>
            </div>
            <button onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
        `;
        taskList.appendChild(li);
    });
    localStorage.setItem('nathan_tarefas', JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        taskInput.value = '';
        renderTasks();
    }
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

window.toggleTask = function(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};

window.deleteTask = function(index) {
    tasks.splice(index, 1);
    renderTasks();
};

renderTasks();

// --- SQL Quest Logic ---
let dbState = [
    { id: 1, planta: "Trigo", quantidade: 10 },
    { id: 2, planta: "Cenoura", quantidade: 0 },
    { id: 3, planta: "Girassol", quantidade: 5 }
];

const quests = [
    {
        id: "1",
        desc: "Uma praga invadiu os servidores da fazenda! Use <strong>SELECT * FROM colheita</strong> para descobrir o que nós já estocamos.",
        validate: (sql) => sql.toUpperCase().includes('SELECT * FROM COLHEITA'),
        action: null
    },
    {
        id: "2",
        desc: "Excelente! Agora precisamos de mais cenouras. Lance o drone regador atualizando o banco: <strong>UPDATE colheita SET quantidade = 50 WHERE planta = 'Cenoura'</strong>",
        validate: (sql) => {
            let uSQL = sql.toUpperCase();
            return uSQL.includes("UPDATE COLHEITA") && uSQL.includes("SET QUANTIDADE = 50") && uSQL.includes("WHERE PLANTA = 'CENOURA'");
        },
        action: () => {
            const item = dbState.find(u => u.planta.toUpperCase() === 'CENOURA');
            if (item) item.quantidade = 50;
        }
    },
    {
        id: "3",
        desc: "Que bom que germinaram! Mas as toupeiras comeram todo o Trigo. Remova-o do banco usando <strong>DELETE FROM colheita WHERE id = 1</strong>",
        validate: (sql) => {
            let uSQL = sql.toUpperCase();
            return uSQL.includes("DELETE FROM COLHEITA") && uSQL.includes("WHERE ID = 1");
        },
        action: () => {
            dbState = dbState.filter(u => u.id !== 1);
        }
    },
    {
        id: "Final",
        desc: "Automação reparada! Você provou ser um mestre nas Querys de DB. Explore os projetos reais abaixo.",
        validate: () => false
    }
];

let currentQuest = 0;

const sqlInput = document.getElementById('sql-input');
const runSqlBtn = document.getElementById('run-sql');
const sqlOutput = document.getElementById('sql-output');
const sqlMsg = document.getElementById('sql-msg');
const questIdEl = document.getElementById('quest-id');
const questDescEl = document.getElementById('quest-desc');
const questStatusEl = document.getElementById('quest-status');

function renderTable(data) {
    if (!data || data.length === 0) {
        return "<span style='color:var(--text-muted);'>[ Banco de Dados Vazio ]</span>";
    }
    const headers = Object.keys(data[0]);
    let html = '<table class="sql-table"><thead><tr>';
    headers.forEach(h => html += `<th>${h}</th>`);
    html += '</tr></thead><tbody>';
    data.forEach(row => {
        html += '<tr>';
        headers.forEach(h => html += `<td>${row[h]}</td>`);
        html += '</tr>';
    });
    html += '</tbody></table>';
    return html;
}

const restartGameBtn = document.getElementById('restart-game-btn');

function resetGame() {
    dbState = [
        { id: 1, planta: "Trigo", quantidade: 10 },
        { id: 2, planta: "Cenoura", quantidade: 0 },
        { id: 3, planta: "Girassol", quantidade: 5 }
    ];
    currentQuest = 0;
    sqlInput.disabled = false;
    sqlInput.value = '';
    sqlMsg.innerHTML = '<span style="color:var(--text-muted)">Sistema reiniciado. Aguardando comando...</span>';
    if(restartGameBtn) restartGameBtn.style.display = 'none';
    updateQuestUI();
    sqlOutput.innerHTML = renderTable(dbState);
}

if (restartGameBtn) {
    restartGameBtn.addEventListener('click', resetGame);
}

function updateQuestUI() {
    if (!questIdEl) return;
    const q = quests[currentQuest];
    questIdEl.innerText = q.id;
    questDescEl.innerHTML = q.desc;
    
    if (q.id === "Final") {
        questStatusEl.innerText = "SISTEMA RESTAURADO";
        questStatusEl.style.background = "rgba(0, 255, 204, 0.2)";
        questStatusEl.style.color = "var(--accent-cyan)";
        sqlInput.disabled = true;
        if(restartGameBtn) restartGameBtn.style.display = 'block';
    } else {
        questStatusEl.innerText = "Pendente";
        questStatusEl.style.background = "rgba(255,77,77,0.2)";
        questStatusEl.style.color = "#ff4d4d";
        if(restartGameBtn) restartGameBtn.style.display = 'none';
    }
}

if(runSqlBtn) {
    runSqlBtn.addEventListener('click', () => {
        const sql = sqlInput.value.trim();
        if (!sql) {
            sqlMsg.innerHTML = '<span style="color:#ff4d4d">Erro 101: Script vazio! A máquina não sabe o que fazer.</span>';
            return;
        }
        
        const q = quests[currentQuest];
        if (q && typeof q.validate === 'function' && q.validate(sql)) {
            if (q.action) q.action();
            
            sqlMsg.innerHTML = '<span style="color:var(--accent-cyan)">> Sucesso! Drone executando protocolo... Tabela atualizada.</span>';
            sqlOutput.innerHTML = renderTable(dbState);
            
            currentQuest++;
            updateQuestUI();
            sqlInput.value = '';
        } else {
            if (sql.toUpperCase().includes('SELECT') && currentQuest > 0) {
                sqlMsg.innerHTML = '<span style="color:var(--accent-purple)">Consulta correta, mas não é a tarefa requerida. Verifique o Quest Log!</span>';
                sqlOutput.innerHTML = renderTable(dbState);
            } else {
                sqlMsg.innerHTML = '<span style="color:#ff4d4d">Erro de Sintaxe / Operação incorreta. Leia atentamente a quest!</span>';
            }
        }
    });

    updateQuestUI();
    sqlOutput.innerHTML = renderTable(dbState);
}
