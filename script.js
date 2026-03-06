// --- 1. DOM ELEMENTS ---
const authBtn = document.getElementById('authBtn');
const loginSection = document.getElementById('loginSection');
const dashboard = document.getElementById('dashboard');
const toStudySection = document.getElementById('toStudySection');
const navLinks = document.getElementById('navLinks');
const showCalc = document.getElementById('showCalc');
const showToStudy = document.getElementById('showToStudy');

// --- 2. SESSION MANAGEMENT ---
const checkSession = () => {
    const user = localStorage.getItem('studentSession');
    if (user) {
        loginSection.classList.add('hidden');
        dashboard.classList.remove('hidden');
        navLinks.classList.remove('hidden');
        authBtn.innerText = "Logout";
    } else {
        loginSection.classList.remove('hidden');
        dashboard.classList.add('hidden');
        toStudySection.classList.add('hidden');
        navLinks.classList.add('hidden');
        authBtn.innerText = "Login";
    }
};

// Login/Logout Actions
document.getElementById('loginBtn').addEventListener('click', () => {
    const id = document.getElementById('studentId').value;
    const pass = document.getElementById('studentPass').value;
    if (id.trim() && pass.trim()) {
        localStorage.setItem('studentSession', id);
        checkSession();
    } else {
        alert("Please enter credentials.");
    }
});

authBtn.addEventListener('click', () => {
    localStorage.removeItem('studentSession');
    checkSession();
});

// Navigation Toggles
showCalc.addEventListener('click', () => {
    dashboard.classList.remove('hidden');
    toStudySection.classList.add('hidden');
    showCalc.classList.add('active');
    showToStudy.classList.remove('active');
});

showToStudy.addEventListener('click', () => {
    dashboard.classList.add('hidden');
    toStudySection.classList.remove('hidden');
    showToStudy.classList.add('active');
    showCalc.classList.remove('active');
});

// --- 3. CALCULATION LOGIC ---
document.getElementById('confidence').addEventListener('input', (e) => {
    document.getElementById('confVal').innerText = e.target.value;
});

document.getElementById('readinessForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const tChapters = Number(document.getElementById('totalChapters').value) || 1;
    const rChapters = Number(document.getElementById('revisedChapters').value);
    const tTopics = Number(document.getElementById('totalTopics').value) || 1;
    const rTopics = Number(document.getElementById('revisedTopics').value);
    const tTests = Number(document.getElementById('totalTests').value) || 1;
    const aTests = Number(document.getElementById('attendedTests').value);
    const confidence = Number(document.getElementById('confidence').value);

    const chapterScore = (rChapters / tChapters) * 100;
    const topicScore = (rTopics / tTopics) * 100;
    const testScore = (aTests / tTests) * 100;
    const confScore = (confidence / 10) * 100;

    const finalRI = Math.round((chapterScore + topicScore + testScore + confScore) / 4);
    
    const display = document.getElementById('resultDisplay');
    const message = document.getElementById('statusMessage');
    display.innerText = `${finalRI}%`;

    if (finalRI >= 80) {
        message.innerText = "Excellent! You are exam-ready.";
        display.style.color = "#7a9e9f";
    } else if (finalRI >= 50) {
        message.innerText = "Good progress. Keep going!";
        display.style.color = "#b5a442";
    } else {
        message.innerText = "Focus on high-weightage topics.";
        display.style.color = "#2f3e46";
    }
});

// --- 4. TO-STUDY LIST LOGIC ---
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

addTodoBtn.addEventListener('click', () => {
    const topic = todoInput.value.trim();
    if (topic) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <input type="checkbox" class="form-check-input">
            <span class="todo-text">${topic}</span>
            <button class="btn-remove">×</button>
        `;

        // Checkbox Logic
        li.querySelector('input').addEventListener('change', (e) => {
            li.querySelector('.todo-text').classList.toggle('completed', e.target.checked);
        });

        // Remove Logic
        li.querySelector('.btn-remove').addEventListener('click', () => {
            li.remove();
        });

        todoList.appendChild(li);
        todoInput.value = "";
    }
});

// Start app
checkSession();