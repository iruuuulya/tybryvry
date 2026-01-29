// Глобальные константы
const CORRECT_ANSWERS = {
    // Базы данных
    'db_q1': 'b', // SQL
    'db_q2': 'b', // SELECT
    'db_practical': 'CREATE TABLE Студенты (id INT, name TEXT, grade INT);',
    
    // Программное обеспечение
    'soft_q1': 'b', // Системное ПО
    'soft_q2': 'a', // Драйвер
    'soft_practical': 'операционная система, драйверы устройств, утилиты',
    
    // Текстовые редакторы
    'text_q1': 'b', // По ширине
    'text_q2': 'b', // Ctrl+C
    'text_practical': 'Выделить текст, нажать кнопку нумерации или выбрать формат списка',
    
    // Excel
    'excel_q1': 'b', // $A$1
    'excel_q2': 'a', // SUM
    'excel_practical': '=СРЗНАЧ(A1:A10)'
};

// База знаний для чат-помощника
const KNOWLEDGE_BASE = {
    'sql': {
        question: /sql|язык запросов|база данных/i,
        answer: "SQL (Structured Query Language) — язык структурированных запросов для работы с реляционными базами данных. Основные команды: SELECT (выборка), INSERT (вставка), UPDATE (обновление), DELETE (удаление).",
        topic: "Базы данных"
    },
    'таблица': {
        question: /создать таблицу|create table|таблиц/i,
        answer: "Чтобы создать таблицу в SQL, используйте команду: CREATE TABLE имя_таблицы (поле1 тип, поле2 тип, ...); Например: CREATE TABLE студенты (id INT, имя TEXT, оценка INT);",
        topic: "Базы данных"
    },
    'select': {
        question: /select|выбрать данные|запрос select/i,
        answer: "Команда SELECT используется для выборки данных из таблицы: SELECT * FROM таблица; или SELECT поле1, поле2 FROM таблица WHERE условие;",
        topic: "Базы данных"
    },
    'по': {
        question: /программное обеспечение|типы по|системное по|прикладное по/i,
        answer: "Типы ПО: 1) Системное (ОС, драйверы) — управляет аппаратурой; 2) Прикладное (офисные пакеты, браузеры) — для пользователей; 3) Инструментальное (компиляторы, IDE) — для разработки.",
        topic: "Программное обеспечение"
    },
    'драйвер': {
        question: /драйвер|устройство|управление устройством/i,
        answer: "Драйвер — программа, обеспечивающая взаимодействие операционной системы с конкретным устройством (принтер, видеокарта и т.д.).",
        topic: "Программное обеспечение"
    },
    'форматирование': {
        question: /выровнять текст|форматирование|выравнивание/i,
        answer: "Выравнивание текста: по левому краю (Ctrl+L), по центру (Ctrl+E), по правому краю (Ctrl+R), по ширине (Ctrl+J). В Word кнопки находятся на панели инструментов 'Абзац'.",
        topic: "Текстовые редакторы"
    },
    'копировать': {
        question: /копировать|ctrl c|скопировать текст/i,
        answer: "Для копирования текста: 1) Выделите текст; 2) Нажмите Ctrl+C; 3) Установите курсор в нужное место; 4) Нажмите Ctrl+V для вставки.",
        topic: "Текстовые редакторы"
    },
    'excel': {
        question: /excel|электронные таблицы|формула excel/i,
        answer: "Excel — программа для работы с электронными таблицами. Основные функции: =СУММ() — сложение, =СРЗНАЧ() — среднее значение, =ЕСЛИ() — условное выражение.",
        topic: "Электронные таблицы"
    },
    'сумма': {
        question: /сумма|сложить|функция суммы|sum/i,
        answer: "Функция суммы в Excel: =СУММ(диапазон). Например: =СУММ(A1:A10) сложит все числа в ячейках от A1 до A10.",
        topic: "Электронные таблицы"
    },
    'ссылка': {
        question: /абсолютная ссылка|\$a\$1|ссылка excel/i,
        answer: "Абсолютная ссылка в Excel фиксирует ячейку при копировании формулы. Обозначается знаком $: $A$1 — столбец и строка фиксированы, $A1 — фиксирован только столбец, A$1 — только строка.",
        topic: "Электронные таблицы"
    }
};

