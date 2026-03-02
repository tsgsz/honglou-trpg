const G = {
  state: {
    char: null,
    currentNode: "start",
    history: [],
    stats: {},
    isEnded: false
  },

  init: function() {
    this.renderCharGrid();
    console.log("Game Engine Initialized");
  },

  // SCREEN NAVIGATION
  showScreen: function(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + id).classList.add('active');
  },

  toCharSelect: function() {
    this.showScreen('char');
  },

  // CHARACTER SELECTION
  renderCharGrid: function() {
    const grid = document.getElementById('char-grid');
    grid.innerHTML = '';
    CHARACTERS.forEach(c => {
      const card = document.createElement('div');
      card.className = 'char-card p-3 rounded-lg bg-black/30 text-center';
      card.innerHTML = `
        <div class="text-3xl mb-1">${c.icon}</div>
        <div class="font-bold text-sm">${c.name}</div>
      `;
      card.onclick = () => this.selectChar(c);
      grid.appendChild(card);
    });
  },

  selectChar: function(char) {
    this.state.char = char;
    this.state.stats = { ...char.stats };
    
    document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');

    const detail = document.getElementById('char-detail');
    detail.classList.remove('hidden');
    document.getElementById('cd-icon').innerText = char.icon;
    document.getElementById('cd-name').innerText = char.name;
    document.getElementById('cd-desc').innerText = char.desc;
    
    const statsHtml = Object.entries(char.stats).map(([k, v]) => {
      const labels = { talent: "才情", wit: "机敏", social: "人缘", power: "权谋", luck: "气运" };
      return `<div class="tag">${labels[k]} ${v}</div>`;
    }).join('');
    document.getElementById('cd-stats').innerHTML = statsHtml;
    document.getElementById('cd-skill').innerText = char.skill;

    document.getElementById('btn-start-game').classList.remove('hidden');
  },

  // GAME CORE
  startGame: function() {
    this.state.currentNode = "start";
    this.state.history = [];
    this.state.isEnded = false;
    this.showScreen('game');
    this.renderNode();
  },

  renderNode: function() {
    const node = STORY[this.state.currentNode];
    if (!node) return;

    document.getElementById('game-phase').innerText = node.phase;
    document.getElementById('scene-icon').innerText = node.icon;
    document.getElementById('scene-title').innerText = node.title;
    document.getElementById('scene-text').innerText = node.text;
    
    // Update stats bar
    const labels = { talent: "才", wit: "敏", social: "缘", power: "谋", luck: "运" };
    document.getElementById('stat-bar').innerText = Object.entries(this.state.stats)
      .map(([k, v]) => `${labels[k]}${v}`).join(' | ');

    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    
    if (node.choices.length === 0) {
      // Ending reached
      document.getElementById('next-btn').classList.remove('hidden');
      document.getElementById('next-btn').innerText = "查看结局";
      this.state.isEnded = true;
    } else {
      document.getElementById('next-btn').classList.add('hidden');
      node.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn w-full p-4 text-left bg-black/20 rounded-lg hover:bg-black/40 block';
        
        let checkInfo = "";
        if (choice.check) {
          const statNames = { talent: "才情", wit: "机敏", social: "人缘", power: "权谋", luck: "气运" };
          checkInfo = ` <span class="text-xs opacity-40">[${statNames[choice.check.stat]} 判定]</span>`;
        }
        
        btn.innerHTML = `${choice.text}${checkInfo}`;
        btn.onclick = () => this.handleChoice(choice);
        container.appendChild(btn);
      });
    }

    document.getElementById('feedback').classList.add('hidden');
  },

  handleChoice: function(choice) {
    const feedback = document.getElementById('feedback');
    feedback.classList.remove('hidden');
    
    let isSuccess = true;
    let roll = 0;
    let total = 0;

    if (choice.check) {
      roll = Math.floor(Math.random() * 20) + 1;
      const statValue = this.state.stats[choice.check.stat] || 0;
      total = roll + statValue;
      isSuccess = total >= choice.check.dc;

      const statNames = { talent: "才情", wit: "机敏", social: "人缘", power: "权谋", luck: "气运" };
      feedback.innerHTML = `
        <div class="font-bold ${isSuccess ? 'text-green-400' : 'text-red-400'}">
          ${isSuccess ? '判定成功！' : '判定失败...'}
        </div>
        <div class="text-xs opacity-70">
          骰点 ${roll} + ${statNames[choice.check.stat]} ${statValue} = ${total} (目标 ${choice.check.dc})
        </div>
      `;
    } else {
      feedback.innerHTML = `<div class="text-green-400">做出选择：${choice.text}</div>`;
    }

    // Apply effects
    if (choice.effect) {
      for (let [s, v] of Object.entries(choice.effect)) {
        this.state.stats[s] = (this.state.stats[s] || 0) + v;
      }
    }

    // Save to history
    this.state.history.push({
      nodeTitle: STORY[this.state.currentNode].title,
      choiceText: choice.text,
      result: choice.check ? (isSuccess ? "成功" : "失败") : "决策"
    });

    // Determine next node
    let nextId = choice.next;
    if (typeof choice.next === 'object') {
      nextId = isSuccess ? choice.next.success : choice.next.failure;
    }
    
    this.state.currentNode = nextId;
    
    // Show Next button
    const nextBtn = document.getElementById('next-btn');
    nextBtn.classList.remove('hidden');
    nextBtn.innerText = "继续";
  },

  nextScene: function() {
    if (this.state.isEnded) {
      this.showEnding();
    } else {
      this.renderNode();
    }
  },

  showEnding: function() {
    this.showScreen('end');
    const node = STORY[this.state.currentNode];
    document.getElementById('end-icon').innerText = node.icon;
    document.getElementById('end-title').innerText = node.title;
    document.getElementById('end-text').innerText = node.text;

    const historyLog = document.getElementById('history-log');
    historyLog.innerHTML = this.state.history.map(h => `
      <div class="flex justify-between border-b border-white/5 pb-1">
        <span>${h.nodeTitle}：${h.choiceText}</span>
        <span class="opacity-40">${h.result}</span>
      </div>
    `).join('');

    const endStats = document.getElementById('end-stats');
    const labels = { talent: "才情", wit: "机敏", social: "人缘", power: "权谋", luck: "气运" };
    endStats.innerHTML = `最终属性：` + Object.entries(this.state.stats)
      .map(([k, v]) => `${labels[k]} ${v}`).join(' | ');
  },

  // PERSISTENCE
  saveGame: function() {
    localStorage.setItem('honglou_trpg_save', JSON.stringify(this.state));
    alert("进度已保存在识海中。");
  },

  loadGame: function() {
    const saved = localStorage.getItem('honglou_trpg_save');
    if (saved) {
      this.state = JSON.parse(saved);
      this.showScreen('game');
      this.renderNode();
    } else {
      alert("未找到前缘（无存档）。");
    }
  }
};

window.onload = () => G.init();
