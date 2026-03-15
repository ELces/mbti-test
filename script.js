// 题目数据
const questions = [
    // E/I 维度
    {
        text: "在社交聚会中，你通常：",
        options: [
            { text: "A. 结交新朋友，充满活力", type: "E" },
            { text: "B. 和少数几个熟人聊天，之后需要独处恢复精力", type: "I" }
        ]
    },
    {
        text: "周末你更倾向于：",
        options: [
            { text: "A. 参加各种活动，和朋友聚会", type: "E" },
            { text: "B. 待在家里看书、看电影或做自己的爱好", type: "I" }
        ]
    },
    {
        text: "在团队合作中，你更喜欢：",
        options: [
            { text: "A. 积极发言，主导讨论", type: "E" },
            { text: "B. 倾听他人，深思熟虑后再发表意见", type: "I" }
        ]
    },
    {
        text: "面对新的工作环境，你通常：",
        options: [
            { text: "A. 很快就能和同事打成一片", type: "E" },
            { text: "B. 需要一段时间慢慢熟悉周围的人", type: "I" }
        ]
    },
    {
        text: "当你需要解决复杂问题时，你倾向于：",
        options: [
            { text: "A. 和他人讨论，在交流中寻找灵感", type: "E" },
            { text: "B. 自己独立思考，理清思路", type: "I" }
        ]
    },
    // S/N 维度
    {
        text: "在学习新技能时，你更喜欢：",
        options: [
            { text: "A. 按照详细的步骤和说明一步步来", type: "S" },
            { text: "B. 了解整体概念和理论，自己探索", type: "N" }
        ]
    },
    {
        text: "你更关注：",
        options: [
            { text: "A. 当前的实际情况和具体细节", type: "S" },
            { text: "B. 未来的可能性和潜在的发展趋势", type: "N" }
        ]
    },
    {
        text: "在描述一件事情时，你通常：",
        options: [
            { text: "A. 准确陈述事实和细节", type: "S" },
            { text: "B. 运用比喻，描述整体印象和意义", type: "N" }
        ]
    },
    {
        text: "你更喜欢哪种工作任务：",
        options: [
            { text: "A. 目标明确、有既定流程的常规任务", type: "S" },
            { text: "B. 需要创新思维、解决未知问题的新挑战", type: "N" }
        ]
    },
    {
        text: "你认为自己更像是一个：",
        options: [
            { text: "A. 务实的人，脚踏实地", type: "S" },
            { text: "B. 富有想象力的人，天马行空", type: "N" }
        ]
    },
    // T/F 维度
    {
        text: "在做重要决定时，你主要依靠：",
        options: [
            { text: "A. 逻辑分析和客观事实", type: "T" },
            { text: "B. 个人价值观和他人的感受", type: "F" }
        ]
    },
    {
        text: "当朋友遇到困难向你倾诉时，你通常会：",
        options: [
            { text: "A. 帮他们分析问题，提供解决方案", type: "T" },
            { text: "B. 给予情感上的支持和安慰", type: "F" }
        ]
    },
    {
        text: "在工作中，你认为更重要的是：",
        options: [
            { text: "A. 公平公正，按规则办事", type: "T" },
            { text: "B. 团队和谐，照顾每个人的情绪", type: "F" }
        ]
    },
    {
        text: "面对批评，你通常：",
        options: [
            { text: "A. 客观分析批评是否合理，寻找改进空间", type: "T" },
            { text: "B. 容易感到受伤，在意对方的态度", type: "F" }
        ]
    },
    {
        text: "你更希望被评价为：",
        options: [
            { text: "A. 理智、有能力的人", type: "T" },
            { text: "B. 善良、有同理心的人", type: "F" }
        ]
    },
    // J/P 维度
    {
        text: "在安排旅行时，你通常：",
        options: [
            { text: "A. 提前制定详细的行程表，按计划进行", type: "J" },
            { text: "B. 只定个大概方向，喜欢随性探索", type: "P" }
        ]
    },
    {
        text: "面对工作截止日期，你倾向于：",
        options: [
            { text: "A. 尽早开始，提前完成，避免最后时刻的慌乱", type: "J" },
            { text: "B. 习惯在最后期限的压力下爆发效率", type: "P" }
        ]
    },
    {
        text: "你的办公桌或电脑桌面通常是：",
        options: [
            { text: "A. 井井有条，分类清晰", type: "J" },
            { text: "B. 比较随意，自己能找到就行", type: "P" }
        ]
    },
    {
        text: "对于生活中的突发变化，你的反应是：",
        options: [
            { text: "A. 感到焦虑，不喜欢计划被打乱", type: "J" },
            { text: "B. 觉得新鲜，能够迅速适应新情况", type: "P" }
        ]
    },
    {
        text: "你更喜欢哪种生活方式：",
        options: [
            { text: "A. 有条理、有规律、可预测的", type: "J" },
            { text: "B. 灵活、自由、充满自发性的", type: "P" }
        ]
    }
];

