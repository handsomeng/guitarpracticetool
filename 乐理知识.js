// 乐理知识内容数据
const THEORY_CONTENT = {
    'notes-1': {
        title: '1.1 十二平均律',
        subtitle: '音乐的基础：半音与全音',
        content: `
            <p>在西方音乐体系中，一个八度被平均分为 12 个半音，这就是<strong>十二平均律</strong>。</p>
            
            <p>想象一下钢琴键盘：从一个 C 键到下一个 C 键（高八度），中间有 12 个键（包括黑键和白键）。每相邻两个键之间的音高差距是相等的，这个差距就叫做"半音"。</p>

            <div class="diagram">
                <div class="diagram-title">钢琴键盘示意图</div>
                <div class="keyboard-diagram">┌─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┐
│ │#│ │#│ │ │#│ │#│ │#│ │ │
│ ├─┤ ├─┤ │ ├─┤ ├─┤ ├─┤ │
│C│ │D│ │E│F│ │G│ │A│ │B│C│
└─┴─┴─┴─┴─┴─┴─┴─┴─┴─┴─┴─┴─┘
 1  2  3  4  5  6  7  8  9 10 11 12

从 C 到下一个 C 是一个八度，共 12 个半音</div>
            </div>

            <p><strong>在吉他上的体现：</strong></p>
            
            <p>吉他的每一品代表一个半音。从空弦（0 品）到第 12 品，正好是一个八度。</p>

            <div class="diagram">
                <div class="diagram-title">吉他 E 弦音符分布</div>
                <div class="keyboard-diagram">    0品  1品  2品  3品  4品  5品  6品  7品  8品  9品  10品 11品 12品
E  ─────●─────●─────●─────●─────●─────●─────●─────●─────●─────●─────●─────●
    E    F   F#   G   G#   A   A#   B    C   C#   D   D#   E

每一品是一个半音，12 品回到同名音（高八度）</div>
            </div>

            <div class="highlight-box">
                <div class="highlight-title">重点</div>
                <ul>
                    <li>相邻两品之间是<strong>半音</strong>关系</li>
                    <li>两个半音 = 一个<strong>全音</strong></li>
                    <li>12 个半音 = 一个<strong>八度</strong></li>
                    <li>E 到 F、B 到 C 之间是半音（没有黑键）</li>
                    <li>其他相邻白键之间是全音（中间有黑键）</li>
                </ul>
            </div>
        `
    },

    'notes-2': {
        title: '1.2 音名与唱名',
        subtitle: '音乐的字母表',
        content: `
            <p>音乐中的音符有两套命名系统：<strong>音名</strong>和<strong>唱名</strong>。</p>

            <p><strong>七个基本音名：</strong></p>
            <p>C、D、E、F、G、A、B（对应钢琴的白键）</p>

            <p><strong>升降记号：</strong></p>
            <ul>
                <li><strong>#</strong>（升号）：将音符升高半音，如 C# 读作"升 C"</li>
                <li><strong>b</strong>（降号）：将音符降低半音，如 Db 读作"降 D"</li>
            </ul>

            <div class="diagram">
                <div class="diagram-title">完整的十二个音名</div>
                <div class="keyboard-diagram">C  →  C#/Db  →  D  →  D#/Eb  →  E  →  F  →  F#/Gb  →  G  →  G#/Ab  →  A  →  A#/Bb  →  B  →  C

注意：C# 和 Db 是同一个音，只是叫法不同（异名同音）</div>
            </div>

            <p><strong>唱名系统：</strong></p>
            <p>Do、Re、Mi、Fa、Sol、La、Si（对应 C、D、E、F、G、A、B）</p>

            <div class="highlight-box">
                <div class="highlight-title">音名与唱名的对应</div>
                <ul>
                    <li>C = Do（多）</li>
                    <li>D = Re（来）</li>
                    <li>E = Mi（米）</li>
                    <li>F = Fa（发）</li>
                    <li>G = Sol（索）</li>
                    <li>A = La（拉）</li>
                    <li>B = Si（西）</li>
                </ul>
                <p style="margin-top: 1rem;">注意：音名是固定的，唱名会随调性变化。在 C 大调中，C 是 Do；在 G 大调中，G 是 Do。</p>
            </div>
        `
    },

    'notes-3': {
        title: '1.3 指板音符分布',
        subtitle: '认识吉他指板',
        content: `
            <p>吉他有六根弦，从粗到细（从低音到高音）分别是：</p>

            <div class="diagram">
                <div class="diagram-title">六根弦的空弦音</div>
                <div class="keyboard-diagram">6 弦（最粗）：E（低音 Mi）
5 弦：        A（拉）
4 弦：        D（来）
3 弦：        G（索）
2 弦：        B（西）
1 弦（最细）：E（高音 Mi）

记忆口诀：Every Amateur Does Get Better Eventually
         （每个业余者最终都会变好）</div>
            </div>

            <p><strong>完整指板音符分布：</strong></p>

            <div class="diagram">
                <div class="diagram-title">前 12 品音符分布图</div>
                <div class="keyboard-diagram" style="font-size: 0.85rem;">    0   1   2   3   4   5   6   7   8   9   10  11  12
e  ─E───F──F#──G──G#──A──A#──B───C──C#──D──D#──E─
B  ─B───C──C#──D──D#──E───F──F#──G──G#──A──A#──B─
G  ─G──G#──A──A#──B───C──C#──D──D#──E───F──F#──G─
D  ─D──D#──E───F──F#──G──G#──A──A#──B───C──C#──D─
A  ─A──A#──B───C──C#──D──D#──E───F──F#──G──G#──A─
E  ─E───F──F#──G──G#──A──A#──B───C──C#──D──D#──E─</div>
            </div>

            <p><strong>同音异位：</strong></p>
            <p>同一个音可以在指板的不同位置找到。例如，A 音可以在：</p>
            <ul>
                <li>5 弦空弦</li>
                <li>6 弦 5 品</li>
                <li>4 弦 7 品</li>
                <li>3 弦 2 品</li>
                <li>2 弦 10 品</li>
                <li>1 弦 5 品</li>
            </ul>

            <div class="highlight-box">
                <div class="highlight-title">学习建议</div>
                <ul>
                    <li>先记住每根弦的空弦音</li>
                    <li>记住 E 和 A 弦上的音符（最常用）</li>
                    <li>利用八度关系记忆其他弦的音符</li>
                    <li>多练习，慢慢就能记住整个指板</li>
                </ul>
            </div>
        `
    },

    'intervals-1': {
        title: '2.1 音程的定义',
        subtitle: '两个音之间的距离',
        content: `
            <p><strong>音程</strong>是指两个音之间的距离。音程是音乐理论中最重要的概念之一，理解音程是学习和弦、音阶的基础。</p>

            <p>音程有两个要素：</p>
            <ul>
                <li><strong>度数</strong>：两个音之间包含几个音名（一度、二度、三度...）</li>
                <li><strong>性质</strong>：音程的具体大小（大、小、纯、增、减）</li>
            </ul>

            <p><strong>举例说明：</strong></p>
            <p>从 C 到 E：</p>
            <ul>
                <li>度数：C - D - E，包含 3 个音名，所以是<strong>三度</strong></li>
                <li>半音数：C 到 E 之间有 4 个半音（C→C#→D→D#→E）</li>
                <li>性质：4 个半音的三度是<strong>大三度</strong></li>
            </ul>

            <div class="diagram">
                <div class="diagram-title">音程示例：C 到 E</div>
                <div class="keyboard-diagram">C ──→ C# ──→ D ──→ D# ──→ E
   半音1   半音2   半音3   半音4

度数：三度（C、D、E 三个音名）
半音数：4 个半音
性质：大三度</div>
            </div>

            <div class="highlight-box">
                <div class="highlight-title">为什么要学音程？</div>
                <ul>
                    <li>和弦是由音程构成的（如大三和弦 = 根音 + 大三度 + 纯五度）</li>
                    <li>音阶是由特定音程排列而成的</li>
                    <li>旋律的走向由音程决定</li>
                    <li>理解音程可以帮助你更好地即兴演奏</li>
                </ul>
            </div>
        `
    },

    'intervals-2': {
        title: '2.2 音程的度数',
        subtitle: '从一度到八度',
        content: `
            <p>音程的度数是根据两个音之间包含的音名数量来确定的。</p>

            <div class="diagram">
                <div class="diagram-title">音程度数表</div>
                <div class="keyboard-diagram">一度（同度）：C - C   （同一个音）
二度：        C - D   （相邻的两个音名）
三度：        C - E   （隔一个音名）
四度：        C - F   （隔两个音名）
五度：        C - G   （隔三个音名）
六度：        C - A   （隔四个音名）
七度：        C - B   （隔五个音名）
八度：        C - C'  （高八度的同名音）</div>
            </div>

            <p><strong>度数的数法：</strong></p>
            <p>从起始音数到目标音，包括起始音和目标音本身。</p>

            <p>例如，C 到 G：</p>
            <ul>
                <li>C（1）- D（2）- E（3）- F（4）- G（5）</li>
                <li>包含 5 个音名，所以是<strong>五度</strong></li>
            </ul>

            <p><strong>在指板上识别度数：</strong></p>

            <div class="diagram">
                <div class="diagram-title">同弦上的音程（以 A 弦为例）</div>
                <div class="keyboard-diagram">    0   2   4   5   7   9   12
A  ─A───B───C#──D───E───F#──A─
    根  二  三  四  五  六  八

从 A 到各个音的度数</div>
            </div>

            <div class="highlight-box">
                <div class="highlight-title">记忆技巧</div>
                <ul>
                    <li>一度 = 0 品（同音）</li>
                    <li>八度 = 12 品（同名音）</li>
                    <li>五度 = 7 品（最和谐的音程）</li>
                    <li>四度 = 5 品（也很和谐）</li>
                </ul>
            </div>
        `
    },

    'intervals-3': {
        title: '2.3 音程的性质',
        subtitle: '大、小、纯、增、减',
        content: `
            <p>同样是三度，C 到 E 和 C 到 Eb 听起来完全不同。这就是音程的<strong>性质</strong>。</p>

            <p><strong>音程性质的分类：</strong></p>

            <div class="diagram">
                <div class="diagram-title">常用音程表（以 C 为根音）</div>
                <div class="keyboard-diagram">度数    性质        音程        半音数    示例
一度    纯一度      C - C       0        同音
二度    小二度      C - Db      1        半音
二度    大二度      C - D       2        全音
三度    小三度      C - Eb      3        
三度    大三度      C - E       4        
四度    纯四度      C - F       5        
四度    增四度      C - F#      6        
五度    减五度      C - Gb      6        
五度    纯五度      C - G       7        
六度    小六度      C - Ab      8        
六度    大六度      C - A       9        
七度    小七度      C - Bb      10       
七度    大七度      C - B       11       
八度    纯八度      C - C'      12       </div>
            </div>

            <p><strong>性质的规律：</strong></p>
            <ul>
                <li><strong>纯音程</strong>：一度、四度、五度、八度（最和谐）</li>
                <li><strong>大小音程</strong>：二度、三度、六度、七度</li>
                <li><strong>增减音程</strong>：在纯音程或大小音程基础上升高或降低半音</li>
            </ul>

            <div class="highlight-box">
                <div class="highlight-title">重要音程</div>
                <ul>
                    <li><strong>大三度（4 半音）</strong>：大调和弦的特征音</li>
                    <li><strong>小三度（3 半音）</strong>：小调和弦的特征音</li>
                    <li><strong>纯五度（7 半音）</strong>：最和谐的音程，几乎所有和弦都有</li>
                    <li><strong>小七度（10 半音）</strong>：属七和弦的特征音</li>
                    <li><strong>大七度（11 半音）</strong>：大七和弦的特征音</li>
                </ul>
            </div>
        `
    },

    'intervals-4': {
        title: '2.4 指板上的音程',
        subtitle: '实践中的音程应用',
        content: `
            <p>在吉他指板上，音程有固定的指型。掌握这些指型可以帮助你快速找到和弦音和音阶音。</p>

            <p><strong>同弦音程：</strong></p>
            <p>在同一根弦上，品数差 = 半音数</p>

            <div class="diagram">
                <div class="diagram-title">同弦音程示例</div>
                <div class="keyboard-diagram">    0   1   2   3   4   5   6   7   8   9   10  11  12
A  ─A──A#──B───C──C#──D──D#──E───F──F#──G──G#──A─
    根  小2 大2 小3 大3 纯4 增4 纯5 小6 大6 小7 大7 八

从 A 出发的各个音程</div>
            </div>

            <p><strong>跨弦音程：</strong></p>
            <p>最常用的是八度音程，有固定的指型：</p>

            <div class="diagram">
                <div class="diagram-title">八度指型</div>
                <div class="keyboard-diagram">指型 1（6弦到4弦，5弦到3弦）：
    ●─────────
    │
    │
    ●─────────
    相差 2 品

指型 2（4弦到2弦，3弦到1弦）：
    ●─────────
    │
    ●─────────
    相差 3 品</div>
            </div>

            <p><strong>五度指型（Power Chord）：</strong></p>

            <div class="diagram">
                <div class="diagram-title">五度和弦指型</div>
                <div class="keyboard-diagram">6 弦根音：
    ●─────────  根音（6弦）
    │
    ●─────────  五度（5弦，同品）

5 弦根音：
    ●─────────  根音（5弦）
    │
    ●─────────  五度（4弦，同品）</div>
            </div>

            <div class="highlight-box">
                <div class="highlight-title">实用技巧</div>
                <ul>
                    <li>记住八度指型，可以快速在指板上找到同名音</li>
                    <li>五度指型是摇滚乐最常用的和弦</li>
                    <li>大三度 = 同弦上 4 品，或跨弦特定指型</li>
                    <li>多练习，让手指记住这些音程的"感觉"</li>
                </ul>
            </div>
        `
    },

    'chords-1': {
        title: '3.1 三和弦',
        subtitle: '和弦的基础',
        content: `
            <p><strong>和弦</strong>是三个或更多音同时发声形成的音响组合。最基础的和弦是<strong>三和弦</strong>，由三个音组成。</p>

            <p><strong>三和弦的构成：</strong></p>
            <ul>
                <li><strong>根音</strong>：和弦的基础音，决定和弦的名称</li>
                <li><strong>三音</strong>：根音上方的三度音，决定和弦的色彩（大调或小调）</li>
                <li><strong>五音</strong>：根音上方的五度音，提供和弦的稳定性</li>
            </ul>

            <p><strong>大三和弦（Major Triad）：</strong></p>
            <p>根音 + 大三度 + 纯五度</p>

            <div class="diagram">
                <div class="diagram-title">C 大三和弦（C Major）</div>
                <div class="keyboard-diagram">C ────── 根音
   │
   │ 大三度（4 半音）
   │
E ────── 三音
   │
   │ 小三度（3 半音）
   │
G ────── 五音

音程关系：C - E（大三度）- G（纯五度）
听感：明亮、欢快、稳定</div>
            </div>

            <p><strong>小三和弦（Minor Triad）：</strong></p>
            <p>根音 + 小三度 + 纯五度</p>

            <div class="diagram">
                <div class="diagram-title">A 小三和弦（A Minor）</div>
                <div class="keyboard-diagram">A ────── 根音
   │
   │ 小三度（3 半音）
   │
C ────── 三音
   │
   │ 大三度（4 半音）
   │
E ────── 五音

音程关系：A - C（小三度）- E（纯五度）
听感：忧郁、柔和、内敛</div>
            </div>

            <p><strong>大三和弦 vs 小三和弦：</strong></p>
            <ul>
                <li>大三和弦：根音到三音是<strong>大三度</strong>（4 半音）</li>
                <li>小三和弦：根音到三音是<strong>小三度</strong>（3 半音）</li>
                <li>两者的五音都是<strong>纯五度</strong>（7 半音）</li>
            </ul>

            <div class="highlight-box">
                <div class="highlight-title">记忆要点</div>
                <ul>
                    <li>大三和弦 = 大三度 + 小三度（从下往上）</li>
                    <li>小三和弦 = 小三度 + 大三度（从下往上）</li>
                    <li>只需改变三音的高低（升降半音），就能在大小调之间转换</li>
                    <li>C 大调 → C 小调：把 E 降到 Eb</li>
                </ul>
            </div>
        `
    },

    'chords-2': {
        title: '3.2 七和弦',
        subtitle: '更丰富的和声色彩',
        content: `
            <p><strong>七和弦</strong>是在三和弦的基础上，再加上根音上方的七度音，形成四音和弦。</p>

            <p><strong>常见的七和弦类型：</strong></p>

            <div class="diagram">
                <div class="diagram-title">四种常见七和弦</div>
                <div class="keyboard-diagram">1. 大七和弦（Major 7th）：
   根音 + 大三度 + 纯五度 + 大七度
   例：Cmaj7 = C - E - G - B
   听感：梦幻、温暖、爵士感

2. 属七和弦（Dominant 7th）：
   根音 + 大三度 + 纯五度 + 小七度
   例：C7 = C - E - G - Bb
   听感：紧张、想要解决到主和弦

3. 小七和弦（Minor 7th）：
   根音 + 小三度 + 纯五度 + 小七度
   例：Cm7 = C - Eb - G - Bb
   听感：柔和、忧郁、爵士感

4. 小大七和弦（Minor Major 7th）：
   根音 + 小三度 + 纯五度 + 大七度
   例：Cm(maj7) = C - Eb - G - B
   听感：神秘、电影感</div>
            </div>

            <p><strong>七和弦的音程结构：</strong></p>

            <div class="diagram">
                <div class="diagram-title">Cmaj7 和弦分解</div>
                <div class="keyboard-diagram">C ────── 根音（1）
   │ 大三度（4 半音）
E ────── 三音（3）
   │ 小三度（3 半音）
G ────── 五音（5）
   │ 大三度（4 半音）
B ────── 七音（7）

总计：C 到 B 是大七度（11 半音）</div>
            </div>

            <p><strong>属七和弦的特殊作用：</strong></p>
            <p>属七和弦（如 G7）有强烈的倾向性，想要解决到主和弦（如 C）。这是因为：</p>
            <ul>
                <li>七音（F）想要下行到主和弦的三音（E）</li>
                <li>三音（B）想要上行到主和弦的根音（C）</li>
                <li>这种"紧张-解决"的关系是调性音乐的核心</li>
            </ul>

            <div class="highlight-box">
                <div class="highlight-title">实用建议</div>
                <ul>
                    <li>大七和弦（maj7）：用于抒情、温暖的段落</li>
                    <li>属七和弦（7）：用于制造紧张感，引导到下一个和弦</li>
                    <li>小七和弦（m7）：用于忧郁、放松的段落</li>
                    <li>先掌握三和弦，再逐步加入七和弦</li>
                </ul>
            </div>
        `
    },

    'chords-3': {
        title: '3.3 常用和弦指法',
        subtitle: '在指板上弹奏和弦',
        content: `
            <p>同一个和弦在吉他上有多种按法。这里介绍最常用的开放和弦和封闭和弦。</p>

            <p><strong>开放和弦（Open Chords）：</strong></p>
            <p>包含空弦音的和弦，音色明亮，适合初学者。</p>

            <div class="diagram">
                <div class="diagram-title">C 大调常用开放和弦</div>
                <div class="keyboard-diagram">C 和弦：        G 和弦：        Am 和弦：
e ─0─          e ─3─          e ─0─
B ─1─          B ─0─          B ─1─
G ─0─          G ─0─          G ─2─
D ─2─          D ─0─          D ─2─
A ─3─          A ─2─          A ─0─
E ─×─          E ─3─          E ─×─

F 和弦：        Dm 和弦：       Em 和弦：
e ─1─          e ─1─          e ─0─
B ─1─          B ─3─          B ─0─
G ─2─          G ─2─          G ─0─
D ─3─          D ─0─          D ─2─
A ─3─          A ─×─          A ─2─
E ─1─          E ─×─          E ─0─

× = 不弹这根弦
0 = 空弦
数字 = 品位</div>
            </div>

            <p><strong>封闭和弦（Barre Chords）：</strong></p>
            <p>用一根手指横按多根弦，可以在指板上移动，弹奏任何调的和弦。</p>

            <div class="diagram">
                <div class="diagram-title">E 型封闭和弦（6 弦根音）</div>
                <div class="keyboard-diagram">E 型大三和弦：      E 型小三和弦：
e ─1─              e ─1─
B ─1─              B ─1─
G ─1─              G ─1─
D ─3─              D ─3─
A ─3─              A ─3─
E ─1─              E ─1─
  ↑                  ↑
  根音位置           根音位置

例：在 3 品按 E 型 = G 和弦
    在 5 品按 E 型 = A 和弦
    在 8 品按 E 型 = C 和弦</div>
            </div>

            <div class="diagram">
                <div class="diagram-title">A 型封闭和弦（5 弦根音）</div>
                <div class="keyboard-diagram">A 型大三和弦：      A 型小三和弦：
e ─1─              e ─1─
B ─2─              B ─1─
G ─2─              G ─1─
D ─2─              D ─2─
A ─1─              A ─1─
E ─×─              E ─×─
  ↑                  ↑
  根音位置           根音位置

例：在 3 品按 A 型 = C 和弦
    在 5 品按 A 型 = D 和弦
    在 7 品按 A 型 = E 和弦</div>
            </div>

            <p><strong>CAGED 系统：</strong></p>
            <p>吉他指板上的和弦可以用 5 个基本指型（C、A、G、E、D）来覆盖。掌握这 5 个指型，就能在任何位置弹奏任何和弦。</p>

            <div class="highlight-box">
                <div class="highlight-title">练习建议</div>
                <ul>
                    <li>先练习开放和弦，确保每根弦都能清晰发声</li>
                    <li>再练习 E 型和 A 型封闭和弦</li>
                    <li>练习和弦转换，从慢到快</li>
                    <li>学会找根音，就能快速定位和弦位置</li>
                    <li>多练习常见和弦进行（如 C-G-Am-F）</li>
                </ul>
            </div>
        `
    },

    'scales-1': {
        title: '4.1 大调音阶',
        subtitle: '最基础的音阶',
        content: `
            <p><strong>大调音阶</strong>（Major Scale）是西方音乐最基础的音阶，由 7 个音组成，按照特定的音程关系排列。</p>

            <p><strong>大调音阶的音程公式：</strong></p>
            <p>全音 - 全音 - 半音 - 全音 - 全音 - 全音 - 半音</p>
            <p>简写：全全半全全全半</p>

            <div class="diagram">
                <div class="diagram-title">C 大调音阶</div>
                <div class="keyboard-diagram">C ──→ D ──→ E ─→ F ──→ G ──→ A ──→ B ─→ C
   全音  全音  半音 全音  全音  全音  半音
   (2)   (2)   (1)  (2)   (2)   (2)   (1)

音级：1    2    3   4    5    6    7   1
唱名：Do   Re   Mi  Fa   Sol  La   Si  Do

注意：E-F 和 B-C 之间是半音（没有黑键）</div>
            </div>

            <p><strong>为什么是这个音程关系？</strong></p>
            <p>这个音程排列产生了大调特有的明亮、稳定的听感。第 3 音（Mi）和第 7 音（Si）是大调的特征音。</p>

            <p><strong>在指板上弹奏 C 大调音阶：</strong></p>

            <div class="diagram">
                <div class="diagram-title">C 大调音阶（一个八度）</div>
                <div class="keyboard-diagram">    3品  5品  7品  8品  10品
e  ─────●─────────●─────────────  C
B  ─────●─────●─────────●─────────  G
G  ─────────●─────●─────────●─────  D
D  ─────●─────────●─────────────●  A
A  ─────────●─────●─────────●─────  E
E  ─────────────────●─────────────  C

从 E 弦 8 品（C）开始，按照全全半全全全半的规律</div>
            </div>

            <p><strong>大调音阶的应用：</strong></p>
            <ul>
                <li>旋律创作：大调音阶的音都是"安全"的，不会跑调</li>
                <li>即兴演奏：在大调和弦进行上，用大调音阶即兴</li>
                <li>和弦推导：大调音阶的每个音都可以作为根音构建和弦</li>
            </ul>

            <div class="highlight-box">
                <div class="highlight-title">C 大调的顺阶和弦</div>
                <p>在 C 大调音阶的每个音上叠加三度音，可以得到 7 个和弦：</p>
                <ul>
                    <li>I - C（大三和弦）</li>
                    <li>ii - Dm（小三和弦）</li>
                    <li>iii - Em（小三和弦）</li>
                    <li>IV - F（大三和弦）</li>
                    <li>V - G（大三和弦）</li>
                    <li>vi - Am（小三和弦）</li>
                    <li>vii° - Bdim（减三和弦）</li>
                </ul>
                <p>规律：I、IV、V 是大三和弦，ii、iii、vi 是小三和弦</p>
            </div>
        `
    },

    'scales-2': {
        title: '4.2 小调音阶',
        subtitle: '忧郁的色彩',
        content: `
            <p><strong>小调音阶</strong>（Minor Scale）比大调音阶更加忧郁、内敛。小调有三种形式，最常用的是<strong>自然小调</strong>。</p>

            <p><strong>自然小调的音程公式：</strong></p>
            <p>全音 - 半音 - 全音 - 全音 - 半音 - 全音 - 全音</p>
            <p>简写：全半全全半全全</p>

            <div class="diagram">
                <div class="diagram-title">A 自然小调音阶</div>
                <div class="keyboard-diagram">A ──→ B ─→ C ──→ D ──→ E ─→ F ──→ G ──→ A
   全音  半音  全音  全音  半音  全音  全音
   (2)   (1)   (2)   (2)   (1)   (2)   (2)

音级：1    2   b3   4    5   b6   b7   1
唱名：La   Si  Do   Re   Mi  Fa   Sol  La

注意：第 3、6、7 音比大调低半音（降音）</div>
            </div>

            <p><strong>大调与小调的关系：</strong></p>
            <p>A 小调和 C 大调使用完全相同的音（都没有升降号），它们是<strong>关系大小调</strong>。</p>

            <div class="diagram">
                <div class="diagram-title">C 大调 vs A 小调</div>
                <div class="keyboard-diagram">C 大调：C  D  E  F  G  A  B  C
        1  2  3  4  5  6  7  1

A 小调：A  B  C  D  E  F  G  A
        1  2 b3  4  5 b6 b7  1

相同的音，不同的起点和听感</div>
            </div>

            <p><strong>和声小调（Harmonic Minor）：</strong></p>
            <p>为了增强小调的解决感，将自然小调的第 7 音升高半音。</p>

            <div class="diagram">
                <div class="diagram-title">A 和声小调</div>
                <div class="keyboard-diagram">A ──→ B ─→ C ──→ D ──→ E ─→ F ──→ G# ─→ A
   全音  半音  全音  全音  半音  全音+半音  半音
   (2)   (1)   (2)   (2)   (1)    (3)      (1)

音级：1    2   b3   4    5   b6    7    1

特点：F 到 G# 之间是增二度（3 个半音），产生异域风情</div>
            </div>

            <p><strong>旋律小调（Melodic Minor）：</strong></p>
            <p>上行时升高第 6、7 音，下行时恢复自然小调。</p>

            <div class="highlight-box">
                <div class="highlight-title">小调的应用</div>
                <ul>
                    <li>自然小调：最常用，适合民谣、流行音乐</li>
                    <li>和声小调：适合古典音乐、金属音乐，有紧张感</li>
                    <li>旋律小调：适合爵士乐，上下行不同</li>
                    <li>小调的 i、iv、v 和弦是小三和弦</li>
                    <li>小调的 III、VI、VII 和弦是大三和弦</li>
                </ul>
            </div>
        `
    },

    'scales-3': {
        title: '4.3 五声音阶',
        subtitle: '最实用的即兴音阶',
        content: `
            <p><strong>五声音阶</strong>（Pentatonic Scale）只有 5 个音，是世界各地民间音乐的基础，也是吉他即兴演奏最常用的音阶。</p>

            <p><strong>大调五声音阶：</strong></p>
            <p>从大调音阶中去掉第 4 音和第 7 音，剩下 5 个音。</p>

            <div class="diagram">
                <div class="diagram-title">C 大调五声音阶</div>
                <div class="keyboard-diagram">C 大调音阶：C   D   E   F   G   A   B   C
            1   2   3   4   5   6   7   1

C 大调五声：C   D   E       G   A       C
            1   2   3       5   6       1

去掉了 F（4）和 B（7），避免了半音关系</div>
            </div>

            <p><strong>小调五声音阶：</strong></p>
            <p>从自然小调中去掉第 2 音和第 6 音。</p>

            <div class="diagram">
                <div class="diagram-title">A 小调五声音阶</div>
                <div class="keyboard-diagram">A 自然小调：A   B   C   D   E   F   G   A
            1   2  b3   4   5  b6  b7   1

A 小调五声：A       C   D   E       G   A
            1      b3   4   5      b7   1

去掉了 B（2）和 F（b6）</div>
            </div>

            <p><strong>五声音阶的指型（Box Pattern）：</strong></p>

            <div class="diagram">
                <div class="diagram-title">A 小调五声音阶 - 第一把位</div>
                <div class="keyboard-diagram">    5品      8品
e  ─────●─────────●─────  A
B  ─────●─────────●─────  G
G  ─────●─────────●─────  E
D  ─────●─────────●─────  D
A  ─────●─────────●─────  C
E  ─────●─────────●─────  A

这是最常用的"Box 1"指型，根音在 5 品</div>
            </div>

            <p><strong>为什么五声音阶这么好用？</strong></p>
            <ul>
                <li>没有半音关系，任何音都不会"跑调"</li>
                <li>适合所有风格：布鲁斯、摇滚、民谣、流行</li>
                <li>容易记忆，指型固定</li>
                <li>可以在整个和弦进行上使用</li>
            </ul>

            <p><strong>布鲁斯音阶：</strong></p>
            <p>在小调五声音阶的基础上，加入一个"蓝调音"（b5）。</p>

            <div class="diagram">
                <div class="diagram-title">A 布鲁斯音阶</div>
                <div class="keyboard-diagram">A 小调五声：A       C   D   E       G   A
            1      b3   4   5      b7   1

A 布鲁斯：  A       C   D  Eb   E       G   A
            1      b3   4  b5   5      b7   1

加入 Eb（b5）产生布鲁斯特有的"脏"感</div>
            </div>

            <div class="highlight-box">
                <div class="highlight-title">实战建议</div>
                <ul>
                    <li>先掌握小调五声音阶的 5 个把位（Box 1-5）</li>
                    <li>在 Am、Dm、Em 等小调和弦上练习即兴</li>
                    <li>加入布鲁斯音（b5）增加味道</li>
                    <li>不要只上下跑音阶，要有节奏和旋律感</li>
                    <li>多听布鲁斯和摇滚吉他手的演奏</li>
                </ul>
            </div>
        `
    }
};


