// 音阶练习模块 - 数据和逻辑

// 音符名称
const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// 音程名称（中文优先）
const INTERVAL_NAMES = {
    1: "根音", 2: "二度", 3: "三度", 4: "四度", 
    5: "五度", 6: "六度", 7: "七度", 8: "八度"
};

// 调性偏移
const KEY_OFFSETS = {
    'C': 0, 'C#': 1, 'D': 2, 'D#': 3,
    'E': 4, 'F': 5, 'F#': 6, 'G': 7,
    'G#': 8, 'A': 9, 'A#': 10, 'B': 11
};

// 弦的基础音高（MIDI值）
const STRING_BASE_NOTES = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };

// CAGED 系统名称
const CAGED_NAMES = {
    1: "C Shape", 2: "A Shape", 3: "G Shape",
    4: "E Shape", 5: "D Shape"
};

// 音阶指型数据库
const SCALE_PATTERNS = {
    'major': {
        name: '大调音阶',
        nameEn: 'Major Scale',
        formula: 'C - D - E - F - G - A - B - C<br>1 - 2 - 3 - 4 - 5 - 6 - 7 - 8<br><br>音程关系：全 - 全 - 半 - 全 - 全 - 全 - 半',
        tips: [
            '从慢速开始，注重准确性',
            '使用交替拨弦（下-上-下-上）',
            '记住根音的位置',
            '配合节拍器练习'
        ],
        positions: {
            1: { fretRange: [0, 4], notes: [
                { s: 6, f: 3, i: 1, root: true }, { s: 6, f: 5, i: 2 },
                { s: 5, f: 2, i: 5 }, { s: 5, f: 3, i: 6 }, { s: 5, f: 5, i: 7 },
                { s: 4, f: 2, i: 2 }, { s: 4, f: 4, i: 3 }, { s: 4, f: 5, i: 4 },
                { s: 3, f: 2, i: 6 }, { s: 3, f: 4, i: 7 },
                { s: 2, f: 3, i: 3 }, { s: 2, f: 5, i: 4 },
                { s: 1, f: 3, i: 7 }, { s: 1, f: 5, i: 1, root: true }
            ]},
            2: { fretRange: [2, 6], notes: [
                { s: 6, f: 5, i: 1, root: true }, { s: 6, f: 7, i: 2 }, { s: 6, f: 8, i: 3 },
                { s: 5, f: 5, i: 5 }, { s: 5, f: 7, i: 6 }, { s: 5, f: 8, i: 7 },
                { s: 4, f: 5, i: 2 }, { s: 4, f: 7, i: 3 },
                { s: 3, f: 4, i: 6 }, { s: 3, f: 5, i: 7 }, { s: 3, f: 7, i: 1, root: true },
                { s: 2, f: 5, i: 3 }, { s: 2, f: 6, i: 4 }, { s: 2, f: 8, i: 5 },
                { s: 1, f: 5, i: 7 }, { s: 1, f: 7, i: 1, root: true }, { s: 1, f: 8, i: 2 }
            ]},
            3: { fretRange: [4, 9], notes: [
                { s: 6, f: 7, i: 1, root: true }, { s: 6, f: 9, i: 2 }, { s: 6, f: 10, i: 3 },
                { s: 5, f: 7, i: 5 }, { s: 5, f: 9, i: 6 }, { s: 5, f: 10, i: 7 },
                { s: 4, f: 7, i: 2 }, { s: 4, f: 9, i: 3 },
                { s: 3, f: 7, i: 6 }, { s: 3, f: 9, i: 7 },
                { s: 2, f: 8, i: 4 }, { s: 2, f: 10, i: 5 },
                { s: 1, f: 7, i: 1, root: true }, { s: 1, f: 9, i: 2 }, { s: 1, f: 10, i: 3 }
            ]},
            4: { fretRange: [7, 11], notes: [
                { s: 6, f: 10, i: 1, root: true }, { s: 6, f: 12, i: 2 },
                { s: 5, f: 9, i: 5 }, { s: 5, f: 10, i: 6 }, { s: 5, f: 12, i: 7 },
                { s: 4, f: 9, i: 2 }, { s: 4, f: 11, i: 3 }, { s: 4, f: 12, i: 4 },
                { s: 3, f: 9, i: 6 }, { s: 3, f: 11, i: 7 },
                { s: 2, f: 10, i: 4 }, { s: 2, f: 12, i: 5 },
                { s: 1, f: 10, i: 1, root: true }, { s: 1, f: 12, i: 2 }
            ]},
            5: { fretRange: [9, 13], notes: [
                { s: 6, f: 12, i: 1, root: true }, { s: 6, f: 14, i: 2 }, { s: 6, f: 15, i: 3 },
                { s: 5, f: 12, i: 5 }, { s: 5, f: 14, i: 6 }, { s: 5, f: 15, i: 7 },
                { s: 4, f: 12, i: 2 }, { s: 4, f: 14, i: 3 },
                { s: 3, f: 11, i: 6 }, { s: 3, f: 12, i: 7 }, { s: 3, f: 14, i: 1, root: true },
                { s: 2, f: 12, i: 3 }, { s: 2, f: 13, i: 4 }, { s: 2, f: 15, i: 5 },
                { s: 1, f: 12, i: 7 }, { s: 1, f: 14, i: 1, root: true }, { s: 1, f: 15, i: 2 }
            ]}
        }
    },
    'minor': {
        name: '小调音阶',
        nameEn: 'Minor Scale',
        formula: 'A - B - C - D - E - F - G - A<br>1 - 2 - b3 - 4 - 5 - b6 - b7 - 8<br><br>音程关系：全 - 半 - 全 - 全 - 半 - 全 - 全',
        tips: [
            '小调音阶有更暗沉、忧郁的音色',
            '注意 b3、b6、b7 这三个音',
            '慢速练习以内化音色',
            '尝试在小调和弦进行上练习'
        ],
        positions: {
            1: { fretRange: [0, 4], notes: [
                { s: 6, f: 0, i: 1, root: true }, { s: 6, f: 2, i: 2 }, { s: 6, f: 3, i: 3 },
                { s: 5, f: 0, i: 5 }, { s: 5, f: 2, i: 6 }, { s: 5, f: 3, i: 7 },
                { s: 4, f: 0, i: 2 }, { s: 4, f: 2, i: 3 },
                { s: 3, f: 0, i: 6 }, { s: 3, f: 2, i: 7 },
                { s: 2, f: 1, i: 4 }, { s: 2, f: 3, i: 5 },
                { s: 1, f: 0, i: 1, root: true }, { s: 1, f: 2, i: 2 }, { s: 1, f: 3, i: 3 }
            ]},
            2: { fretRange: [2, 6], notes: [
                { s: 6, f: 3, i: 1, root: true }, { s: 6, f: 5, i: 2 },
                { s: 5, f: 2, i: 5 }, { s: 5, f: 3, i: 6 }, { s: 5, f: 5, i: 7 },
                { s: 4, f: 2, i: 2 }, { s: 4, f: 4, i: 3 }, { s: 4, f: 5, i: 4 },
                { s: 3, f: 2, i: 6 }, { s: 3, f: 4, i: 7 }, { s: 3, f: 5, i: 1, root: true },
                { s: 2, f: 3, i: 3 }, { s: 2, f: 5, i: 4 }, { s: 2, f: 6, i: 5 },
                { s: 1, f: 3, i: 1, root: true }, { s: 1, f: 5, i: 2 }
            ]},
            3: { fretRange: [4, 9], notes: [
                { s: 6, f: 5, i: 1, root: true }, { s: 6, f: 7, i: 2 }, { s: 6, f: 8, i: 3 },
                { s: 5, f: 5, i: 5 }, { s: 5, f: 7, i: 6 }, { s: 5, f: 8, i: 7 },
                { s: 4, f: 5, i: 2 }, { s: 4, f: 7, i: 3 },
                { s: 3, f: 5, i: 6 }, { s: 3, f: 7, i: 7 },
                { s: 2, f: 6, i: 4 }, { s: 2, f: 8, i: 5 },
                { s: 1, f: 5, i: 1, root: true }, { s: 1, f: 7, i: 2 }, { s: 1, f: 8, i: 3 }
            ]},
            4: { fretRange: [7, 11], notes: [
                { s: 6, f: 8, i: 1, root: true }, { s: 6, f: 10, i: 2 },
                { s: 5, f: 7, i: 5 }, { s: 5, f: 8, i: 6 }, { s: 5, f: 10, i: 7 },
                { s: 4, f: 7, i: 2 }, { s: 4, f: 9, i: 3 }, { s: 4, f: 10, i: 4 },
                { s: 3, f: 7, i: 6 }, { s: 3, f: 9, i: 7 },
                { s: 2, f: 8, i: 4 }, { s: 2, f: 10, i: 5 },
                { s: 1, f: 8, i: 1, root: true }, { s: 1, f: 10, i: 2 }
            ]},
            5: { fretRange: [9, 13], notes: [
                { s: 6, f: 10, i: 1, root: true }, { s: 6, f: 12, i: 2 }, { s: 6, f: 13, i: 3 },
                { s: 5, f: 10, i: 5 }, { s: 5, f: 12, i: 6 }, { s: 5, f: 13, i: 7 },
                { s: 4, f: 10, i: 2 }, { s: 4, f: 12, i: 3 },
                { s: 3, f: 9, i: 6 }, { s: 3, f: 10, i: 7 }, { s: 3, f: 12, i: 1, root: true },
                { s: 2, f: 10, i: 3 }, { s: 2, f: 12, i: 4 }, { s: 2, f: 13, i: 5 },
                { s: 1, f: 10, i: 1, root: true }, { s: 1, f: 12, i: 2 }
            ]}
        }
    },
    'pentatonic_major': {
        name: '大调五声音阶',
        nameEn: 'Pentatonic Major',
        formula: 'C - D - E - G - A - C<br>1 - 2 - 3 - 5 - 6 - 8<br><br>5 音音阶，适合即兴演奏',
        tips: [
            '摇滚和布鲁斯最常用的音阶',
            '容易弹出好听的旋律',
            '尝试推弦获得布鲁斯感觉',
            '练习方框指型以便快速使用'
        ],
        positions: {
            1: { fretRange: [0, 4], notes: [
                { s: 6, f: 3, i: 1, root: true }, { s: 6, f: 5, i: 2 },
                { s: 5, f: 2, i: 5 }, { s: 5, f: 5, i: 6 },
                { s: 4, f: 2, i: 2 }, { s: 4, f: 4, i: 3 },
                { s: 3, f: 2, i: 6 }, { s: 3, f: 4, i: 1, root: true },
                { s: 2, f: 3, i: 3 }, { s: 2, f: 5, i: 5 },
                { s: 1, f: 3, i: 1, root: true }, { s: 1, f: 5, i: 2 }
            ]},
            2: { fretRange: [4, 8], notes: [
                { s: 6, f: 5, i: 1, root: true }, { s: 6, f: 8, i: 2 },
                { s: 5, f: 5, i: 5 }, { s: 5, f: 7, i: 6 },
                { s: 4, f: 5, i: 2 }, { s: 4, f: 7, i: 3 },
                { s: 3, f: 5, i: 6 }, { s: 3, f: 7, i: 1, root: true },
                { s: 2, f: 5, i: 3 }, { s: 2, f: 8, i: 5 },
                { s: 1, f: 5, i: 1, root: true }, { s: 1, f: 8, i: 2 }
            ]},
            3: { fretRange: [7, 11], notes: [
                { s: 6, f: 8, i: 1, root: true }, { s: 6, f: 10, i: 2 },
                { s: 5, f: 7, i: 5 }, { s: 5, f: 10, i: 6 },
                { s: 4, f: 7, i: 2 }, { s: 4, f: 9, i: 3 },
                { s: 3, f: 7, i: 6 }, { s: 3, f: 9, i: 1, root: true },
                { s: 2, f: 8, i: 3 }, { s: 2, f: 10, i: 5 },
                { s: 1, f: 8, i: 1, root: true }, { s: 1, f: 10, i: 2 }
            ]},
            4: { fretRange: [9, 13], notes: [
                { s: 6, f: 10, i: 1, root: true }, { s: 6, f: 12, i: 2 },
                { s: 5, f: 10, i: 5 }, { s: 5, f: 12, i: 6 },
                { s: 4, f: 10, i: 2 }, { s: 4, f: 12, i: 3 },
                { s: 3, f: 9, i: 6 }, { s: 3, f: 12, i: 1, root: true },
                { s: 2, f: 10, i: 3 }, { s: 2, f: 13, i: 5 },
                { s: 1, f: 10, i: 1, root: true }, { s: 1, f: 12, i: 2 }
            ]},
            5: { fretRange: [0, 4], notes: [
                { s: 6, f: 0, i: 1, root: true }, { s: 6, f: 3, i: 2 },
                { s: 5, f: 0, i: 5 }, { s: 5, f: 2, i: 6 },
                { s: 4, f: 0, i: 2 }, { s: 4, f: 2, i: 3 },
                { s: 3, f: 0, i: 6 }, { s: 3, f: 2, i: 1, root: true },
                { s: 2, f: 0, i: 3 }, { s: 2, f: 3, i: 5 },
                { s: 1, f: 0, i: 1, root: true }, { s: 1, f: 3, i: 2 }
            ]}
        }
    },
    'pentatonic_minor': {
        name: '小调五声音阶',
        nameEn: 'Pentatonic Minor',
        formula: 'A - C - D - E - G - A<br>1 - b3 - 4 - 5 - b7 - 8<br><br>布鲁斯和摇滚必备',
        tips: [
            '布鲁斯和摇滚独奏的首选音阶',
            '在小调和属和弦上效果很好',
            '对持续音加入揉弦',
            '结合布鲁斯音阶获得更多色彩'
        ],
        positions: {
            1: { fretRange: [0, 4], notes: [
                { s: 6, f: 0, i: 1, root: true }, { s: 6, f: 3, i: 3 },
                { s: 5, f: 0, i: 5 }, { s: 5, f: 2, i: 7 },
                { s: 4, f: 0, i: 3 }, { s: 4, f: 2, i: 4 },
                { s: 3, f: 0, i: 7 }, { s: 3, f: 2, i: 1, root: true },
                { s: 2, f: 1, i: 4 }, { s: 2, f: 3, i: 5 },
                { s: 1, f: 0, i: 1, root: true }, { s: 1, f: 3, i: 3 }
            ]},
            2: { fretRange: [2, 6], notes: [
                { s: 6, f: 3, i: 1, root: true }, { s: 6, f: 5, i: 3 },
                { s: 5, f: 3, i: 5 }, { s: 5, f: 5, i: 7 },
                { s: 4, f: 2, i: 3 }, { s: 4, f: 5, i: 4 },
                { s: 3, f: 2, i: 7 }, { s: 3, f: 5, i: 1, root: true },
                { s: 2, f: 3, i: 4 }, { s: 2, f: 6, i: 5 },
                { s: 1, f: 3, i: 1, root: true }, { s: 1, f: 5, i: 3 }
            ]},
            3: { fretRange: [4, 9], notes: [
                { s: 6, f: 5, i: 1, root: true }, { s: 6, f: 8, i: 3 },
                { s: 5, f: 5, i: 5 }, { s: 5, f: 7, i: 7 },
                { s: 4, f: 5, i: 3 }, { s: 4, f: 7, i: 4 },
                { s: 3, f: 5, i: 7 }, { s: 3, f: 7, i: 1, root: true },
                { s: 2, f: 6, i: 4 }, { s: 2, f: 8, i: 5 },
                { s: 1, f: 5, i: 1, root: true }, { s: 1, f: 8, i: 3 }
            ]},
            4: { fretRange: [7, 11], notes: [
                { s: 6, f: 8, i: 1, root: true }, { s: 6, f: 10, i: 3 },
                { s: 5, f: 7, i: 5 }, { s: 5, f: 10, i: 7 },
                { s: 4, f: 7, i: 3 }, { s: 4, f: 10, i: 4 },
                { s: 3, f: 7, i: 7 }, { s: 3, f: 9, i: 1, root: true },
                { s: 2, f: 8, i: 4 }, { s: 2, f: 10, i: 5 },
                { s: 1, f: 8, i: 1, root: true }, { s: 1, f: 10, i: 3 }
            ]},
            5: { fretRange: [9, 13], notes: [
                { s: 6, f: 10, i: 1, root: true }, { s: 6, f: 13, i: 3 },
                { s: 5, f: 10, i: 5 }, { s: 5, f: 12, i: 7 },
                { s: 4, f: 10, i: 3 }, { s: 4, f: 12, i: 4 },
                { s: 3, f: 9, i: 7 }, { s: 3, f: 12, i: 1, root: true },
                { s: 2, f: 10, i: 4 }, { s: 2, f: 13, i: 5 },
                { s: 1, f: 10, i: 1, root: true }, { s: 1, f: 13, i: 3 }
            ]}
        }
    }
};