// MBTI 结果数据
const mbtiResults = {
    "INTJ": {
        title: "建筑师",
        traits: "富有想象力和战略性的思想家，一切皆在计划之中。独立、理性，追求卓越和效率。",
        careers: "技术类、管理类（如：软件工程师、系统分析师、项目经理、战略顾问、科学家）。",
        advice: "在简历中突出你的逻辑分析能力、解决复杂问题的能力以及长远规划的战略眼光。强调你主导并成功落地的项目。"
    },
    "INTP": {
        title: "逻辑学家",
        traits: "具有创造力的发明家，对知识有着永不满足的渴望。喜欢理论分析，善于发现事物的底层逻辑。",
        careers: "技术类、研究类（如：程序员、数据科学家、大学教授、金融分析师、架构师）。",
        advice: "简历中应重点展示你的创新思维、深度分析能力和技术专长。可以附上你的开源项目或研究成果链接。"
    },
    "ENTJ": {
        title: "指挥官",
        traits: "大胆、富有想象力且意志强大的领导者，总能找到或创造解决问题的方法。果断、自信。",
        careers: "管理类、商业类（如：企业高管、创业者、管理顾问、律师、市场总监）。",
        advice: "突出你的领导力、决策力以及推动项目达成目标的执行力。用具体的数据和业绩来证明你的商业价值。"
    },
    "ENTP": {
        title: "辩论家",
        traits: "聪明好奇的思想者，无法抗拒智力上的挑战。思维敏捷，善于打破常规。",
        careers: "创意类、商业类（如：公关专家、销售总监、产品经理、广告创意、投资人）。",
        advice: "强调你的创新能力、沟通说服能力和适应快速变化环境的能力。展示你如何通过独特视角解决难题。"
    },
    "INFJ": {
        title: "提倡者",
        traits: "安静而神秘，同时鼓舞人心且不知疲倦的理想主义者。富有同理心，洞察力强。",
        careers: "咨询类、创意类（如：心理咨询师、人力资源、作家、设计师、非营利组织工作者）。",
        advice: "在简历中体现你的洞察力、对人性的理解以及致力于产生积极社会影响的决心。突出你的沟通和协调能力。"
    },
    "INFP": {
        title: "调停者",
        traits: "诗意、善良、利他主义的人，总是热情地为正当理由提供帮助。内心丰富，价值观驱动。",
        careers: "创意类、服务类（如：文案策划、UI/UX设计师、编辑、艺术指导、辅导员）。",
        advice: "展示你的创造力、同理心和对工作的热情。可以通过作品集来直观展现你的审美和创意能力。"
    },
    "ENFJ": {
        title: "主人公",
        traits: "富有魅力和鼓舞人心的领导者，有能力使听众着迷。善于交际，关心他人成长。",
        careers: "教育类、管理类（如：培训师、公关经理、HRBP、教师、销售经理）。",
        advice: "突出你的团队建设能力、沟通表达能力和辅导他人的经验。强调你如何带领团队达成共识并取得成功。"
    },
    "ENFP": {
        title: "竞选者",
        traits: "热情、富有创造力、爱交际的自由精神，总能找到微笑的理由。充满活力，点子多。",
        careers: "创意类、市场类（如：市场营销、活动策划、记者、品牌公关、内容创作者）。",
        advice: "在简历中展现你的创意、沟通能力和跨部门协作能力。强调你发起的新项目或带来的创新改变。"
    },
    "ISTJ": {
        title: "物流师",
        traits: "实际且注重事实的人，可靠性不容怀疑。严谨、负责，遵守规则和传统。",
        careers: "财务类、行政类（如：会计、审计、行政主管、数据分析员、供应链管理）。",
        advice: "重点突出你的严谨细致、责任心、执行力以及对流程的优化能力。使用清晰、结构化的简历格式。"
    },
    "ISFJ": {
        title: "守卫者",
        traits: "非常专注和温暖的保护者，时刻准备着保护他们爱的人。细心、体贴，极具责任感。",
        careers: "医疗类、服务类（如：护士、客服主管、行政助理、幼教、人事专员）。",
        advice: "强调你的耐心、服务意识、细节把控能力和团队支持作用。展示你如何维持团队的稳定和高效运转。"
    },
    "ESTJ": {
        title: "总经理",
        traits: "出色的管理者，在管理事物或人的方面无与伦比。务实、果断，注重效率和结果。",
        careers: "管理类、运营类（如：项目经理、运营总监、银行家、法官、厂长）。",
        advice: "用强有力的数据展示你的管理成果、组织能力和解决实际问题的能力。突出你的目标导向和执行力。"
    },
    "ESFJ": {
        title: "执政官",
        traits: "极度关心他人、爱交际、受欢迎的人，总是热心提供帮助。注重和谐，善于合作。",
        careers: "服务类、教育类（如：公关专员、销售代表、活动策划、教师、医疗保健管理）。",
        advice: "突出你的沟通协调能力、客户服务经验和团队协作精神。展示你建立和维护人际关系的能力。"
    },
    "ISTP": {
        title: "鉴赏家",
        traits: "大胆而实际的实验家，掌握所有工具。冷静、理性，擅长应对突发状况。",
        careers: "技术类、操作类（如：机械工程师、软件测试、数据分析、飞行员、急救人员）。",
        advice: "在简历中强调你的动手能力、故障排除能力和在压力下保持冷静解决问题的能力。列出你熟练掌握的硬技能。"
    },
    "ISFP": {
        title: "探险家",
        traits: "灵活有魅力的艺术家，时刻准备着探索和体验新事物。温和、敏感，追求美感。",
        careers: "艺术类、服务类（如：设计师、摄影师、厨师、美容师、客户体验专员）。",
        advice: "通过精美的简历排版或作品集展示你的审美能力。突出你的适应能力、客户同理心和对细节的关注。"
    },
    "ESTP": {
        title: "企业家",
        traits: "聪明、精力充沛且非常敏锐的人，真正享受生活在边缘。行动派，善于捕捉机会。",
        careers: "商业类、销售类（如：销售精英、创业者、投资经纪人、体育教练、危机公关）。",
        advice: "突出你的行动力、谈判技巧、危机处理能力和业绩成果。展示你如何在快节奏环境中取得成功。"
    },
    "ESFP": {
        title: "表演者",
        traits: "自发、精力充沛且热情的表演者，生活在他们周围永不无聊。乐观、外向，感染力强。",
        careers: "娱乐类、服务类（如：活动主持、销售、导游、演员、客户关系管理）。",
        advice: "展现你的沟通魅力、人际交往能力和活跃团队气氛的能力。强调你与客户互动的成功案例。"
    }
};