// Данные кроссворда
const CROSSWORD_DATA = {
    words: [
        {id: 1, word: "SQL", direction: "horizontal", start: {row: 0, col: 0}, clue: "Язык запросов к базам данных"},
        {id: 2, word: "DATABASE", direction: "vertical", start: {row: 0, col: 2}, clue: "Структурированный набор данных"},
        {id: 3, word: "EXCEL", direction: "horizontal", start: {row: 2, col: 0}, clue: "Программа для работы с электронными таблицами"},
        {id: 4, word: "SELECT", direction: "vertical", start: {row: 0, col: 4}, clue: "Команда SQL для выборки данных"},
        {id: 5, word: "WORD", direction: "horizontal", start: {row: 4, col: 0}, clue: "Текстовый процессор от Microsoft"},
        {id: 6, word: "FORMAT", direction: "vertical", start: {row: 4, col: 2}, clue: "Изменение внешнего вида текста или документа"},
        {id: 7, word: "LINUX", direction: "horizontal", start: {row: 6, col: 0}, clue: "Популярная операционная система с открытым кодом"},
        {id: 8, word: "SUM", direction: "vertical", start: {row: 6, col: 4}, clue: "Функция Excel для сложения чисел"},
        {id: 9, word: "DRIVER", direction: "horizontal", start: {row: 8, col: 0}, clue: "Программа для управления устройством"},
        {id: 10, word: "MOUSE", direction: "vertical", start: {row: 5, col: 9}, clue: "Устройство ввода для управления курсором"}
    ],
    gridSize: 10
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTheoryCards();
    initTasks();
    initChat();
    initCrossword();
    initProgress();
});

// 1. Навигация и анимации
function initNavigation() {
    // Анимация карточек
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card, .task-block, .theory-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Определение мобильного устройства
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        document.body.classList.add('mobile-device');
    }
}

// 2. Теория - сворачиваемые карточки
function initTheoryCards() {
    const theoryCards = document.querySelectorAll('.theory-card');
    theoryCards.forEach(card => {
        const toggleBtn = card.querySelector('.theory-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function() {
                card.classList.toggle('active');
                this.textContent = card.classList.contains('active') ? 'Свернуть' : 'Развернуть';
                
                // Отмечаем как прочитанное
                const theme = card.dataset.theme;
                if (theme && card.classList.contains('active')) {
                    markTheoryRead(theme);
                }
            });
        }
    });
}

// 3. Задания - проверка ответов
function initTasks() {
    if (!document.querySelector('.task-block')) return;
    
    // Восстановление сохраненных ответов
    restoreAnswers();
    
    // Обработчики для радиокнопок
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.addEventListener('change', function() {
            saveAnswer(this.name, this.value);
            updateTaskScore(this.closest('.task-block'));
        });
    });
    
    // Обработчики для практических заданий
    document.querySelectorAll('.check-practical').forEach(btn => {
        btn.addEventListener('click', function() {
            const taskId = this.dataset.task;
            const textarea = this.previousElementSibling;
            if (textarea && textarea.classList.contains('practical-answer')) {
                checkPracticalAnswer(taskId, textarea.value);
            }
        });
    });
    
    // Обработчик для проверки всех ответов
    const checkAllBtn = document.getElementById('checkAllBtn');
    if (checkAllBtn) {
        checkAllBtn.addEventListener('click', checkAllAnswers);
    }
    
    // Обработчик для сброса ответов
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetAllAnswers);
    }
}

function saveAnswer(question, answer) {
    localStorage.setItem(`answer_${question}`, answer);
}

function restoreAnswers() {
    // Восстановление радиокнопок
    document.querySelectorAll('input[type="radio"]').forEach(input => {
        const saved = localStorage.getItem(`answer_${input.name}`);
        if (saved === input.value) {
            input.checked = true;
            input.parentElement.classList.add('selected');
        }
    });
    
    // Восстановление текстовых ответов
    document.querySelectorAll('.practical-answer').forEach(textarea => {
        const taskId = textarea.nextElementSibling?.dataset?.task;
        if (taskId) {
            const saved = localStorage.getItem(`answer_${taskId}`);
            if (saved) textarea.value = saved;
        }
    });
    
    // Обновление счетчиков
    document.querySelectorAll('.task-block').forEach(updateTaskScore);
    updateTotalScore();
}