// 当前状态
let currentChapter = null;
let currentSection = null;
const allSections = [];

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeMobileNavigation();
    loadDefaultSection();
});

// 初始化桌面端导航
function initializeNavigation() {
    // 章节点击事件
    document.querySelectorAll('.chapter-title').forEach(title => {
        title.addEventListener('click', () => {
            const chapter = title.parentElement;
            const sections = chapter.querySelector('.sections');
            const isOpen = sections.classList.contains('open');
            
            // 关闭所有章节
            document.querySelectorAll('.sections').forEach(s => s.classList.remove('open'));
            document.querySelectorAll('.chapter-title').forEach(t => t.classList.remove('active'));
            
            // 切换当前章节
            if (!isOpen) {
                sections.classList.add('open');
                title.classList.add('active');
                currentChapter = chapter.dataset.chapter;
            }
        });
    });

    // 小节点击事件
    document.querySelectorAll('.section-item').forEach(item => {
        item.addEventListener('click', () => {
            const sectionId = item.dataset.section;
            loadSection(sectionId);
            
            // 更新激活状态
            document.querySelectorAll('.section-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
        
        // 收集所有小节 ID
        allSections.push(item.dataset.section);
    });
}

// 加载默认小节（第一个）
function loadDefaultSection() {
    if (allSections.length > 0) {
        const firstSection = allSections[0];
        loadSection(firstSection);
        
        // 激活第一个章节和小节
        const firstChapter = document.querySelector('.chapter');
        const firstSectionItem = document.querySelector('.section-item');
        
        firstChapter.querySelector('.sections').classList.add('open');
        firstChapter.querySelector('.chapter-title').classList.add('active');
        firstSectionItem.classList.add('active');
    }
}

// 加载小节内容
function loadSection(sectionId) {
    const content = THEORY_CONTENT[sectionId];
    if (!content) return;
    
    currentSection = sectionId;
    
    const contentArea = document.getElementById('contentArea');
    contentArea.innerHTML = `
        <div class="content-section active">
            <div class="section-header">
                <h2 class="section-title">${content.title}</h2>
                <p class="section-subtitle">${content.subtitle}</p>
            </div>
            <div class="content-body">
                ${content.content}
            </div>
            <div class="nav-buttons">
                <button class="nav-btn" id="prevBtn" onclick="navigateSection(-1)">
                    ← 上一节
                </button>
                <button class="nav-btn" id="nextBtn" onclick="navigateSection(1)">
                    下一节 →
                </button>
            </div>
        </div>
    `;
    
    // 更新导航按钮状态
    updateNavButtons();
    
    // 滚动到顶部
    contentArea.scrollTop = 0;
}

// 更新导航按钮状态
function updateNavButtons() {
    const currentIndex = allSections.indexOf(currentSection);
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.disabled = currentIndex === 0;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentIndex === allSections.length - 1;
    }
}

// 导航到上一节/下一节
function navigateSection(direction) {
    const currentIndex = allSections.indexOf(currentSection);
    const newIndex = currentIndex + direction;
    
    if (newIndex >= 0 && newIndex < allSections.length) {
        const newSectionId = allSections[newIndex];
        loadSection(newSectionId);
        
        // 更新侧边栏激活状态
        document.querySelectorAll('.section-item').forEach(item => {
            if (item.dataset.section === newSectionId) {
                item.classList.add('active');
                
                // 展开对应章节
                const chapter = item.closest('.chapter');
                document.querySelectorAll('.sections').forEach(s => s.classList.remove('open'));
                document.querySelectorAll('.chapter-title').forEach(t => t.classList.remove('active'));
                chapter.querySelector('.sections').classList.add('open');
                chapter.querySelector('.chapter-title').classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
}


// 移动端导航逻辑
let currentMobileChapter = null;
let currentMobileSections = [];
let currentMobileSectionIndex = 0;

function initializeMobileNavigation() {
    const mobileNav = document.getElementById('mobileNav');
    const mobileContent = document.getElementById('mobileContent');
    const mobileBackBtn = document.getElementById('mobileBackBtn');
    const mobileSectionNav = document.getElementById('mobileSectionNav');
    const mobileContentArea = document.getElementById('mobileContentArea');

    // 章节卡片点击
    document.querySelectorAll('.mobile-chapter-card').forEach(card => {
        card.addEventListener('click', () => {
            const chapterKey = card.dataset.mobileChapter;
            showMobileChapter(chapterKey);
        });
    });

    // 返回按钮
    mobileBackBtn.addEventListener('click', (e) => {
        e.preventDefault();
        mobileNav.style.display = 'block';
        mobileContent.classList.remove('active');
        window.scrollTo(0, 0);
    });
}

function showMobileChapter(chapterKey) {
    const mobileNav = document.getElementById('mobileNav');
    const mobileContent = document.getElementById('mobileContent');
    const mobileSectionNav = document.getElementById('mobileSectionNav');
    const mobileContentArea = document.getElementById('mobileContentArea');

    currentMobileChapter = chapterKey;

    // 获取该章节的所有小节
    const chapterSections = {
        'notes': ['notes-1', 'notes-2', 'notes-3'],
        'intervals': ['intervals-1', 'intervals-2', 'intervals-3', 'intervals-4'],
        'chords': ['chords-1', 'chords-2', 'chords-3'],
        'scales': ['scales-1', 'scales-2', 'scales-3']
    };

    currentMobileSections = chapterSections[chapterKey] || [];
    currentMobileSectionIndex = 0;

    // 生成小节导航按钮
    mobileSectionNav.innerHTML = currentMobileSections.map((sectionId, index) => {
        const sectionData = THEORY_CONTENT[sectionId];
        const sectionNumber = sectionId.split('-')[1];
        return `<button class="mobile-section-btn ${index === 0 ? 'active' : ''}" data-mobile-section="${sectionId}">
            ${sectionNumber}
        </button>`;
    }).join('');

    // 小节按钮点击事件
    mobileSectionNav.querySelectorAll('.mobile-section-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentMobileSectionIndex = index;
            loadMobileSection(btn.dataset.mobileSection);
            
            // 更新按钮状态
            mobileSectionNav.querySelectorAll('.mobile-section-btn').forEach(b => {
                b.classList.remove('active');
            });
            btn.classList.add('active');
        });
    });

    // 加载第一个小节
    loadMobileSection(currentMobileSections[0]);

    // 切换页面
    mobileNav.style.display = 'none';
    mobileContent.classList.add('active');
    window.scrollTo(0, 0);
}

function loadMobileSection(sectionId) {
    const mobileContentArea = document.getElementById('mobileContentArea');
    const sectionData = THEORY_CONTENT[sectionId];

    if (!sectionData) {
        mobileContentArea.innerHTML = '<p>内容加载失败</p>';
        return;
    }

    mobileContentArea.innerHTML = `
        <div class="content-header">
            <h2 class="content-title">${sectionData.title}</h2>
            <p class="content-subtitle">${sectionData.subtitle}</p>
        </div>
        <div class="content-body">
            ${sectionData.content}
        </div>
    `;

    window.scrollTo(0, 0);
}
