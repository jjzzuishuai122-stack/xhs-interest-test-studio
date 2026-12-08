"use strict";

const STREAMLIT_MODE = window.__STREAMLIT_MODE__ === true;
const STORAGE_KEY = "xhs-interest-test-studio-v1";

const STYLE_META = {
  friend: {
    label: "闺蜜挖宝",
    opening: "不是吧，原来你对待「{topic}」的方式，早就写好了性格线索。",
    context: "我们先玩个轻松的小测试，凭第一直觉选，不用想太久。",
    cta: "做完记得回来对答案，也把这套测试发给最懂你的朋友。",
    resultLead: "说真的，你身上最明显的特点是："
  },
  sharp: {
    label: "犀利吐槽",
    opening: "“都行”可能是你在「{topic}」这件事上最大的伪装。",
    context: "下面几个瞬间会暴露你的真实偏好。建议别演，第一反应最诚实。",
    cta: "选完别急着划走，评论区看看有多少人跟你同款嘴硬。",
    resultLead: "别装了，你的真实底色其实是："
  },
  gentle: {
    label: "温柔治愈",
    opening: "有时候，喜欢什么、怎么参与，比一个结果更像我们。",
    context: "找个安静的三分钟，从「{topic}」开始，慢慢看见自己的偏好。",
    cta: "没有标准答案。收藏起来，换个心情再测一次也可以。",
    resultLead: "从你的选择里，能看见这样的你："
  },
  rational: {
    label: "理性干货",
    opening: "这份轻量测试，围绕参与方式、探索动机和分享习惯展开。",
    context: "请选择最接近日常状态的一项，不必选择“更正确”的答案。",
    cta: "结果仅供兴趣探索，不构成心理测评结论。保存后可对照不同主题复测。",
    resultLead: "从选择偏好看，你更接近："
  }
};

const QUIZ_THEMES = [
  { id: "editorial", name: "编辑杂志" },
  { id: "postcard", name: "旅行明信片" },
  { id: "darkroom", name: "暗房胶片" },
  { id: "night", name: "深夜电台" },
  { id: "zine", name: "时尚拼贴" },
  { id: "notebook", name: "手帐笔记" },
  { id: "gallery", name: "艺术画廊" },
  { id: "candy", name: "奶油糖果" },
  { id: "arcade", name: "像素街机" },
  { id: "botanical", name: "植物图鉴" },
  { id: "brutalist", name: "粗野主义" },
  { id: "cinema", name: "午夜影院" }
];

const COVER_THEMES = [
  { id: "editorial", name: "奶油编辑", layout: "editorial", bg: "#173C32", bg2: "#102E26", ink: "#FFFDF8", accent: "#F3A27E", secondary: "#DBEA9B", dark: true },
  { id: "postcard", name: "旅行邮票", layout: "postcard", bg: "#F1DDBB", bg2: "#FFFAF0", ink: "#173E5F", accent: "#EF7658", secondary: "#FFD35F", dark: false },
  { id: "darkroom", name: "胶片黑金", layout: "film", bg: "#0F100D", bg2: "#1D2018", ink: "#F4F1E7", accent: "#E7F36B", secondary: "#5C6143", dark: true },
  { id: "night", name: "夜航紫", layout: "night", bg: "#17142C", bg2: "#33265B", ink: "#FBF7FF", accent: "#B8A7FF", secondary: "#F3D9FF", dark: true },
  { id: "zine", name: "时尚粉黑", layout: "zine", bg: "#FF5C9E", bg2: "#FFEFE6", ink: "#171517", accent: "#FFDC5E", secondary: "#FFF8EF", dark: false },
  { id: "notebook", name: "手帐蓝", layout: "notebook", bg: "#EEF4FB", bg2: "#FFFDF6", ink: "#24364E", accent: "#F0B875", secondary: "#BBD6EA", dark: false },
  { id: "gallery", name: "极简画廊", layout: "gallery", bg: "#F2F2EF", bg2: "#FFFFFF", ink: "#111111", accent: "#111111", secondary: "#D4D4CF", dark: false },
  { id: "candy", name: "糖果蜜桃", layout: "candy", bg: "#FFE9E4", bg2: "#FFF8F1", ink: "#423238", accent: "#D9697F", secondary: "#FFD56B", dark: false },
  { id: "arcade", name: "街机紫黄", layout: "arcade", bg: "#11152F", bg2: "#1A1446", ink: "#F4F0FF", accent: "#FFEA5A", secondary: "#FF5FAF", dark: true },
  { id: "botanical", name: "植物鼠尾草", layout: "botanical", bg: "#E9F0E2", bg2: "#FBFBF2", ink: "#244135", accent: "#E2A97B", secondary: "#BBD39F", dark: false },
  { id: "brutalist", name: "粗野明黄", layout: "brutalist", bg: "#F2EA43", bg2: "#FFFFFF", ink: "#111111", accent: "#FF6B3D", secondary: "#FFFFFF", dark: false },
  { id: "cinema", name: "午夜酒红", layout: "cinema", bg: "#3B1420", bg2: "#5A2132", ink: "#FFF9ED", accent: "#E5BC6B", secondary: "#8E5A48", dark: true },
  { id: "sunset", name: "日落珊瑚", layout: "editorial", bg: "#4D203B", bg2: "#8D3D4F", ink: "#FFF4E8", accent: "#FF875F", secondary: "#FFD38C", dark: true },
  { id: "ocean", name: "海水青", layout: "postcard", bg: "#D8EEE9", bg2: "#F8F3E5", ink: "#0D3F4A", accent: "#0E8C91", secondary: "#F7C67B", dark: false },
  { id: "lavender", name: "薰衣草", layout: "night", bg: "#30244B", bg2: "#6A4D86", ink: "#FBF7FF", accent: "#D9C5FF", secondary: "#F1A8C8", dark: true },
  { id: "terrazzo", name: "陶土拼贴", layout: "candy", bg: "#F8ECDF", bg2: "#FFF9F1", ink: "#283B39", accent: "#E88F74", secondary: "#77A99A", dark: false }
];

const PACK_THEME_IDS = {
  coffee: ["editorial", "cinema"],
  travel: ["postcard", "botanical"],
  photo: ["darkroom", "gallery"],
  solo: ["night", "notebook"],
  fashion: ["zine", "brutalist"],
  food: ["candy", "postcard"],
  bookfilm: ["notebook", "cinema"],
  music: ["night", "arcade"],
  social: ["zine", "candy"],
  home: ["botanical", "notebook"],
  pet: ["candy", "editorial"],
  study: ["notebook", "brutalist"],
  aesthetic: ["gallery", "cinema"],
  interest: ["editorial", "gallery", "candy"]
};

const PACKS = [
  {
    id: "coffee",
    name: "咖啡",
    noun: "咖啡",
    emoji: "☕",
    accent: "#F3A27E",
    keywords: ["咖啡", "手冲", "拿铁", "美式", "咖啡店", "饮品", "茶饮"],
    tags: ["咖啡日常", "咖啡爱好者", "生活仪式感"],
    lexicon: {
      detail: "豆单里的风味层次",
      moment: "喝到第一口刚合心意的咖啡",
      action: "为一杯想喝的豆子特意绕路",
      social: "把新发现的店发给懂咖啡的朋友",
      place: "一家光线刚好的咖啡馆",
      keep: "在手冲参数和味觉记忆里越走越深"
    },
    signature: {
      prompt: "走进一家没去过的咖啡店，你最先注意的是？",
      options: [
        { text: "豆单和风味描述，先研究再点", scores: { novelty: 1, depth: 2, social: 0, spontaneity: -1 } },
        { text: "空间和光线，舒服最重要", scores: { novelty: 0.5, depth: 1, social: -0.5, spontaneity: 0.5 } },
        { text: "吧台在做什么，想和店员聊两句", scores: { novelty: 1, depth: 1, social: 2, spontaneity: 1 } },
        { text: "有没有会喜欢的同伴，叫上一起", scores: { novelty: 1, depth: 0, social: 2, spontaneity: 1.5 } }
      ]
    }
  },
  {
    id: "travel",
    name: "旅行",
    noun: "旅行",
    emoji: "🧳",
    accent: "#B8D69C",
    keywords: ["旅行", "旅游", "citywalk", "城市漫步", "露营", "户外", "徒步", "度假"],
    tags: ["周末去哪儿", "旅行灵感", "生活方式"],
    lexicon: {
      detail: "路线里的一个小目的地",
      moment: "临时改道后遇见一片意外的风景",
      action: "为一场短途旅行快速收拾行李",
      social: "把一路上的见闻实时分享给同行的人",
      place: "地图上还没被自己走过的街区",
      keep: "用一次次出发更新对世界的想象"
    },
    signature: {
      prompt: "计划一次短途旅行，你最先确定的是？",
      options: [
        { text: "路线和交通，先把时间算明白", scores: { novelty: 0.2, depth: 1.5, social: -0.4, spontaneity: -2 } },
        { text: "最想去的那一个地方或小店", scores: { novelty: 1.5, depth: 1, social: 0, spontaneity: 0.5 } },
        { text: "谁能一起走，最好有人同行", scores: { novelty: 0.7, depth: 0, social: 2, spontaneity: 0.8 } },
        { text: "先出门，走到哪儿算哪儿", scores: { novelty: 2, depth: 0, social: 0.3, spontaneity: 2 } }
      ]
    }
  },
  {
    id: "photo",
    name: "拍照",
    noun: "拍照",
    emoji: "📷",
    accent: "#F4C96D",
    keywords: ["拍照", "摄影", "照片", "相机", "构图", "胶片", "拍摄", "审美"],
    tags: ["拍照日常", "生活记录", "审美分享"],
    lexicon: {
      detail: "画面里的光线和留白",
      moment: "按下快门时刚好抓住的一瞬",
      action: "为了一个画面停下来等光",
      social: "把照片发给当时一起在场的人",
      place: "一个值得反复观察的日常角落",
      keep: "在构图、色彩和故事之间找到自己的语言"
    },
    signature: {
      prompt: "按下快门前，你更在意什么？",
      options: [
        { text: "光线、构图和画面细节", scores: { novelty: 0.5, depth: 2, social: -0.5, spontaneity: -1 } },
        { text: "当下有没有被戳中的感觉", scores: { novelty: 1.5, depth: 1, social: 0, spontaneity: 2 } },
        { text: "镜头里的人有没有自然笑出来", scores: { novelty: 0.5, depth: 1, social: 2, spontaneity: 0.5 } },
        { text: "这一张以后回看会不会想起今天", scores: { novelty: 0.7, depth: 1.5, social: 0, spontaneity: 0.2 } }
      ]
    }
  },
  {
    id: "solo",
    name: "独处",
    noun: "独处",
    emoji: "🌙",
    accent: "#B8A8DB",
    keywords: ["独处", "一个人", "i人", "内向", "宅", "自己待", "安静"],
    tags: ["独处时光", "i人日常", "自我探索"],
    lexicon: {
      detail: "房间里刚刚好的安静程度",
      moment: "关掉消息后终于松下来的那一刻",
      action: "给自己留出一个不被打扰的下午",
      social: "只和那个不用费劲解释的人说几句话",
      place: "属于自己的窗边或小桌",
      keep: "在低刺激的日常里恢复能量"
    },
    signature: {
      prompt: "终于拥有一个完全属于自己的周末，你最想要？",
      options: [
        { text: "关掉消息，慢慢做一件小事", scores: { novelty: -0.5, depth: 2, social: -2, spontaneity: 0 } },
        { text: "临时去一个没去过的地方", scores: { novelty: 2, depth: 0.5, social: -1, spontaneity: 2 } },
        { text: "把收藏清单清掉，获得秩序感", scores: { novelty: 0.2, depth: 1, social: -1.5, spontaneity: -1.5 } },
        { text: "约一个不用费劲相处的人", scores: { novelty: 0.5, depth: 1, social: 1.5, spontaneity: 0.5 } }
      ]
    }
  },
  {
    id: "fashion",
    name: "穿搭",
    noun: "穿搭",
    emoji: "👗",
    accent: "#F2B0AE",
    keywords: ["穿搭", "衣服", "复古", "时尚", "搭配", "风格", "衣橱", "首饰"],
    tags: ["穿搭灵感", "风格测试", "日常穿搭"],
    lexicon: {
      detail: "材质、比例和颜色之间的关系",
      moment: "随手一搭却意外像自己的瞬间",
      action: "为了一个造型重新整理衣橱",
      social: "和同频的人分享一套穿搭思路",
      place: "镜子前那块属于自己的试衣区",
      keep: "在不断试穿里校准个人风格"
    },
    signature: {
      prompt: "出门前试衣服，你通常会？",
      options: [
        { text: "按提前想好的搭配一套穿", scores: { novelty: 0.3, depth: 1.3, social: -0.3, spontaneity: -1.8 } },
        { text: "换着换着，突然试出新组合", scores: { novelty: 1.8, depth: 0.5, social: 0.2, spontaneity: 1.5 } },
        { text: "问朋友哪套更好看", scores: { novelty: 0.4, depth: 0.5, social: 2, spontaneity: 0 } },
        { text: "最后还是会穿最熟悉的那套", scores: { novelty: -0.3, depth: 1.2, social: -0.8, spontaneity: -0.2 } }
      ]
    }
  },
  {
    id: "food",
    name: "美食",
    noun: "美食",
    emoji: "🍜",
    accent: "#F0B96C",
    keywords: ["美食", "吃货", "做饭", "烘焙", "餐厅", "探店", "吃什么", "菜谱"],
    tags: ["美食日常", "探店笔记", "吃货测试"],
    lexicon: {
      detail: "一口食物的层次和温度",
      moment: "吃到第一口就觉得来对了",
      action: "为一家想吃很久的店认真规划",
      social: "把好吃的第一时间发给饭搭子",
      place: "一张热气腾腾的餐桌",
      keep: "在味道、做法和人的记忆之间反复探索"
    },
    signature: {
      prompt: "面对一家没吃过的新餐厅，你会？",
      options: [
        { text: "先翻菜单，找最有特色的一道", scores: { novelty: 1.5, depth: 1.3, social: 0, spontaneity: 0 } },
        { text: "看大家推荐什么，再决定", scores: { novelty: 0.3, depth: 0.8, social: 1.2, spontaneity: 0 } },
        { text: "直接点没吃过的，难吃也认", scores: { novelty: 2, depth: 0.2, social: 0.5, spontaneity: 2 } },
        { text: "拍照记录，好吃再研究做法", scores: { novelty: 0.8, depth: 1.5, social: 0.4, spontaneity: 0.5 } }
      ]
    }
  },
  {
    id: "bookfilm",
    name: "书影",
    noun: "书影",
    emoji: "📚",
    accent: "#99BBB0",
    keywords: ["书", "阅读", "电影", "影单", "播客", "小说", "纪录片", "剧"],
    tags: ["书影推荐", "影单分享", "阅读日常"],
    lexicon: {
      detail: "一句台词、一个镜头或一段叙述",
      moment: "某个句子突然替你说出心里话",
      action: "顺着一位作者或导演继续找作品",
      social: "和看过同一部作品的人聊到深夜",
      place: "一页纸或一块发亮的屏幕前",
      keep: "在故事里持续辨认自己"
    },
    signature: {
      prompt: "选一本书或一部电影时，你通常？",
      options: [
        { text: "先看评分和评论，降低踩雷率", scores: { novelty: 0.2, depth: 1.3, social: 0.7, spontaneity: -1.3 } },
        { text: "被一句简介或某个镜头击中就选它", scores: { novelty: 1.5, depth: 0.8, social: 0, spontaneity: 1.8 } },
        { text: "顺着喜欢的作者、导演继续挖", scores: { novelty: 0.5, depth: 2, social: -0.7, spontaneity: -0.5 } },
        { text: "朋友说好看，就更想看看", scores: { novelty: 0.8, depth: 0.5, social: 1.8, spontaneity: 0.7 } }
      ]
    }
  },
  {
    id: "music",
    name: "音乐",
    noun: "音乐",
    emoji: "🎧",
    accent: "#B9A2D8",
    keywords: ["音乐", "歌单", "耳机", "乐队", "live", "唱歌", "听歌", "演唱会"],
    tags: ["歌单分享", "耳机日常", "音乐偏好"],
    lexicon: {
      detail: "一段前奏、编曲或歌词",
      moment: "耳机里那一下刚好击中情绪",
      action: "顺着一条歌单越听越远",
      social: "把一首歌发给能听懂的人",
      place: "一个人的耳机世界或一场 live",
      keep: "用声音给不同阶段的生活做标记"
    },
    signature: {
      prompt: "戴上耳机的那一刻，你更想要什么？",
      options: [
        { text: "一个没有人打扰的私人空间", scores: { novelty: -0.3, depth: 1.6, social: -2, spontaneity: 0 } },
        { text: "快速把心情切换到另一个频道", scores: { novelty: 1.3, depth: 0.5, social: 0, spontaneity: 1.5 } },
        { text: "找到一首能一起大合唱的歌", scores: { novelty: 0.8, depth: 0.6, social: 2, spontaneity: 1.2 } },
        { text: "顺着编曲和歌词越听越细", scores: { novelty: 0.2, depth: 2, social: -0.8, spontaneity: -0.5 } }
      ]
    }
  },
  {
    id: "social",
    name: "社交",
    noun: "社交",
    emoji: "💬",
    accent: "#F0A291",
    keywords: ["社交", "朋友", "聚会", "人际关系", "聊天", "e人", "沟通", "圈子"],
    tags: ["社交观察", "人际测试", "性格探索"],
    lexicon: {
      detail: "对话里一闪而过的真实反应",
      moment: "和刚认识的人突然聊到同一个频道",
      action: "主动走向一个看起来有趣的人",
      social: "成为让场子慢慢热起来的那个人",
      place: "人数刚好的聚会或一张小桌旁",
      keep: "在人与人的连接里获得新的视角"
    },
    signature: {
      prompt: "进入一个大多数人不熟的聚会，你会？",
      options: [
        { text: "先找一个小角落观察气氛", scores: { novelty: -0.3, depth: 1, social: -2, spontaneity: 0 } },
        { text: "主动认识一个看起来有趣的人", scores: { novelty: 1.5, depth: 1, social: 1.6, spontaneity: 1.2 } },
        { text: "等熟悉的人来，再慢慢进入状态", scores: { novelty: 0, depth: 1, social: -0.5, spontaneity: -0.8 } },
        { text: "抓住机会把每个人都聊一遍", scores: { novelty: 1.8, depth: 0.2, social: 2.5, spontaneity: 2 } }
      ]
    }
  },
  {
    id: "home",
    name: "家居",
    noun: "家居",
    emoji: "🪴",
    accent: "#A8C88C",
    keywords: ["家居", "房间", "收纳", "布置", "生活感", "改造", "租房", "桌面"],
    tags: ["家居灵感", "房间改造", "生活美学"],
    lexicon: {
      detail: "一盏灯、一块布或一个收纳动线",
      moment: "房间终于变成自己想要的样子",
      action: "为一个小角落重新摆放家具",
      social: "邀请朋友来家里坐坐",
      place: "被自己一点点整理出来的房间",
      keep: "在居住细节里持续优化日常"
    },
    signature: {
      prompt: "布置自己的房间时，你最先想搞定？",
      options: [
        { text: "收纳和动线，先让一切顺手", scores: { novelty: 0.2, depth: 1.5, social: -0.5, spontaneity: -1.7 } },
        { text: "一盏灯或一块颜色带来的氛围", scores: { novelty: 1, depth: 1.3, social: 0, spontaneity: 0.5 } },
        { text: "让朋友来家里时最舒服的角落", scores: { novelty: 0.7, depth: 0.8, social: 2, spontaneity: 0.6 } },
        { text: "边住边改，灵感来了再说", scores: { novelty: 1.7, depth: 0.2, social: 0, spontaneity: 2 } }
      ]
    }
  },
  {
    id: "pet",
    name: "宠物",
    noun: "宠物",
    emoji: "🐾",
    accent: "#E8B57B",
    keywords: ["宠物", "猫", "狗", "养宠", "铲屎官", "猫咪", "狗狗"],
    tags: ["宠物日常", "养宠生活", "铲屎官"],
    lexicon: {
      detail: "宠物一个很小的表情或动作",
      moment: "它主动靠近你、完全信任你的那一下",
      action: "为了它调整生活节奏和空间",
      social: "和同好分享那些只有养宠人才懂的瞬间",
      place: "它最喜欢的那个小角落",
      keep: "在长期照顾里读懂另一个生命"
    },
    signature: {
      prompt: "刷到一只特别可爱的宠物，你会？",
      options: [
        { text: "马上发给同好，一起云吸", scores: { novelty: 0.8, depth: 0.4, social: 2, spontaneity: 1.3 } },
        { text: "翻主页，把它的故事看个遍", scores: { novelty: 0.8, depth: 2, social: -0.5, spontaneity: 0.2 } },
        { text: "保存表情包，实用最重要", scores: { novelty: 0.7, depth: 0.7, social: 0.5, spontaneity: 1 } },
        { text: "默默看完，心情变好就够了", scores: { novelty: 0, depth: 0.8, social: -1.5, spontaneity: 0 } }
      ]
    }
  },
  {
    id: "study",
    name: "学习成长",
    noun: "学习",
    emoji: "✍️",
    accent: "#A7C3D8",
    keywords: ["学习", "成长", "效率", "职场", "工作", "自律", "技能", "考试"],
    tags: ["学习成长", "效率生活", "自我提升"],
    lexicon: {
      detail: "方法背后的逻辑和执行步骤",
      moment: "一个困扰很久的问题突然被想通",
      action: "把目标拆成今天就能完成的一小步",
      social: "找搭子交换进度和反馈",
      place: "一张逐渐被填满的计划表",
      keep: "在持续练习里看到可见的变化"
    },
    signature: {
      prompt: "开始一项新的学习计划时，你通常会？",
      options: [
        { text: "先搭路线图，拆成可执行的小目标", scores: { novelty: 0.2, depth: 1.6, social: -0.3, spontaneity: -2 } },
        { text: "立刻找一个最小任务开始做", scores: { novelty: 1.2, depth: 0.7, social: 0, spontaneity: 1.8 } },
        { text: "找搭子或社群，一起互相监督", scores: { novelty: 0.8, depth: 0.5, social: 2, spontaneity: 0.7 } },
        { text: "先广泛看看，找到真正想学的", scores: { novelty: 1.8, depth: 1, social: 0, spontaneity: 0.2 } }
      ]
    }
  },
  {
    id: "aesthetic",
    name: "审美",
    noun: "审美",
    emoji: "🎨",
    accent: "#EAA8A8",
    keywords: ["审美", "艺术", "设计", "看展", "展览", "画面", "配色", "美学"],
    tags: ["审美积累", "看展日常", "艺术生活"],
    lexicon: {
      detail: "作品里的颜色、结构和隐喻",
      moment: "站在一件作品前忘记时间",
      action: "为一个展览专门空出半天",
      social: "和同行的人交换完全不同的解读",
      place: "一个让人自动放慢脚步的展馆",
      keep: "在持续观看里扩展自己的感受力"
    },
    signature: {
      prompt: "走进一场展览，你最先被什么吸引？",
      options: [
        { text: "一个让你停下脚步的细节", scores: { novelty: 1, depth: 2, social: -0.5, spontaneity: 0.2 } },
        { text: "整体空间和作品之间的关系", scores: { novelty: 0.7, depth: 1.7, social: 0, spontaneity: -0.5 } },
        { text: "同行的人会怎么理解这件作品", scores: { novelty: 0.7, depth: 0.8, social: 2, spontaneity: 0.8 } },
        { text: "先绕一圈，凭感觉找最喜欢的", scores: { novelty: 1.8, depth: 0.4, social: 0.2, spontaneity: 1.8 } }
      ]
    }
  },
  {
    id: "interest",
    name: "兴趣偏好",
    noun: "兴趣",
    emoji: "✨",
    accent: "#F0B287",
    keywords: [],
    tags: ["兴趣测试", "爱好分享", "自我探索"],
    lexicon: {
      detail: "这个兴趣里最打动你的小细节",
      moment: "第一次发现自己真的想继续玩下去",
      action: "从收藏夹里挑出一件事真正开始",
      social: "和一个同频的人交换新鲜发现",
      place: "让你愿意主动留出时间的那件事",
      keep: "在不断尝试里找到真正适合自己的节奏"
    },
    signature: {
      prompt: "接触一个全新的兴趣时，你更可能？",
      options: [
        { text: "先大量搜集资料，弄懂它", scores: { novelty: 0.6, depth: 2, social: -0.5, spontaneity: -1 } },
        { text: "马上上手试一次，边做边学", scores: { novelty: 2, depth: 0.5, social: 0.3, spontaneity: 2 } },
        { text: "找朋友一起，有反馈才有意思", scores: { novelty: 1, depth: 0.5, social: 2, spontaneity: 1 } },
        { text: "先看看别人怎么玩，不着急加入", scores: { novelty: 0.2, depth: 1, social: -1.5, spontaneity: 0 } }
      ]
    }
  }
];