function checkPracticalAnswer(taskId, answer) {
    const correctAnswer = CORRECT_ANSWERS[taskId];
    const feedback = document.getElementById(`feedback_${taskId}`);
    const textarea = document.querySelector(`[data-task="${taskId}"]`).previousElementSibling;
    
    if (!correctAnswer || !feedback) return;
    
    // Простая проверка (можно усложнить)
    const userAnswer = answer.trim().toLowerCase();
    const correct = correctAnswer.toLowerCase();
    
    let isCorrect = false;
    
    // Для SQL-запросов проверяем ключевые слова
    if (taskId.includes('practical')) {
        if (taskId === 'db_practical') {
            isCorrect = userAnswer.includes('create table') && 
                       userAnswer.includes('студенты') &&
                       (userAnswer.includes('id') || userAnswer.includes('name') || userAnswer.includes('grade'));
        } else if (taskId === 'soft_practical') {
            const keywords = ['операционная система', 'драйвер', 'утилит'];
            isCorrect = keywords.some(keyword => userAnswer.includes(keyword));
        } else {
            isCorrect = Math.abs(userAnswer.length - correct.length) < 10; // Простая проверка
        }
    }
    
    if (isCorrect) {
        feedback.textContent = '✓ Верно! Отличная работа!';
        feedback.className = 'feedback correct';
        textarea.classList.add('correct');
        textarea.classList.remove('incorrect');
    } else {
        feedback.textContent = '✗ Пока не совсем верно. Попробуйте еще раз!';
        feedback.className = 'feedback incorrect';
        textarea.classList.add('incorrect');
        textarea.classList.remove('correct');
    }
    
    saveAnswer(taskId, answer);
    updateTaskScore(feedback.closest('.task-block'));
    updateTotalScore();
}

function updateTaskScore(taskBlock) {
    if (!taskBlock) return;
    
    const category = taskBlock.dataset.category;
    const radios = taskBlock.querySelectorAll('input[type="radio"]:checked');
    const practicals = taskBlock.querySelectorAll('.practical-answer');
    
    let correctCount = 0;
    let totalCount = radios.length;
    
    // Проверяем радиокнопки
    radios.forEach(radio => {
        if (CORRECT_ANSWERS[radio.name] === radio.value) {
            correctCount++;
            
            // Показываем фидбек
            const feedback = document.getElementById(`feedback_${radio.name}`);
            if (feedback) {
                feedback.textContent = '✓ Правильный ответ!';
                feedback.className = 'feedback correct';
            }
        } else {
            const feedback = document.getElementById(`feedback_${radio.name}`);
            if (feedback) {
                feedback.textContent = '✗ Неверно. Попробуйте еще раз.';
                feedback.className = 'feedback incorrect';
            }
        }
    });
    
    // Обновляем счетчик
    const scoreElement = taskBlock.querySelector('.score-value');
    if (scoreElement) {
        scoreElement.textContent = `${correctCount}/${totalCount}`;
    }
    
    // Сохраняем прогресс
    saveProgress(category, correctCount / totalCount);
}

function updateTotalScore() {
    const totalScore = document.getElementById('totalScore');
    const maxScore = document.getElementById('maxScore');
    
    if (!totalScore || !maxScore) return;
    
    let correct = 0;
    let total = 0;
    
    // Считаем все ответы
    Object.keys(CORRECT_ANSWERS).forEach(key => {
        total++;
        if (key.includes('_q')) {
            // Тестовые вопросы
            const saved = localStorage.getItem(`answer_${key}`);
            if (saved === CORRECT_ANSWERS[key]) correct++;
        }
    });
    
    totalScore.textContent = correct;
    maxScore.textContent = total;
    
    // Обновляем общий прогресс
    saveProgress('total', correct / total);
}

function checkAllAnswers() {
    document.querySelectorAll('.task-block').forEach(updateTaskScore);
    updateTotalScore();
    
    // Показываем уведомление
    alert('Все ответы проверены! Результаты сохранены.');
}