// 全局状态
let audioCtx = null;
let isPlaying = false;
let currentNoteIndex = 0;
let nextNoteTime = 0.0;
let timerID = null;
let bpm = 60;
let activePattern = [];
let currentMode = 'learn';

// DOM 元素
const scaleTypeSelect = document.getElementById('scaleTypeSelect');
const keySelect = document.getElementById('keySelect');
const positionSelect = document.getElementById('positionSelect');
const modeRadios = document.querySelectorAll('input[name="mode"]');
const learnState = document.getElementById('learnState');
const practiceState = document.getElementById('practiceState');
const switchToPracticeBtn = document.getElementById('switchToPracticeBtn');
const bpmSlider = document.getElementById('bpmSlider');
const bpmDisplay = document.getElementById('bpmDisplay');
const toggleBtn = document.getElementById('toggleBtn');
const directionSelect = document.getElementById('directionSelect');

// 辅助函数：获取音名
function getNoteName(midiVal, keyOffset) {
    return NOTE_NAMES[(midiVal + keyOffset) % 12];
}

// 辅助函数：计算音符的实际品位（考虑调性偏移）
function getActualFret(baseFret, keyOffset) {
    return baseFret + keyOffset;
}

// 生成当前选择的音阶数据
function generateScaleData() {
    const scaleType = scaleTypeSelect.value;
    const key = keySelect.value;
    const position = parseInt(positionSelect.value);
    const keyOffset = KEY_OFFSETS[key];
    
    const scaleData = SCALE_PATTERNS[scaleType];
    const positionData = scaleData.positions[position];
    
    const notes = positionData.notes.map(note => {
        const actualFret = note.f + keyOffset;
        const midiVal = STRING_BASE_NOTES[note.s] + actualFret;
        const noteName = NOTE_NAMES[midiVal % 12];
        
        return {
            string: note.s,
            fret: actualFret,
            note: noteName,
            interval: note.i,
            isRoot: note.root || false
        };
    });
    
    return {
        name: scaleData.name,
        key: key,
        position: position,
        cagedName: CAGED_NAMES[position],
        fretRange: [positionData.fretRange[0] + keyOffset, positionData.fretRange[1] + keyOffset],
        notes: notes,
        formula: scaleData.formula,
        tips: scaleData.tips
    };
}

