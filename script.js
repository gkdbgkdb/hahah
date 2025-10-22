// script.js - 주사위 난수 생성 및 게임 로직
document.addEventListener('DOMContentLoaded', () => {
  const guessInput = document.getElementById('guess');
  const rollBtn = document.getElementById('rollBtn');
  const resetBtn = document.getElementById('resetBtn');
  const diceFace = document.getElementById('diceFace');
  const result = document.getElementById('result');
  const triesEl = document.getElementById('tries');
  const winsEl = document.getElementById('wins');
  const historyList = document.getElementById('historyList');

  let tries = 0;
  let wins = 0;

  function sanitizeGuess(v){
    const n = Number(v);
    if (!Number.isInteger(n)) return null;
    if (n < 1 || n > 6) return null;
    return n;
  }

  function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
  }

  function addHistory(entry){
    const li = document.createElement('li');
    li.textContent = entry;
    historyList.prepend(li);
    // limit history items
    while(historyList.children.length > 30) historyList.removeChild(historyList.lastChild);
  }

  rollBtn.addEventListener('click', () => {
    const guess = sanitizeGuess(guessInput.value);
    if (guess === null) {
      result.textContent = '1에서 6 사이의 정수를 입력하세요.';
      result.style.color = '';
      return;
    }

    rollBtn.disabled = true;
    rollBtn.textContent = '던지는 중...';

    // 짧은 애니메이션 느낌
    const animationRounds = 8;
    let round = 0;
    const anim = setInterval(() => {
      const fake = rollDice();
      diceFace.textContent = fake;
      round++;
      if (round >= animationRounds) {
        clearInterval(anim);
        const real = rollDice();
        diceFace.textContent = real;
        tries++;
        triesEl.textContent = tries;
        if (real === guess) {
          wins++;
          winsEl.textContent = wins;
          result.textContent = `정답! 🎉 맞혔습니다. (주사위: ${real})`;
          result.style.color = 'var(--success)';
          addHistory(`맞음! 예측 ${guess} → 실제 ${real}`);
        } else {
          result.textContent = `아쉽습니다. (예측 ${guess} → 실제 ${real})`;
          result.style.color = '';
          addHistory(`틀림. 예측 ${guess} → 실제 ${real}`);
        }
        rollBtn.disabled = false;
        rollBtn.textContent = '던지기';
      }
    }, 80);
  });

  resetBtn.addEventListener('click', () => {
    tries = 0; wins = 0;
    triesEl.textContent = tries;
    winsEl.textContent = wins;
    diceFace.textContent = '-';
    result.textContent = '초기화되었습니다.';
    historyList.innerHTML = '';
  });

  // Enter 키로도 동작
  guessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') rollBtn.click();
  });
});