function resetAllAnswers() {
    if (confirm('Вы уверены, что хотите сбросить все ответы?')) {
        // Очищаем локальное хранилище
        Object.keys(CORRECT_ANSWERS).forEach(key => {
            localStorage.removeItem(`answer_${key}`);
        });
        
        // Сбрасываем форму
        document.querySelectorAll('input[type="radio"]').forEach(input => {
            input.checked = false;
            input.parentElement.classList.remove('selected');
        });
        
        document.querySelectorAll('.practical-answer').forEach(textarea => {
            textarea.value = '';
            textarea.classList.remove('correct', 'incorrect');
        });
        
        document.querySelectorAll('.feedback').forEach(feedback => {
            feedback.textContent = '';
            feedback.className = 'feedback';
        });
        
        document.querySelectorAll('.score-value').forEach(score => {
            score.textContent = '0/4';
        });
        
        updateTotalScore();
        alert('Все ответы сброшены!');
    }
}

// 4. Чат-помощник
function initChat() {
    const chatMessages = document.getElementById('chatMessages');
    const userQuestion = document.getElementById('userQuestion');
    const sendButton = document.getElementById('sendQuestion');
    const quickButtons = document.querySelectorAll('.quick-btn');
    const topicTags = document.querySelectorAll('.topic-tag');
    
    if (!chatMessages) return;
    
    // Статистика
    let questionsCount = parseInt(localStorage.getItem('help_questions_count') || '0');
    let helpfulAnswers = parseInt(localStorage.getItem('help_helpful_answers') || '0');
    
    updateStats();
    
    // Отправка вопроса
    sendButton?.addEventListener('click', sendQuestion);
    userQuestion?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendQuestion();
        }
    });
    
    // Быстрые вопросы
    quickButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.dataset.question;
            userQuestion.value = question;
            sendQuestion();
        });
    });
    
    // Тематические теги
    topicTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const topic = this.dataset.topic;
            userQuestion.value = `Расскажи о ${topic}`;
            sendQuestion();
        });
    });
    
    function sendQuestion() {
        const question = userQuestion.value.trim();
        if (!question) return;
        
        // Добавляем вопрос пользователя
        addMessage(question, 'user');
        userQuestion.value = '';
        questionsCount++;
        
        // Ищем ответ
        const answer = findAnswer(question);
        addMessage(answer, 'bot');
        
        if (answer.includes('✓') || !answer.includes('не знаю')) {
            helpfulAnswers++;
        }
        
        // Сохраняем статистику
        localStorage.setItem('help_questions_count', questionsCount.toString());
        localStorage.setItem('help_helpful_answers', helpfulAnswers.toString());
        updateStats();
        
        // Прокрутка вниз
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function findAnswer(question) {
        const lowerQuestion = question.toLowerCase();
        
        // Ищем по ключевым словам
        for (const [key, data] of Object.entries(KNOWLEDGE_BASE)) {
            if (data.question.test(lowerQuestion)) {
                return `✓ По теме "${data.topic}": ${data.answer}`;
            }
        }
        
        // Общий ответ, если не нашли
        return `🤔 Я не нашел точного ответа на ваш вопрос. Попробуйте использовать ключевые слова: SQL, таблица, форматирование, Excel, драйвер. Или задайте вопрос более конкретно.`;
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const now = new Date();
        const time = now.toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <div class="message-time">${time}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
    }
    
    function updateStats() {
        const questionsEl = document.getElementById('questionsCount');
        const helpfulEl = document.getElementById('helpfulAnswers');
        const topicEl = document.getElementById('commonTopic');
        
        if (questionsEl) questionsEl.textContent = questionsCount;
        if (helpfulEl) helpfulEl.textContent = helpfulAnswers;
        
        // Определяем популярную тему (упрощенно)
        const topics = ['SQL', 'Excel', 'Word', 'ПО'];
        if (topicEl) topicEl.textContent = topics[questionsCount % topics.length];
    }
}

