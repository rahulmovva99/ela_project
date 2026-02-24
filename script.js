const splashScreen = document.getElementById('splash-screen');
const splashContinueBtn = document.getElementById('splash-continue-btn');

if (splashContinueBtn) {
    splashContinueBtn.addEventListener('click', () => {
        splashScreen.classList.add('fade-out');
        setTimeout(() => {
            splashScreen.style.display = 'none';
        }, 800); // Matches transition duration
    });
}

// --- Landing Page Logic ---
const landingPage = document.getElementById('landing-page');
const appContainer = document.getElementById('app-container');
const continueBtn = document.getElementById('continue-btn');

if (continueBtn) {
    continueBtn.addEventListener('click', () => {
        landingPage.style.opacity = '0';
        setTimeout(() => {
            landingPage.style.display = 'none';
            appContainer.style.display = 'block';
        }, 500);
    });
}

// --- Tab Switching Logic ---
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
    });
});

// --- Crossword Puzzle Logic ---
const gridSize = 45;
const gridContainer = document.getElementById('crossword-grid');
gridContainer.style.gridTemplateColumns = `repeat(${gridSize}, 20px)`;
gridContainer.style.gridTemplateRows = `repeat(${gridSize}, 20px)`;

/* 
   FINAL CORRECTED LAYOUT
*/
const wordData = [
    // 1. EXCESSIVE FORCE (Vertical Spine) R4, C10
    { term: "EXCESSIVEFORCE", r: 4, c: 10, d: 'v', num: 1, hint: "Using more physical power than necessary." },

    // 2. JUSTICE (Horizontal) - Crosses Excessive E(0)
    // J U S T I C E. Index 6 is E. Start C4. R4.
    { term: "JUSTICE", r: 4, c: 4, d: 'h', num: 2, hint: "Fairness in the administration of the law." },

    // 3. MISCONDUCT (Horizontal) - Crosses Excessive S(4)
    // M I S. Index 2 is S. Start C8. R8.
    { term: "MISCONDUCT", r: 8, c: 8, d: 'h', num: 3, hint: "Improper or unprofessional behavior." },

    // 4. DUE PROCESS (Horizontal) - Crosses Excessive E(8)
    // D U E. Index 2 is E. Start C8. R12.
    { term: "DUEPROCESS", r: 12, c: 8, d: 'h', num: 4, hint: "Fair treatment through the judicial system." },

    // 5. FALSE ARREST (Horizontal) - Crosses Excessive F(9)
    // F(0). Start C10. R13.
    { term: "FALSEARREST", r: 13, c: 10, d: 'h', num: 5, hint: "Unlawful restraint of a person's freedom." },

    // 6. POLICE BRUTALITY (Horizontal) - Crosses Excessive E(13)
    // P O L I C E(5). Start C5. R17.
    { term: "POLICEBRUTALITY", r: 17, c: 5, d: 'h', num: 6, hint: "Excessive and illegal violence by law enforcement." },

    // 7. BODY CAMERA (Vertical) - Crosses Police O(1)
    // B O(1). Police O(1) is C6. R17.
    // Body O(1) is R17. Start R16. C6.
    { term: "BODYCAMERA", r: 16, c: 6, d: 'v', num: 7, hint: "Video device worn by officers." },

    // 8. PROTEST (Vertical) - Crosses Misconduct T(9)
    // Misconduct (Start C8). T is C17.
    // Protest T(3). Start R8-3 = R5. C17.
    { term: "PROTEST", r: 5, c: 17, d: 'v', num: 8, hint: "Public expression of objection." },

    // 9. RACIAL DISCRIMINATION (Horizontal) - Bottom Loop
    // Crosses DRINKING I(2).
    // Drinking is at C24. R28. (See below).
    // I(2) of Drinking matches I(3) of Racial.
    // Racial I(3) is C24. Start C21. R28.
    { term: "RACIALDISCRIMINATION", r: 28, c: 21, d: 'h', num: 9, hint: "Treating people differently based on race." },

    // 10. SEXUAL ASSAULT (Vertical) - Right Side Group
    // Crosses FALSE ARREST T(10)? No, THEFT does (C20).
    // Let's place SEXUAL at C22.
    // Start R14.
    { term: "SEXUALASSAULT", r: 14, c: 22, d: 'v', num: 10, hint: "Illegal sexual contact." },

    // 11. LAWSUIT (Horizontal) - Crosses Sexual L(5)
    // Sexual L(5) is R19. C22. Start C22.
    { term: "LAWSUIT", r: 19, c: 22, d: 'h', num: 11, hint: "A case in a court of law." },

    // 12. PLANTED EVIDENCE (Horizontal) - Crosses Sexual T(12)
    // Sexual T(12) is R26. C22.
    // Planted T(4). Start C22-4 = C18. R26.
    { term: "PLANTEDEVIDENCE", r: 26, c: 18, d: 'h', num: 12, hint: "Faked proof to incriminate someone." },

    // 13. DRINKING ON DUTY (Vertical) - Crosses Planted D(6)
    // Planted D(6) is C18+6 = C24. R26.
    // Drinking D(0) is R26. C24.
    { term: "DRINKINGONDUTY", r: 26, c: 24, d: 'v', num: 13, hint: "Intoxication while working." },

    // 14. THEFT (Vertical) - Crosses False Arrest T(10)
    // False T(10) is C20. R13.
    // Theft T(0). Start R13. C20.
    { term: "THEFT", r: 13, c: 20, d: 'v', num: 14, hint: "Stealing." }
];

