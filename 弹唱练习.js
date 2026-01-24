// 歌曲数据库
const SONGS_DATABASE = [
    {
        id: 1,
        title: "You Are My Sunshine",
        artist: "Traditional",
        difficulty: "beginner",
        genre: "folk",
        key: "C",
        capo: 0,
        bpm: 90,
        chords: ["C", "F", "G", "G7"],
        sections: [
            {
                label: "Verse",
                lines: [
                    { chords: "C              ", lyric: "You are my sunshine" },
                    { chords: "       F       ", lyric: "My only sunshine" },
                    { chords: "C              ", lyric: "You make me happy" },
                    { chords: "       G       ", lyric: "When skies are gray" },
                    { chords: "C              ", lyric: "You'll never know dear" },
                    { chords: "       F       ", lyric: "How much I love you" },
                    { chords: "C       G    C ", lyric: "Please don't take my sunshine away" }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Knockin' On Heaven's Door",
        artist: "Bob Dylan",
        difficulty: "beginner",
        genre: "folk",
        key: "G",
        capo: 0,
        bpm: 68,
        chords: ["G", "D", "Am", "C"],
        sections: [
            {
                label: "Intro",
                lines: [
                    { chords: "G    D    Am  ", lyric: "" },
                    { chords: "G    D    C   ", lyric: "" }
                ]
            },
            {
                label: "Verse",
                lines: [
                    { chords: "G           D        Am  ", lyric: "Mama take this badge off of me" },
                    { chords: "G       D           C   ", lyric: "I can't use it anymore" },
                    { chords: "G              D      Am  ", lyric: "It's getting dark, too dark to see" },
                    { chords: "G            D              C   ", lyric: "I feel I'm knockin' on heaven's door" }
                ]
            },
            {
                label: "Chorus",
                lines: [
                    { chords: "G           D              Am  ", lyric: "Knock knock knockin' on heaven's door" },
                    { chords: "G           D              C   ", lyric: "Knock knock knockin' on heaven's door" },
                    { chords: "G           D              Am  ", lyric: "Knock knock knockin' on heaven's door" },
                    { chords: "G           D              C   ", lyric: "Knock knock knockin' on heaven's door" }
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Let It Be",
        artist: "The Beatles",
        difficulty: "beginner",
        genre: "pop",
        key: "C",
        capo: 0,
        bpm: 73,
        chords: ["C", "G", "Am", "F"],
        sections: [
            {
                label: "Verse",
                lines: [
                    { chords: "C           G              Am       F  ", lyric: "When I find myself in times of trouble" },
                    { chords: "C          G           F    C  ", lyric: "Mother Mary comes to me" },
                    { chords: "C           G         Am         F  ", lyric: "Speaking words of wisdom, let it be" }
                ]
            },
            {
                label: "Chorus",
                lines: [
                    { chords: "Am         G          F          C  ", lyric: "Let it be, let it be, let it be, let it be" },
                    { chords: "C           G         F    C  ", lyric: "Whisper words of wisdom, let it be" }
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Horse With No Name",
        artist: "America",
        difficulty: "beginner",
        genre: "folk",
        key: "Em",
        capo: 0,
        bpm: 122,
        chords: ["Em", "D6/9"],
        sections: [
            {
                label: "Verse",
                lines: [
                    { chords: "Em                    D6/9  ", lyric: "On the first part of the journey" },
                    { chords: "Em                    D6/9  ", lyric: "I was looking at all the life" },
                    { chords: "Em                    D6/9  ", lyric: "There were plants and birds and rocks and things" },
                    { chords: "Em                    D6/9  ", lyric: "There was sand and hills and rings" }
                ]
            },
            {
                label: "Chorus",
                lines: [
                    { chords: "Em                    D6/9  ", lyric: "I've been through the desert on a horse with no name" },
                    { chords: "Em                    D6/9  ", lyric: "It felt good to be out of the rain" },
                    { chords: "Em                    D6/9  ", lyric: "In the desert you can remember your name" },
                    { chords: "Em                    D6/9  ", lyric: "'Cause there ain't no one for to give you no pain" }
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Wonderwall",
        artist: "Oasis",
        difficulty: "intermediate",
        genre: "rock",
        key: "Em",
        capo: 2,
        bpm: 87,
        chords: ["Em", "G", "D", "A7sus4"],
        sections: [
            {
                label: "Verse",
                lines: [
                    { chords: "Em              G  ", lyric: "Today is gonna be the day" },
                    { chords: "D                    A7sus4  ", lyric: "That they're gonna throw it back to you" },
                    { chords: "Em              G  ", lyric: "By now you should've somehow" },
                    { chords: "D                    A7sus4  ", lyric: "Realized what you gotta do" }
                ]
            },
            {
                label: "Chorus",
                lines: [
                    { chords: "Em       G       D       A7sus4  ", lyric: "Because maybe, you're gonna be the one that saves me" },
                    { chords: "Em    G    D    A7sus4  ", lyric: "And after all, you're my wonderwall" }
                ]
            }
        ]
    }
];

// 和弦指法数据（简化版）
const CHORD_FINGERINGS = {
    "C": { fingers: [0, 3, 2, 0, 1, 0], name: "C Major" },
    "G": { fingers: [3, 2, 0, 0, 0, 3], name: "G Major" },
    "D": { fingers: [-1, -1, 0, 2, 3, 2], name: "D Major" },
    "A": { fingers: [-1, 0, 2, 2, 2, 0], name: "A Major" },
    "E": { fingers: [0, 2, 2, 1, 0, 0], name: "E Major" },
    "F": { fingers: [1, 3, 3, 2, 1, 1], name: "F Major" },
    "Am": { fingers: [-1, 0, 2, 2, 1, 0], name: "A Minor" },
    "Em": { fingers: [0, 2, 2, 0, 0, 0], name: "E Minor" },
    "Dm": { fingers: [-1, -1, 0, 2, 3, 1], name: "D Minor" },
    "G7": { fingers: [3, 2, 0, 0, 0, 1], name: "G7" },
    "A7sus4": { fingers: [-1, 0, 2, 0, 3, 0], name: "A7sus4" },
    "D6/9": { fingers: [-1, -1, 0, 2, 0, 0], name: "D6/9" }
};

// 状态
let currentSong = null;
let currentTranspose = 0;
let autoScrolling = false;
let scrollInterval = null;

// DOM 元素
const selectPage = document.getElementById('selectPage');
const songPage = document.getElementById('songPage');
const songsGrid = document.getElementById('songsGrid');
const songContent = document.getElementById('songContent');
const controls = document.getElementById('controls');
const difficultyFilter = document.getElementById('difficultyFilter');
const genreFilter = document.getElementById('genreFilter');
const backToList = document.getElementById('backToList');
const autoScrollBtn = document.getElementById('autoScrollBtn');
const transposeDownBtn = document.getElementById('transposeDownBtn');
const transposeUpBtn = document.getElementById('transposeUpBtn');

// 初始化
function init() {
    renderSongsGrid();
    setupEventListeners();
}

// 渲染歌曲网格
function renderSongsGrid() {
    const difficulty = difficultyFilter.value;
    const genre = genreFilter.value;

    const filteredSongs = SONGS_DATABASE.filter(song => {
        const matchDifficulty = difficulty === 'all' || song.difficulty === difficulty;
        const matchGenre = genre === 'all' || song.genre === genre;
        return matchDifficulty && matchGenre;
    });

    songsGrid.innerHTML = filteredSongs.map(song => `
        <div class="song-card" data-song-id="${song.id}">
            <div class="song-title">${song.title}</div>
            <div class="song-artist">${song.artist}</div>
            <div class="song-meta">
                <span>🎵 ${song.key}</span>
                <span>🎸 Capo ${song.capo}</span>
                <span>⏱ ${song.bpm} BPM</span>
                <span>📊 ${song.difficulty}</span>
            </div>
        </div>
    `).join('');
}

// 显示歌曲页面
function showSongPage(song) {
    currentSong = song;
    currentTranspose = 0;

    const chordsHTML = song.chords.map(chord => {
        const fingering = CHORD_FINGERINGS[chord];
        return `
            <div class="chord-box">
                <div class="chord-name">${chord}</div>
                <svg class="chord-diagram" viewBox="0 0 90 110">
                    ${renderChordDiagram(fingering)}
                </svg>
            </div>
        `;
    }).join('');

    const sectionsHTML = song.sections.map(section => `
        <div class="section-label">${section.label}</div>
        ${section.lines.map(line => `
            <div class="lyrics-line">
                <div class="chord-line">${line.chords}</div>
                <div class="lyric-text">${line.lyric}</div>
            </div>
        `).join('')}
    `).join('');

    songContent.innerHTML = `
        <div class="song-header">
            <div class="song-display-title">${song.title}</div>
            <div class="song-display-artist">${song.artist}</div>
            <div class="song-info">
                <span>🎵 Key: ${song.key}</span>
                <span>🎸 Capo: ${song.capo}</span>
                <span>⏱ BPM: ${song.bpm}</span>
                <span>📊 ${song.difficulty}</span>
            </div>
        </div>

        <div class="chords-display">
            <div class="chords-title">Chords Used</div>
            <div class="chords-grid">
                ${chordsHTML}
            </div>
        </div>

        <div class="lyrics-section">
            ${sectionsHTML}
        </div>
    `;

    // 切换页面
    selectPage.classList.remove('active');
    songPage.classList.add('active');
    controls.classList.add('show');

    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 返回列表
function showSelectPage() {
    selectPage.classList.add('active');
    songPage.classList.remove('active');
    controls.classList.remove('show');
    
    // 停止自动滚动
    if (autoScrolling) {
        toggleAutoScroll();
    }
    
    window.scrollTo(0, 0);
}

// 渲染和弦图（简化版 SVG）
function renderChordDiagram(fingering) {
    if (!fingering) return '';

    const strings = 6;
    const frets = 4;
    const stringSpacing = 12;
    const fretSpacing = 20;
    const startX = 15;
    const startY = 15;

    let svg = '';

    // 绘制琴弦
    for (let i = 0; i < strings; i++) {
        const x = startX + i * stringSpacing;
        svg += `<line x1="${x}" y1="${startY}" x2="${x}" y2="${startY + frets * fretSpacing}" 
                stroke="#2B2B2B" stroke-width="1"/>`;
    }

    // 绘制品丝
    for (let i = 0; i <= frets; i++) {
        const y = startY + i * fretSpacing;
        const strokeWidth = i === 0 ? 3 : 1;
        svg += `<line x1="${startX}" y1="${y}" x2="${startX + (strings - 1) * stringSpacing}" y2="${y}" 
                stroke="#2B2B2B" stroke-width="${strokeWidth}"/>`;
    }

    // 绘制指法
    fingering.fingers.forEach((fret, stringIndex) => {
        const x = startX + stringIndex * stringSpacing;
        
        if (fret === -1) {
            // X 标记（不弹）
            svg += `<text x="${x}" y="${startY - 5}" text-anchor="middle" 
                    font-size="12" fill="#C5A059">×</text>`;
        } else if (fret === 0) {
            // O 标记（空弦）
            svg += `<circle cx="${x}" cy="${startY - 5}" r="4" 
                    fill="none" stroke="#C5A059" stroke-width="1.5"/>`;
        } else {
            // 按弦位置
            const y = startY + (fret - 0.5) * fretSpacing;
            svg += `<circle cx="${x}" cy="${y}" r="5" fill="#2B2B2B"/>`;
        }
    });

    return svg;
}

// 设置事件监听
function setupEventListeners() {
    // 歌曲卡片点击
    songsGrid.addEventListener('click', (e) => {
        const songCard = e.target.closest('.song-card');
        if (!songCard) return;

        const songId = parseInt(songCard.dataset.songId);
        const song = SONGS_DATABASE.find(s => s.id === songId);
        
        if (song) {
            showSongPage(song);
        }
    });

    // 返回列表
    backToList.addEventListener('click', (e) => {
        e.preventDefault();
        showSelectPage();
    });

    // 筛选器
    difficultyFilter.addEventListener('change', renderSongsGrid);
    genreFilter.addEventListener('change', renderSongsGrid);

    // 自动滚动
    autoScrollBtn.addEventListener('click', toggleAutoScroll);

    // 转调（暂时禁用）
    transposeDownBtn.addEventListener('click', () => {
        alert('转调功能开发中...');
    });
    transposeUpBtn.addEventListener('click', () => {
        alert('转调功能开发中...');
    });
}

// 自动滚动
function toggleAutoScroll() {
    autoScrolling = !autoScrolling;
    
    if (autoScrolling) {
        autoScrollBtn.classList.add('active');
        scrollInterval = setInterval(() => {
            window.scrollBy(0, 1);
            
            // 到底部停止
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
                toggleAutoScroll();
            }
        }, 50);
    } else {
        autoScrollBtn.classList.remove('active');
        clearInterval(scrollInterval);
    }
}

// 启动
init();