const BASE_QUESTIONS = [
  {
    prompt: "假设今天突然多出两小时，你会怎么安排和「{topic}」有关的时间？",
    options: [
      { text: "立刻去探索一个没试过的新方向", scores: { novelty: 2, depth: 0.2, social: 0.4, spontaneity: 2 } },
      { text: "把收藏很久的内容认真看一遍", scores: { novelty: 0.2, depth: 2, social: -1, spontaneity: -1.2 } },
      { text: "提前计划好，选一个最值得的体验", scores: { novelty: 0.4, depth: 1.3, social: 0, spontaneity: -2 } },
      { text: "看当时心情，随便体验一点", scores: { novelty: 1.1, depth: 0.4, social: -0.3, spontaneity: 1.7 } }
    ]
  },
  {
    prompt: "第一次接触一个陌生的「{topic}」领域时，你更像？",
    options: [
      { text: "先查资料、看攻略，建立基本地图", scores: { novelty: 0.4, depth: 2, social: -0.7, spontaneity: -1.5 } },
      { text: "直接去试，感受比说明更准确", scores: { novelty: 2, depth: 0.3, social: 0.4, spontaneity: 2 } },
      { text: "找有经验的人一起带我入门", scores: { novelty: 0.7, depth: 0.8, social: 2, spontaneity: 0.5 } },
      { text: "先围观大家的分享，慢慢判断", scores: { novelty: -0.2, depth: 1, social: -1.5, spontaneity: -0.2 } }
    ]
  },
  {
    prompt: "遇到特别喜欢的「{topic}」内容，你通常会？",
    options: [
      { text: "收藏下来，再整理成自己的灵感库", scores: { novelty: 1, depth: 1.5, social: 0, spontaneity: -0.4 } },
      { text: "马上发给朋友，快乐要一起分享", scores: { novelty: 0.7, depth: 0.3, social: 2, spontaneity: 1.3 } },
      { text: "研究背景，顺着线索越挖越深", scores: { novelty: 0.3, depth: 2, social: -0.8, spontaneity: -0.7 } },
      { text: "先点个赞，过段时间再回来看看", scores: { novelty: 0, depth: 0.8, social: -1.2, spontaneity: 0.3 } }
    ]
  },
  {
    prompt: "「{topic}」这件事，你最享受哪一刻？",
    options: [
      { text: "发现意料之外的新鲜感", scores: { novelty: 2, depth: 0.3, social: 0.3, spontaneity: 1.5 } },
      { text: "终于掌握一个小技巧", scores: { novelty: 0.4, depth: 2, social: -0.5, spontaneity: -1 } },
      { text: "和同好交换彼此的感受", scores: { novelty: 0.5, depth: 0.8, social: 2, spontaneity: 0.7 } },
      { text: "拥有一个只属于自己的氛围", scores: { novelty: -0.3, depth: 1.5, social: -1.8, spontaneity: 0 } }
    ]
  },
  {
    prompt: "当朋友说“最近对「{topic}」很感兴趣”，你会？",
    options: [
      { text: "推荐一条自己走过的方法或路线", scores: { novelty: 0.4, depth: 1.5, social: 1.2, spontaneity: -0.3 } },
      { text: "拉着 TA 马上试，试了才知道", scores: { novelty: 1.8, depth: 0.3, social: 2, spontaneity: 2 } },
      { text: "先问一堆细节，帮 TA 避坑", scores: { novelty: 0.3, depth: 2, social: 0.5, spontaneity: -1.2 } },
      { text: "说先按喜欢的来，不用着急", scores: { novelty: -0.2, depth: 0.8, social: 0.8, spontaneity: 0.5 } }
    ]
  },
  {
    prompt: "你手机里和「{topic}」有关的内容，更接近？",
    options: [
      { text: "分类清晰的灵感库", scores: { novelty: 0.8, depth: 1.5, social: 0, spontaneity: -0.8 } },
      { text: "当天即拍的即时记录", scores: { novelty: 1.3, depth: 0.3, social: 0.8, spontaneity: 1.8 } },
      { text: "一个越存越长的深度收藏夹", scores: { novelty: 0.4, depth: 2, social: -0.8, spontaneity: -1 } },
      { text: "很少主动存，遇见了才看", scores: { novelty: 0.5, depth: 0.2, social: -0.5, spontaneity: 1.2 } }
    ]
  },
  {
    prompt: "如果一次「{topic}」体验翻车了，你第一反应是？",
    options: [
      { text: "复盘原因，下次做得更好", scores: { novelty: 0.4, depth: 1.6, social: -0.3, spontaneity: -1.5 } },
      { text: "发出来当段子，快乐共享", scores: { novelty: 1, depth: 0.2, social: 2, spontaneity: 1.3 } },
      { text: "赶紧换另一个方向继续试", scores: { novelty: 2, depth: 0.2, social: 0.3, spontaneity: 2 } },
      { text: "允许自己失望，过几天再来", scores: { novelty: -0.4, depth: 0.8, social: -0.5, spontaneity: -0.2 } }
    ]
  },
  {
    prompt: "选一个最像你的「{topic}」时刻：",
    options: [
      { text: "一个人在窗边慢慢沉浸", scores: { novelty: -0.5, depth: 2, social: -2, spontaneity: -0.3 } },
      { text: "和懂的人聊到停不下来", scores: { novelty: 0.8, depth: 1.2, social: 2, spontaneity: 0.7 } },
      { text: "临时起意，出门就开始体验", scores: { novelty: 2, depth: 0.2, social: 0.4, spontaneity: 2 } },
      { text: "把一个小小的发现认真记下来", scores: { novelty: 0.5, depth: 1.5, social: -0.3, spontaneity: -0.5 } }
    ]
  },
  {
    prompt: "面对热门的「{topic}」趋势，你的态度是？",
    options: [
      { text: "先看看，潮流不必每一样都追", scores: { novelty: -0.5, depth: 1, social: -0.5, spontaneity: -0.5 } },
      { text: "立刻试水，玩过才有判断", scores: { novelty: 2, depth: 0.4, social: 0.5, spontaneity: 2 } },
      { text: "只挑和自己品味契合的部分", scores: { novelty: 0.5, depth: 1.8, social: -0.2, spontaneity: -0.6 } },
      { text: "拉朋友一起打卡，热闹才好玩", scores: { novelty: 1.2, depth: 0.3, social: 2, spontaneity: 1.4 } }
    ]
  },
  {
    prompt: "你更愿意把预算花在？",
    options: [
      { text: "一次没体验过的新鲜尝试", scores: { novelty: 2, depth: 0.3, social: 0.4, spontaneity: 1.3 } },
      { text: "一件可以用很久的心头好", scores: { novelty: 0.3, depth: 2, social: -0.5, spontaneity: -1.2 } },
      { text: "和朋友共同拥有的体验", scores: { novelty: 0.8, depth: 0.5, social: 2, spontaneity: 1 } },
      { text: "当下让自己舒服的小东西", scores: { novelty: 0.2, depth: 1, social: -0.8, spontaneity: 0.8 } }
    ]
  },
  {
    prompt: "让你持续喜欢一个「{topic}」方向的理由，通常是？",
    options: [
      { text: "总有新东西可以探索", scores: { novelty: 2, depth: 0.4, social: 0, spontaneity: 0.7 } },
      { text: "可以不断研究得更深", scores: { novelty: 0.2, depth: 2, social: -0.8, spontaneity: -1 } },
      { text: "有人可以一起分享", scores: { novelty: 0.6, depth: 0.8, social: 2, spontaneity: 0.5 } },
      { text: "它能稳定地让我放松", scores: { novelty: -0.4, depth: 1.2, social: -1, spontaneity: 0 } }
    ]
  },
  {
    prompt: "别人对你的「{topic}」偏好，最可能给出哪种评价？",
    options: [
      { text: "“你很会藏好东西，品味有体系”", scores: { novelty: 1.1, depth: 1.5, social: 0.3, spontaneity: -0.2 } },
      { text: "“你也太敢试了吧”", scores: { novelty: 2, depth: 0.2, social: 1, spontaneity: 2 } },
      { text: "“你是真的很会研究”", scores: { novelty: 0.3, depth: 2, social: -0.5, spontaneity: -1 } },
      { text: "“你很会营造舒服的氛围”", scores: { novelty: 0.2, depth: 1.3, social: 0.5, spontaneity: 0 } }
    ]
  },
  {
    prompt: "如果只能保留一种与「{topic}」有关的记录，你会选？",
    options: [
      { text: "写满当时感受的体验笔记", scores: { novelty: 0.5, depth: 1.6, social: -0.5, spontaneity: -0.3 } },
      { text: "和朋友一起留下的照片", scores: { novelty: 0.6, depth: 0.4, social: 2, spontaneity: 1 } },
      { text: "一张拼满灵感碎片的收藏板", scores: { novelty: 1.3, depth: 1.2, social: 0, spontaneity: 0.3 } },
      { text: "某个重要时刻的纪念物", scores: { novelty: 0.2, depth: 1.8, social: -0.4, spontaneity: -0.7 } }
    ]
  },
  {
    prompt: "当你对「{topic}」产生兴趣，通常会持续多久？",
    options: [
      { text: "一旦入坑就越钻越深", scores: { novelty: 0.3, depth: 2, social: -0.7, spontaneity: -1 } },
      { text: "热度来的时候全力体验", scores: { novelty: 2, depth: 0.4, social: 0.4, spontaneity: 1.8 } },
      { text: "断断续续，但一直会回来", scores: { novelty: 0.5, depth: 1, social: 0, spontaneity: 0.2 } },
      { text: "取决于有没有人一起玩", scores: { novelty: 0.7, depth: 0.2, social: 2, spontaneity: 0.8 } }
    ]
  },
  {
    prompt: "选一个最舒服的「{topic}」参与方式：",
    options: [
      { text: "自己慢慢摸索，不被打扰", scores: { novelty: -0.2, depth: 2, social: -2, spontaneity: -0.5 } },
      { text: "和熟人边聊边体验", scores: { novelty: 0.5, depth: 1, social: 1.5, spontaneity: 0.5 } },
      { text: "参加热闹且新鲜的活动", scores: { novelty: 2, depth: 0.2, social: 2, spontaneity: 1.7 } },
      { text: "先观察，再决定要不要加入", scores: { novelty: 0, depth: 1, social: -1.3, spontaneity: 0 } }
    ]
  },
  {
    prompt: "你希望别人通过「{topic}」看到你的哪一面？",
    options: [
      { text: "有自己稳定的审美体系", scores: { novelty: 0.6, depth: 1.7, social: -0.2, spontaneity: -0.5 } },
      { text: "永远不怕尝试新鲜事", scores: { novelty: 2, depth: 0.2, social: 0.7, spontaneity: 1.8 } },
      { text: "认真、懂门道、靠得住", scores: { novelty: 0.2, depth: 2, social: 0.2, spontaneity: -1.2 } },
      { text: "相处起来很轻松、很有趣", scores: { novelty: 0.8, depth: 0.4, social: 1.8, spontaneity: 1 } }
    ]
  }
];