const gridState = Array(gridSize).fill(null).map(() => Array(gridSize).fill(null));

// Place words
wordData.forEach(word => {
    let r = word.r;
    let c = word.c;
    for (let i = 0; i < word.term.length; i++) {
        if (word.d === 'h') {
            if (r >= gridSize || c + i >= gridSize) continue;
            if (!gridState[r][c + i]) gridState[r][c + i] = { char: word.term[i], nums: [], h: true, v: false };
            else gridState[r][c + i].h = true;
            if (i === 0) gridState[r][c + i].nums.push(word.num);
        } else {
            if (r + i >= gridSize || c >= gridSize) continue;
            if (!gridState[r + i][c]) gridState[r + i][c] = { char: word.term[i], nums: [], h: false, v: true };
            else gridState[r + i][c].v = true;
            if (i === 0) gridState[r + i][c].nums.push(word.num);
        }
    }
});

let currentDirection = 'h';

gridState.forEach((row, rIndex) => {
    row.forEach((cellData, cIndex) => {
        const cell = document.createElement('div');
        cell.classList.add('cw-cell');
        if (!cellData) {
            cell.classList.add('black');
        } else {
            const input = document.createElement('input');
            input.maxLength = 1;
            input.dataset.answer = cellData.char;
            input.dataset.row = rIndex;
            input.dataset.col = cIndex;

            input.addEventListener('click', () => {
                if (document.activeElement === input) {
                    if (cellData.h && cellData.v) currentDirection = (currentDirection === 'h') ? 'v' : 'h';
                } else {
                    if (currentDirection === 'h' && !cellData.h && cellData.v) currentDirection = 'v';
                    if (currentDirection === 'v' && !cellData.v && cellData.h) currentDirection = 'h';
                }
            });

            input.addEventListener('input', () => {
                if (input.value.length === 1) {
                    let nextRow = rIndex, nextCol = cIndex;
                    if (currentDirection === 'h') nextCol++; else nextRow++;
                    document.querySelector(`input[data-row="${nextRow}"][data-col="${nextCol}"]`)?.focus();
                }
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && input.value === '') {
                    let prevRow = rIndex, prevCol = cIndex;
                    if (currentDirection === 'h') prevCol--; else prevRow--;
                    document.querySelector(`input[data-row="${prevRow}"][data-col="${prevCol}"]`)?.focus();
                }
                if (e.key === 'ArrowRight') { document.querySelector(`input[data-row="${rIndex}"][data-col="${cIndex + 1}"]`)?.focus(); currentDirection = 'h'; }
                if (e.key === 'ArrowLeft') { document.querySelector(`input[data-row="${rIndex}"][data-col="${cIndex - 1}"]`)?.focus(); currentDirection = 'h'; }
                if (e.key === 'ArrowDown') { document.querySelector(`input[data-row="${rIndex + 1}"][data-col="${cIndex}"]`)?.focus(); currentDirection = 'v'; }
                if (e.key === 'ArrowUp') { document.querySelector(`input[data-row="${rIndex - 1}"][data-col="${cIndex}"]`)?.focus(); currentDirection = 'v'; }
            });

            cell.appendChild(input);
            if (cellData.nums.length > 0) {
                const span = document.createElement('span');
                span.innerText = cellData.nums.join(',');
                span.style.position = 'absolute';
                span.style.top = '1px';
                span.style.left = '1px';
                span.style.fontSize = '9px';
                span.style.pointerEvents = 'none';
                span.style.zIndex = '10';
                span.style.fontWeight = 'bold';
                cell.appendChild(span);
            }
        }
        gridContainer.appendChild(cell);
    });
});

const acrossList = document.getElementById('across-clues');
const downList = document.getElementById('down-clues');
acrossList.innerHTML = '';
downList.innerHTML = '';

wordData.sort((a, b) => a.num - b.num).forEach(w => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${w.num}.</strong> ${w.hint}`;
    if (w.d === 'h') acrossList.appendChild(li);
    else downList.appendChild(li);
});

document.getElementById('check-puzzle').addEventListener('click', () => {
    const inputs = document.querySelectorAll('.cw-cell input');
    let allCorrect = true;
    inputs.forEach(input => {
        if (input.value.toUpperCase() === input.dataset.answer) {
            input.style.backgroundColor = '#d4edda';
        } else if (input.value !== '') {
            input.style.backgroundColor = '#f8d7da';
            allCorrect = false;
        } else {
            allCorrect = false;
        }
    });
    if (allCorrect) setTimeout(() => alert('Great job! You solved the ELA Project Puzzle!'), 100);
});

