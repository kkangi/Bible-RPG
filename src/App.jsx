import { useState, useEffect } from "react";

function App() {
  const [xp, setXp] = useState(() => Number(localStorage.getItem("xp")) || 0);
  const [coin, setCoin] = useState(() => Number(localStorage.getItem("coin")) || 0);

const [knowledge, setKnowledge] = useState(() => Number(localStorage.getItem("knowledge")) || 0);
const [research, setResearch] = useState(() => Number(localStorage.getItem("research")) || 0);
const [memory, setMemory] = useState(() => Number(localStorage.getItem("memory")) || 0);
const [focus, setFocus] = useState(() => Number(localStorage.getItem("focus")) || 0);
const [speech, setSpeech] = useState(() => Number(localStorage.getItem("speech")) || 0);
const [preaching, setPreaching] = useState(() => Number(localStorage.getItem("preaching")) || 0);

const [serviceHours, setServiceHours] = useState(() => Number(localStorage.getItem("serviceHours")) || 0);

const [assignmentType, setAssignmentType] = useState("");

const [weeklyTalkDone, setWeeklyTalkDone] = useState(
  () => localStorage.getItem("weeklyTalkDone") === "true"
);

const [weeklyCommentDone, setWeeklyCommentDone] = useState(
  () => localStorage.getItem("weeklyCommentDone") === "true"
);

const [weeklyAssignmentDone, setWeeklyAssignmentDone] = useState(
  () => localStorage.getItem("weeklyAssignmentDone") === "true"
);

const [isAuxiliaryPioneer, setIsAuxiliaryPioneer] = useState(
  () => localStorage.getItem("isAuxiliaryPioneer") === "true"
);

const [isRegularPioneer, setIsRegularPioneer] = useState(
  () => localStorage.getItem("isRegularPioneer") === "true"
);

const [monthlyHours, setMonthlyHours] = useState(
  () => Number(localStorage.getItem("monthlyHours")) || 0
);

const [monthlyCompleted, setMonthlyCompleted] = useState(
  () => localStorage.getItem("monthlyCompleted") === "true"
);
const [rewardText, setRewardText] = useState("");
const [levelUpText, setLevelUpText] = useState("");
const [border, setBorder] = useState(
  () => localStorage.getItem("border") || "none"
);
const [achievements, setAchievements] = useState(() =>
  JSON.parse(localStorage.getItem("achievements")) || []
);
const [currentWeek, setCurrentWeek] = useState(
  () => Number(localStorage.getItem("currentWeek")) || 0
);

const [currentMonth, setCurrentMonth] = useState(
  () => Number(localStorage.getItem("currentMonth")) || 0
);
  useEffect(() => {
    localStorage.setItem("xp", xp);
  }, [xp]);

  useEffect(() => {
    localStorage.setItem("coin", coin);
  }, [coin]);

  useEffect(() => {
  localStorage.setItem("knowledge", knowledge);
}, [knowledge]);

useEffect(() => {
  localStorage.setItem("research", research);
}, [research]);

useEffect(() => {
  localStorage.setItem("memory", memory);
}, [memory]);

useEffect(() => {
  localStorage.setItem("focus", focus);
}, [focus]);

useEffect(() => {
  localStorage.setItem("speech", speech);
}, [speech]);

useEffect(() => {
  localStorage.setItem("preaching", preaching);
}, [preaching]);

useEffect(() => {
  localStorage.setItem("serviceHours", serviceHours);
}, [serviceHours]);

useEffect(() => {
  localStorage.setItem("weeklyTalkDone", weeklyTalkDone);
}, [weeklyTalkDone]);

useEffect(() => {
  localStorage.setItem("weeklyCommentDone", weeklyCommentDone);
}, [weeklyCommentDone]);

useEffect(() => {
  localStorage.setItem("weeklyAssignmentDone", weeklyAssignmentDone);
}, [weeklyAssignmentDone]);

useEffect(() => {
  localStorage.setItem("isAuxiliaryPioneer", isAuxiliaryPioneer);
}, [isAuxiliaryPioneer]);

useEffect(() => {
  localStorage.setItem("isRegularPioneer", isRegularPioneer);
}, [isRegularPioneer]);

useEffect(() => {
  localStorage.setItem("monthlyHours", monthlyHours);
}, [monthlyHours]);

useEffect(() => {
  localStorage.setItem("monthlyCompleted", monthlyCompleted);
}, [monthlyCompleted]);
useEffect(() => {
  if (currentWeek !== weekNumber) {
    setWeeklyTalkDone(false);
    setWeeklyCommentDone(false);
    setWeeklyAssignmentDone(false);

    setCurrentWeek(weekNumber);

    localStorage.setItem("currentWeek", weekNumber);
  }
}, []);

useEffect(() => {
  if (currentMonth !== monthNumber) {
    setMonthlyHours(0);
    setMonthlyCompleted(false);

    setCurrentMonth(monthNumber);

    localStorage.setItem("currentMonth", monthNumber);
  }
}, []);
useEffect(() => {
  localStorage.setItem(
    "achievements",
    JSON.stringify(achievements)
  );
}, [achievements]);
  const level = Math.floor(xp / 100) + 1;
  useEffect(() => {
  if (serviceHours >= 10)
    unlockAchievement("📣 첫 10시간 봉사");

  if (serviceHours >= 50)
    unlockAchievement("🔥 50시간 봉사");

  if (level >= 10)
    unlockAchievement("📖 레벨 10 달성");

  if (level >= 50)
    unlockAchievement("✨ 레벨 50 달성");

  if (level >= 100)
    unlockAchievement("👑 레벨 100 달성");
}, [serviceHours, level]);
  const previousLevel = Math.floor((xp - 1) / 100) + 1;
  const currentLevelXp = xp % 100;
const xpPercent = currentLevelXp;
const month = new Date().getMonth() + 1;
const now = new Date();

const weekNumber = Math.floor(
  (now.getDate() - 1) / 7
) + 1;

const monthNumber = now.getMonth() + 1;

  let title = "🌱 새싹 탐구자";
let rankIcon = "🌱";
let titleColor = "white";

if (level >= 50) titleColor = "#66ff66";
if (level >= 75) titleColor = "#00ffff";
if (level >= 100) titleColor = "gold";
if (level >= 150) titleColor = "orange";
if (level >= 200) titleColor = "#ff4dff";

if (level >= 10) rankIcon = "📖";
if (level >= 20) rankIcon = "⚔️";
if (level >= 50) rankIcon = "✨";
if (level >= 75) rankIcon = "💎";
if (level >= 100) rankIcon = "👑";
if (level >= 150) rankIcon = "🔥";
if (level >= 200) rankIcon = "🌟";
  if (level >= 5) title = "🔎 진리의 탐구자";
  if (level >= 10) title = "📖 성경 연구생";
  if (level >= 15) title = "🛡️ 말씀의 수호자";
  if (level >= 20) title = "📣 왕국의 전도인";
  if (level >= 30) title = "⚔️ 충성된 봉사자";
  if (level >= 50) title = "✨ 보조 파이오니아";
  if (level >= 75) title = "💎 정규 파이오니아";
  if (level >= 100) title = "👑 영적 장로";
  if (level >= 150) title = "🔥 진리의 수호자";
  if (level >= 200) title = "🌟 영원한 생명";

function unlockAchievement(name) {
  if (!achievements.includes(name)) {
    setAchievements([...achievements, name]);

    alert("🏆 업적 달성!\n" + name);
  }
}

  function completeBibleReading() {
    setXp(xp + 5);
    setCoin(coin + 5);
    setRewardText("📖 성경 1장 읽기 완료! +5 XP +5 코인");

setTimeout(() => {
  setRewardText("");
}, 2500);
    setKnowledge(knowledge + 1);
    setFocus(focus + 1);
  }

  function completeResearch() {
    setXp(xp + 25);
    setCoin(coin + 12);
    setRewardText("🔍 개인 연구 완료! +25 XP +12 코인");

setTimeout(() => {
  setRewardText("");
}, 2500);
    setResearch(research + 2);
    setMemory(memory + 1);
  }

  function completeWatchtower() {
    setXp(xp + 30);
    setCoin(coin + 15);
    setRewardText("📚 파수대 준비 완료! +30 XP +15 코인");

setTimeout(() => {
  setRewardText("");
}, 2500);
    setKnowledge(knowledge + 1);
    setMemory(memory + 2);
  }

  function completeMeetingPrep() {
    setXp(xp + 30);
    setCoin(coin + 15);
    setRewardText("🏛️ 집회 준비 완료! +30 XP +15 코인");

setTimeout(() => {
  setRewardText("");
}, 2500);
    setSpeech(speech + 1);
    setFocus(focus + 1);
  }

  function completeBookStudy() {
    setXp(xp + 25);
    setCoin(coin + 12);
    setRewardText("📘 행누책 연구 완료! +25 XP +12 코인");

setTimeout(() => {
  setRewardText("");
}, 2500);
    setResearch(research + 1);
    setKnowledge(knowledge + 1);
  }
function buyGreenBorder() {
  if (coin < 500) {
    alert("코인이 부족합니다.");
    return;
  }

  setCoin(coin - 500);
  setBorder("green");

  alert("🌱 초록 테두리 구매!");
}

function buyGoldBorder() {
  if (coin < 2000) {
    alert("코인이 부족합니다.");
    return;
  }

  setCoin(coin - 2000);
  setBorder("gold");

  alert("👑 황금 테두리 구매!");
}
  function addServiceHours() {
    const hours = Number(prompt("봉사시간 입력 (최대 12시간)"));

    if (isNaN(hours) || hours <= 0) return;

    const finalHours = Math.min(hours, 12);

    setServiceHours(serviceHours + finalHours);
    setMonthlyHours(monthlyHours + finalHours);
    setXp(xp + finalHours * 50);
    setCoin(coin + finalHours * 30);
    setPreaching(preaching + finalHours * 2);
  }

  function completeAssignment() {
    if (assignmentType === "") return;

    if (assignmentType === "성경 낭독") {
      setXp(xp + 40);
      setCoin(coin + 25);
      setSpeech(speech + 1);
    }

    if (assignmentType === "마이크 서빙") {
      setXp(xp + 30);
      setCoin(coin + 20);
      setFocus(focus + 1);
    }

    if (assignmentType === "교재 낭독") {
      setXp(xp + 70);
      setCoin(coin + 40);
      setSpeech(speech + 2);
    }

    if (assignmentType === "연설") {
      setXp(xp + 100);
      setCoin(coin + 60);
      setSpeech(speech + 3);
      setKnowledge(knowledge + 1);
    }

    if (assignmentType === "시연") {
      setXp(xp + 80);
      setCoin(coin + 50);
      setSpeech(speech + 2);
      setPreaching(preaching + 1);
    }

    alert(`${assignmentType} 완료!`);
  }

  function becomeAuxiliaryPioneer() {
    if (level < 50) {
      alert("레벨 50 이상 필요");
      return;
    }

    setIsAuxiliaryPioneer(true);
    alert("✨ 보조 파이오니아 등록 완료!");
  }

  function becomeRegularPioneer() {
    if (!isAuxiliaryPioneer) {
      alert("먼저 보조 파이오니아가 되어야 합니다.");
      return;
    }

    if (level < 75) {
      alert("레벨 75 이상 필요");
      return;
    }

    setIsRegularPioneer(true);
    alert("💎 정규 파이오니아 등록 완료!");
  }
  function claimMonthlyReward() {
  if (monthlyCompleted) {
    alert("이번 달 보상을 이미 받았습니다.");
    return;
  }

  if (isRegularPioneer) {
    if (monthlyHours < 50) {
      alert("50시간을 채워야 합니다.");
      return;
    }

    setXp(xp + 5000);
    setCoin(coin + 4000);
    setPreaching(preaching + 40);

    setMonthlyHours(monthlyHours - 50);
    setMonthlyCompleted(true);

    alert("💎 정규 파이오니아 월간 보상 지급!");
    return;
  }

  if (isAuxiliaryPioneer) {
    if (monthlyHours < 30) {
      alert("30시간을 채워야 합니다.");
      return;
    }

    setXp(xp + 3000);
    setCoin(coin + 2000);
    setPreaching(preaching + 20);

    setMonthlyHours(monthlyHours - 30);
    setMonthlyCompleted(true);

    alert("✨ 보조 파이오니아 월간 보상 지급!");
  }
}
function completeWeeklyTalk() {
  if (weeklyTalkDone) {
    alert("이미 이번 주 보상 수령 완료");
    return;
  }

  setXp(xp + 150);
  setCoin(coin + 100);
  setSpeech(speech + 2);

  setWeeklyTalkDone(true);

  alert("🎤 집회 발표 완료!");
}

function completeWeeklyComment() {
  if (weeklyCommentDone) {
    alert("이미 이번 주 보상 수령 완료");
    return;
  }

  setXp(xp + 120);
  setCoin(coin + 80);
  setKnowledge(knowledge + 1);

  setWeeklyCommentDone(true);

  alert("📚 파수대 댓글 완료!");
}

function completeWeeklyAssignment() {
  if (weeklyAssignmentDone) {
    alert("이미 이번 주 보상 수령 완료");
    return;
  }

  setXp(xp + 200);
  setCoin(coin + 150);
  setSpeech(speech + 2);

  setWeeklyAssignmentDone(true);

  alert("🏆 회중임명 주간 보상 완료!");
}
const buttonStyle = {
  width: "100%",
  padding: "20px",
  fontSize: "30px",
  fontWeight: "bold",
  borderRadius: "15px",
  border: "2px solid gold",
  background: "#222",
  color: "white",
  cursor: "pointer",
  marginBottom: "12px"
};

  return (  
  <div
  style={{
    padding: "20px",
    border: border === "none" ? "" : `5px solid ${border}`,
    fontFamily: "Arial",
    background: "#111",
    color: titleColor,
    minHeight: "100vh"
  }}
>
      <h1
  style={{
    color: "gold",
    textAlign: "center"
  }}
>
  📖 성경 성장 RPG
</h1>

      <h2
  style={{
    color: titleColor,
    textAlign: "center",
    fontSize: "32px",
    textShadow: "2px 2px 6px black",
    marginBottom: "10px"
  }}
>
  ⭐ 레벨 {level}
</h2>
      <div
  style={{
    width: "100%",
    height: "25px",
    background: "#3d3d3d",
    borderRadius: "20px",
    overflow: "hidden",
    marginBottom: "10px"
  }}
>
  <div
    style={{
      width: `${xpPercent}%`,
      height: "100%",
      background: "gold",
      transition: "0.5s"
    }}
  />
</div>

<p>
  레벨 진행도 : {currentLevelXp}/100 XP
</p>

      <div
  style={{
    background: "#222",
    padding: "20px",
    borderRadius: "20px",
    border: "3px solid gold",
    marginBottom: "15px",
    textAlign: "center",
    boxShadow: "0 0 15px gold"
  }}
>
  <h2
    style={{
      color: "gold",
      fontSize: "30px",
      margin: 0,
      textShadow: "3px 3px 8px black"
    }}
  >
    {rankIcon}
  </h2>

  <h2
    style={{
      color: "white",
      marginTop: "10px",
      textShadow: "2px 2px 6px black",
      fontSize: "24px"
    }}
  >
    {title}
  </h2>
</div>

      <p>
        직분 :
        {isRegularPioneer
          ? " 💎 정규 파이오니아"
          : isAuxiliaryPioneer
          ? " ✨ 보조 파이오니아"
          : " 📖 일반 전도인"}
      </p>

      <hr />

      <p
  style={{
    fontSize: "20px",
    fontWeight: "bold"
  }}
>
  ⭐ XP : {xp}
</p>
      <p
  style={{
    color: "gold",
    fontSize: "22px",
    fontWeight: "bold"
  }}
>
  🪙 코인 : {coin}
</p>

      <hr />

      <div
  style={{
    background: "#1a1a1a",
    padding: "15px",
    borderRadius: "15px",
    border: "1px solid #444"
  }}
>
<h3>⚡ 능력치</h3>

      <p>📖 성경지식 : {knowledge}</p>
      <p>🔍 연구력 : {research}</p>
      <p>🧠 기억력 : {memory}</p>
      <p>🎯 집중력 : {focus}</p>
      <p>🗣️ 표현력 : {speech}</p>
      <p>📣 전파력 : {preaching}</p>

      <p>⏰ 누적 봉사시간 : {serviceHours}시간</p>
</div>
      <hr />

      <h3>일일 퀘스트</h3>

      <button
  onClick={completeBibleReading}
  style={{
    padding: "10px 15px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold"
  }}
button onClick={completeBibleReading} style={buttonStyle}>
  📖 성경 1장 읽기
</button>

<button onClick={completeResearch} style={buttonStyle}>
  🔍 개인 연구
</button>

<button onClick={completeWatchtower} style={buttonStyle}>
  📚 파수대 준비
</button>

<button onClick={completeMeetingPrep} style={buttonStyle}>
  🏛️ 집회 준비
</button>

<button onClick={completeBookStudy} style={buttonStyle}>
  📘 행누책 연구
</button>

<button onClick={addServiceHours} style={buttonStyle}>
  📣 봉사시간 입력
</button>

      <hr />
<hr />

<h3>⭐ 주간 퀘스트</h3>

<button onClick={completeWeeklyTalk} style={buttonStyle}>
  🎤 집회 발표
</button>

{weeklyTalkDone && <span> ✅ 완료</span>}

<br /><br />

<button onClick={completeWeeklyComment} style={buttonStyle}>
  📚 파수대 발표
</button>

{weeklyCommentDone && <span> ✅ 완료</span>}

<br /><br />

<button onClick={completeWeeklyAssignment} style={buttonStyle}>
  🏆 회중임명 완료
</button>

{weeklyAssignmentDone && <span> ✅ 완료</span>} 
      <h3>🏆 파이오니아 승급</h3>

      <button onClick={becomeAuxiliaryPioneer} style={buttonStyle}>
  ✨ 보조 파이오니아 등록
</button>

      <br /><br />

      <button onClick={becomeRegularPioneer} style={buttonStyle}>
  💎 정규 파이오니아 등록
</button>

      <hr />
<hr />

{isAuxiliaryPioneer && !isRegularPioneer && (
  <div>
    <h3>✨ {month}월 보조 파이오니아 미션</h3>

    <p>
      진행도 : {monthlyHours} / 30시간
    </p>

    <progress value={monthlyHours} max="30"></progress>

    <br /><br />

    <button onClick={claimMonthlyReward} style={buttonStyle}>
  🎁 월간 보상 받기
</button>

    {monthlyCompleted && <p>✅ 이번 달 완료</p>}
  </div>
)}

{isRegularPioneer && (
  <div>
    <h3>💎 {month}월 정규 파이오니아 미션</h3>

    <p>
      진행도 : {monthlyHours} / 50시간
    </p>

    <progress value={monthlyHours} max="50"></progress>

    <br /><br />

    <button onClick={claimMonthlyReward}>
      🎁 월간 보상 받기
    </button>

    {monthlyCompleted && <p>✅ 이번 달 완료</p>}
  </div>
)}
      <hr />

<h3>🏆 업적</h3>

{achievements.length === 0 ? (
  <p>아직 업적이 없습니다.</p>
) : (
  achievements.map((a, i) => (
    <p key={i}>{a}</p>
  ))
)}

<hr />
<hr />

<h3>💰 상점</h3>

<button onClick={buyGreenBorder} style={buttonStyle}>
  🌱 초록 테두리 (500코인)
</button>

<br /><br />

<button onClick={buyGoldBorder} style={buttonStyle}>
  👑 황금 테두리 (2000코인)
</button>
<hr />
      <h3>🎤 회중임명</h3>

      <select
        value={assignmentType}
        onChange={(e) => setAssignmentType(e.target.value)}
      >
        <option value="">선택</option>
        <option value="성경 낭독">성경 낭독</option>
        <option value="교재 낭독">교재 낭독</option>
        <option value="연설">연설</option>
        <option value="마이크 서빙">마이크 서빙</option>
        <option value="시연">시연</option>
      </select>

      <br /><br />

      <button onClick={completeAssignment} style={buttonStyle}>
  ✅ 임명 완료
</button>

      {rewardText && (
  <div
    style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      background: "gold",
      color: "black",
      padding: "15px",
      borderRadius: "12px",
      fontWeight: "bold",
      zIndex: 9999
    }}
  >
    {rewardText}
  </div>
)}
    </div>
  );
}

export default App;