const app = {
    // 1. Dastur holati (State)
    state: {

        currentQ: 0,
        score: 0,
        timer: null,
        timeLeft: 20 * 60,
        selectedPlacement: null,
        currentAnswer: null // Tanlangan javobni saqlash uchun
    },

    // 2. Savollarni aralashtirish funksiyasi
    shuffleArray: function(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    },

    goToSection: function(id) {
        document.querySelectorAll('section').forEach(s => {
            s.classList.remove('active', 'fade-in');
            s.classList.add('hidden');
        });
        const target = document.getElementById(`section-${id}`);
        target.classList.remove('hidden');
        target.classList.add('active', 'fade-in');
        window.scrollTo(0, 0);
        if (id === 3) this.startTest();
    },

    // --- TESTNI BOSHLASH ---
    startTest: function() {
        this.shuffleArray(questions); // Savollar aralashadi
        this.state.currentQ = 0;
        this.state.score = 0;
        this.state.timeLeft = 20 * 60;
        this.renderQuestion();
        this.startTimer();
        document.getElementById('nextBtn').innerText = "KEYINGI >>";
    },

    startTimer: function() {
        clearInterval(this.state.timer);
        const timerEl = document.getElementById('timer');
        this.state.timer = setInterval(() => {
            this.state.timeLeft--;
            const m = Math.floor(this.state.timeLeft / 60);
            const s = this.state.timeLeft % 60;
            timerEl.innerText = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
            if (this.state.timeLeft <= 0) {
                clearInterval(this.state.timer);
                this.finishTest();
            }
        }, 1000);
    },

    renderQuestion: function() {
        const q = questions[this.state.currentQ];
        const container = document.getElementById('questionArea');
        document.getElementById('qProgress').innerText = `SAVOL ${this.state.currentQ + 1} / ${questions.length}`;
        document.getElementById('progressBar').style.width = `${((this.state.currentQ) / questions.length) * 100}%`;

        let html = `<div class="question-text">${q.q}</div><div class="options-grid">`;
        q.v.forEach((opt, idx) => {
            html += `<div class="option-card" onclick="app.selectOption(${idx}, this)">
                        <div class="radio-custom"></div>
                        <span>${opt}</span>
                     </div>`;
        });
        html += `</div>`;
        container.innerHTML = html;
        document.getElementById('nextBtn').disabled = true;
    },

    selectOption: function(idx, el) {
        document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        this.state.currentAnswer = idx;
        document.getElementById('nextBtn').disabled = false;
    },

    nextQuestion: function() {
        if (this.state.currentAnswer === questions[this.state.currentQ].a) {
            this.state.score++;
        }
        this.state.currentQ++;
        if (this.state.currentQ >= questions.length) {
            this.finishTest();
        } else {
            this.renderQuestion();
        }
    },

    finishTest: function() {
        clearInterval(this.state.timer);
        this.calculateResults();
        this.goToSection(4);
    },

    calculateResults: function() {
        const score = this.state.score;
        const total = questions.length;
        const percent = Math.round((score / total) * 100);

        let grade = 'F', colorClass = 'grade-F', msg = "Asoslarni o'rganish kerak.";
        if (percent >= 90) { grade = 'A'; colorClass = 'grade-A'; msg = "A'lo! Siz Python Pro."; }
        else if (percent >= 75) { grade = 'B'; colorClass = 'grade-B'; msg = "Yaxshi natija."; }
        else if (percent >= 60) { grade = 'C'; colorClass = 'grade-C'; msg = "O'rtacha."; }

        document.getElementById('finalScore').innerText = `${score} / ${total}`;
        const badge = document.getElementById('gradeBadge');
        badge.className = `grade-badge ${colorClass}`;
        badge.innerText = grade;
        document.getElementById('analysisText').innerText = `Natija: ${percent}%. ${msg}`;
    },

    selectPlacement: function(type, el) {
        this.state.selectedPlacement = type;
        document.querySelectorAll('.placement-card').forEach(c => c.classList.remove('selected-p', 'selected-b'));
        el.classList.add(type.includes('Boshidan') ? 'selected-b' : 'selected-p');
        document.getElementById('submitResultBtn').disabled = false;
    },

    submitResults: function() {
        const btn = document.getElementById('submitResultBtn');
        btn.style.display = 'none';
        const message = document.getElementById('successMsg');
        message.textContent = 'Tanlov: ' + this.state.selectedPlacement + '. Natija hech qayerga yuborilmadi.';
        message.style.display = 'block';
    }
};