// 初始化音频
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// 播放音符
function playNote(time, isRoot = false) {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.value = isRoot ? 880 : 440;
    
    gainNode.gain.setValueAtTime(0.5, time);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
    
    osc.start(time);
    osc.stop(time + 0.15);
}

// 渲染学习模式
function renderLearnMode() {
    const scaleData = generateScaleData();
    
    // 更新标题
    document.getElementById('learnScaleTitle').textContent = 
        `${scaleData.key} ${scaleData.name} - 把位 ${scaleData.position}`;
    document.getElementById('learnScaleSubtitle').textContent = 
        `指型：${scaleData.cagedName}`;
    
    // 更新公式
    document.getElementById('scaleFormula').innerHTML = scaleData.formula;
    
    // 更新提示
    const tipsList = document.getElementById('practiceTips');
    tipsList.innerHTML = '';
    scaleData.tips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        tipsList.appendChild(li);
    });
    
    // 渲染指板
    renderFretboard('learn', scaleData);
}

// 渲染练习模式
function renderPracticeMode() {
    const scaleData = generateScaleData();
    
    // 更新标题
    document.getElementById('practiceScaleTitle').textContent = 
        `${scaleData.key} ${scaleData.name} - 把位 ${scaleData.position}`;
    document.getElementById('practiceScaleSubtitle').textContent = 
        `指型：${scaleData.cagedName}`;
    
    // 渲染指板
    renderFretboard('practice', scaleData);
    
    // 生成练习序列
    generatePracticeSequence(scaleData);
}