// 5. Кроссворд
function initCrossword() {
    const crosswordGrid = document.getElementById('crosswordGrid');
    if (!crosswordGrid) return;
    
    let startTime = Date.now();
    let timerInterval;
    let solvedWords = new Set();
    let hintsUsed = 0;
    const maxHints = 3;
    
    // Инициализация сетки
    initGrid();
    startTimer();
    
    // Обработчики кнопок
    document.getElementById('checkCrossword')?.addEventListener('click', checkCrossword);
    document.getElementById('hintBtn')?.addEventListener('click', showHint);
    document.getElementById('resetCrossword')?.addEventListener('click', resetCrossword);
    document.getElementById('shareResult')?.addEventListener('click', shareResult);
    
    // Обработчики подсказок
    document.querySelectorAll('.clue-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.clue-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const word = this.dataset.word.toLowerCase();
            highlightWord(word);
            showWordHint(word);
        });
    });
    
    function initGrid() {
        crosswordGrid.innerHTML = '';
        
        // Создаем пустую сетку 10x10
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 10; col++) {
                const cell = document.createElement('div');
                cell.className = 'crossword-cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                // Проверяем, есть ли буква в этой клетке
                const letter = getLetterAtPosition(row, col);
                if (letter) {
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.maxLength = 1;
                    input.dataset.row = row;
                    input.dataset.col = col;
                    
                    input.addEventListener('input', function(e) {
                        this.value = this.value.toUpperCase();
                        moveToNextCell(this);
                        checkWordCompletion();
                    });
                    
                    input.addEventListener('keydown', function(e) {
                        handleCellNavigation(e, this);
                    });
                    
                    cell.appendChild(input);
                    
                    // Добавляем номер, если это начало слова
                    const wordNumber = getWordNumberAtPosition(row, col);
                    if (wordNumber) {
                        const numberSpan = document.createElement('span');
                        numberSpan.className = 'crossword-cell number';
                        numberSpan.textContent = wordNumber;
                        cell.appendChild(numberSpan);
                    }
                } else {
                    cell.classList.add('black');
                }
                
                crosswordGrid.appendChild(cell);
            }
        }
        
        // Восстанавливаем сохраненные ответы
        restoreCrosswordAnswers();
    }
    
    function getLetterAtPosition(row, col) {
        for (const word of CROSSWORD_DATA.words) {
            const {start, direction, word: text} = word;
            
            if (direction === 'horizontal' && row === start.row) {
                const colOffset = col - start.col;
                if (colOffset >= 0 && colOffset < text.length) {
                    return text[colOffset];
                }
            } else if (direction === 'vertical' && col === start.col) {
                const rowOffset = row - start.row;
                if (rowOffset >= 0 && rowOffset < text.length) {
                    return text[rowOffset];
                }
            }
        }
        return null;
    }
    
    function getWordNumberAtPosition(row, col) {
        for (const word of CROSSWORD_DATA.words) {
            if (word.start.row === row && word.start.col === col) {
                return word.id;
            }
        }
        return null;
    }
    
    function moveToNextCell(currentInput) {
        const row = parseInt(currentInput.dataset.row);
        const col = parseInt(currentInput.dataset.col);
        
        // Ищем следующую ячейку
        let nextRow = row;
        let nextCol = col + 1;
        
        if (nextCol >= 10) {
            nextCol = 0;
            nextRow++;
        }
        
        if (nextRow < 10) {
            const nextCell = document.querySelector(`.crossword-cell input[data-row="${nextRow}"][data-col="${nextCol}"]`);
            if (nextCell) {
                nextCell.focus();
            }
        }
    }
    
    function handleCellNavigation(e, input) {
        const row = parseInt(input.dataset.row);
        const col = parseInt(input.dataset.col);
        
        let nextRow = row;
        let nextCol = col;
        
        switch(e.key) {
            case 'ArrowLeft':
                nextCol--;
                break;
            case 'ArrowRight':
                nextCol++;
                break;
            case 'ArrowUp':
                nextRow--;
                break;
            case 'ArrowDown':
                nextRow++;
                break;
            case 'Backspace':
                if (input.value === '') {
                    // Переход к предыдущей ячейке при удалении
                    nextCol--;
                    if (nextCol < 0) {
                        nextCol = 9;
                        nextRow--;
                    }
                }
                break;
            default:
                return;
        }
        
        e.preventDefault();
        
        if (nextRow >= 0 && nextRow < 10 && nextCol >= 0 && nextCol < 10) {
            const nextCell = document.querySelector(`.crossword-cell input[data-row="${nextRow}"][data-col="${nextCol}"]`);
            if (nextCell) {
                nextCell.focus();
            }
        }
    }
    
    function checkWordCompletion() {
        CROSSWORD_DATA.words.forEach(word => {
            const {id, word: correctWord, start, direction} = word;
            let userWord = '';
            let allFilled = true;
            
            for (let i = 0; i < correctWord.length; i++) {
                let row, col;
                if (direction === 'horizontal') {
                    row = start.row;
                    col = start.col + i;
                } else {
                    row = start.row + i;
                    col = start.col;
                }
                
                const input = document.querySelector(`.crossword-cell input[data-row="${row}"][data-col="${col}"]`);
                if (input) {
                    userWord += input.value.toUpperCase();
                    if (!input.value) allFilled = false;
                }
            }
            
            if (allFilled) {
                const isCorrect = userWord === correctWord;
                const clueItem = document.querySelector(`.clue-item[data-word="${correctWord.toLowerCase()}"]`);
                
                if (isCorrect && !solvedWords.has(id)) {
                    solvedWords.add(id);
                    if (clueItem) clueItem.style.textDecoration = 'line-through';
                    updateSolvedCount();
                }
                
                // Подсвечиваем ячейки
                for (let i = 0; i < correctWord.length; i++) {
                    let row, col;
                    if (direction === 'horizontal') {
                        row = start.row;
                        col = start.col + i;
                    } else {
                        row = start.row + i;
                        col = start.col;
                    }
                    
                    const cell = document.querySelector(`.crossword-cell[data-row="${row}"][data-col="${col}"]`);
                    const input = cell?.querySelector('input');
                    
                    if (cell && input) {
                        cell.classList.remove('correct', 'incorrect');
                        if (isCorrect) {
                            cell.classList.add('correct');
                        } else if (allFilled) {
                            cell.classList.add('incorrect');
                        }
                    }
                }
            }
        });
        
        checkCrosswordCompletion();
        saveCrosswordProgress();
    }
    
    function checkCrossword() {
        CROSSWORD_DATA.words.forEach(word => {
            const {word: correctWord, start, direction} = word;
            
            for (let i = 0; i < correctWord.length; i++) {
                let row, col;
                if (direction === 'horizontal') {
                    row = start.row;
                    col = start.col + i;
                } else {
                    row = start.row + i;
                    col = start.col;
                }
                
                const input = document.querySelector(`.crossword-cell input[data-row="${row}"][data-col="${col}"]`);
                const cell = document.querySelector(`.crossword-cell[data-row="${row}"][data-col="${col}"]`);
                
                if (input && cell) {
                    const isCorrect = input.value.toUpperCase() === correctWord[i];
                    cell.classList.remove('correct', 'incorrect');
                    cell.classList.add(isCorrect ? 'correct' : 'incorrect');
                }
            }
        });
        
        updateScore();
    }
    
    function showHint() {
        if (hintsUsed >= maxHints) {
            alert('Вы использовали все подсказки!');
            return;
        }
        
        const activeClue = document.querySelector('.clue-item.active');
        if (!activeClue) {
            alert('Выберите слово в списке вопросов для подсказки.');
            return;
        }
        
        const word = activeClue.dataset.word.toLowerCase();
        const wordData = CROSSWORD_DATA.words.find(w => w.word.toLowerCase() === word);
        
        if (wordData) {
            // Показываем первую букву
            const {start, direction, word: text} = wordData;
            const row = start.row;
            const col = start.col;
            
            const input = document.querySelector(`.crossword-cell input[data-row="${row}"][data-col="${col}"]`);
            if (input && !input.value) {
                input.value = text[0];
                input.focus();
                moveToNextCell(input);
                checkWordCompletion();
            }
            
            hintsUsed++;
            updateHintsProgress();
            showWordHint(word);
        }
    }
    
    function showWordHint(word) {
        const hints = {
            'sql': 'Язык программирования для баз данных, 3 буквы',
            'database': 'Место хранения структурированных данных, 8 букв',
            'excel': 'Табличный процессор от Microsoft, 5 букв',
            'select': 'SQL команда для выборки данных, 6 букв',
            'word': 'Текстовый редактор от Microsoft, 4 буквы',
            'format': 'Изменение внешнего вида, 6 букв',
            'linux': 'Операционная система с пингвином, 5 букв',
            'sum': 'Функция сложения в Excel, 3 буквы',
            'driver': 'Программа для устройства, 6 букв',
            'mouse': 'Устройство ввода с кнопками, 5 букв'
        };
        
        const hintBox = document.getElementById('currentHint');
        if (hintBox) {
            hintBox.textContent = hints[word] || 'Выберите слово для подсказки.';
        }
    }
    
    function highlightWord(word) {
        const wordData = CROSSWORD_DATA.words.find(w => w.word.toLowerCase() === word);
        if (!wordData) return;
        
        const {start, direction, word: text} = wordData;
        
        // Сбрасываем предыдущее выделение
        document.querySelectorAll('.crossword-cell').forEach(cell => {
            cell.style.backgroundColor = '';
        });
        
        // Выделяем слово
        for (let i = 0; i < text.length; i++) {
            let row, col;
            if (direction === 'horizontal') {
                row = start.row;
                col = start.col + i;
            } else {
                row = start.row + i;
                col = start.col;
            }
            
            const cell = document.querySelector(`.crossword-cell[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.style.backgroundColor = '#e6fffa';
            }
        }
    }
    
    function updateSolvedCount() {
        const solvedEl = document.getElementById('solvedCount');
        if (solvedEl) {
            solvedEl.textContent = `${solvedWords.size}/${CROSSWORD_DATA.words.length}`;
        }
    }
    
    function updateScore() {
        let score = solvedWords.size * 10;
        score += Math.max(0, (maxHints - hintsUsed) * 5); // Бонус за неиспользованные подсказки
        
        const scoreEl = document.getElementById('score');
        if (scoreEl) {
            scoreEl.textContent = score;
        }
    }
    
    function updateHintsProgress() {
        const progress = (hintsUsed / maxHints) * 100;
        const progressEl = document.getElementById('hintProgress');
        const usedEl = document.getElementById('hintsUsed');
        
        if (progressEl) progressEl.style.width = `${progress}%`;
        if (usedEl) usedEl.textContent = hintsUsed;
    }
    
    function checkCrosswordCompletion() {
        if (solvedWords.size === CROSSWORD_DATA.words.length) {
            clearInterval(timerInterval);
            
            const timeElapsed = Math.floor((Date.now() - startTime) / 1000);
            const minutes = Math.floor(timeElapsed / 60);
            const seconds = timeElapsed % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            const completionMessage = document.getElementById('completionMessage');
            if (completionMessage) {
                document.getElementById('finalTime').textContent = timeString;
                document.getElementById('finalScore').textContent = document.getElementById('score').textContent;
                
                const accuracy = Math.round((solvedWords.size / CROSSWORD_DATA.words.length) * 100);
                document.getElementById('finalAccuracy').textContent = `${accuracy}%`;
                
                completionMessage.style.display = 'block';
            }
        }
    }
    
    function startTimer() {
        startTime = Date.now();
        timerInterval = setInterval(updateTimer, 1000);
    }
    
    function updateTimer() {
        const timeElapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(timeElapsed / 60);
        const seconds = timeElapsed % 60;
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const timerEl = document.getElementById('timer');
        if (timerEl) timerEl.textContent = timeString;
    }
    
    function resetCrossword() {
        if (confirm('Начать кроссворд заново? Текущий прогресс будет потерян.')) {
            clearInterval(timerInterval);
            solvedWords.clear();
            hintsUsed = 0;
            
            document.querySelectorAll('.crossword-cell input').forEach(input => {
                input.value = '';
                input.parentElement.classList.remove('correct', 'incorrect');
            });
            
            document.querySelectorAll('.clue-item').forEach(item => {
                item.style.textDecoration = '';
                item.classList.remove('active');
            });
            
            const completionMessage = document.getElementById('completionMessage');
            if (completionMessage) completionMessage.style.display = 'none';
            
            document.getElementById('solvedCount').textContent = '0/10';
            document.getElementById('score').textContent = '0';
            document.getElementById('hintsUsed').textContent = '0';
            document.getElementById('hintProgress').style.width = '0%';
            document.getElementById('currentHint').textContent = 'Выберите слово в кроссворде или вопрос в списке, чтобы увидеть подсказку.';
            
            localStorage.removeItem('crossword_answers');
            startTimer();
        }
    }
    
    function shareResult() {
        const time = document.getElementById('finalTime').textContent;
        const score = document.getElementById('finalScore').textContent;
        const accuracy = document.getElementById('finalAccuracy').textContent;
        
        const text = `🎉 Я разгадал кроссворд по информатике!\nВремя: ${time}\nОчки: ${score}\nТочность: ${accuracy}\n\nПопробуйте и вы: ${window.location.href}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Кроссворд по информатике',
                text: text,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(text).then(() => {
                alert('Результат скопирован в буфер обмена! Поделитесь с друзьями.');
            });
        }
    }
    
    function saveCrosswordProgress() {
        const answers = {};
        document.querySelectorAll('.crossword-cell input').forEach(input => {
            if (input.value) {
                const key = `${input.dataset.row}_${input.dataset.col}`;
                answers[key] = input.value;
            }
        });
        
        localStorage.setItem('crossword_answers', JSON.stringify(answers));
        localStorage.setItem('crossword_solved', JSON.stringify(Array.from(solvedWords)));
        localStorage.setItem('crossword_hints', hintsUsed.toString());
        localStorage.setItem('crossword_start_time', startTime.toString());
    }
    
    function restoreCrosswordAnswers() {
        const savedAnswers = localStorage.getItem('crossword_answers');
        const savedSolved = localStorage.getItem('crossword_solved');
        const savedHints = localStorage.getItem('crossword_hints');
        const savedTime = localStorage.getItem('crossword_start_time');
        
        if (savedAnswers) {
            const answers = JSON.parse(savedAnswers);
            Object.entries(answers).forEach(([key, value]) => {
                const [row, col] = key.split('_');
                const input = document.querySelector(`.crossword-cell input[data-row="${row}"][data-col="${col}"]`);
                if (input) {
                    input.value = value;
                }
            });
            
            // Проверяем заполненные слова
            setTimeout(checkWordCompletion, 100);
        }
        
        if (savedSolved) {
            solvedWords = new Set(JSON.parse(savedSolved));
            updateSolvedCount();
        }
        
        if (savedHints) {
            hintsUsed = parseInt(savedHints);
            updateHintsProgress();
        }
        
        if (savedTime) {
            startTime = parseInt(savedTime);
            // Корректируем время, если игра была прервана
            const timeElapsed = Math.floor((Date.now() - startTime) / 1000);
            if (timeElapsed > 3600) { // Больше часа
                startTime = Date.now();
            }
        }
        
        updateScore();
    }
}

