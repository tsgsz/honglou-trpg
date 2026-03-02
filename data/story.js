const STORY = {
  "start": {
    id: "start",
    phase: "第一阶段：大观园起",
    title: "宁荣中兴",
    icon: "🏮",
    text: "贾家富贵已极，元妃省亲后，大观园落成。园内亭台楼阁，花木扶疏。你此时正立在沁芳桥头，望着这如画江山，心中所思为何？",
    choices: [
      { text: "致力于家族繁荣", next: "prosperity_path", effect: { power: 1 } },
      { text: "沉溺于诗书才情", next: "culture_path", effect: { talent: 1 } },
      { text: "担忧这繁华如梦", next: "premonition_path", effect: { wit: 1 } }
    ]
  },

  // BRANCH: PROSPERITY
  "prosperity_path": {
    id: "prosperity_path",
    phase: "第一阶段：大观园起",
    title: "理事管家",
    icon: "🧧",
    text: "为了维持这大观园的排场，各项开支巨大。作为家族中坚，你发现账目有些许偏差。你打算如何处理？",
    choices: [
      { 
        text: "严厉整顿，杀一儆百", 
        check: { stat: "power", dc: 12 }, 
        next: { success: "order_restored", failure: "resentment_born" } 
      },
      { 
        text: "怀柔处理，私下协商", 
        check: { stat: "social", dc: 10 }, 
        next: { success: "peaceful_garden", failure: "inefficiency" } 
      }
    ]
  },

  // BRANCH: CULTURE
  "culture_path": {
    id: "culture_path",
    phase: "第一阶段：大观园起",
    title: "海棠诗社",
    icon: "✒️",
    text: "大观园中成立了诗社，众人推举你作魁首。今日命题《咏白海棠》，你提笔挥毫，力求惊艳四座。",
    choices: [
      { 
        text: "追求意境深远", 
        check: { stat: "talent", dc: 14 }, 
        next: { success: "poetry_star", failure: "mediocre_result" } 
      },
      { 
        text: "以情动人", 
        check: { stat: "social", dc: 10 }, 
        next: { success: "social_star", failure: "ignored" } 
      }
    ]
  },

  // COMMON MID-GAME NODES (Transition to Phase 2/3)
  "order_restored": {
    id: "order_restored",
    phase: "第二阶段：诗社风云",
    title: "威名远播",
    icon: "⚖️",
    text: "你成功整肃了纲纪，大观园一时间井然有序。但背地里，关于你的闲言碎语也多了起来。",
    choices: [
      { text: "置之不理，继续前行", next: "search_crisis" },
      { text: "收买人心，安抚下人", check: { stat: "social", dc: 12 }, next: { success: "stable_power", failure: "backfire" } }
    ]
  },

  "poetry_star": {
    id: "poetry_star",
    phase: "第二阶段：诗社风云",
    title: "名声大噪",
    icon: "⭐",
    text: "你的诗篇在大观园传颂一时，连贾母都对你赞赏有加。然而，这种风头也引起了某些人的嫉恨。",
    choices: [
      { text: "继续钻研学问", next: "search_crisis", effect: { talent: 2 } },
      { text: "警惕四周的目光", check: { stat: "wit", dc: 12 }, next: { success: "alert_mind", failure: "trapped" } }
    ]
  },

  // PHASE 3: CRISIS
  "search_crisis": {
    id: "search_crisis",
    phase: "第三阶段：抄检大观园",
    title: "绣春囊事件",
    icon: "😱",
    text: "一个偶然被发现的绣春囊打破了园中的宁静。王夫人震怒，命令连夜抄检大观园。作为园中一员，你面对突击搜查的队伍，第一反应是？",
    choices: [
      { 
        text: "据理力争，维护园中尊严", 
        check: { stat: "power", dc: 15 }, 
        next: { success: "protection_success", failure: "implicated" } 
      },
      { 
        text: "顺应其势，明哲保身", 
        check: { stat: "wit", dc: 12 }, 
        next: { success: "safe_exit", failure: "mistrust" } 
      },
      {
        text: "趁机铲除异己",
        check: { stat: "power", dc: 18 },
        next: { success: "ruthless_win", failure: "exposed" }
      }
    ]
  },

  // PHASE 4: THE FALL
  "protection_success": {
    id: "protection_success",
    phase: "第四阶段：抄家之祸",
    title: "斜阳晚照",
    icon: "⛅",
    text: "你虽然暂时保护了园子，但整个贾府的运势已到尽头。锦衣卫查封了荣国府，家族陷入混乱。你手头还有一点余财和人脉，你决定？",
    choices: [
      { 
        text: "拼死保护家族核心成员", 
        check: { stat: "luck", dc: 15 }, 
        next: { success: "redemption_ending", failure: "desolate_ending" } 
      },
      { 
        text: "设法独自逃出生天", 
        check: { stat: "wit", dc: 14 }, 
        next: { success: "loner_ending", failure: "tragic_ending" } 
      }
    ]
  },

  "implicated": {
    id: "implicated",
    phase: "第四阶段：抄家之祸",
    title: "雪上加霜",
    icon: "❄️",
    text: "抄检中你被牵连，地位一落千丈。现在抄家官兵已至门前，你被官兵包围，生死存亡就在一瞬。",
    choices: [
      { 
        text: "殊死一搏，寻找外援", 
        check: { stat: "luck", dc: 18 }, 
        next: { success: "miracle_ending", failure: "execution_ending" } 
      },
      { 
        text: "束手就擒，祈求宽大", 
        check: { stat: "social", dc: 15 }, 
        next: { success: "prison_ending", failure: "tragic_ending" } 
      }
    ]
  },

  // ENDINGS (Final Phase)
  "redemption_ending": {
    id: "redemption_ending",
    phase: "第五阶段：结局",
    title: "涅槃重生",
    icon: "🕊️",
    text: "你以一人之力保全了家族的血脉。虽然家业不复，但人在情在，你在远方重新建立起了一个虽然清贫却温馨的家。这也许是红楼梦碎后唯一的慰藉。",
    choices: []
  },
  "desolate_ending": {
    id: "desolate_ending",
    phase: "第五阶段：结局",
    title: "落红成阵",
    icon: "🍂",
    text: "虽然你尽力了，但命数难违。你最后看着曾经繁华的大观园变为废墟，自己漂泊于江湖之上，最终在一场大雪中孤独地合上了眼。",
    choices: []
  },
  "loner_ending": {
    id: "loner_ending",
    phase: "第五阶段：结局",
    title: "槛外余生",
    icon: "📿",
    text: "你预见到了结局并及时脱身。你隐姓埋名，寄情于山水，或是出家为僧/尼。世界虽然与你无关，但你终于获得了真正的自由。",
    choices: []
  },
  "tragic_ending": {
    id: "tragic_ending",
    phase: "第五阶段：结局",
    title: "白茫茫大地一片",
    icon: "❄️",
    text: "一切都太晚了。在权力的碾压下，你和你的理想一同破碎。你没能活到最后，成为了红楼梦中无数冤魂的一员，正如那句：落得个白茫茫大地真干净。",
    choices: []
  },
  "miracle_ending": {
    id: "miracle_ending",
    phase: "第五阶段：结局",
    title: "绝处逢生",
    icon: "🌈",
    text: "奇迹真的发生了。你多年前埋下的善因（或许是周济过的人，或许是结交的贵人）在此刻救了你的命。虽然身陷囹圄，但最终得以特赦，余生平稳。",
    choices: []
  }
};

if (typeof module !== 'undefined') module.exports = STORY;