// 渲染指板
function renderFretboard(mode, scaleData) {
    const fretboard = document.getElementById(mode === 'learn' ? 'learnFretboard' : 'practiceFretboard');
    const fretWires = document.getElementById(mode === 'learn' ? 'learnFretWires' : 'practiceFretWires');
    
    // 清除旧的音符点
    const oldDots = fretboard.querySelectorAll('.note-dot');
    oldDots.forEach(dot => dot.remove());
    
    // 生成品丝
    fretWires.innerHTML = '';
    const fretCount = scaleData.fretRange[1] - scaleData.fretRange[0] + 1;
    for (let i = 0; i < fretCount; i++) {
        const wire = document.createElement('div');
        wire.className = 'fret-wire';
        wire.setAttribute('data-fret', scaleData.fretRange[0] + i);
        fretWires.appendChild(wire);
    }
    
    // 添加音符点
    const fretboardRect = fretboard.getBoundingClientRect();
    const strings = fretboard.querySelectorAll('.string-line');
    
    scaleData.notes.forEach(note => {
        const dot = document.createElement('div');
        dot.className = 'note-dot';
        
        if (note.isRoot) {
            dot.classList.add('root');
        } else {
            dot.classList.add('scale');
        }
        
        // 计算位置
        const stringElem = strings[6 - note.string];
        const stringRect = stringElem.getBoundingClientRect();
        const topPos = stringRect.top - fretboardRect.top + (stringRect.height / 2);
        
        // 计算横向位置
        const fretIndex = note.fret - scaleData.fretRange[0];
        const leftPercent = (fretIndex / fretCount) * 100 + (50 / fretCount);
        
        dot.style.top = `${topPos}px`;
        dot.style.left = `${leftPercent}%`;
        dot.dataset.string = note.string;
        dot.dataset.fret = note.fret;
        dot.dataset.note = note.note;
        dot.dataset.interval = note.interval;
        dot.dataset.isRoot = note.isRoot;
        
        fretboard.appendChild(dot);
    });
}