const COMPACT_OPTION_PROFILES = [
  { novelty: 0.2, depth: 1.9, social: -0.7, spontaneity: -1.2 },
  { novelty: 1.9, depth: 0.3, social: 0.5, spontaneity: 1.8 },
  { novelty: 0.7, depth: 0.9, social: 1.8, spontaneity: 0.6 },
  { novelty: -0.2, depth: 1, social: -1.4, spontaneity: 0.3 }
];

const EXTRA_QUESTION_BLUEPRINTS = [
  {
    prompt: "面对一个可能只去一次的「{topic}」机会，你会优先考虑？",
    options: ["先确认它到底值不值得去", "机会难得，先去了再判断", "有没有合拍的人一起去", "当天状态好不好，不想勉强"]
  },
  {
    prompt: "选一个最让你有成就感的「{topic}」瞬间。",
    options: ["搞清楚一个以前不懂的细节", "把一个想法真的做了出来", "被别人看见并认真回应", "安静完成了一件只有自己知道的事"]
  },
  {
    prompt: "你更容易被哪种「{topic}」内容吸引？",
    options: ["信息密度很高的深度拆解", "画面新鲜、节奏很快的分享", "有互动感、能一起讨论的内容", "氛围舒服、可以慢慢看的记录"]
  },
  {
    prompt: "当一次「{topic}」体验没有达到预期，你通常？",
    options: ["找出问题，下次改进", "马上换一种玩法继续试", "找人吐槽，把失望变成笑点", "过一会儿自己消化，不急着下结论"]
  },
  {
    prompt: "如果给你的「{topic}」偏好只留一个关键词，你会选？",
    options: ["专业", "新鲜", "分享", "舒服"]
  },
  {
    prompt: "别人临时改掉了你期待很久的「{topic}」计划，你会？",
    options: ["先重新排一个更稳妥的方案", "正好空出来了，换件新鲜事做", "叫上别人，不想让计划完全落空", "嘴上说没事，心里要缓一会儿"]
  },
  {
    prompt: "一个完全陌生的人向你推荐「{topic}」，你最想先知道什么？",
    options: ["具体方法和细节", "最特别的体验是什么", "适合和谁一起玩", "对方为什么会喜欢它"]
  },
  {
    prompt: "通常什么最能让你开始一项新的「{topic}」体验？",
    options: ["想把它系统学会", "看到一个足够心动的瞬间", "朋友发来的邀请", "最近刚好需要一点变化"]
  },
  {
    prompt: "在「{topic}」这件事上，你最怕遇到什么？",
    options: ["信息不完整，白白踩坑", "一成不变，完全没有惊喜", "明明很好玩却没人分享", "被迫参与，失去自己的节奏"]
  },
  {
    prompt: "理想中的周末与「{topic}」是什么关系？",
    options: ["留一块完整时间认真投入", "临时出发，去体验没试过的", "约上朋友一起热热闹闹", "有就玩一下，没有也不会惦记"]
  },
  {
    prompt: "如果有人拍下你做「{topic}」时的状态，画面更可能是？",
    options: ["低头专注，旁边摊着资料", "边走边试，动作比想法快", "和身边的人边说边笑", "一个人待着，神情很放松"]
  },
  {
    prompt: "你更愿意怎样记录一次「{topic}」体验？",
    options: ["写清楚过程、方法和结论", "先拍下来，之后再说", "发出去，让大家一起聊", "只记住最有感觉的几个瞬间"]
  },
  {
    prompt: "当「{topic}」从爱好突然变成任务，你最容易？",
    options: ["拆解目标，按步骤完成", "换个更有趣的方式做", "找人组队，互相催一催", "先停一下，找回原来的感觉"]
  },
  {
    prompt: "你通常怎么判断一次「{topic}」体验值不值得？",
    options: ["有没有学到真正有用的东西", "有没有让我意外的新鲜感", "过程里有没有值得分享的人", "结束后心里是不是更松了"]
  },
  {
    prompt: "遇到一个「{topic}」同好，你最想聊什么？",
    options: ["互相交换方法和经验", "最近又发现了什么新东西", "一起约一场线下体验", "为什么喜欢，以及它带来的感觉"]
  },
  {
    prompt: "「{topic}」相关内容一下子太多时，你会？",
    options: ["按主题整理，慢慢消化", "先挑最热闹的看看", "转发给朋友，一起筛选", "全部放进收藏夹，之后随缘"]
  },
  {
    prompt: "如果为了一个心动的「{topic}」体验需要绕一点路，你愿意吗？",
    options: ["先算成本，再决定", "愿意，绕路本身也算体验", "有人一起就愿意", "看当天想不想折腾"]
  },
  {
    prompt: "选择与「{topic}」有关的礼物时，你更看重？",
    options: ["实用、耐用、不出错", "特别、少见、有惊喜", "对方收到时能马上分享", "符合对方真实的生活习惯"]
  },
  {
    prompt: "如果有人质疑你的「{topic}」品味，你通常会？",
    options: ["拿出理由，认真解释", "觉得审美不同很正常", "顺势争论两句，也挺好玩", "不解释，自己喜欢就好"]
  },
  {
    prompt: "一个「{topic}」活动人很多，你的第一反应是？",
    options: ["先看内容值不值得挤进去", "人多说明热闹，更想试试", "看看能不能找到熟人一起", "换个人少的时间再来"]
  },
  {
    prompt: "你有一个想尝试很久的「{topic}」计划，但准备工作很麻烦，你会？",
    options: ["准备好再开始，不赶时间", "先迈出第一步，边做边补", "拉个人一起准备，效率更高", "继续想，等它自然变成行动"]
  },
  {
    prompt: "面对限时或限量的「{topic}」机会，你会？",
    options: ["先确认自己是不是真的需要", "先拿下再说，错过太可惜", "问朋友要不要一起冲", "没抢到就算了，不太执着"]
  },
  {
    prompt: "一次「{topic}」体验结束后，你最常做的是？",
    options: ["复盘哪里做得好、哪里能改", "马上计划下一次新尝试", "把照片或感受发给朋友", "先放空，让感觉慢慢沉淀"]
  },
  {
    prompt: "你理想中的「{topic}」搭子是什么样的？",
    options: ["目标清晰，效率很高", "随时能出发，什么都敢试", "很会互动，气氛不会冷", "边界感舒服，不用一直说话"]
  },
  {
    prompt: "如果别人用三个词形容你的「{topic}」偏好，你希望是？",
    options: ["认真、懂行、有体系", "大胆、鲜活、不怕试", "会玩、好聊、有感染力", "松弛、有品、有边界"]
  },
  {
    prompt: "最近一次因为「{topic}」心动，更接近哪种原因？",
    options: ["终于弄明白了一个复杂问题", "遇到了完全没想到的新体验", "被别人的热情和分享打动", "那一刻突然觉得很治愈"]
  },
  {
    prompt: "一个「{topic}」计划还有十分钟开始，你发现自己还没准备好，会？",
    options: ["快速补齐最重要的部分", "先到现场，边参与边调整", "赶紧找人帮忙一起解决", "停一下，决定还要不要去"]
  },
  {
    prompt: "如果「{topic}」可以给你一项超能力，你最想要？",
    options: ["一眼看懂门道", "永远遇到新鲜惊喜", "轻松找到同频的人", "随时进入舒服的私人状态"]
  },
  {
    prompt: "你通常怎么整理自己的「{topic}」灵感？",
    options: ["分类归档，定期回看", "随手记录，先记下来再说", "直接分享，让讨论帮我整理", "不刻意整理，记住的自然会留下"]
  },
  {
    prompt: "当「{topic}」和预算发生冲突时，你会？",
    options: ["比较价值，选最值得的", "趁喜欢先体验一次", "找朋友一起分摊快乐", "降低期待，换个轻松的方式"]
  }
];

const EXTRA_QUESTIONS = EXTRA_QUESTION_BLUEPRINTS.map((item) => ({
  prompt: item.prompt,
  options: item.options.map((text, index) => ({
    text,
    scores: { ...COMPACT_OPTION_PROFILES[index] }
  }))
}));

const ARCHETYPES = [
  {
    id: "curator",
    name: "灵感策展人",
    vector: { novelty: 1.4, depth: 1.2, social: 0.6, spontaneity: 0 },
    tagline: "把兴趣整理成自己的审美地图",
    description: "你不是随便喜欢，而是擅长把零散体验整理成有体系的灵感。你既愿意尝鲜，也希望每一次发现都能留下点东西。",
    gift: "审美整合力、内容感强、很会筛选",
    blindspot: "收藏很多，真正复盘和行动偏少",
    selfIntro: "表面随缘，私下收藏夹已经建了八个分类。"
  },
  {
    id: "pioneer",
    name: "体验先锋",
    vector: { novelty: 2, depth: 0, social: 1.4, spontaneity: 2 },
    tagline: "先出发，再在路上找答案",
    description: "新鲜感就是你的启动键。你愿意先体验再判断，也常常成为朋友里第一个发现好玩事物的人。",
    gift: "行动快、现场感受力强、不怕试错",
    blindspot: "容易被下一个新鲜目标带跑",
    selfIntro: "计划可以先没有，但第一波体验不能缺席。"
  },
  {
    id: "researcher",
    name: "深度研究员",
    vector: { novelty: 0.1, depth: 2, social: -0.9, spontaneity: -1.3 },
    tagline: "顺着一条线索，挖到别人看不见的地方",
    description: "你不太满足于“看起来不错”，更想知道为什么好、怎样更好。认真研究的过程，本身就是你的快乐来源。",
    gift: "专注、分析力强、能建立方法论",
    blindspot: "准备过度时，可能错过当下体验",
    selfIntro: "别人看热闹，我在悄悄建立知识图谱。"
  },
  {
    id: "collector",
    name: "氛围收藏家",
    vector: { novelty: 0.7, depth: 1.6, social: -0.1, spontaneity: 0.1 },
    tagline: "把普通日子过出独特的质感",
    description: "你在意的不只是事物本身，还有它带来的感受和氛围。那些细小、私人的偏好，慢慢组成了你稳定的品味。",
    gift: "感受力细腻、审美稳定、懂生活",
    blindspot: "有时太在意氛围，行动会被拖延",
    selfIntro: "我收藏的不是东西，是某个瞬间的感觉。"
  },
  {
    id: "experimenter",
    name: "生活实验家",
    vector: { novelty: 1.7, depth: 0.8, social: 0.2, spontaneity: 1.5 },
    tagline: "换一种玩法，就多认识自己一点",
    description: "你喜欢用小实验给生活加变量，不一定追求结论，却很享受“这样试试也不错”的过程。",
    gift: "创意多、适应力强、能把兴趣玩出新花样",
    blindspot: "想法很多，收束成一个方向需要耐心",
    selfIntro: "我的兴趣不一定长期，但每次都很认真。"
  },
  {
    id: "resonator",
    name: "慢热共鸣者",
    vector: { novelty: -0.4, depth: 1.4, social: 0.1, spontaneity: -0.2 },
    tagline: "慢慢靠近，才会真正留下来",
    description: "你不是第一眼就热烈的人，但一旦某个点与你产生共鸣，就会以自己的节奏持续很久。",
    gift: "共情力强、体验细腻、喜欢得长久",
    blindspot: "需要更多安全感，容易错过先开口的机会",
    selfIntro: "我可能慢半拍，但每次喜欢都很认真。"
  },
  {
    id: "planner",
    name: "目标行动派",
    vector: { novelty: 0.6, depth: 1.3, social: -0.2, spontaneity: -1.7 },
    tagline: "有方向的体验，才更让人安心",
    description: "你喜欢先把事情想清楚，再把兴趣变成可执行、可积累的东西。清楚的目标会让你更放松地享受过程。",
    gift: "执行力强、逻辑清楚、善于长期积累",
    blindspot: "计划之外的变化，可能让你有点扫兴",
    selfIntro: "爱好也要有路线图，打勾真的很爽。"
  },
  {
    id: "observer",
    name: "随缘观察员",
    vector: { novelty: -0.2, depth: 0.7, social: -1.5, spontaneity: 0.4 },
    tagline: "不抢主角，也能看见很多",
    description: "你不急着加入每一个热闹，更习惯先感受、再判断。松弛和边界感，是你参与世界的重要方式。",
    gift: "观察力强、情绪稳定、不随波逐流",
    blindspot: "太习惯观察时，真实想法容易被藏起来",
    selfIntro: "我可以不发言，但我什么都看见了。"
  }
];

ARCHETYPES.push(
  {
    id: "spark",
    name: "灵感点火者",
    vector: { novelty: 1.7, depth: 0.7, social: 1.1, spontaneity: 0.7 },
    selfIntro: "我脑子里经常同时亮着好几盏灯。"
  },
  {
    id: "sensor",
    name: "感官体验家",
    vector: { novelty: 0.9, depth: 1, social: -0.2, spontaneity: 0.8 },
    selfIntro: "我说不清大道理，但我知道什么感觉对。"
  },
  {
    id: "ritualist",
    name: "稳定陪伴者",
    vector: { novelty: -1, depth: 1.4, social: -0.3, spontaneity: -1.1 },
    selfIntro: "我喜欢把一件事慢慢变成生活的一部分。"
  },
  {
    id: "casual",
    name: "轻盈玩家",
    vector: { novelty: 0.4, depth: -0.7, social: 0.1, spontaneity: 1 },
    selfIntro: "好玩就多玩一会儿，不必每次都那么用力。"
  }
);

