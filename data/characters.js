const CHARACTERS = [
  {
    id: "daiyu",
    name: "林黛玉",
    icon: "🌸",
    desc: "两弯似蹙非蹙罥烟眉。清高孤傲，才情冠绝大观园，但体弱多病，命途多舛。",
    stats: { talent: 10, wit: 8, social: 4, power: 3, luck: 2 },
    skill: "【葬花吟】每逢悲情剧情，才情额外+2，且可消耗1点气运强行改变一次判定结果。"
  },
  {
    id: "baochai",
    name: "薛宝钗",
    icon: "🦋",
    desc: "脸若银盆，眼如水杏。随分从时，行为豁达，处理大观园事务滴水不漏。",
    stats: { talent: 9, wit: 9, social: 10, power: 8, luck: 6 },
    skill: "【金锁记】处理家族纠纷时，机敏与人缘额外+1。面对权谋判定时，可降低1点难度。"
  },
  {
    id: "baoyu",
    name: "贾宝玉",
    icon: "📿",
    desc: "面若中秋之月，色如春晓之花。厌弃科举功名，极重情义，在大观园中备受宠爱。",
    stats: { talent: 8, wit: 7, social: 9, power: 4, luck: 8 },
    skill: "【通灵玉】拥有随机性加成。每次判定前有30%概率自动通过，不计属性。"
  },
  {
    id: "xifeng",
    name: "王熙凤",
    icon: "🧧",
    desc: "丹凤眼，柳叶眉。贾府管家，杀伐果断，精于算计。生得漂亮，做得狠辣。",
    stats: { talent: 4, wit: 10, social: 7, power: 10, luck: 5 },
    skill: "【弄权术】管理事务或进行金钱/权力交涉时，权谋额外+3。机敏判定总是优先判定。"
  },
  {
    id: "tanchun",
    name: "贾探春",
    icon: "🌹",
    desc: "俊眼修眉，顾盼神飞。富有改革精神，才干不逊于凤姐，但受出身所限。",
    stats: { talent: 9, wit: 8, social: 7, power: 9, luck: 4 },
    skill: "【敏探春】在涉及家族改革或突发危机时，才情与权谋额外+2。"
  },
  {
    id: "xiangyun",
    name: "史湘云",
    icon: "🍷",
    desc: "英气飒爽，豪放不羁。在大观园中醉卧芍药丛，生活虽然坎坷但心态极其乐观。",
    stats: { talent: 8, wit: 6, social: 10, power: 3, luck: 7 },
    skill: "【醉眠芍】在社交场合或诗社活动中，人缘与气运额外+2。总是能化解尴尬气氛。"
  },
  {
    id: "miaoyu",
    name: "妙玉",
    icon: "🍵",
    desc: "气质脱俗，冷傲孤高。身处空门却尘心未断，虽然生活在栊翠庵，但与园中人多有往来。",
    stats: { talent: 10, wit: 7, social: 2, power: 4, luck: 3 },
    skill: "【槛外人】在涉及禅理或艺术的剧情中，才情+5。进行人缘判定时，难度翻倍。"
  },
  {
    id: "liulaolao",
    name: "刘姥姥",
    icon: "🌽",
    desc: "满面皱纹，目光精明。贫农之身，但极具生活智慧与韧性，是大观园的意外来客。",
    stats: { talent: 2, wit: 9, social: 8, power: 3, luck: 10 },
    skill: "【乡土情】气运极高。在死局中总能绝处逢生，面临危机时机敏判定自动+3。"
  },
  {
    id: "yuanchun",
    name: "贾元春",
    icon: "👑",
    desc: "贤德妃。贾家富贵之源，身份尊崇，但也深知伴君如伴虎的无奈。",
    stats: { talent: 7, wit: 8, social: 6, power: 10, luck: 6 },
    skill: "【皇恩宠】拥有绝对的地位。在任何权谋判定中，只要消耗1点气运即可直接成功。"
  },
  {
    id: "jiamu",
    name: "贾母",
    icon: "👵",
    desc: "荣国府的最高权威。一生富贵，享尽天伦之乐，但也见证了家族的斜阳。",
    stats: { talent: 6, wit: 9, social: 9, power: 10, luck: 9 },
    skill: "【定海神针】在大观园任何场景中，保护身边的人不受到属性惩罚，且权谋判定自动补正。"
  }
];

if (typeof module !== 'undefined') module.exports = CHARACTERS;