// 生成练习序列
function generatePracticeSequence(scaleData) {
    const direction = directionSelect.value;
    let sequence = [...scaleData.notes];
    
    // 按弦和品排序（从低音到高音）
    sequence.sort((a, b) => {
        if (a.string !== b.string) {
            return b.string - a.string; // 6弦到1弦
        }
        return a.fret - b.fret; // 低品到高品
    });
    
    if (direction === 'desc') {
        sequence.reverse();
    } else if (direction === 'loop') {
        const up = [...sequence];
        const down = [...sequence].reverse();
        sequence = up.concat(down);
    }
    
    activePattern = sequence;
}

// 更新可视化
function updateVisuals(noteData) {
    if (!isPlaying) return;
    
    // 更新文字信息
    document.getElementById('currentString').textContent = noteData.string;
    document.getElementById('currentFret').textContent = noteData.fret;
    document.getElementById('currentNote').textContent = noteData.note;
    document.getElementById('currentInterval').textContent = INTERVAL_NAMES[noteData.interval] || noteData.interval;
    
    // 更新指板上的点
    const fretboard = document.getElementById('practiceFretboard');
    const dots = fretboard.querySelectorAll('.note-dot');
    
    dots.forEach(dot => {
        dot.classList.remove('current');
        
        if (parseInt(dot.dataset.string) === noteData.string && 
            parseInt(dot.dataset.fret) === noteData.fret) {
            dot.classList.add('current');
        }
    });
}