const RICH_RESULT_BLUEPRINTS = {
  curator: {
    taglines: [
      "把每一次心动，整理成自己的兴趣地图",
      "不追所有热闹，只收藏真正对味的灵感",
      "你喜欢的不是单点，而是一整套感觉"
    ],
    descriptions: [
      "你对待「{topic}」很少照单全收。{detail}会先被你悄悄记下来，再和过去的经验放在一起比较。你真正享受的是筛选、重组，然后形成自己的判断。",
      "你像一个随身带着灵感夹的人。别人看到的是「{topic}」，你看到的是{detail}背后那一整套气质。你会挑、会存、也会组合，所以偏好往往比同龄人更快长成自己的样子。"
    ],
    attractions: [
      "有细节、有余味，能让你带回去继续想的内容",
      "不是一眼爆款，却越看越有个人判断的东西"
    ],
    gifts: [
      "能从大量信息里筛出真正适合自己的那一小部分",
      "擅长把零散体验整理成有辨识度的个人风格"
    ],
    blindspots: [
      "收藏和整理带来满足感，真正行动时反而容易慢半拍",
      "有时太想保留所有可能性，最后很难做决定"
    ],
    scenes: [
      "朋友让你推荐时，你不会只说哪个最火，而会先问：你更喜欢{detail}的哪一种？",
      "你可能会为{moment}专门建一个收藏夹，并在很久以后依然记得当时为什么心动。"
    ],
    matches: [
      "适合和行动派搭档：你负责挑出值得的，对方负责把你推出门。",
      "和愿意认真听你讲细节的人最合拍，对方不需要催你，只要接得住你的灵感。"
    ],
    recharges: [
      "给你一段不被打扰的整理时间，比继续接收新信息更能续电。",
      "把收藏夹清掉一部分，再真正体验其中一件事，会让你重新找回轻盈感。"
    ],
    catchphrases: [
      "我不囤东西，我囤的是下一次心动的线索。",
      "喜欢不是收集所有，而是知道什么值得留下。"
    ],
    keywords: ["筛选力", "审美体系", "灵感整理"]
  },
  pioneer: {
    taglines: [
      "把「{topic}」活成现场，而不是二手答案",
      "先出发，再用亲身感受写结论",
      "你的好奇心，永远比计划快一步"
    ],
    descriptions: [
      "你不太愿意只听别人说「{topic}」是什么样。比起做准备，你更相信{action}时身体给出的第一反应。新鲜感会让你迅速进入状态，也让你很擅长把一次普通体验变成值得分享的故事。",
      "你是行动先于解释的人。{moment}出现时，你不会犹豫太久，而是先把自己放进那个瞬间。你真正上瘾的是未知感和现场感，而不是把一切都安排得万无一失。"
    ],
    attractions: [
      "没试过的玩法、临时起意的邀请和带一点未知感的选择",
      "节奏快、现场感强，能立刻把你从日常里拽出来的内容"
    ],
    gifts: [
      "启动速度快，能在别人还在观望时先获得一手感受",
      "临场应变和感染力强，很容易把身边人一起带进状态"
    ],
    blindspots: [
      "新鲜感退去后，持续深耕需要额外给自己一点结构",
      "太相信当下感受时，可能忽略成本和后续安排"
    ],
    scenes: [
      "你常常先答应、再研究。也正是这种直接参与，让你比别人更早遇到{moment}。",
      "如果一场「{topic}」活动临时空出一个位置，你大概会先想「为什么不去」，而不是先列十条顾虑。"
    ],
    matches: [
      "适合和研究员搭档：你负责打开局面，对方帮你把体验沉淀成经验。",
      "和同样说走就走的人在一起最开心，但一个情绪稳定的人也能让你玩得更安心。"
    ],
    recharges: [
      "不是停下来，而是换一种新鲜的「{topic}」参与方式。",
      "给下一场体验留一点未知，比把日程排满更能让你恢复期待。"
    ],
    catchphrases: [
      "先体验，再判断，答案要在路上长出来。",
      "计划可以有，但别让它挡住真正好玩的部分。"
    ],
    keywords: ["行动力", "现场感", "好奇心"]
  },
  researcher: {
    taglines: [
      "先拆开原理，再决定要不要喜欢",
      "你不是认真，你是忍不住想弄明白",
      "顺着一条线索，一直挖到别人没看见的地方"
    ],
    descriptions: [
      "你很难只满足于「感觉不错」。面对「{topic}」，你会追问{detail}为什么成立、还有没有别的方法、下一次怎样做得更好。认真研究本身就是你的快乐来源，而不仅是获得结果的手段。",
      "你对「{topic}」有一种天然的深挖欲。{moment}会成为一个起点，接着你开始找资料、做比较、补上拼图。你看上去安静，实际上大脑一直在高速整理信息。"
    ],
    attractions: [
      "结构清楚、信息密度高、经得起反复琢磨的内容",
      "能让你学到新方法，或者推翻原有理解的东西"
    ],
    gifts: [
      "专注力和分析力强，能够建立自己的方法体系",
      "不轻易被表面热度带走，判断通常有依据"
    ],
    blindspots: [
      "准备得越充分，越容易觉得还不够，于是迟迟不开始",
      "当你研究得太深时，别人可能跟不上你的兴奋点"
    ],
    scenes: [
      "别人问「哪个好」，你更想先聊判断标准；说完标准，你的推荐通常已经很清楚。",
      "你会为了弄懂{detail}多查几轮资料，最后得到的甚至不只是一个答案，而是一套可复用的方法。"
    ],
    matches: [
      "适合和好奇心强、不嫌你讲得细的人相处。",
      "和行动派搭档很互补：对方帮你进入现场，你帮对方把体验变成经验。"
    ],
    recharges: [
      "给信息设一个结束点，再安排一次不完全准备的实践。",
      "把研究结果讲给一个真实的人听，会让你重新感受到知识的连接感。"
    ],
    catchphrases: [
      "我不是想太多，我只是想知道它为什么成立。",
      "真正让我上头的，是复杂问题突然变得清楚的那一刻。"
    ],
    keywords: ["深挖", "方法论", "专注"]
  },
  collector: {
    taglines: [
      "收藏氛围，也收藏生活里微小的证据",
      "你在意的不是拥有，而是那一刻的质感",
      "把普通日子过出自己的纹理"
    ],
    descriptions: [
      "你对「{topic}」的感受往往比对它的定义更清楚。{detail}会决定你是否心动，那些别人忽略的小细节，恰好是你记住一件事的方式。你收藏的不仅是内容本身，也是当时的心情、氛围和关系。",
      "你不是追求越多越好的人，反而很在意对不对味。{moment}会被你留很久，因为其中有某种只属于你的质感。你的偏好安静，却有很强的辨识度。"
    ],
    attractions: [
      "有氛围、有余韵，细节经得起慢慢看的东西",
      "不喧哗却很有自己气质的选择"
    ],
    gifts: [
      "感受力细腻，能发现别人忽略的美和情绪",
      "审美稳定，擅长让普通场景变得有记忆点"
    ],
    blindspots: [
      "太在意感觉时，容易把真正想做的事一拖再拖",
      "氛围不符合预期时，你可能很快失去兴趣"
    ],
    scenes: [
      "你会记得{place}里一个很小的细节，而那个细节，可能就是你后来一直喜欢「{topic}」的原因。",
      "你的收藏夹不像清单，更像一本只给自己看的情绪档案。"
    ],
    matches: [
      "适合和不急着评价、愿意和你一起慢慢感受的人相处。",
      "和一个有执行力的人搭档，可以把喜欢的氛围真正变成生活。"
    ],
    recharges: [
      "少看一点，亲自去感受一次。",
      "给喜欢的东西做减法，留下真正会让你停下来看的那几个。"
    ],
    catchphrases: [
      "我记住的从来不是全部，而是那个刚好打动我的瞬间。",
      "生活感不是布置出来的，是你认真感受过的痕迹。"
    ],
    keywords: ["氛围感", "细节", "生活审美"]
  },
  experimenter: {
    taglines: [
      "换一种玩法，就多认识自己一点",
      "你给生活加变量，也给自己留惊喜",
      "不一定长期，但每一次都想玩得认真"
    ],
    descriptions: [
      "你喜欢用不同方式接触「{topic}」。{action}，看看结果会不会不一样。你未必执着于找到唯一答案，却很享受不断切换视角后，对自己多出来的一点了解。",
      "你像一个生活样本采集者。{moment}之后，你会忍不住想：换一种方法会不会更好玩？你的兴趣像开枝散叶，但每一条分支都留下了真实的体验。"
    ],
    attractions: [
      "有变化、有创意、允许自己边玩边改的东西",
      "别人没试过的小众玩法，或者熟悉事物的新打开方式"
    ],
    gifts: [
      "适应力强，能把兴趣玩出很多种可能",
      "不怕试错，很容易发现意外的乐趣"
    ],
    blindspots: [
      "方向太多时，真正深入反而需要刻意选择",
      "不断追新鲜感，可能忽略慢下来后的收获"
    ],
    scenes: [
      "同一个「{topic}」，你可能会试三种完全不同的玩法，然后认真比较哪一种更像自己。",
      "你不太介意一次体验失败，因为失败也会成为下一个小实验的线索。"
    ],
    matches: [
      "适合和不扫兴、愿意陪你试的人在一起。",
      "和研究员搭档很有意思：你负责拓展边界，对方负责把某一个方向做深。"
    ],
    recharges: [
      "给自己一个只保留一种玩法的短周期挑战。",
      "把最近三个小实验串起来，看看它们是否指向同一种真实偏好。"
    ],
    catchphrases: [
      "我不是三分钟热度，我只是在快速采样。",
      "每一次换玩法，都是在和新的自己打招呼。"
    ],
    keywords: ["实验精神", "适应力", "新鲜感"]
  },
  resonator: {
    taglines: [
      "慢热，但会被一个真实的瞬间留住",
      "你不急着喜欢，却会认真喜欢很久",
      "先产生共鸣，再慢慢把门打开"
    ],
    descriptions: [
      "你对「{topic}」不是一眼定生死的类型。你会先观察它是否真的让你舒服，直到某个细节和你发生连接。一旦共鸣出现，你愿意用自己的节奏喜欢很久。",
      "{moment}对你来说很重要，因为你不是被包装打动，而是被真实击中。你可能会慢一点进入状态，但进去之后，体验通常比表面看上去更深。"
    ],
    attractions: [
      "真诚、不吵闹，允许你慢慢靠近的内容",
      "有情绪余味，能让你觉得「这就是我」的细节"
    ],
    gifts: [
      "共情力强，能感受到体验里的情绪层次",
      "喜欢得长久，愿意给兴趣足够的沉淀时间"
    ],
    blindspots: [
      "需要安全感和合适时机，容易错过本来会喜欢的新尝试",
      "太低调时，别人可能低估你真正的热情"
    ],
    scenes: [
      "你也许不会第一个举手，但会在一轮体验结束后，突然说出一句特别准的感受。",
      "你会记得别人对「{topic}」的某个真实反应，并在心里悄悄给这件事加上温度。"
    ],
    matches: [
      "适合和情绪稳定、不催你表达的人相处。",
      "和一个愿意先迈一步的搭子在一起，你会更容易发现新的体验。"
    ],
    recharges: [
      "回到最初让你产生共鸣的那个瞬间，而不是追着别人的进度跑。",
      "和真正信任的人分享一次还没完全想清楚的感受。"
    ],
    catchphrases: [
      "我慢一点，不代表我不认真。",
      "真正留下来的喜欢，通常都有一个很安静的起点。"
    ],
    keywords: ["共鸣", "慢热", "感受力"]
  },
  planner: {
    taglines: [
      "把热爱变成一套可以持续运行的系统",
      "有方向地喜欢，才更让人安心",
      "你不是控制欲强，你只是想让心动落地"
    ],
    descriptions: [
      "你喜欢先把「{topic}」想清楚，再把它变成可执行、可积累的事情。{action}不是扫兴，而是你确认自己认真参与的方式。清楚的目标和边界会让你的体验更松弛。",
      "你不是只会做计划的人，也很在意计划之后能不能真的发生。看到{detail}被一步步拆开，你会获得一种稳定的满足感。对你来说，可持续比一时热闹更重要。"
    ],
    attractions: [
      "方法清楚、路径明确、可以持续积累的内容",
      "能看见进度和变化，而非只提供短暂刺激的东西"
    ],
    gifts: [
      "执行力强，能把短暂兴趣变成长期习惯",
      "逻辑清楚，擅长安排资源和节奏"
    ],
    blindspots: [
      "计划被打乱时，情绪容易先于行动受到影响",
      "有时太关注完成度，会忘记体验本身的乐趣"
    ],
    scenes: [
      "你可能会为「{topic}」列清单、做预算、排出空档，然后在一切就绪后安心享受。",
      "别人觉得你准备太多，但只有你知道，那些准备正是你进入状态的方式。"
    ],
    matches: [
      "适合和松弛、会灵活调整的人搭档。",
      "和有创意的人互补时，你能让一个好点子真的落地。"
    ],
    recharges: [
      "刻意留一段没有目标和产出的「{topic}」时间。",
      "把计划里最不重要的一个环节删掉，看看体验会不会更轻。"
    ],
    catchphrases: [
      "我安排的不是行程，是我能安心喜欢的空间。",
      "热爱也可以有路线图，完成感本身就很浪漫。"
    ],
    keywords: ["执行力", "长期主义", "秩序感"]
  },
  observer: {
    taglines: [
      "保持一点距离，反而看得更清楚",
      "不抢主角，也知道自己什么时候想加入",
      "你的松弛，不是没兴趣"
    ],
    descriptions: [
      "你不急着加入每一个「{topic}」现场，更习惯先感受气氛、观察人和事，再决定要不要把能量放进去。你的边界感让体验更舒服，也让你比很多人更早看出什么不适合自己。",
      "你对待「{topic}」的方式很轻，却不是没态度。{social}不是必须项，{place}也可以只是安静经过。你会把注意力留给真正想参与的部分，不为了合群消耗自己。"
    ],
    attractions: [
      "不强迫互动、给人留空间的内容和场景",
      "有真实观察价值，能让你慢慢判断的东西"
    ],
    gifts: [
      "观察力强，能看见场面里真实的情绪和关系",
      "边界清楚，不容易被他人的热情裹挟"
    ],
    blindspots: [
      "观察太久时，真实想法容易被误以为是没兴趣",
      "错过窗口后，有时会后悔没有更早表达"
    ],
    scenes: [
      "你可能是最后发言的人，却往往能说出最关键的一句。",
      "一场热闹结束后，你记得的不一定是最高潮，而是某个没人注意的安静瞬间。"
    ],
    matches: [
      "适合和懂得留白、不逼你社交的人相处。",
      "和一个会主动邀请但不催你的朋友在一起，你会更容易迈出那一步。"
    ],
    recharges: [
      "给自己安排一个可随时退出的参与方式。",
      "不强迫自己融入，把注意力放回真正让你好奇的那一小块。"
    ],
    catchphrases: [
      "我没有不合群，我只是有自己的参与方式。",
      "最舒服的喜欢，不需要一直证明给谁看。"
    ],
    keywords: ["边界感", "观察力", "松弛"]
  }
};