// 状态变量
let currentQuestionIndex = 0;
let scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
};

// DOM 元素
const homePage = document.getElementById('home-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');

const mbtiTypeEl = document.getElementById('mbti-type');
const mbtiTitleEl = document.getElementById('mbti-title');
const traitsTextEl = document.getElementById('traits-text');
const careersTextEl = document.getElementById('careers-text');
const adviceTextEl = document.getElementById('advice-text');

// 初始化
function init() {
    startBtn.addEventListener('click', startQuiz);
    optionA.addEventListener('click', () => handleAnswer(0));
    optionB.addEventListener('click', () => handleAnswer(1));
    restartBtn.addEventListener('click', resetQuiz);
}

// 开始测试
function startQuiz() {
    homePage.classList.remove('active');
    quizPage.classList.add('active');
    loadQuestion();
}

// 加载问题
function loadQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${q.text}`;
    optionA.textContent = q.options[0].text;
    optionB.textContent = q.options[1].text;
    
    // 更新进度
    progressText.textContent = `第 ${currentQuestionIndex + 1} 题 / 共 ${questions.length} 题`;
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;
}

// 处理回答
function handleAnswer(optionIndex) {
    const q = questions[currentQuestionIndex];
    const selectedType = q.options[optionIndex].type;
    
    // 增加对应维度的分数
    scores[selectedType]++;
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// 计算并显示结果
function showResult() {
    // 进度条拉满
    progressFill.style.width = '100%';
    
    setTimeout(() => {
        quizPage.classList.remove('active');
        resultPage.classList.add('active');
        
        // 计算 MBTI 类型
        const type = 
            (scores.E > scores.I ? 'E' : 'I') +
            (scores.S > scores.N ? 'S' : 'N') +
            (scores.T > scores.F ? 'T' : 'F') +
            (scores.J > scores.P ? 'J' : 'P');
            
        const result = mbtiResults[type];
        
        // 渲染结果
        mbtiTypeEl.textContent = type;
        mbtiTitleEl.textContent = result.title;
        traitsTextEl.textContent = result.traits;
        careersTextEl.textContent = result.careers;
        adviceTextEl.textContent = result.advice;
        
    }, 300);
}

// 重新测试
function resetQuiz() {
    currentQuestionIndex = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    // 重置进度条
    progressFill.style.width = '0%';
    
    resultPage.classList.remove('active');
    homePage.classList.add('active');
}

// 启动应用
init();