// 调度器
function scheduleNote(index, time) {
    const note = activePattern[index];
    playNote(time, note.isRoot);
    
    const drawTime = (time - audioCtx.currentTime) * 1000;
    setTimeout(() => {
        if (isPlaying) {
            updateVisuals(note);
        }
    }, Math.max(0, drawTime));
}

function nextNote() {
    const secondsPerBeat = 60.0 / bpm;
    nextNoteTime += secondsPerBeat;
    currentNoteIndex = (currentNoteIndex + 1) % activePattern.length;
}

function scheduler() {
    while (nextNoteTime < audioCtx.currentTime + 0.1) {
        scheduleNote(currentNoteIndex, nextNoteTime);
        nextNote();
    }
    timerID = setTimeout(scheduler, 25);
}

// 事件监听
scaleTypeSelect.addEventListener('change', () => {
    if (currentMode === 'learn') {
        renderLearnMode();
    } else {
        renderPracticeMode();
    }
});

keySelect.addEventListener('change', () => {
    if (currentMode === 'learn') {
        renderLearnMode();
    } else {
        renderPracticeMode();
    }
});

positionSelect.addEventListener('change', () => {
    if (currentMode === 'learn') {
        renderLearnMode();
    } else {
        renderPracticeMode();
    }
});

modeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentMode = e.target.value;
        
        if (currentMode === 'learn') {
            learnState.classList.add('active');
            practiceState.classList.remove('active');
            renderLearnMode();
        } else {
            learnState.classList.remove('active');
            practiceState.classList.add('active');
            renderPracticeMode();
        }
    });
});