Object.assign(RICH_RESULT_BLUEPRINTS, {
  spark: {
    taglines: [
      "你负责点亮灵感，别人负责被你说动",
      "一有想法，就想试试它能不能发生",
      "你的「{topic}」雷达，总能先一步捕捉好玩的信号"
    ],
    descriptions: [
      "你很容易被一个新鲜的切口点亮。看到{detail}时，脑海里会立刻冒出很多「如果这样呢」。你未必每次都做完，但你的灵感常常给身边人打开另一个入口。",
      "你擅长把{action}变成一场共同实验。对你的「{topic}」来说，最快乐的不是拥有标准答案，而是有人愿意接住你的想法，一起把它变得更有趣。"
    ],
    attractions: [
      "带一点反差的新点子，以及能激发二次创作的内容",
      "有人回应、有人一起把灵感往前推的互动场景"
    ],
    gifts: [
      "联想速度快，能把不同线索迅速拼成新创意",
      "表达有感染力，容易让别人也对一件事产生兴趣"
    ],
    blindspots: [
      "想法很多，真正做完需要主动给自己一个截止点",
      "兴奋时容易答应太多，之后才发现精力不够分"
    ],
    scenes: [
      "你可能会因为{detail}突然想到一个完全不同的玩法，然后立刻想找人一起试。",
      "你的一句「不然我们试试这个」，经常就是一场好玩体验的起点。"
    ],
    matches: [
      "适合和执行力强的人搭档：你点火，对方帮你把火稳住。",
      "和愿意接梗、不怕计划临时变化的人在一起，你会特别有生命力。"
    ],
    recharges: [
      "把脑内灵感写出三行，再选一条真正做掉。",
      "暂时离开信息流，去真实体验一次，而不是继续增加新想法。"
    ],
    catchphrases: [
      "我不是想法多，我是舍不得让好点子只停在脑子里。",
      "一个有趣的念头，值得被认真试一次。"
    ],
    keywords: ["灵感", "点火", "创意连接"]
  },
  sensor: {
    taglines: [
      "讲不出大道理，但你知道什么感觉对",
      "先用身体和情绪感受，再慢慢理解",
      "你的喜欢，总是从一个小感觉开始"
    ],
    descriptions: [
      "你接触「{topic}」时，最先相信的是身体和情绪的反应。{detail}有没有让你舒服、{moment}有没有让你停一下，比任何标准都重要。你的判断安静但准确。",
      "你不急着解释为什么喜欢，因为有些感受比语言更快。{place}带给你的光线、气味、温度和节奏，会悄悄决定你愿不愿意继续靠近。"
    ],
    attractions: [
      "有真实触感、现场氛围和身体记忆的体验",
      "不急着讲道理，但能让你立刻感到舒服的内容"
    ],
    gifts: [
      "感官敏锐，能捕捉到语言之前的那一点微妙变化",
      "很会判断一个场景究竟让人舒服，还是只是看起来漂亮"
    ],
    blindspots: [
      "太依赖当下感觉时，可能低估长期积累的价值",
      "感受很细，但表达不足时容易被别人误解为没意见"
    ],
    scenes: [
      "你可能会因为{detail}改变原本的计划，只因为那一刻真的很想多待一会儿。",
      "别人记得结论，你记住的是{place}里那个让你身体放松下来的瞬间。"
    ],
    matches: [
      "适合和表达清晰、愿意认真听你感受的人相处。",
      "和行动稳、但不粗暴催促的人搭档，你会更愿意把喜欢延续下去。"
    ],
    recharges: [
      "减少信息输入，让感官重新回到真实环境里。",
      "回忆一次最舒服的「{topic}」体验，找出其中真正让你放松的元素。"
    ],
    catchphrases: [
      "我的喜欢不一定说得清，但身体知道答案。",
      "有些体验不是为了得到结论，而是为了感觉自己确实在场。"
    ],
    keywords: ["感官", "当下", "氛围判断"]
  },
  ritualist: {
    taglines: [
      "把喜欢慢慢过成一种稳定的日常",
      "不追每一阵风，只留下真正陪你很久的事",
      "熟悉不是无聊，是你给热爱的时间"
    ],
    descriptions: [
      "你对「{topic}」的信任来自重复和稳定。{detail}不需要每次都有惊喜，只要它持续地让你舒服，你就会一点点把它变成生活的一部分。",
      "你不太会为了追逐潮流放弃自己的节奏。{moment}之所以珍贵，是因为它可以在普通日子里再次发生。你喜欢的不是片刻高潮，而是长期陪伴。"
    ],
    attractions: [
      "熟悉、可靠、经得起重复进入的东西",
      "有固定仪式感，又不会给你太多压力的场景"
    ],
    gifts: [
      "忠诚度高，能把短暂喜欢沉淀成长久习惯",
      "稳定细腻，擅长维护体验里不容易被看见的部分"
    ],
    blindspots: [
      "熟悉带来安全感，也可能让你低估新尝试的价值",
      "不轻易改变节奏时，容易被快速变化的环境推着走"
    ],
    scenes: [
      "你会有自己的固定顺序，比如怎样进入{place}、怎样结束一次「{topic}」体验。",
      "别人追求下一次惊喜，你在意的是这一次能不能和上次一样安心。"
    ],
    matches: [
      "适合和尊重边界、不随便打断你节奏的人相处。",
      "和一个愿意带你轻轻尝新的朋友搭档，会让稳定生活多一点惊喜。"
    ],
    recharges: [
      "保留熟悉的仪式，同时给其中一个小环节换个版本。",
      "回看自己坚持下来的变化，会重新确认这份喜欢的分量。"
    ],
    catchphrases: [
      "我不需要每天新鲜，我需要它一直在。",
      "把喜欢过成日常，本身就是一种很深的浪漫。"
    ],
    keywords: ["长期陪伴", "仪式感", "稳定感"]
  },
  casual: {
    taglines: [
      "轻松参与，也能认真享受",
      "不把爱好变任务，是你的生活智慧",
      "随缘不是冷淡，是给喜欢留呼吸感"
    ],
    descriptions: [
      "你对「{topic}」没有必须完成的执念。想来的时候认真来，不想来也不强迫自己。{moment}对你来说已经足够，不需要再证明这份喜欢有多深。",
      "你更能享受「{topic}」里没有压力的部分。{place}可以只是路过，{action}也可以只是顺手试试。你相信舒服的关系和兴趣，都不应该靠逼自己维持。"
    ],
    attractions: [
      "门槛低、体验轻、随时可以进入或退出的内容",
      "不要求持续打卡，也不会用完成度绑架快乐的东西"
    ],
    gifts: [
      "不容易内耗，能在兴趣里保持放松和自由",
      "适应力好，不会因为一次表现不好就否定整个体验"
    ],
    blindspots: [
      "太随缘时，真正喜欢的事也可能被长期搁置",
      "别人可能误以为你不在意，其实只是不想被催"
    ],
    scenes: [
      "你不会为了「{topic}」制定严格计划，但遇到对味的瞬间会投入得很认真。",
      "如果一次体验变得像任务，你会本能地想往后退一点，把乐趣还给自己。"
    ],
    matches: [
      "适合和不催促、允许你按自己状态出现的人相处。",
      "和稳定又有耐心的人搭档，你反而更愿意长期参与。"
    ],
    recharges: [
      "把「{topic}」重新变回没有指标的小事。",
      "停止比较进度，只做今天最想做的那一个动作。"
    ],
    catchphrases: [
      "喜欢不需要打卡，舒服才是继续的理由。",
      "我可以随缘，但每一次参与都是真的。"
    ],
    keywords: ["松弛", "轻盈参与", "自由感"]
  }
});

const TITLE_TEMPLATES = {
  friend: [
    "测测你的「{topic}」人格，最后一题有点真实",
    "「{topic}」偏好测试｜你是哪种隐藏玩家？",
    "别划走！你对待「{topic}」的方式藏不住了",
    "用 {questions} 道题，拼出你的「{topic}」底色",
    "原来你在「{topic}」上是这种人，太有反差了",
    "你的「{topic}」人格是___？评论区来对答案",
    "你的「{topic}」偏好，比想象中更有反差",
    "从「{topic}」看性格：你会先选哪一个？",
    "「{topic}」人格测试｜朋友眼中的你是哪型？",
    "做完这套「{topic}」题，好像更懂自己了"
  ],
  sharp: [
    "「{topic}」人格测试：表面随缘，结果一点不随缘",
    "先别装佛系，「{topic}」这题你一定会纠结",
    "你是哪种「{topic}」玩家？我猜你不是“都行”",
    "「{topic}」偏好测试，答案可能比你还嘴硬",
    "别急着划走：你的「{topic}」真实底色是？",
    "这 {questions} 个「{topic}」选择，专治你的“都行”",
    "别急着说没偏好，「{topic}」题库来了",
    "「{topic}」人格鉴定：你到底多会藏？",
    "你以为自己很随意？「{topic}」第一个答案就露馅"
  ],
  gentle: [
    "从「{topic}」里，看见一个更真实的你",
    "慢慢喜欢你与「{topic}」相处的样子",
    "「{topic}」兴趣测试｜找到让你舒服的节奏",
    "如果你的「{topic}」有颜色，会是什么样？",
    "花三分钟，听听你在「{topic}」里的真实偏好",
    "有些偏好不用说出口，选择会替你回答",
    "和「{topic}」相处久了，你会变成哪种人？",
    "给总是照顾别人的你，一份「{topic}」小测试",
    "「{topic}」偏好测试｜允许自己慢一点"
  ],
  rational: [
    "「{topic}」偏好测试：{questions} 道题定位你的参与方式",
    "你是哪种「{topic}」玩家？六型结果一次看懂",
    "从选择习惯看「{topic}」偏好：一份轻量测试",
    "「{topic}」兴趣模型｜探索动机、参与方式与分享习惯",
    "{questions} 道「{topic}」选择题，看看你的偏好组合",
    "「{topic}」六型人格：新鲜感、深度、社交与计划性",
    "从 4 个维度拆解你的「{topic}」选择习惯",
    "「{topic}」兴趣偏好指南：先看你是哪一型",
    "这 {questions} 题，测的是你如何参与「{topic}」"
  ]
};

const SAMPLE_SETS = [
  ["咖啡", "周末旅行", "拍照审美", "独处方式", "复古穿搭"],
  ["读书偏好", "歌单风格", "城市漫步", "家居布置", "社交能量"],
  ["美食探店", "宠物日常", "学习节奏", "看展审美", "周末仪式感"],
  ["旅行方式", "手冲咖啡", "胶片摄影", "独处充电", "温柔穿搭"]
];

const state = {
  tests: [],
  selectedStyle: "friend",
  filter: "all",
  search: "",
  dialogTestId: null,
  dialogTab: "overview",
  dialogEditing: false,
  sampleIndex: 0
};

const el = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  loadState();
  bindEvents();
  syncControlsFromState();
  render();
}

function cacheElements() {
  [
    "topics", "topicCount", "styleGrid", "variantCount", "questionCount", "audience", "themeMode", "coverMode",
    "customTags", "seed", "includeCTA", "includeEmoji", "generateButton", "sampleTopics",
    "randomSeed", "searchInput", "filterPills", "clearButton", "emptyState", "emptyGenerate",
    "cardGrid", "toastRegion", "statTests", "statTopics", "statQuestions", "statSeed",
    "exportMarkdown", "exportCSV", "exportJSON", "exportCovers", "detailDialog",
    "dialogTitle", "dialogEyebrow", "closeDialog", "dialogBody", "regenerateOne",
    "downloadCover", "editCurrent", "createShareLink", "copyCurrent", "coverCanvas",
    "shareDialog", "closeShareDialog", "shareEmoji", "shareTitle", "shareEnvironment", "shareLink",
    "copyShareLink", "openQuizPage"
  ].forEach((id) => {
    el[id] = document.getElementById(id);
  });
}

function bindEvents() {
  el.topics.addEventListener("input", updateTopicCount);
  el.seed.addEventListener("input", () => {
    el.statSeed.textContent = normalizeSeed(el.seed.value) || "AUTO";
  });

  el.styleGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-style]");
    if (!card) return;
    state.selectedStyle = card.dataset.style;
    syncStyleButtons();
  });

  el.filterPills.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-filter]");
    if (!pill) return;
    state.filter = pill.dataset.filter;
    el.filterPills.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("active", item === pill);
    });
    renderCards();
  });

  el.searchInput.addEventListener("input", () => {
    state.search = el.searchInput.value.trim().toLowerCase();
    renderCards();
  });

  el.sampleTopics.addEventListener("click", () => {
    state.sampleIndex = (state.sampleIndex + 1) % SAMPLE_SETS.length;
    el.topics.value = SAMPLE_SETS[state.sampleIndex].join("\n");
    updateTopicCount();
  });

  el.randomSeed.addEventListener("click", () => {
    el.seed.value = makeSeed();
    el.statSeed.textContent = el.seed.value;
    toast("已换一个随机种子");
  });

  el.generateButton.addEventListener("click", generateFromControls);
  el.emptyGenerate.addEventListener("click", generateFromControls);
  el.clearButton.addEventListener("click", clearLibrary);

  el.exportJSON.addEventListener("click", exportJSON);
  el.exportCSV.addEventListener("click", exportCSV);
  el.exportMarkdown.addEventListener("click", exportMarkdown);
  el.exportCovers.addEventListener("click", exportAllCovers);

  el.cardGrid.addEventListener("click", handleCardAction);

  el.closeDialog.addEventListener("click", closeDialog);
  el.detailDialog.addEventListener("click", (event) => {
    if (event.target === el.detailDialog) closeDialog();
  });
  el.detailDialog.addEventListener("close", () => {
    state.dialogTestId = null;
    state.dialogEditing = false;
    document.body.style.overflow = "";
  });

  document.querySelectorAll(".dialog-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.dialogEditing = false;
      state.dialogTab = tab.dataset.tab;
      syncDialogTabs();
      renderDialogBody();
    });
  });

  el.regenerateOne.addEventListener("click", regenerateCurrent);
  el.downloadCover.addEventListener("click", downloadCurrentCover);
  el.editCurrent.addEventListener("click", toggleEditing);
  el.createShareLink.addEventListener("click", () => {
    const test = getCurrentTest();
    if (test) openShareDialog(test);
  });
  el.copyCurrent.addEventListener("click", () => {
    if (state.dialogEditing) {
      saveEditedCopy();
      return;
    }
    const test = getCurrentTest();
    if (test) copyText(buildPublishText(test), "发布文案已复制");
  });

  el.closeShareDialog.addEventListener("click", () => el.shareDialog.close());
  el.shareDialog.addEventListener("click", (event) => {
    if (event.target === el.shareDialog) el.shareDialog.close();
  });
  el.copyShareLink.addEventListener("click", () => {
    if (el.shareLink.value && !el.shareLink.value.startsWith("正在")) {
      copyText(el.shareLink.value, "答题链接已复制");
    }
  });
  el.openQuizPage.addEventListener("click", () => {
    if (el.shareLink.value && !el.shareLink.value.startsWith("正在")) {
      if (STREAMLIT_MODE) {
        try {
          window.top.location.href = el.shareLink.value;
        } catch (error) {
          window.location.href = el.shareLink.value;
        }
      } else {
        window.location.assign(el.shareLink.value);
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      generateFromControls();
    }
    if (event.key === "Escape" && el.detailDialog.open && !el.shareDialog.open) {
      closeDialog();
    }
  });
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.tests)) {
      state.tests = saved.tests.map(normalizeStoredTest);
      if (saved.controls) {
        el.topics.value = saved.controls.topics || el.topics.value;
        state.selectedStyle = saved.controls.style || "friend";
        const savedVariants = Number(saved.controls.variantCount || 1);
        const savedQuestions = Number(saved.controls.questionCount || 7);
        el.variantCount.value = String(clamp(savedVariants, 1, 3));
        el.questionCount.value = String(clamp(savedQuestions, 5, 8));
        el.audience.value = saved.controls.audience || el.audience.value;
        el.themeMode.value = saved.controls.themeMode || "auto";
        el.coverMode.value = saved.controls.coverMode || "auto";
        el.customTags.value = saved.controls.customTags || el.customTags.value;
        el.seed.value = saved.controls.seed || "FINDTYPE";
        el.includeCTA.checked = saved.controls.includeCTA !== false;
        el.includeEmoji.checked = saved.controls.includeEmoji !== false;
      }
    }
  } catch (error) {
    console.warn("无法读取本地内容库", error);
  }
  updateTopicCount();
  syncStyleButtons();
}

function normalizeStoredTest(test) {
  const pack = detectPack(test.topic || "兴趣");
  if (!Array.isArray(test.results) || test.results.length < 6 || !test.results[0]?.catchphrase) {
    const random = mulberry32(hashString(test.seed || test.id || test.topic || "test"));
    test.results = selectArchetypes(pack, random);
  }
  if (!test.theme || !QUIZ_THEMES.some((theme) => theme.id === test.theme)) {
    const preferred = PACK_THEME_IDS[pack.id] || ["editorial"];
    const theme = QUIZ_THEMES.find((item) => item.id === preferred[0]) || QUIZ_THEMES[0];
    test.theme = theme.id;
    test.themeName = theme.name;
  }
  if (!test.coverTheme || !COVER_THEMES.some((theme) => theme.id === test.coverTheme)) {
    const cover = COVER_THEMES.find((theme) => theme.id === test.theme)
      || COVER_THEMES.find((theme) => theme.layout === test.theme)
      || COVER_THEMES[0];
    test.coverTheme = cover.id;
    test.coverThemeName = cover.name;
  }
  return test;
}

function saveState() {
  const controls = getControls();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tests: state.tests,
      controls: {
        topics: controls.topicsText,
        style: controls.style,
        variantCount: controls.variantCount,
        questionCount: controls.questionCount,
        audience: controls.audience,
        themeMode: controls.themeMode,
        coverMode: controls.coverMode,
        customTags: controls.customTags,
        seed: controls.seed,
        includeCTA: controls.includeCTA,
        includeEmoji: controls.includeEmoji
      }
    }));
  } catch (error) {
    toast("本地存储空间不足，请先导出并清理内容库");
    console.warn(error);
  }
}

function syncControlsFromState() {
  syncStyleButtons();
  el.statSeed.textContent = normalizeSeed(el.seed.value) || "AUTO";
  updateTopicCount();
}

function syncStyleButtons() {
  el.styleGrid.querySelectorAll("[data-style]").forEach((button) => {
    button.classList.toggle("active", button.dataset.style === state.selectedStyle);
  });
}

function updateTopicCount() {
  const count = parseTopics(el.topics.value).length;
  el.topicCount.textContent = `${count} 个主题`;
}

function getControls() {
  return {
    topicsText: el.topics.value,
    topics: parseTopics(el.topics.value),
    style: state.selectedStyle,
    variantCount: clamp(Number(el.variantCount.value) || 1, 1, 3),
    questionCount: clamp(Number(el.questionCount.value) || 7, 5, 8),
    audience: el.audience.value.trim(),
    themeMode: el.themeMode.value,
    coverMode: el.coverMode.value,
    customTags: el.customTags.value.trim(),
    seed: normalizeSeed(el.seed.value) || "AUTO",
    includeCTA: el.includeCTA.checked,
    includeEmoji: el.includeEmoji.checked
  };
}

