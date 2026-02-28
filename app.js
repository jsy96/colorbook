// 涂色应用主逻辑

// 预设颜色
const PRESET_COLORS = [
    '#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1',
    '#5f27cd', '#ff9ff3', '#54a0ff', '#00d2d3',
    '#ff9f43', '#10ac84', '#5f27cd', '#ee5a24',
    '#c8d6e5', '#8395a7', '#222f3e', '#ffffff',
    '#000000', '#7bed9f', '#70a1ff', '#eccc68',
    '#ff6348', '#2ed573', '#1e90ff', '#ffa502'
];

// 当前状态
let currentColor = '#ff6b6b';
let isEraser = false;
let currentTemplate = null;

// 涂色模板 (SVG)
const templates = [
    {
        id: 'tractor',
        name: '拖拉机',
        emoji: '🚜',
        svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
            <path data-area="body" fill="#e0e0e0" d="M30 80 L50 80 L50 60 L80 60 L80 80 L100 80 L100 100 L30 100 Z"/>
            <circle data-area="wheel-back" fill="#e0e0e0" cx="45" cy="100" r="20"/>
            <circle data-area="wheel-front" fill="#e0e0e0" cx="90" cy="100" r="15"/>
            <circle data-area="hub-back" fill="#e0e0e0" cx="45" cy="100" r="8"/>
            <circle data-area="hub-front" fill="#e0e0e0" cx="90" cy="100" r="6"/>
            <rect data-area="exhaust" fill="#e0e0e0" x="60" y="40" width="8" height="20"/>
            <rect data-area="cabin-top" fill="#e0e0e0" x="70" y="50" width="25" height="15"/>
            <rect data-area="window" fill="#e0e0e0" x="73" y="53" width="19" height="9"/>
            <circle data-area="light-front" fill="#e0e0e0" cx="100" cy="85" r="4"/>
        </svg>`
    },
    {
        id: 'cow',
        name: '奶牛',
        emoji: '🐄',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="75" cy="90" rx="50" ry="35"/>
            <ellipse data-area="head" fill="#e0e0e0" cx="35" cy="70" rx="25" ry="20"/>
            <circle data-area="spot1" fill="#e0e0e0" cx="75" cy="85" r="10"/>
            <circle data-area="spot2" fill="#e0e0e0" cx="95" cy="95" r="8"/>
            <ellipse data-area="ear-left" fill="#e0e0e0" cx="15" cy="60" rx="10" ry="6"/>
            <ellipse data-area="ear-right" fill="#e0e0e0" cx="25" cy="55" rx="10" ry="6"/>
            <circle data-area="eye-left" fill="#e0e0e0" cx="25" cy="65" r="4"/>
            <circle data-area="eye-right" fill="#e0e0e0" cx="40" cy="65" r="4"/>
            <ellipse data-area="snout" fill="#e0e0e0" cx="22" cy="80" rx="12" ry="8"/>
            <circle data-area="nostril-left" fill="#e0e0e0" cx="18" cy="80" r="2"/>
            <circle data-area="nostril-right" fill="#e0e0e0" cx="26" cy="80" r="2"/>
            <rect data-area="leg1" fill="#e0e0e0" x="45" y="115" width="12" height="30"/>
            <rect data-area="leg2" fill="#e0e0e0" x="65" y="115" width="12" height="30"/>
            <rect data-area="leg3" fill="#e0e0e0" x="85" y="115" width="12" height="30"/>
            <ellipse data-area="tail" fill="#e0e0e0" cx="125" cy="90" rx="15" ry="5"/>
            <circle data-area="tail-end" fill="#e0e0e0" cx="138" cy="92" r="5"/>
        </svg>`
    },
    {
        id: 'horse',
        name: '马',
        emoji: '🐴',
        svg: `<svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="90" cy="90" rx="55" ry="30"/>
            <ellipse data-area="neck" fill="#e0e0e0" cx="40" cy="70" rx="15" ry="30"/>
            <ellipse data-area="head" fill="#e0e0e0" cx="30" cy="40" rx="20" ry="18"/>
            <ellipse data-area="snout" fill="#e0e0e0" cx="18" cy="45" rx="12" ry="8"/>
            <ellipse data-area="ear-left" fill="#e0e0e0" cx="22" cy="25" rx="5" ry="10"/>
            <ellipse data-area="ear-right" fill="#e0e0e0" cx="32" cy="23" rx="5" ry="12"/>
            <circle data-area="eye" fill="#e0e0e0" cx="35" cy="35" r="3"/>
            <ellipse data-area="mane" fill="#e0e0e0" cx="45" cy="30" rx="8" ry="25"/>
            <rect data-area="leg-front-1" fill="#e0e0e0" x="45" y="110" width="10" height="35"/>
            <rect data-area="leg-front-2" fill="#e0e0e0" x="60" y="110" width="10" height="35"/>
            <rect data-area="leg-back-1" fill="#e0e0e0" x="100" y="110" width="10" height="35"/>
            <rect data-area="leg-back-2" fill="#e0e0e0" x="115" y="110" width="10" height="35"/>
            <ellipse data-area="tail" fill="#e0e0e0" cx="145" cy="85" rx="12" ry="20"/>
            <path data-area="hoof-front-1" fill="#e0e0e0" d="M43 143 Q50 150 57 143 L57 138 L43 138 Z"/>
            <path data-area="hoof-front-2" fill="#e0e0e0" d="M58 143 Q65 150 72 143 L72 138 L58 138 Z"/>
            <path data-area="hoof-back-1" fill="#e0e0e0" d="M113 143 Q120 150 127 143 L127 138 L113 138 Z"/>
            <path data-area="hoof-back-2" fill="#e0e0e0" d="M128 143 Q135 150 142 143 L142 138 L128 138 Z"/>
        </svg>`
    },
    {
        id: 'sheep',
        name: '羊',
        emoji: '🐑',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="75" cy="85" rx="45" ry="35"/>
            <circle data-area="wool1" fill="#e0e0e0" cx="55" cy="65" r="12"/>
            <circle data-area="wool2" fill="#e0e0e0" cx="75" cy="55" r="14"/>
            <circle data-area="wool3" fill="#e0e0e0" cx="95" cy="65" r="12"/>
            <circle data-area="wool4" fill="#e0e0e0" cx="50" cy="80" r="10"/>
            <circle data-area="wool5" fill="#e0e0e0" cx="100" cy="80" r="10"/>
            <ellipse data-area="head" fill="#e0e0e0" cx="110" cy="70" rx="18" ry="15"/>
            <ellipse data-area="ear-left" fill="#e0e0e0" cx="95" cy="60" rx="8" ry="5"/>
            <ellipse data-area="ear-right" fill="#e0e0e0" cx="122" cy="58" rx="8" ry="6"/>
            <circle data-area="eye-left" fill="#e0e0e0" cx="103" cy="67" r="3"/>
            <circle data-area="eye-right" fill="#e0e0e0" cx="117" cy="67" r="3"/>
            <ellipse data-area="snout" fill="#e0e0e0" cx="110" cy="80" rx="8" ry="5"/>
            <rect data-area="leg1" fill="#e0e0e0" x="50" y="110" width="10" height="30"/>
            <rect data-area="leg2" fill="#e0e0e0" x="68" y="110" width="10" height="30"/>
            <rect data-area="leg3" fill="#e0e0e0" x="88" y="110" width="10" height="30"/>
            <rect data-area="leg4" fill="#e0e0e0" x="60" y="108" width="8" height="8"/>
            <rect data-area="leg5" fill="#e0e0e0" x="78" y="108" width="8" height="8"/>
            <ellipse data-area="tail" fill="#e0e0e0" cx="35" cy="85" rx="10" ry="8"/>
        </svg>`
    },
    {
        id: 'house',
        name: '房子',
        emoji: '🏠',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <polygon data-area="roof" fill="#e0e0e0" points="20,70 75,20 130,70"/>
            <rect data-area="wall" fill="#e0e0e0" x="30" y="70" width="90" height="60"/>
            <rect data-area="door" fill="#e0e0e0" x="62" y="95" width="26" height="35"/>
            <circle data-area="door-knob" fill="#e0e0e0" cx="82" cy="113" r="3"/>
            <rect data-area="window-left" fill="#e0e0e0" x="38" y="85" width="18" height="18"/>
            <rect data-area="window-right" fill="#e0e0e0" x="94" y="85" width="18" height="18"/>
            <line data-area="window-cross-1" x1="47" y1="85" x2="47" y2="103" stroke="#333" stroke-width="2"/>
            <line data-area="window-cross-2" x1="38" y1="94" x2="56" y2="94" stroke="#333" stroke-width="2"/>
            <line data-area="window-cross-3" x1="103" y1="85" x2="103" y2="103" stroke="#333" stroke-width="2"/>
            <line data-area="window-cross-4" x1="94" y1="94" x2="112" y2="94" stroke="#333" stroke-width="2"/>
            <rect data-area="chimney" fill="#e0e0e0" x="95" y="30" width="15" height="25"/>
            <ellipse data-area="smoke1" fill="#e0e0e0" cx="102" cy="22" rx="6" ry="4"/>
            <ellipse data-area="smoke2" fill="#e0e0e0" cx="108" cy="14" rx="4" ry="3"/>
        </svg>`
    },
    {
        id: 'tree',
        name: '树',
        emoji: '🌳',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <rect data-area="trunk" fill="#e0e0e0" x="65" y="100" width="20" height="45"/>
            <circle data-area="leaves1" fill="#e0e0e0" cx="75" cy="50" r="35"/>
            <circle data-area="leaves2" fill="#e0e0e0" cx="50" cy="65" r="25"/>
            <circle data-area="leaves3" fill="#e0e0e0" cx="100" cy="65" r="25"/>
            <circle data-area="leaves4" fill="#e0e0e0" cx="45" cy="40" r="18"/>
            <circle data-area="leaves5" fill="#e0e0e0" cx="105" cy="40" r="18"/>
            <circle data-area="fruit1" fill="#e0e0e0" cx="60" cy="45" r="5"/>
            <circle data-area="fruit2" fill="#e0e0e0" cx="85" cy="55" r="5"/>
            <circle data-area="fruit3" fill="#e0e0e0" cx="70" cy="65" r="5"/>
            <circle data-area="fruit4" fill="#e0e0e0" cx="95" cy="40" r="5"/>
            <ellipse data-area="grass" fill="#e0e0e0" cx="75" cy="140" rx="50" ry="8"/>
        </svg>`
    },
    {
        id: 'chicken',
        name: '鸡',
        emoji: '🐔',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="75" cy="85" rx="35" ry="25"/>
            <ellipse data-area="head" fill="#e0e0e0" cx="45" cy="65" rx="15" ry="15"/>
            <polygon data-area="comb" fill="#e0e0e0" points="38,50 45,40 52,50 48,50 52,43 56,50"/>
            <ellipse data-area="beak" fill="#e0e0e0" cx="32" cy="65" rx="8" ry="5"/>
            <circle data-area="eye" fill="#e0e0e0" cx="48" cy="62" r="3"/>
            <ellipse data-area="wattle" fill="#e0e0e0" cx="32" cy="75" rx="5" ry="8"/>
            <ellipse data-area="wing-left" fill="#e0e0e0" cx="60" cy="80" rx="18" ry="12"/>
            <ellipse data-area="tail" fill="#e0e0e0" cx="108" cy="75" rx="12" ry="15"/>
            <rect data-area="leg1" fill="#e0e0e0" x="60" y="105" width="5" height="25"/>
            <rect data-area="leg2" fill="#e0e0e0" x="85" y="105" width="5" height="25"/>
            <path data-area="foot1" fill="#e0e0e0" d="M55 128 L62 132 L62 128"/>
            <path data-area="foot2" fill="#e0e0e0" d="M80 128 L87 132 L87 128"/>
        </svg>`
    },
    {
        id: 'pig',
        name: '猪',
        emoji: '🐷',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="75" cy="85" rx="40" ry="30"/>
            <ellipse data-area="head" fill="#e0e0e0" cx="40" cy="70" rx="22" ry="20"/>
            <ellipse data-area="snout" fill="#e0e0e0" cx="25" cy="75" rx="12" ry="10"/>
            <circle data-area="nostril-left" fill="#e0e0e0" cx="21" cy="73" r="3"/>
            <circle data-area="nostril-right" fill="#e0e0e0" cx="29" cy="73" r="3"/>
            <ellipse data-area="ear-left" fill="#e0e0e0" cx="30" cy="52" rx="8" ry="12"/>
            <ellipse data-area="ear-right" fill="#e0e0e0" cx="48" cy="50" rx="8" ry="12"/>
            <circle data-area="eye-left" fill="#e0e0e0" cx="35" cy="65" r="4"/>
            <circle data-area="eye-right" fill="#e0e0e0" cx="50" cy="63" r="4"/>
            <ellipse data-area="tail" fill="#e0e0e0" cx="115" cy="80" rx="8" ry="8"/>
            <path data-area="tail-curl" fill="none" stroke="#333" stroke-width="2" d="M115 80 Q125 70 120 85"/>
            <rect data-area="leg1" fill="#e0e0e0" x="50" y="110" width="12" height="25"/>
            <rect data-area="leg2" fill="#e0e0e0" x="70" y="110" width="12" height="25"/>
            <rect data-area="leg3" fill="#e0e0e0" x="90" y="110" width="12" height="25"/>
        </svg>`
    },
    {
        id: 'sun',
        name: '太阳',
        emoji: '☀️',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <circle data-area="center" fill="#e0e0e0" cx="75" cy="75" r="30"/>
            <ellipse data-area="ray1" fill="#e0e0e0" cx="75" cy="25" rx="6" ry="15"/>
            <ellipse data-area="ray2" fill="#e0e0e0" cx="75" cy="125" rx="6" ry="15"/>
            <ellipse data-area="ray3" fill="#e0e0e0" cx="25" cy="75" rx="15" ry="6"/>
            <ellipse data-area="ray4" fill="#e0e0e0" cx="125" cy="75" rx="15" ry="6"/>
            <ellipse data-area="ray5" fill="#e0e0e0" cx="40" cy="40" rx="6" ry="15" transform="rotate(45 40 40)"/>
            <ellipse data-area="ray6" fill="#e0e0e0" cx="110" cy="40" rx="6" ry="15" transform="rotate(-45 110 40)"/>
            <ellipse data-area="ray7" fill="#e0e0e0" cx="40" cy="110" rx="6" ry="15" transform="rotate(-45 40 110)"/>
            <ellipse data-area="ray8" fill="#e0e0e0" cx="110" cy="110" rx="6" ry="15" transform="rotate(45 110 110)"/>
            <circle data-area="face" fill="#e0e0e0" cx="75" cy="75" r="18"/>
            <circle data-area="eye-left" fill="#e0e0e0" cx="67" cy="70" r="4"/>
            <circle data-area="eye-right" fill="#e0e0e0" cx="83" cy="70" r="4"/>
            <path data-area="smile" fill="none" stroke="#333" stroke-width="2" d="M65 82 Q75 90 85 82"/>
        </svg>`
    },
    {
        id: 'flower',
        name: '花',
        emoji: '🌸',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <line data-area="stem" x1="75" y1="80" x2="75" y2="140" stroke="#333" stroke-width="4"/>
            <ellipse data-area="leaf1" fill="#e0e0e0" cx="60" cy="110" rx="15" ry="8" transform="rotate(-30 60 110)"/>
            <ellipse data-area="leaf2" fill="#e0e0e0" cx="90" cy="100" rx="15" ry="8" transform="rotate(30 90 100)"/>
            <circle data-area="center" fill="#e0e0e0" cx="75" cy="55" r="15"/>
            <ellipse data-area="petal1" fill="#e0e0e0" cx="75" cy="30" rx="12" ry="20"/>
            <ellipse data-area="petal2" fill="#e0e0e0" cx="55" cy="40" rx="12" ry="20" transform="rotate(72 55 40)"/>
            <ellipse data-area="petal3" fill="#e0e0e0" cx="60" cy="65" rx="12" ry="20" transform="rotate(144 60 65)"/>
            <ellipse data-area="petal4" fill="#e0e0e0" cx="90" cy="65" rx="12" ry="20" transform="rotate(-144 90 65)"/>
            <ellipse data-area="petal5" fill="#e0e0e0" cx="95" cy="40" rx="12" ry="20" transform="rotate(-72 95 40)"/>
            <circle data-area="dot1" fill="#e0e0e0" cx="70" cy="52" r="2"/>
            <circle data-area="dot2" fill="#e0e0e0" cx="80" cy="52" r="2"/>
            <circle data-area="dot3" fill="#e0e0e0" cx="75" cy="60" r="2"/>
        </svg>`
    },
    {
        id: 'car',
        name: '汽车',
        emoji: '🚗',
        svg: `<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg">
            <rect data-area="body-bottom" fill="#e0e0e0" x="20" y="50" width="140" height="40" rx="5"/>
            <rect data-area="body-top" fill="#e0e0e0" x="50" y="25" width="80" height="30" rx="8"/>
            <rect data-area="window-front" fill="#e0e0e0" x="55" y="30" width="35" height="20" rx="3"/>
            <rect data-area="window-back" fill="#e0e0e0" x="95" y="30" width="30" height="20" rx="3"/>
            <circle data-area="wheel-front" fill="#e0e0e0" cx="50" cy="90" r="18"/>
            <circle data-area="wheel-back" fill="#e0e0e0" cx="130" cy="90" r="18"/>
            <circle data-area="rim-front" fill="#e0e0e0" cx="50" cy="90" r="8"/>
            <circle data-area="rim-back" fill="#e0e0e0" cx="130" cy="90" r="8"/>
            <rect data-area="headlight-left" fill="#e0e0e0" x="155" y="60" width="8" height="12"/>
            <rect data-area="taillight-left" fill="#e0e0e0" x="17" y="60" width="6" height="12"/>
            <rect data-area="door-line" fill="none" stroke="#333" stroke-width="1" x="90" y="50" width="2" height="40"/>
            <circle data-area="door-handle" fill="#e0e0e0" cx="85" cy="70" r="3"/>
        </svg>`
    },
    {
        id: 'butterfly',
        name: '蝴蝶',
        emoji: '🦋',
        svg: `<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg">
            <ellipse data-area="body" fill="#e0e0e0" cx="75" cy="75" rx="6" ry="30"/>
            <circle data-area="head" fill="#e0e0e0" cx="75" cy="42" r="8"/>
            <ellipse data-area="wing-top-left" fill="#e0e0e0" cx="45" cy="55" rx="28" ry="22"/>
            <ellipse data-area="wing-top-right" fill="#e0e0e0" cx="105" cy="55" rx="28" ry="22"/>
            <ellipse data-area="wing-bottom-left" fill="#e0e0e0" cx="50" cy="95" rx="22" ry="18"/>
            <ellipse data-area="wing-bottom-right" fill="#e0e0e0" cx="100" cy="95" rx="22" ry="18"/>
            <ellipse data-area="spot-left-1" fill="#e0e0e0" cx="40" cy="50" rx="8" ry="6"/>
            <ellipse data-area="spot-left-2" fill="#e0e0e0" cx="50" cy="90" rx="6" ry="5"/>
            <ellipse data-area="spot-right-1" fill="#e0e0e0" cx="110" cy="50" rx="8" ry="6"/>
            <ellipse data-area="spot-right-2" fill="#e0e0e0" cx="100" cy="90" rx="6" ry="5"/>
            <ellipse data-area="antenna-left" fill="#e0e0e0" cx="68" cy="32" rx="3" ry="12" transform="rotate(-20 68 32)"/>
            <ellipse data-area="antenna-right" fill="#e0e0e0" cx="82" cy="32" rx="3" ry="12" transform="rotate(20 82 32)"/>
            <circle data-area="eye-left" fill="#e0e0e0" cx="72" cy="42" r="2"/>
            <circle data-area="eye-right" fill="#e0e0e0" cx="78" cy="42" r="2"/>
        </svg>`
    }
];

// 初始化应用
function init() {
    renderTemplates();
    renderColors();
    setupEventListeners();
    loadTemplate(templates[0]);
}

// 渲染模板列表
function renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    grid.innerHTML = templates.map(t => `
        <div class="template-item" data-id="${t.id}" title="${t.name}">
            ${t.emoji}
        </div>
    `).join('');
}

// 渲染颜色面板
function renderColors() {
    const container = document.getElementById('presetColors');
    container.innerHTML = PRESET_COLORS.map(color => `
        <div class="color-btn ${color === currentColor ? 'active' : ''}"
             style="background-color: ${color}"
             data-color="${color}"
             title="${color}">
        </div>
    `).join('');
}

// 设置事件监听
function setupEventListeners() {
    // 模板选择
    document.getElementById('templatesGrid').addEventListener('click', (e) => {
        const item = e.target.closest('.template-item');
        if (item) {
            const templateId = item.dataset.id;
            const template = templates.find(t => t.id === templateId);
            if (template) {
                loadTemplate(template);
                document.querySelectorAll('.template-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
            }
        }
    });

    // 颜色选择
    document.getElementById('presetColors').addEventListener('click', (e) => {
        const btn = e.target.closest('.color-btn');
        if (btn) {
            selectColor(btn.dataset.color);
            isEraser = false;
            updateEraserButton();
        }
    });

    // 自定义颜色
    document.getElementById('customColor').addEventListener('input', (e) => {
        selectColor(e.target.value);
        isEraser = false;
        updateEraserButton();
    });

    // 橡皮擦
    document.getElementById('eraserBtn').addEventListener('click', () => {
        isEraser = !isEraser;
        updateEraserButton();
    });

    // 重置
    document.getElementById('clearBtn').addEventListener('click', () => {
        if (currentTemplate) {
            loadTemplate(currentTemplate);
        }
    });

    // 下载
    document.getElementById('downloadBtn').addEventListener('click', downloadImage);
}

// 选择颜色
function selectColor(color) {
    currentColor = color;
    document.getElementById('customColor').value = color;
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.color === color);
    });
}

// 更新橡皮擦按钮状态
function updateEraserButton() {
    const btn = document.getElementById('eraserBtn');
    btn.classList.toggle('active', isEraser);
}

// 加载模板
function loadTemplate(template) {
    currentTemplate = template;
    const canvas = document.getElementById('coloringCanvas');
    canvas.innerHTML = template.svg;

    // 为所有可涂色区域添加点击事件
    canvas.querySelectorAll('[data-area]').forEach(area => {
        area.addEventListener('click', () => {
            if (isEraser) {
                area.setAttribute('fill', '#e0e0e0');
            } else {
                area.setAttribute('fill', currentColor);
            }
        });
    });
}

// 下载图片
function downloadImage() {
    const canvas = document.getElementById('coloringCanvas');
    const svg = canvas.querySelector('svg');

    if (!svg) {
        alert('请先选择一个模板！');
        return;
    }

    // 创建 SVG 数据 URL
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    // 创建下载链接
    const link = document.createElement('a');
    link.href = url;
    link.download = `colorbook-${currentTemplate.id}-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// 启动应用
document.addEventListener('DOMContentLoaded', init);