switchToPracticeBtn.addEventListener('click', () => {
    document.querySelector('input[value="practice"]').checked = true;
    currentMode = 'practice';
    learnState.classList.remove('active');
    practiceState.classList.add('active');
    renderPracticeMode();
});

bpmSlider.addEventListener('input', (e) => {
    bpm = parseInt(e.target.value);
    bpmDisplay.textContent = bpm;
});

directionSelect.addEventListener('change', () => {
    if (!isPlaying) {
        const scaleData = generateScaleData();
        generatePracticeSequence(scaleData);
    }
});

toggleBtn.addEventListener('click', () => {
    initAudio();
    
    if (isPlaying) {
        isPlaying = false;
        clearTimeout(timerID);
        toggleBtn.textContent = "开始";
        
        scaleTypeSelect.disabled = false;
        keySelect.disabled = false;
        positionSelect.disabled = false;
        directionSelect.disabled = false;
        
        // 清除高亮
        const dots = document.querySelectorAll('.note-dot');
        dots.forEach(dot => dot.classList.remove('current'));
    } else {
        if (activePattern.length === 0) {
            const scaleData = generateScaleData();
            generatePracticeSequence(scaleData);
        }
        
        isPlaying = true;
        currentNoteIndex = 0;
        nextNoteTime = audioCtx.currentTime + 0.1;
        toggleBtn.textContent = "停止";
        
        scaleTypeSelect.disabled = true;
        keySelect.disabled = true;
        positionSelect.disabled = true;
        directionSelect.disabled = true;
        
        updateVisuals(activePattern[0]);
        scheduler();
    }
});

// 初始化
renderLearnMode();