function generateFromControls() {
  const controls = getControls();
  if (!controls.topics.length) {
    toast("先输入至少一个测试主题");
    el.topics.focus();
    return;
  }
  if (controls.topics.length * controls.variantCount > 30) {
    toast("一次最多生成 30 套精修测试，请减少主题或数量");
    return;
  }

  el.generateButton.disabled = true;
  el.emptyGenerate.disabled = true;
  const originalLabel = el.generateButton.querySelector("span").textContent;
  el.generateButton.querySelector("span").textContent = "正在组合内容…";

  window.setTimeout(() => {
    const existingKeys = new Set(state.tests.map(testKey));
    const usedTitles = new Set(state.tests.map((test) => `${test.topic}|${test.title}`));
    const usedQuestionPrompts = new Set(
      state.tests.flatMap((test) => test.questions.map((question) => question.prompt))
    );
    const generated = [];

    controls.topics.forEach((topic) => {
      for (let variant = 0; variant < controls.variantCount; variant += 1) {
        const theme = controls.themeMode === "auto"
          ? null
          : QUIZ_THEMES.find((item) => item.id === controls.themeMode) || QUIZ_THEMES[0];
        let test = generateTest(topic, variant, controls, 0, usedQuestionPrompts, theme);
        let attempt = 0;
        while (
          (existingKeys.has(testKey(test)) || usedTitles.has(`${topic}|${test.title}`)) &&
          attempt < 16
        ) {
          attempt += 1;
          test = generateTest(topic, variant + attempt * 101, controls, attempt, usedQuestionPrompts, theme);
        }
        existingKeys.add(testKey(test));
        usedTitles.add(`${topic}|${test.title}`);
        generated.push(test);
      }
    });

    state.tests = [...generated, ...state.tests].slice(0, 500);
    render();
    saveState();
    el.generateButton.disabled = false;
    el.emptyGenerate.disabled = false;
    el.generateButton.querySelector("span").textContent = originalLabel;
    toast(`已生成 ${generated.length} 套测试`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 180);
}

function generateTest(topic, variant, controls, collisionIndex = 0, usedQuestionPrompts = new Set(), forcedTheme = null) {
  const pack = detectPack(topic);
  const seedString = `${controls.seed}|${topic}|${variant}|${collisionIndex}`;
  const random = mulberry32(hashString(seedString));
  const questionCount = controls.questionCount;
  const style = controls.style;
  const preferredThemeIds = PACK_THEME_IDS[pack.id] || QUIZ_THEMES.map((item) => item.id);
  const preferredThemeId = preferredThemeIds[variant % preferredThemeIds.length];
  const theme = forcedTheme || QUIZ_THEMES.find((item) => item.id === preferredThemeId) || QUIZ_THEMES[0];
  const baseCoverTheme = COVER_THEMES.find((item) => item.id === theme.id);
  const coverFamily = COVER_THEMES.filter(
    (item) => item.id === theme.id || item.layout === baseCoverTheme?.layout
  );
  const coverTheme = controls.coverMode === "auto"
    ? coverFamily[Math.floor(random() * coverFamily.length)] || COVER_THEMES[0]
    : COVER_THEMES.find((item) => item.id === controls.coverMode) || COVER_THEMES[0];
  const id = `test-${hashString(`${seedString}|${Date.now()}|${Math.random()}`).toString(36)}`;

  const questions = buildQuestions(topic, pack, questionCount, random, usedQuestionPrompts);
  const results = selectArchetypes(pack, random);
  const title = pickTitle(topic, questionCount, style, random);
  const hook = styleOpening(topic, style);
  const createdAt = new Date().toISOString();
  const tags = buildTags(topic, pack, controls.customTags);
  const test = {
    id,
    seed: seedString,
    topic,
    packId: pack.id,
    packName: pack.name,
    packEmoji: pack.emoji,
    accent: pack.accent,
    style,
    styleLabel: STYLE_META[style].label,
    theme: theme.id,
    themeName: theme.name,
    coverTheme: coverTheme.id,
    coverThemeName: coverTheme.name,
    audience: controls.audience,
    title,
    hook,
    intro: buildIntro(topic, style, questionCount, controls.audience),
    questions,
    results,
    tags,
    includeCTA: controls.includeCTA,
    includeEmoji: controls.includeEmoji,
    createdAt,
    favorite: false,
    reroll: 0
  };
  test.caption = buildPublishText(test);
  return test;
}

function buildQuestions(topic, pack, count, random, usedPrompts = new Set()) {
  const pool = [pack.signature, ...BASE_QUESTIONS, ...EXTRA_QUESTIONS].map((question) => ({
    ...question,
    prompt: question.prompt.replaceAll("{topic}", topic)
  }));
  const available = shuffle(
    pool.filter((question) => !usedPrompts.has(question.prompt)),
    random
  );
  const selected = available.slice(0, count);

  if (selected.length < count) {
    const alreadySelected = new Set(selected.map((question) => question.prompt));
    const fallback = shuffle(
      pool.filter((question) => !alreadySelected.has(question.prompt)),
      random
    );
    selected.push(...fallback.slice(0, count - selected.length));
  }

  selected.forEach((question) => usedPrompts.add(question.prompt));

  return selected.slice(0, count).map((question, index) => ({
    number: index + 1,
    prompt: question.prompt,
    options: question.options.map((option, optionIndex) => ({
      letter: String.fromCharCode(65 + optionIndex),
      text: option.text,
      scores: { ...option.scores }
    }))
  }));
}

function selectArchetypes(pack, random) {
  const resultSets = [
    ["spark", "sensor", "ritualist", "casual", "pioneer", "researcher"],
    ["curator", "collector", "experimenter", "resonator", "planner", "observer"],
    ["spark", "researcher", "collector", "ritualist", "pioneer", "observer"],
    ["sensor", "casual", "curator", "experimenter", "planner", "researcher"]
  ];
  const setId = resultSets[Math.floor(random() * resultSets.length)];
  const chosen = setId
    .map((id) => ARCHETYPES.find((result) => result.id === id))
    .filter(Boolean);

  return chosen.map((result) => {
    const rich = RICH_RESULT_BLUEPRINTS[result.id];
    const context = {
      topic: pack.noun,
      ...pack.lexicon
    };
    const chooseText = (items) => fillNarrative(
      items[Math.floor(random() * items.length)],
      context
    );

    return {
      id: result.id,
      name: `${pack.noun}${result.name}`,
      shortName: result.name,
      tagline: chooseText(rich.taglines),
      description: chooseText(rich.descriptions),
      attraction: chooseText(rich.attractions),
      gift: chooseText(rich.gifts),
      blindspot: chooseText(rich.blindspots),
      scene: chooseText(rich.scenes),
      match: chooseText(rich.matches),
      recharge: chooseText(rich.recharges),
      catchphrase: chooseText(rich.catchphrases),
      keywords: rich.keywords,
      selfIntro: result.selfIntro,
      vector: { ...result.vector }
    };
  });
}

function fillNarrative(template, context) {
  return template.replace(/\{([a-z]+)\}/g, (match, key) => context[key] || match);
}

function buildIntro(topic, style, questionCount, audience) {
  const meta = STYLE_META[style];
  const audienceLine = audience ? `这套题尤其适合${stripEndPunctuation(audience)}。` : "";
  return `${meta.opening.replaceAll("{topic}", topic)} ${meta.context.replaceAll("{topic}", topic)} 共 ${questionCount} 题，${audienceLine}请凭第一直觉作答。`;
}

function styleOpening(topic, style) {
  return STYLE_META[style].opening.replaceAll("{topic}", topic);
}

function pickTitle(topic, questionCount, style, random) {
  const pool = TITLE_TEMPLATES[style] || TITLE_TEMPLATES.friend;
  const template = pool[Math.floor(random() * pool.length)];
  return template
    .replaceAll("{topic}", topic)
    .replaceAll("{questions}", String(questionCount));
}

function buildTags(topic, pack, customTags) {
  const topicTag = topic.replace(/[\s#，,。.!！?？、/\\]+/g, "");
  const raw = [
    topicTag,
    ...pack.tags,
    ...customTags.split(/[,，、\s]+/),
    "兴趣测试",
    "趣味测试"
  ];
  return [...new Set(raw.map(cleanTag).filter(Boolean))].slice(0, 8);
}

function buildPublishText(test) {
  if (test.captionOverride) return test.captionOverride;
  const emoji = test.includeEmoji;
  const totalLine = `${test.questions.length} 道选择题，${test.results.length} 种「${test.topic}」人格。`;
  const resultLine = test.results.map((result) => `▫️ ${result.name}`).join("\n");
  const emojiLead = emoji ? "✨ " : "";
  const cta = test.includeCTA
    ? STYLE_META[test.style].cta
    : "结果仅供兴趣探索，欢迎按自己的感受理解。";
  const hashtags = test.tags.map((tag) => `#${tag}`).join(" ");

  return `${emojiLead}${test.title}\n\n${test.hook}\n\n${totalLine}\n没有标准答案，凭第一直觉选就好。\n\n测试结果：\n${resultLine}\n\n${cta}\n仅作兴趣探索与娱乐，不构成心理测评结论。\n\n${hashtags}`;
}

function render() {
  el.statTests.textContent = String(state.tests.length);
  el.statTopics.textContent = String(new Set(state.tests.map((test) => test.topic)).size);
  el.statQuestions.textContent = String(state.tests.reduce((sum, test) => sum + test.questions.length, 0));
  el.statSeed.textContent = normalizeSeed(el.seed.value) || "AUTO";
  el.emptyState.hidden = state.tests.length > 0;
  el.clearButton.disabled = state.tests.length === 0;
  [el.exportMarkdown, el.exportCSV, el.exportJSON, el.exportCovers].forEach((button) => {
    button.disabled = state.tests.length === 0;
  });
  renderCards();
  saveState();
}

function renderCards() {
  const query = state.search;
  const tests = state.tests.filter((test) => {
    if (state.filter === "favorite" && !test.favorite) return false;
    if (!query) return true;
    const haystack = [test.title, test.topic, test.styleLabel, ...test.tags].join(" ").toLowerCase();
    return haystack.includes(query);
  });

  el.cardGrid.innerHTML = tests.map((test, index) => `
    <article class="test-card" style="animation-delay:${Math.min(index, 12) * 25}ms">
      <div class="card-top">
        <span class="category-tag">${escapeHTML(test.packEmoji)} ${escapeHTML(test.topic)}</span>
        <button class="favorite-button ${test.favorite ? "active" : ""}" type="button" data-action="favorite" data-id="${test.id}" aria-label="${test.favorite ? "取消收藏" : "收藏"}" title="${test.favorite ? "取消收藏" : "收藏"}">${test.favorite ? "♥" : "♡"}</button>
      </div>
      <h3>${escapeHTML(test.title)}</h3>
      <p class="card-hook">${escapeHTML(test.hook)}</p>
      <div class="card-meta">
        <span>${test.questions.length} 道题</span>
        <span>${test.results.length} 种结果</span>
        <span>${escapeHTML(test.styleLabel)}</span>
        <span>${escapeHTML(test.themeName || "编辑杂志")}</span>
        <span>${escapeHTML(test.coverThemeName || "奶油编辑")}</span>
      </div>
      <div class="card-actions">
        <button class="open-button" type="button" data-action="open" data-id="${test.id}">查看完整内容</button>
        <button class="quick-copy" type="button" data-action="copy" data-id="${test.id}" title="复制发布文案" aria-label="复制发布文案">⧉</button>
        <button class="quick-share" type="button" data-action="share" data-id="${test.id}" title="生成答题链接" aria-label="生成答题链接">↗</button>
      </div>
    </article>
  `).join("");

  if (!tests.length && state.tests.length) {
    el.cardGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:90px 20px;color:#68716c">
        <p style="font-family:var(--serif);font-size:24px;margin:0 0 8px">没有找到匹配内容</p>
        <p style="font-size:12px;margin:0">换个关键词，或切回“全部”看看。</p>
      </div>
    `;
  }
}

function handleCardAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const test = state.tests.find((item) => item.id === button.dataset.id);
  if (!test) return;

  if (button.dataset.action === "open") {
    openDialog(test.id);
  } else if (button.dataset.action === "favorite") {
    test.favorite = !test.favorite;
    renderCards();
    saveState();
    toast(test.favorite ? "已收藏" : "已取消收藏");
  } else if (button.dataset.action === "copy") {
    copyText(buildPublishText(test), "发布文案已复制");
  } else if (button.dataset.action === "share") {
    openShareDialog(test);
  }
}

function openDialog(id) {
  const test = state.tests.find((item) => item.id === id);
  if (!test) return;
  state.dialogTestId = id;
  state.dialogTab = "overview";
  state.dialogEditing = false;
  el.dialogTitle.textContent = test.title;
  el.dialogEyebrow.textContent = `${test.packName.toUpperCase()} · ${test.styleLabel}`;
  syncDialogTabs();
  renderDialogBody();
  el.detailDialog.showModal();
  document.body.style.overflow = "hidden";
}

function closeDialog() {
  if (el.detailDialog.open) el.detailDialog.close();
}

function syncDialogTabs() {
  document.querySelectorAll(".dialog-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === state.dialogTab);
  });
}

function renderDialogBody() {
  const test = getCurrentTest();
  if (!test) return;
  el.dialogBody.style.setProperty("--accent", test.accent);
  el.dialogBody.innerHTML = {
    overview: renderOverviewTab(test),
    questions: renderQuestionsTab(test),
    results: renderResultsTab(test),
    publish: renderPublishTab(test)
  }[state.dialogTab];
  if (state.dialogTab === "overview") {
    const preview = document.getElementById("coverPreviewImage");
    if (preview) preview.src = drawCover(test).toDataURL("image/png");
  }
  el.copyCurrent.textContent = state.dialogEditing ? "保存修改" : state.dialogTab === "publish" ? "复制发布文案" : "复制当前内容";
  el.editCurrent.textContent = state.dialogEditing ? "取消编辑" : "编辑文案";
}

function renderOverviewTab(test) {
  return `
    <div class="overview-layout">
      <div class="cover-preview cover-preview-real">
        <img id="coverPreviewImage" alt="${escapeHTML(test.title)} 封面预览">
      </div>
      <div class="overview-copy">
        <div class="copy-block">
          <h4>内容开场</h4>
          <p>${escapeHTML(test.hook)}</p>
        </div>
        <div class="copy-block">
          <h4>测试引导</h4>
          <p>${escapeHTML(test.intro)}</p>
        </div>
        <div class="copy-block">
          <h4>${test.results.length} 种结果</h4>
          <p>${test.results.map((result) => escapeHTML(result.name)).join(" · ")}</p>
        </div>
        <div class="copy-block">
          <h4>答题页视觉</h4>
          <p>${escapeHTML(test.themeName || "编辑杂志")} · 生成链接后可在答题页查看</p>
        </div>
        <div class="copy-block">
          <h4>封面设计</h4>
          <p>${escapeHTML(test.coverThemeName || "奶油编辑")} · 下载封面时使用当前设计</p>
        </div>
        <div class="copy-block">
          <h4>发布标签</h4>
          <div class="tag-list">${test.tags.map((tag) => `<span class="tag-chip">#${escapeHTML(tag)}</span>`).join("")}</div>
        </div>
      </div>
    </div>
  `;
}

function renderQuestionsTab(test) {
  return `
    <div class="question-list">
      ${test.questions.map((question) => `
        <article class="question-item">
          <h4><span class="question-number">${question.number}</span>${escapeHTML(question.prompt)}</h4>
          <div class="option-grid">
            ${question.options.map((option) => `
              <div class="option-item"><span class="option-letter">${option.letter}.</span>${escapeHTML(option.text)}</div>
            `).join("")}
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderResultsTab(test) {
  return `
    <div class="result-list">
      ${test.results.map((result, index) => `
        <article class="result-card" style="--accent:${test.accent}">
          <div class="result-code">
            <small>RESULT 0${index + 1}</small>
            <strong>${escapeHTML(result.name)}</strong>
          </div>
          <div class="result-copy">
            <h4>${escapeHTML(result.tagline)}</h4>
            <p>${escapeHTML(result.description)}</p>
            <blockquote class="studio-result-quote">“${escapeHTML(result.catchphrase || result.selfIntro)}”</blockquote>
            <div class="result-details">
              <div><span>最容易被什么吸引</span><p>${escapeHTML(result.attraction || "有真实感、能让你产生自己判断的内容。")}</p></div>
              <div><span>你的高光场景</span><p>${escapeHTML(result.scene || result.selfIntro)}</p></div>
              <div><span>隐藏优势</span><p>${escapeHTML(result.gift)}</p></div>
              <div><span>需要留意的卡点</span><p>${escapeHTML(result.blindspot)}</p></div>
              <div><span>更合拍的搭档</span><p>${escapeHTML(result.match || "和懂得尊重你节奏的人相处最舒服。")}</p></div>
              <div><span>热爱续航方式</span><p>${escapeHTML(result.recharge || "给自己留一点不被催促的空间。")}</p></div>
              <div><span>一句自我介绍</span><p>${escapeHTML(result.selfIntro)}</p></div>
              <div><span>适合的评论引导</span><p>“我是${escapeHTML(result.shortName)}，你测出来是什么？”</p></div>
            </div>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderPublishTab(test) {
  if (state.dialogEditing) {
    return `
      <div class="publish-layout">
        <div class="edit-layout">
          <label class="edit-field">
            <span>测试标题 <small>会同步到卡片与封面</small></span>
            <textarea class="edit-title-input" id="editTitle" rows="2" maxlength="60">${escapeHTML(test.title)}</textarea>
          </label>
          <label class="edit-field">
            <span>发布文案 <small>复制与导出将使用这段内容</small></span>
            <textarea class="edit-caption-input" id="editCaption" rows="15" maxlength="4000">${escapeHTML(test.captionOverride || buildPublishText(test))}</textarea>
          </label>
        </div>
        <aside class="publish-aside">
          <div class="publish-tip">
            <strong>编辑提示</strong>
            <p>标题建议控制在一行内能读完的长度。发布文案里可以补充个人经历，但不要加入未经核实的用户反馈或效果承诺。</p>
          </div>
          <div class="publish-checks">
            <div class="publish-check">保留“仅供娱乐”声明</div>
            <div class="publish-check">检查话题与实际内容是否相关</div>
            <div class="publish-check">避免绝对化的人格判断</div>
          </div>
        </aside>
      </div>
    `;
  }
  return `
    <div class="publish-layout">
      <article class="publish-main">
        <h4>${escapeHTML(test.title)}</h4>
        <p class="caption-text">${escapeHTML(buildPublishText(test)).replaceAll("\n", "<br>")}</p>
      </article>
      <aside class="publish-aside">
        <div class="publish-tip">
          <strong>发布建议</strong>
          <p>封面突出“${escapeHTML(test.topic)} + 人格”；正文先放测试名，再放 ${test.questions.length} 道题和 ${test.results.length} 个结果。图片建议做 3:4 竖版。</p>
        </div>
        <div class="publish-checks">
          <div class="publish-check">补充“仅供娱乐”声明</div>
          <div class="publish-check">按真实目标读者调整用词</div>
          <div class="publish-check">发布前检查题目和答案一致性</div>
          <div class="publish-check">不要编造用户反馈或效果承诺</div>
        </div>
      </aside>
    </div>
  `;
}

function toggleEditing() {
  const test = getCurrentTest();
  if (!test) return;
  if (state.dialogEditing) {
    state.dialogEditing = false;
    state.dialogTab = "publish";
    syncDialogTabs();
    renderDialogBody();
    toast("已取消本次编辑");
    return;
  }
  state.dialogEditing = true;
  state.dialogTab = "publish";
  syncDialogTabs();
  renderDialogBody();
  const titleInput = document.getElementById("editTitle");
  if (titleInput) {
    titleInput.focus();
    titleInput.setSelectionRange(titleInput.value.length, titleInput.value.length);
  }
}

function saveEditedCopy() {
  const test = getCurrentTest();
  if (!test) return;
  const titleInput = document.getElementById("editTitle");
  const captionInput = document.getElementById("editCaption");
  if (!titleInput || !captionInput) return;
  const title = titleInput.value.trim();
  const caption = captionInput.value.trim();
  if (!title) {
    toast("标题不能为空");
    titleInput.focus();
    return;
  }
  if (!caption) {
    toast("发布文案不能为空");
    captionInput.focus();
    return;
  }
  test.title = title.slice(0, 60);
  test.captionOverride = caption.slice(0, 4000);
  test.caption = test.captionOverride;
  state.dialogEditing = false;
  el.dialogTitle.textContent = test.title;
  renderDialogBody();
  renderCards();
  saveState();
  toast("文案已保存");
}

function regenerateCurrent() {
  const current = getCurrentTest();
  if (!current) return;
  state.dialogEditing = false;
  const controls = getControls();
  const index = state.tests.findIndex((test) => test.id === current.id);
  const usedPrompts = new Set(
    state.tests
      .filter((test) => test.id !== current.id)
      .flatMap((test) => test.questions.map((question) => question.prompt))
  );
  const requestedTheme = controls.themeMode === "auto"
    ? null
    : QUIZ_THEMES.find((item) => item.id === controls.themeMode) || QUIZ_THEMES[0];
  const updated = generateTest(
    current.topic,
    7000 + index,
    controls,
    (current.reroll || 0) + 1,
    usedPrompts,
    requestedTheme
  );
  updated.id = current.id;
  updated.favorite = current.favorite;
  updated.reroll = (current.reroll || 0) + 1;
  updated.createdAt = current.createdAt;
  state.tests[index] = updated;
  state.dialogTestId = updated.id;
  el.dialogTitle.textContent = updated.title;
  el.dialogEyebrow.textContent = `${updated.packName.toUpperCase()} · ${updated.styleLabel}`;
  renderDialogBody();
  renderCards();
  saveState();
  toast("已换一版");
}

function getCurrentTest() {
  return state.tests.find((test) => test.id === state.dialogTestId) || null;
}

async function openShareDialog(test) {
  el.shareEmoji.textContent = test.packEmoji;
  el.shareTitle.textContent = test.title;
  const hostname = STREAMLIT_MODE ? currentPublicUrlHostname() : window.location.hostname;
  const isLocal = ["127.0.0.1", "localhost", ""].includes(hostname);
  el.shareEnvironment.textContent = isLocal ? "本地预览 · 部署后即为公网链接" : "公网可访问";
  el.shareEnvironment.classList.toggle("local", isLocal);
  el.shareLink.value = "正在生成答题链接…";
  el.copyShareLink.disabled = true;
  el.openQuizPage.disabled = true;
  if (!el.shareDialog.open) el.shareDialog.showModal();

  try {
    el.shareLink.value = await buildQuizUrl(test);
    el.copyShareLink.disabled = false;
    el.openQuizPage.disabled = false;
  } catch (error) {
    console.error(error);
    el.shareLink.value = "链接生成失败，请刷新页面后重试。";
    toast("答题链接生成失败");
  }
}

function buildQuizUrl(test) {
  const payload = {
    version: 1,
    id: test.id,
    topic: test.topic,
    title: test.title,
    hook: test.hook,
    intro: test.intro,
    packName: test.packName,
    packEmoji: test.packEmoji,
    accent: test.accent,
    styleLabel: test.styleLabel,
    theme: test.theme || "editorial",
    themeName: test.themeName || "编辑杂志",
    questions: test.questions,
    results: test.results,
    tags: test.tags
  };
  return encodeQuizPayload(payload).then((encoded) => {
    if (STREAMLIT_MODE) {
      const url = new URL(currentPublicUrl());
      url.search = "";
      url.hash = "";
      url.searchParams.set("test", encoded);
      return url.href;
    }
    const url = new URL("quiz.html", window.location.href);
    url.hash = `test=${encoded}`;
    return url.href;
  });
}

function currentPublicUrl() {
  const candidates = [];
  if (window.top && window.top !== window) candidates.push(() => window.top.location.href);
  if (window.parent && window.parent !== window) candidates.push(() => window.parent.location.href);
  candidates.push(() => window.location.href);
  for (const getUrl of candidates) {
    try {
      return new URL(getUrl()).href;
    } catch (error) {
      // try the next source
    }
  }
  return window.location.href;
}

function currentPublicUrlHostname() {
  try {
    return new URL(currentPublicUrl()).hostname;
  } catch (error) {
    return window.location.hostname;
  }
}

async function encodeQuizPayload(payload) {
  const source = new TextEncoder().encode(JSON.stringify(payload));
  if (typeof CompressionStream === "function") {
    const compressedStream = new Blob([source]).stream().pipeThrough(new CompressionStream("gzip"));
    const compressed = new Uint8Array(await new Response(compressedStream).arrayBuffer());
    return `gz.${bytesToBase64Url(compressed)}`;
  }
  return `raw.${bytesToBase64Url(source)}`;
}

function bytesToBase64Url(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/g, "");
}

function clearLibrary() {
  if (!state.tests.length) return;
  if (!window.confirm("确定清空当前内容库吗？已导出的文件不受影响。")) return;
  state.tests = [];
  state.search = "";
  el.searchInput.value = "";
  closeDialog();
  render();
  toast("内容库已清空");
}

function exportJSON() {
  if (!state.tests.length) return;
  const payload = {
    exportedAt: new Date().toISOString(),
    generator: "兴趣测试量产工作台",
    note: "测试文案仅供兴趣探索与娱乐，发布前请人工校对。",
    tests: state.tests.map((test) => ({ ...test, caption: buildPublishText(test) }))
  };
  downloadBlob(
    new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }),
    `兴趣测试内容包_${dateStamp()}.json`
  );
  toast("JSON 内容包已导出");
}

function exportCSV() {
  if (!state.tests.length) return;
  const header = ["主题", "标题", "风格", "题量", "标签", "测试简介", "发布文案"];
  const rows = state.tests.map((test) => [
    test.topic,
    test.title,
    test.styleLabel,
    String(test.questions.length),
    test.tags.join(" "),
    test.intro,
    buildPublishText(test)
  ]);
  const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
  downloadBlob(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }), `兴趣测试清单_${dateStamp()}.csv`);
  toast("CSV 清单已导出");
}

function exportMarkdown() {
  if (!state.tests.length) return;
  const groups = groupBy(state.tests, "topic");
  const lines = [
    "# 小红书兴趣测试内容包",
    "",
    `> 导出时间：${new Date().toLocaleString("zh-CN")}`,
    "> 测试仅供兴趣探索与娱乐，发布前请人工校对。",
    ""
  ];

  Object.entries(groups).forEach(([topic, tests]) => {
    lines.push(`## ${topic}`, "");
    tests.forEach((test, index) => {
      lines.push(
        `### ${index + 1}. ${test.title}`,
        "",
        `- 风格：${test.styleLabel}`,
        `- 题量：${test.questions.length} 道`,
        `- 结果：${test.results.map((result) => result.name).join(" / ")}`,
        "",
        `**开场：** ${test.hook}`,
        "",
        `**测试引导：** ${test.intro}`,
        "",
        "#### 题目",
        "",
        ...test.questions.flatMap((question) => [
          `${question.number}. ${question.prompt}`,
          ...question.options.map((option) => `   ${option.letter}. ${option.text}`),
          ""
        ]),
        "#### 结果",
        "",
        ...test.results.flatMap((result, resultIndex) => [
          `**结果 ${resultIndex + 1} · ${result.name}**`,
          "",
          result.description,
          "",
          `> ${result.catchphrase || result.selfIntro}`,
          "",
          `- 最容易吸引你：${result.attraction || "有真实感、能形成个人判断的内容"}`,
          `- 高光场景：${result.scene || result.selfIntro}`,
          `- 隐藏优势：${result.gift}`,
          `- 需要留意的卡点：${result.blindspot}`,
          `- 更合拍的搭档：${result.match || "懂得尊重彼此节奏的人"}`,
          `- 热爱续航方式：${result.recharge || "给自己留一点空间"}`,
          `- 关键词：${(result.keywords || []).join(" / ")}`,
          `- 一句自我介绍：${result.selfIntro}`,
          ""
        ]),
        "#### 发布文案",
        "",
        "```text",
        buildPublishText(test),
        "```",
        "",
        "---",
        ""
      );
    });
  });

  downloadBlob(
    new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" }),
    `兴趣测试文案包_${dateStamp()}.md`
  );
  toast("完整文案包已导出");
}

async function exportAllCovers() {
  if (!state.tests.length) return;
  const originalText = el.exportCovers.textContent;
  el.exportCovers.disabled = true;
  el.exportCovers.textContent = "正在导出…";

  try {
    if (typeof window.showDirectoryPicker === "function") {
      const directory = await window.showDirectoryPicker({ mode: "readwrite" });
      for (let index = 0; index < state.tests.length; index += 1) {
        const test = state.tests[index];
        const blob = await canvasToBlob(drawCover(test));
        const name = `${String(index + 1).padStart(3, "0")}_${safeFilename(test.topic)}_${safeFilename(test.coverThemeName || "封面")}_${safeFilename(test.title).slice(0, 20)}.png`;
        const handle = await directory.getFileHandle(name, { create: true });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        el.exportCovers.textContent = `导出中 ${index + 1}/${state.tests.length}`;
      }
      toast(`${state.tests.length} 张封面已保存到所选文件夹`);
    } else {
      throw new Error("UNSUPPORTED_DIRECTORY_PICKER");
    }
  } catch (error) {
    if (error && error.name === "AbortError") {
      toast("已取消导出");
    } else if (error && error.message === "UNSUPPORTED_DIRECTORY_PICKER") {
      toast("当前浏览器不支持文件夹导出，改为逐张下载");
      for (let index = 0; index < Math.min(state.tests.length, 20); index += 1) {
        const test = state.tests[index];
        const blob = await canvasToBlob(drawCover(test));
        await downloadBlobAsync(blob, `${String(index + 1).padStart(3, "0")}_${safeFilename(test.coverThemeName || "封面")}_${safeFilename(test.title)}.png`, index * 160);
      }
      if (state.tests.length > 20) {
        toast("浏览器已下载前 20 张；建议使用 Chrome 选择文件夹批量导出");
      }
    } else {
      console.error(error);
      toast("导出封面失败，请尝试单张下载");
    }
  } finally {
    el.exportCovers.disabled = false;
    el.exportCovers.textContent = originalText;
  }
}

async function downloadCurrentCover() {
  const test = getCurrentTest();
  if (!test) return;
  try {
    const blob = await canvasToBlob(drawCover(test));
    await downloadBlobAsync(blob, `${safeFilename(test.topic)}_${safeFilename(test.coverThemeName || "封面")}.png`);
    toast("封面已下载");
  } catch (error) {
    console.error(error);
    toast("封面生成失败");
  }
}

function drawLegacyCover(test) {
  const canvas = el.coverCanvas;
  const ctx = canvas.getContext("2d");
  const width = 1080;
  const height = 1440;
  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#173C32");
  gradient.addColorStop(0.62, "#1B4439");
  gradient.addColorStop(1, "#122E26");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = hexToRgba(test.accent, 0.96);
  ctx.beginPath();
  ctx.arc(946, 130, 177, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(219,234,155,0.11)";
  ctx.beginPath();
  ctx.arc(83, 1230, 255, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(700, -60);
  ctx.lineTo(980, 460);
  ctx.stroke();

  roundedRect(ctx, 82, 72, 378, 58, 29);
  ctx.fillStyle = "#DBEA9B";
  ctx.fill();
  ctx.fillStyle = "#173C32";
  ctx.font = "700 24px 'Microsoft YaHei', sans-serif";
  ctx.fillText("XHS INTEREST TEST", 112, 109);

  ctx.font = "400 112px 'Segoe UI Emoji', 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(test.packEmoji, 76, 332);

  ctx.fillStyle = hexToRgba(test.accent, 0.94);
  ctx.font = "700 28px 'Microsoft YaHei', sans-serif";
  ctx.fillText(`你的「${test.topic}」隐藏人格`, 82, 393);

  const titleFontSize = test.title.length > 24 ? 74 : test.title.length > 17 ? 82 : 91;
  ctx.font = `800 ${titleFontSize}px 'Microsoft YaHei', 'PingFang SC', sans-serif`;
  ctx.fillStyle = "#FFFDF8";
  const titleLines = wrapCanvasText(ctx, test.title, 900);
  titleLines.slice(0, 5).forEach((line, index) => {
    ctx.fillText(line, 78, 520 + index * (titleFontSize * 1.23));
  });

  const lineBottom = Math.max(910, 520 + Math.min(titleLines.length, 5) * titleFontSize * 1.23);
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(82, lineBottom + 55);
  ctx.lineTo(998, lineBottom + 55);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.76)";
  ctx.font = "500 27px 'Microsoft YaHei', sans-serif";
  ctx.fillText(`${test.questions.length} 道选择题  ·  ${test.results.length} 种结果`, 82, lineBottom + 115);
  ctx.fillText("凭第一直觉选择", 82, lineBottom + 158);

  const resultStartY = 1094;
  test.results.slice(0, 6).forEach((result, index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = 82 + column * 466;
    const y = resultStartY + row * 76;
    roundedRect(ctx, x, y, 438, 60, 12);
    ctx.fillStyle = index === 0 ? hexToRgba(test.accent, 0.22) : "rgba(255,255,255,0.065)";
    ctx.fill();
    ctx.strokeStyle = index === 0 ? hexToRgba(test.accent, 0.58) : "rgba(255,255,255,0.11)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = index === 0 ? test.accent : "rgba(255,255,255,0.72)";
    ctx.font = "700 19px ui-monospace, Consolas, monospace";
    ctx.fillText(`0${index + 1}`, x + 18, y + 37);
    ctx.fillStyle = "#FFFDF8";
    ctx.font = "600 21px 'Microsoft YaHei', sans-serif";
    ctx.fillText(result.shortName, x + 64, y + 37);
  });

  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.font = "400 21px 'Microsoft YaHei', sans-serif";
  ctx.fillText("仅供兴趣探索与娱乐 · 无标准答案", 82, 1343);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "600 20px ui-monospace, Consolas, monospace";
  ctx.fillText(`TYPE / 0${Math.max(1, test.results.length)}`, 998, 1343);
  ctx.textAlign = "left";

  return canvas;
}

function drawCover(test) {
  const canvas = el.coverCanvas;
  const ctx = canvas.getContext("2d");
  const width = 1080;
  const height = 1440;
  canvas.width = width;
  canvas.height = height;
  const theme = COVER_THEMES.find((item) => item.id === test.coverTheme)
    || COVER_THEMES.find((item) => item.id === test.theme)
    || COVER_THEMES[0];

  ctx.clearRect(0, 0, width, height);
  drawCoverBackground(ctx, theme, width, height);
  drawCoverDecorations(ctx, test, theme, width, height);
  drawCoverContent(ctx, test, theme, width, height);
  return canvas;
}

function drawCoverBackground(ctx, theme, width, height) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, theme.bg);
  gradient.addColorStop(1, theme.bg2);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  if (theme.layout === "notebook") {
    ctx.strokeStyle = "rgba(69,112,156,0.13)";
    ctx.lineWidth = 1.5;
    for (let y = 120; y < height; y += 42) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(218,105,105,0.23)";
    ctx.beginPath();
    ctx.moveTo(70, 0);
    ctx.lineTo(70, height);
    ctx.stroke();
  }

  if (theme.layout === "arcade") {
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  if (theme.layout === "postcard") {
    ctx.fillStyle = "rgba(23,78,120,0.08)";
    for (let y = 24; y < height; y += 42) {
      for (let x = 24; x < width; x += 42) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

function drawCoverDecorations(ctx, test, theme, width, height) {
  ctx.save();
  if (theme.layout === "editorial") {
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(946, 130, 177, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(theme.secondary, 0.13);
    ctx.beginPath();
    ctx.arc(80, 1230, 255, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = coverAlpha(theme, 0.1);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(700, -60);
    ctx.lineTo(980, 460);
    ctx.stroke();
  } else if (theme.layout === "postcard") {
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 5;
    ctx.strokeRect(42, 42, width - 84, height - 84);
    ctx.strokeStyle = coverAlpha(theme, 0.28);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(58, 58, width - 116, height - 116);
    ctx.fillStyle = hexToRgba(theme.accent, 0.9);
    ctx.beginPath();
    ctx.arc(908, 173, 104, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(840, 220, 165, 110);
    ctx.font = "700 19px ui-monospace, Consolas, monospace";
    ctx.fillStyle = theme.ink;
    ctx.fillText("AIR MAIL", 865, 270);
    ctx.font = "800 38px 'Segoe UI Emoji', sans-serif";
    ctx.fillText("✈", 890, 315);
  } else if (theme.layout === "film") {
    drawFilmPerforations(ctx, theme, 0, 66, width, 34);
    drawFilmPerforations(ctx, theme, 0, height - 108, width, 34);
    ctx.fillStyle = hexToRgba(theme.accent, 0.92);
    ctx.beginPath();
    ctx.arc(910, 160, 112, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = coverAlpha(theme, 0.08);
    ctx.fillRect(40, 660, width - 80, 2);
    ctx.save();
    ctx.translate(1010, 470);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = coverAlpha(theme, 0.34);
    ctx.font = "700 17px ui-monospace, Consolas, monospace";
    ctx.fillText("35MM · COLOR TEST · 01", 0, 0);
    ctx.restore();
  } else if (theme.layout === "night") {
    ctx.fillStyle = theme.secondary;
    ctx.beginPath();
    ctx.arc(915, 150, 87, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.bg;
    ctx.beginPath();
    ctx.arc(950, 125, 78, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(theme.accent, 0.35);
    for (let i = 0; i < 28; i += 1) {
      const x = 50 + ((i * 179) % 960);
      const y = 80 + ((i * 257) % 1180);
      ctx.beginPath();
      ctx.arc(x, y, i % 4 === 0 ? 4 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = hexToRgba(theme.accent, 0.09);
    ctx.beginPath();
    ctx.ellipse(110, 1260, 290, 170, -0.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.layout === "zine") {
    ctx.fillStyle = theme.secondary;
    ctx.fillRect(0, 0, width, 34);
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(390, 0);
    ctx.lineTo(0, 540);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 5;
    ctx.strokeRect(44, 74, width - 88, height - 148);
    ctx.fillStyle = theme.ink;
    ctx.fillRect(775, 1090, 260, 150);
    ctx.fillStyle = theme.secondary;
    ctx.font = "900 33px 'Microsoft YaHei', sans-serif";
    ctx.fillText("TYPE!", 808, 1183);
  } else if (theme.layout === "notebook") {
    ctx.fillStyle = "rgba(255,241,189,0.72)";
    ctx.save();
    ctx.translate(390, 118);
    ctx.rotate(-0.035);
    ctx.fillRect(-180, -38, 360, 76);
    ctx.restore();
    ctx.fillStyle = coverAlpha(theme, 0.62);
    for (let y = 70; y < height; y += 80) {
      ctx.beginPath();
      ctx.arc(40, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = hexToRgba(theme.accent, 0.5);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(925, 225, 72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(925, 225, 45, 0, Math.PI * 2);
    ctx.stroke();
  } else if (theme.layout === "gallery") {
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, width - 112, height - 112);
    ctx.globalAlpha = 0.035;
    ctx.fillStyle = theme.ink;
    ctx.font = "900 330px Georgia, serif";
    ctx.fillText("01", 620, 760);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(82, 245);
    ctx.lineTo(998, 245);
    ctx.stroke();
    ctx.font = "700 17px ui-monospace, Consolas, monospace";
    ctx.fillStyle = theme.ink;
    ctx.fillText("CURATED INTEREST / ARCHIVE", 84, 224);
  } else if (theme.layout === "candy") {
    ctx.fillStyle = hexToRgba(theme.secondary, 0.58);
    ctx.beginPath();
    ctx.arc(875, 190, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(theme.accent, 0.17);
    ctx.beginPath();
    ctx.arc(175, 1240, 260, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(theme.accent, 0.36);
    ctx.lineWidth = 3;
    ctx.strokeRect(46, 46, width - 92, height - 92);
  } else if (theme.layout === "arcade") {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, width - 84, height - 84);
    ctx.strokeStyle = theme.secondary;
    ctx.lineWidth = 2;
    ctx.strokeRect(58, 58, width - 116, height - 116);
    ctx.fillStyle = theme.secondary;
    ctx.beginPath();
    ctx.arc(910, 170, 112, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = coverAlpha(theme, 0.035);
    for (let y = 0; y < height; y += 7) {
      ctx.fillRect(0, y, width, 2);
    }
  } else if (theme.layout === "botanical") {
    ctx.fillStyle = hexToRgba(theme.secondary, 0.58);
    ctx.beginPath();
    ctx.ellipse(905, 145, 150, 84, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(995, 270, 120, 55, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(theme.accent, 0.2);
    ctx.beginPath();
    ctx.ellipse(80, 1265, 260, 160, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(theme.ink, 0.12);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(35, 880);
    ctx.bezierCurveTo(260, 730, 300, 1110, 470, 980);
    ctx.stroke();
  } else if (theme.layout === "brutalist") {
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, width - 60, height - 60);
    ctx.fillStyle = theme.ink;
    ctx.fillRect(0, 620, 240, 250);
    ctx.fillStyle = theme.accent;
    ctx.fillRect(880, 0, 200, 380);
    ctx.fillStyle = theme.secondary;
    ctx.fillRect(770, 1160, 240, 160);
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 4;
    ctx.strokeRect(770, 1160, 240, 160);
  } else if (theme.layout === "cinema") {
    ctx.fillStyle = hexToRgba(theme.accent, 0.95);
    ctx.beginPath();
    ctx.arc(902, 155, 118, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = coverAlpha(theme, 0.16);
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, width - 110, height - 110);
    ctx.fillStyle = theme.bg;
    ctx.beginPath();
    ctx.arc(55, 720, 50, 0, Math.PI * 2);
    ctx.arc(width - 55, 720, 50, 0, Math.PI * 2);
    ctx.fill();
    drawFilmPerforations(ctx, theme, 0, height - 90, width, 26);
  }
  ctx.restore();
}

function drawCoverContent(ctx, test, theme, width, height) {
  const config = getCoverContentConfig(theme.layout);
  const ink = theme.ink;
  const muted = coverAlpha(theme, 0.62);
  const border = coverAlpha(theme, 0.17);
  const surface = theme.dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.58)";
  const badgeInk = theme.dark ? theme.bg : theme.ink;

  roundedRect(ctx, config.x, 72, config.badgeWidth, 58, theme.layout === "brutalist" || theme.layout === "gallery" ? 0 : 29);
  ctx.fillStyle = theme.secondary;
  ctx.fill();
  if (theme.layout === "brutalist" || theme.layout === "gallery") {
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.fillStyle = badgeInk;
  ctx.font = "800 23px 'Microsoft YaHei', sans-serif";
  ctx.fillText("XHS INTEREST TEST", config.x + 28, 109);

  ctx.font = `400 ${config.emojiSize}px 'Segoe UI Emoji', 'Microsoft YaHei', sans-serif`;
  ctx.fillStyle = ink;
  ctx.fillText(test.packEmoji, config.x - 4, config.emojiY);

  ctx.fillStyle = theme.accent;
  ctx.font = `700 ${config.topicSize}px 'Microsoft YaHei', sans-serif`;
  ctx.fillText(`你的「${test.topic}」隐藏人格`, config.x, config.topicY);

  let titleFontSize = coverTitleSize(test.title, config);
  ctx.font = `900 ${titleFontSize}px ${coverTitleFamily(theme.layout)}`;
  ctx.fillStyle = ink;
  let titleLines = wrapCanvasText(ctx, test.title, config.titleWidth);
  while (titleLines.length > 4 && titleFontSize > 48) {
    titleFontSize -= 4;
    ctx.font = `900 ${titleFontSize}px ${coverTitleFamily(theme.layout)}`;
    titleLines = wrapCanvasText(ctx, test.title, config.titleWidth);
  }
  titleLines.slice(0, 4).forEach((line, index) => {
    ctx.fillText(line, config.x, config.titleY + index * (titleFontSize * 1.2));
  });

  const titleBottom = config.titleY + Math.min(titleLines.length, 4) * titleFontSize * 1.2;
  const lineY = Math.max(920, titleBottom + 28);
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(config.x, lineY);
  ctx.lineTo(width - config.x, lineY);
  ctx.stroke();

  ctx.fillStyle = muted;
  ctx.font = "500 26px 'Microsoft YaHei', sans-serif";
  ctx.fillText(`${test.questions.length} 道选择题  ·  ${test.results.length} 种结果`, config.x, lineY + 54);
  ctx.fillText("凭第一直觉选择", config.x, lineY + 94);

  const resultsY = 1085;
  test.results.slice(0, 6).forEach((result, index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const cardX = config.x + column * (config.resultWidth + 20);
    const cardY = resultsY + row * 72;
    roundedRect(ctx, cardX, cardY, config.resultWidth, 58, theme.layout === "brutalist" || theme.layout === "gallery" ? 0 : 12);
    ctx.fillStyle = index === 0 ? hexToRgba(theme.accent, theme.dark ? 0.22 : 0.3) : surface;
    ctx.fill();
    ctx.strokeStyle = index === 0 ? hexToRgba(theme.accent, 0.78) : border;
    ctx.lineWidth = index === 0 ? 2 : 1.2;
    ctx.stroke();
    ctx.fillStyle = index === 0 ? theme.accent : muted;
    ctx.font = "700 18px ui-monospace, Consolas, monospace";
    ctx.fillText(`0${index + 1}`, cardX + 17, cardY + 36);
    ctx.fillStyle = ink;
    ctx.font = "600 20px 'Microsoft YaHei', sans-serif";
    ctx.fillText(result.shortName, cardX + 61, cardY + 36);
  });

  ctx.fillStyle = coverAlpha(theme, 0.42);
  ctx.font = "400 19px 'Microsoft YaHei', sans-serif";
  ctx.fillText("仅供兴趣探索与娱乐 · 无标准答案", config.x, 1356);
  ctx.textAlign = "right";
  ctx.font = "700 18px ui-monospace, Consolas, monospace";
  ctx.fillText(`TYPE / ${String(test.results.length).padStart(2, "0")}`, width - config.x, 1356);
  ctx.textAlign = "left";
}

function getCoverContentConfig(layout) {
  if (layout === "postcard") return { x: 112, emojiY: 340, emojiSize: 104, topicY: 405, topicSize: 26, titleY: 500, titleWidth: 810, badgeWidth: 350, resultWidth: 407 };
  if (layout === "gallery") return { x: 84, emojiY: 305, emojiSize: 90, topicY: 365, topicSize: 23, titleY: 445, titleWidth: 880, badgeWidth: 350, resultWidth: 440 };
  if (layout === "notebook") return { x: 92, emojiY: 320, emojiSize: 96, topicY: 380, topicSize: 24, titleY: 455, titleWidth: 850, badgeWidth: 360, resultWidth: 424 };
  if (layout === "brutalist") return { x: 86, emojiY: 330, emojiSize: 100, topicY: 390, topicSize: 26, titleY: 465, titleWidth: 760, badgeWidth: 350, resultWidth: 420 };
  if (layout === "zine") return { x: 88, emojiY: 335, emojiSize: 102, topicY: 397, topicSize: 26, titleY: 475, titleWidth: 790, badgeWidth: 356, resultWidth: 414 };
  if (layout === "arcade") return { x: 86, emojiY: 328, emojiSize: 100, topicY: 390, topicSize: 25, titleY: 465, titleWidth: 840, badgeWidth: 365, resultWidth: 420 };
  return { x: 82, emojiY: 332, emojiSize: 112, topicY: 393, topicSize: 28, titleY: 475, titleWidth: 900, badgeWidth: 378, resultWidth: 438 };
}

function coverTitleSize(title, config) {
  if (config.titleWidth < 800) return title.length > 22 ? 72 : 82;
  return title.length > 24 ? 76 : title.length > 17 ? 84 : 92;
}

function coverTitleFamily(layout) {
  if (["zine", "arcade", "brutalist"].includes(layout)) {
    return "'Microsoft YaHei', 'PingFang SC', sans-serif";
  }
  if (layout === "gallery") return "'Songti SC', 'Noto Serif CJK SC', serif";
  return "'Microsoft YaHei', 'PingFang SC', sans-serif";
}

function drawFilmPerforations(ctx, theme, x, y, width, height) {
  ctx.save();
  ctx.fillStyle = theme.dark ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.5)";
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = theme.bg;
  for (let holeX = x + 14; holeX < x + width; holeX += 34) {
    roundedRect(ctx, holeX, y + 7, 17, height - 14, 3);
    ctx.fill();
  }
  ctx.restore();
}

function coverAlpha(theme, alpha) {
  return theme.dark ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const chars = [...text];
  const lines = [];
  let current = "";
  chars.forEach((char) => {
    const testLine = current + char;
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current.trim());
      current = char;
    } else {
      current = testLine;
    }
  });
  if (current) lines.push(current.trim());
  return lines;
}

function roundedRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas export failed"));
    }, "image/png");
  });
}

function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => toast(message))
      .catch(() => fallbackCopy(text, message));
  } else {
    fallbackCopy(text, message);
  }
}

function fallbackCopy(text, message) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    toast(message);
  } catch (error) {
    toast("复制失败，请手动选择文本");
  }
  textarea.remove();
}

function toast(message) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  el.toastRegion.appendChild(node);
  window.setTimeout(() => node.remove(), 2600);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadBlobAsync(blob, filename, delay = 0) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      downloadBlob(blob, filename);
      resolve();
    }, delay);
  });
}

function detectPack(topic) {
  const normalized = topic.toLowerCase();
  let best = null;
  let bestScore = 0;
  PACKS.forEach((pack) => {
    const score = pack.keywords.reduce((sum, keyword) => {
      return normalized.includes(keyword.toLowerCase()) ? sum + keyword.length : sum;
    }, 0);
    if (score > bestScore) {
      best = pack;
      bestScore = score;
    }
  });
  return best || PACKS[PACKS.length - 1];
}

function parseTopics(text) {
  return [...new Set(
    text.split(/\r?\n/)
      .map((line) => line.trim().replace(/^[#\-\d.\s]+/, ""))
      .filter(Boolean)
      .map((line) => line.slice(0, 24))
  )].slice(0, 30);
}

function normalizeSeed(seed) {
  return String(seed || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
}

function makeSeed() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const values = new Uint32Array(7);
  crypto.getRandomValues(values);
  return [...values].map((value) => alphabet[value % alphabet.length]).join("");
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  return function random() {
    let value = seed += 0x6D2B79F5;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

function testKey(test) {
  return `${test.seed}|${test.title}`;
}

function shuffle(array, random) {
  for (let index = array.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [array[index], array[target]] = [array[target], array[index]];
  }
  return array;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function cleanTag(value) {
  return String(value || "")
    .replace(/^#+/, "")
    .replace(/[^\p{L}\p{N}_-]/gu, "")
    .slice(0, 20);
}

function stripEndPunctuation(value) {
  return String(value || "").replace(/[。.!！?？\s]+$/, "");
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function safeFilename(value) {
  return String(value || "封面")
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 48);
}

function dateStamp() {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("");
}

function groupBy(items, key) {
  return items.reduce((groups, item) => {
    const value = item[key];
    if (!groups[value]) groups[value] = [];
    groups[value].push(item);
    return groups;
  }, {});
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function hexToRgba(hex, alpha) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((char) => char + char).join("") : value;
  const number = Number.parseInt(full, 16);
  return `rgba(${number >> 16},${(number >> 8) & 255},${number & 255},${alpha})`;
}