// 6. Прогресс обучения
function initProgress() {
    updateProgressBars();
}

function markTheoryRead(topic) {
    const readTopics = JSON.parse(localStorage.getItem('theory_read') || '{}');
    readTopics[topic] = true;
    localStorage.setItem('theory_read', JSON.stringify(readTopics));
    updateProgressBars();
}

function saveProgress(category, value) {
    const progress = JSON.parse(localStorage.getItem('learning_progress') || '{}');
    progress[category] = Math.max(progress[category] || 0, value);
    localStorage.setItem('learning_progress', JSON.stringify(progress));
    updateProgressBars();
}

function updateProgressBars() {
    const progress = JSON.parse(localStorage.getItem('learning_progress') || '{}');
    const readTopics = JSON.parse(localStorage.getItem('theory_read') || '{}');
    
    // Прогресс по теории (4 темы)
    const theoryProgress = Object.keys(readTopics).length / 4;
    const theoryEl = document.getElementById('theoryProgress');
    if (theoryEl) {
        theoryEl.textContent = `${Math.round(theoryProgress * 100)}%`;
    }
    
    // Прогресс по заданиям
    const tasksProgress = progress['total'] || 0;
    const tasksEl = document.getElementById('tasksProgress');
    if (tasksEl) {
        tasksEl.textContent = `${Math.round(tasksProgress * 100)}%`;
    }
    
    // Общий прогресс
    const totalProgress = (theoryProgress + tasksProgress) / 2;
    const totalEl = document.getElementById('totalProgress');
    const progressFill = document.getElementById('progressFill');
    
    if (totalEl) totalEl.textContent = `${Math.round(totalProgress * 100)}%`;
    if (progressFill) progressFill.style.width = `${totalProgress * 100}%`;
}

// Экспорт функций для глобального использования
window.saveProgress = saveProgress;
window.markTheoryRead = markTheoryRead;
window.checkAllAnswers = checkAllAnswers;