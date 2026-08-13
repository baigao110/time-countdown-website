// ======================= 配置与常量 =======================
const CONFIG = {
    countdownTarget: new Date(2026, 9, 31, 0, 0, 0),
    gta6CountdownTarget: new Date(2026, 10, 19, 0, 0, 0),
    gta6T3CountdownTarget: new Date(2026, 7, 28, 9, 0, 0),
    huaduReferenceStart: new Date(2025, 3, 20, 0, 0, 0),
    pageLoadTime: new Date()
};

// ======================= 状态变量 =======================
let countdownMode = 8;
let fixedCountdownMode = 8;
let gta6CountdownMode = 8;
let fixedGta6CountdownMode = 8;
let gta6T3CountdownMode = 8;
let fixedGta6T3CountdownMode = 8;

// ======================= 主题切换功能 =======================
const themeBtn = document.getElementById('theme-btn');
const themeDropdown = document.getElementById('theme-dropdown');
const themeOptions = document.querySelectorAll('.theme-option');
const body = document.body;

function initTheme() {
    themeBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        themeDropdown.classList.toggle('show');
    });

    document.addEventListener('click', function(event) {
        if (!themeBtn.contains(event.target) && !themeDropdown.contains(event.target)) {
            themeDropdown.classList.remove('show');
        }
    });

    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            body.classList.remove('light-theme', 'dark-theme');
            if (theme === 'light') {
                body.classList.add('light-theme');
                themeBtn.innerHTML = '<span class="theme-icon">☀️</span><span class="theme-text">浅色模式</span>';
            } else {
                body.classList.add('dark-theme');
                themeBtn.innerHTML = '<span class="theme-icon">🌙</span><span class="theme-text">深色模式</span>';
            }
            localStorage.setItem('theme', theme);
            themeDropdown.classList.remove('show');
            showToast(`已切换到${theme === 'light' ? '浅色' : '深色'}模式`);
        });
    });
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        themeBtn.innerHTML = '<span class="theme-icon">☀️</span><span class="theme-text">浅色模式</span>';
    } else {
        body.classList.add('dark-theme');
        themeBtn.innerHTML = '<span class="theme-icon">🌙</span><span class="theme-text">深色模式</span>';
    }
}

// ======================= 浏览器标题逐字显示效果 =======================
const titleMessages = [
    "华都云境悦府收房倒计时 ⏳",
    "GTA6游戏发售倒计时 🎮",
    "时间显示与倒计时工具 ⏰",
    "珍惜每一分每一秒 ⌛",
    "欢迎访问本网页",
    "等你探索...",
    "本网页大部分内容由AI生成！",
    "持续更新...",
    "如有需求和问题",
    "请联系",
    "手机号码：暂时保密",
    "QQ：344497165",
    "微信：woshibdj"
];

let currentTitleIndex = 0;
let currentCharIndex = 0;
let isRunning = true;

function updateTitle() {
    if (!isRunning) return;
    const message = titleMessages[currentTitleIndex];
    if (currentCharIndex < message.length) {
        currentCharIndex++;
        document.title = message.substring(0, currentCharIndex);
        setTimeout(updateTitle, 150);
    } else {
        setTimeout(function() {
            if (!isRunning) return;
            deleteChar();
        }, 1500);
    }
}

function deleteChar() {
    if (!isRunning) return;
    const message = titleMessages[currentTitleIndex];
    if (currentCharIndex > 0) {
        currentCharIndex--;
        document.title = message.substring(0, currentCharIndex);
        setTimeout(deleteChar, 150);
    } else {
        currentTitleIndex = (currentTitleIndex + 1) % titleMessages.length;
        currentCharIndex = 0;
        updateTitle();
    }
}

// ======================= Toast提示功能 =======================
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ======================= 时间显示功能 =======================
function getChineseWeekday(date) {
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return weekdays[date.getDay()];
}

function getHuangdiYear() {
    const huangdiStartYear = -2697;
    const currentYear = new Date().getFullYear();
    return currentYear - huangdiStartYear;
}

function updateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const weekday = getChineseWeekday(now);
    const huangdiYear = getHuangdiYear();

    let timeString = '';
    if (window.innerWidth <= 768) {
        timeString = `(黄帝${huangdiYear}年)${year}年${month}月${day}日${weekday}${hours}:${minutes}:${seconds}`;
    } else {
        timeString = `(黄帝纪年${huangdiYear}年)${year}年${month}月${day}日 ${weekday} ${hours}:${minutes}:${seconds}`;
    }

    const topTimeElement = document.getElementById('time-display');
    if (topTimeElement) {
        topTimeElement.textContent = timeString;
    }
}

// ======================= 倒计时核心功能 =======================
function calcCountdownPercentage(diffMs, referenceStart, targetDate) {
    try {
        const totalMs = targetDate.getTime() - referenceStart.getTime();
        if (!isFinite(totalMs) || totalMs <= 0) return null;
        if (diffMs <= 0) return 0;
        const pct = (diffMs / totalMs) * 100;
        if (!isFinite(pct)) return null;
        return Math.max(0, Math.min(100, pct));
    } catch (e) {
        return null;
    }
}

function formatCountdownPercentage(pct, prefix) {
    if (pct === null || pct === undefined) return '';
    return ` | ${prefix}进度 ${pct.toFixed(6)} %`;
}

function calcYearMonthDayDiff(startDate, endDate) {
    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();
    let hours = endDate.getHours() - startDate.getHours();
    let minutes = endDate.getMinutes() - startDate.getMinutes();
    let seconds = endDate.getSeconds() - startDate.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        months--;
        const prevMonthLastDay = new Date(endDate.getFullYear(), endDate.getMonth(), 0).getDate();
        days += prevMonthLastDay;
    }
    if (days < 0) {
        months--;
        if (months < 0) { years--; months += 12; }
        const prevPrevMonthLastDay = new Date(endDate.getFullYear(), endDate.getMonth() - 1, 0).getDate();
        days += prevPrevMonthLastDay;
    }
    if (months < 0) { years--; months += 12; }
    return { years, months, days, hours, minutes, seconds };
}

function formatFixedCountdown(diff, mode, pastText, targetDate, startTime) {
    if (diff === 0) return "目标时间已到！";
    const isPast = diff < 0;
    const absDiff = Math.abs(diff);
    const totalSeconds = Math.floor(absDiff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalWeeks = Math.floor(totalDays / 7);
    const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);

    const baseStart = startTime || CONFIG.pageLoadTime;
    const startDate = isPast ? targetDate : baseStart;
    const endDate = isPast ? baseStart : targetDate;
    const ymd = calcYearMonthDayDiff(startDate, endDate);

    let displayText = "";
    switch(mode) {
        case 0:
            let f0_parts = [];
            if (days > 0) f0_parts.push(`${days}天`);
            if (hours > 0) f0_parts.push(`${hours}时`);
            if (minutes > 0) f0_parts.push(`${minutes}分`);
            f0_parts.push(`${seconds}秒`);
            displayText = !isPast ? `还有 ${f0_parts.join(' ')}` : `${pastText} ${f0_parts.join(' ')}`;
            break;
        case 1:
            let f1_parts = [];
            if (ymd.years > 0) f1_parts.push(`${ymd.years}年`);
            if (ymd.months > 0) f1_parts.push(`${ymd.months}月`);
            if (ymd.days > 0) f1_parts.push(`${ymd.days}天`);
            if (ymd.hours > 0) f1_parts.push(`${ymd.hours}时`);
            if (ymd.minutes > 0) f1_parts.push(`${ymd.minutes}分`);
            f1_parts.push(`${ymd.seconds}秒`);
            displayText = !isPast ? `还有 ${f1_parts.join(' ')}` : `${pastText} ${f1_parts.join(' ')}`;
            break;
        case 2:
            let f2_parts = [];
            if (totalHours > 0) f2_parts.push(`${totalHours}时`);
            if (minutes > 0) f2_parts.push(`${minutes}分`);
            f2_parts.push(`${seconds}秒`);
            displayText = !isPast ? `还有 ${f2_parts.join(' ')}` : `${pastText} ${f2_parts.join(' ')}`;
            break;
        case 3:
            let f3_parts = [];
            if (totalWeeks > 0) f3_parts.push(`${totalWeeks}周`);
            if (days % 7 > 0) f3_parts.push(`${days % 7}天`);
            if (f3_parts.length === 0) f3_parts.push("0周");
            displayText = !isPast ? `还有 ${f3_parts.join(' ')}` : `${pastText} ${f3_parts.join(' ')}`;
            break;
        case 4:
            displayText = !isPast ? `还有 ${totalSeconds}秒` : `${pastText} ${totalSeconds}秒`;
            break;
        case 5:
            displayText = !isPast ? `还有 ${totalMinutes}分钟` : `${pastText} ${totalMinutes}分钟`;
            break;
        case 6:
            displayText = !isPast ? `还有 ${totalHours}小时` : `${pastText} ${totalHours}小时`;
            break;
        case 7:
            displayText = !isPast ? `还有 ${totalDays}天` : `${pastText} ${totalDays}天`;
            break;
        case 8:
            let f8_parts = [];
            if (ymd.years > 0) f8_parts.push(`${ymd.years}年`);
            if (ymd.months > 0) f8_parts.push(`${ymd.months}月`);
            if (ymd.days > 0) f8_parts.push(`${ymd.days}天`);
            if (ymd.hours > 0) f8_parts.push(`${ymd.hours}时`);
            if (ymd.minutes > 0) f8_parts.push(`${ymd.minutes}分`);
            f8_parts.push(`${ymd.seconds}秒`);
            displayText = !isPast ? `还有 ${f8_parts.join(' ')}` : `${pastText} ${f8_parts.join(' ')}`;
            break;
    }
    return displayText;
}

function formatDateTime(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function updateFixedCountdownDisplay(diff, timeElementId, noteElementId, mode, pastText, startTime, targetDate, referenceStart, pctPrefix) {
    const timeElement = document.getElementById(timeElementId);
    const noteElement = document.getElementById(noteElementId);
    if (!timeElement || !noteElement) return;

    const formattedTime = formatFixedCountdown(diff, mode, pastText, targetDate, startTime);
    const formattedStartTime = formatDateTime(startTime);

    let pctText = '';
    if (referenceStart && pctPrefix) {
        const pct = calcCountdownPercentage(diff, referenceStart, targetDate);
        pctText = formatCountdownPercentage(pct, pctPrefix);
    }

    timeElement.textContent = formattedTime + pctText;
    noteElement.textContent = `从 ${formattedStartTime} 到目标时间的固定倒计时${pctText}`;

    if (diff < 0) {
        timeElement.classList.add('expired');
    } else {
        timeElement.classList.remove('expired');
    }
}

function formatRealTimeCountdown(diff, mode, pastText, targetDate, startTime) {
    try {
        const isPast = diff < 0;
        const absDiff = Math.abs(diff);
        const totalSeconds = Math.floor(absDiff / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        const totalWeeks = Math.floor(totalDays / 7);
        const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);

        const now = new Date();
        const baseStart = startTime || now;
        const startDate = isPast ? targetDate : baseStart;
        const endDate = isPast ? baseStart : targetDate;
        const ymd = calcYearMonthDayDiff(startDate, endDate);

        let displayText = "";
        switch(mode) {
            case 0:
                let r0_parts = [];
                if (days > 0) r0_parts.push(`${days}天`);
                if (hours > 0) r0_parts.push(`${hours}时`);
                if (minutes > 0) r0_parts.push(`${minutes}分`);
                r0_parts.push(`${seconds}秒`);
                displayText = diff >= 0 ? `还有 ${r0_parts.join(' ')}` : `${pastText} ${r0_parts.join(' ')}`;
                break;
            case 1:
                let r1_parts = [];
                if (ymd.years > 0) r1_parts.push(`${ymd.years}年`);
                if (ymd.months > 0) r1_parts.push(`${ymd.months}月`);
                if (ymd.days > 0) r1_parts.push(`${ymd.days}天`);
                if (ymd.hours > 0) r1_parts.push(`${ymd.hours}时`);
                if (ymd.minutes > 0) r1_parts.push(`${ymd.minutes}分`);
                r1_parts.push(`${ymd.seconds}秒`);
                displayText = diff >= 0 ? `还有 ${r1_parts.join(' ')}` : `${pastText} ${r1_parts.join(' ')}`;
                break;
            case 2:
                let r2_parts = [];
                if (totalHours > 0) r2_parts.push(`${totalHours}时`);
                if (minutes > 0) r2_parts.push(`${minutes}分`);
                r2_parts.push(`${seconds}秒`);
                displayText = diff >= 0 ? `还有 ${r2_parts.join(' ')}` : `${pastText} ${r2_parts.join(' ')}`;
                break;
            case 3:
                let r3_parts = [];
                if (totalWeeks > 0) r3_parts.push(`${totalWeeks}周`);
                if (days % 7 > 0) r3_parts.push(`${days % 7}天`);
                if (r3_parts.length === 0) r3_parts.push("0周");
                displayText = diff >= 0 ? `还有 ${r3_parts.join(' ')}` : `${pastText} ${r3_parts.join(' ')}`;
                break;
            case 4:
                displayText = diff >= 0 ? `还有 ${totalSeconds}秒` : `${pastText} ${totalSeconds}秒`;
                break;
            case 5:
                displayText = diff >= 0 ? `还有 ${totalMinutes}分钟` : `${pastText} ${totalMinutes}分钟`;
                break;
            case 6:
                displayText = diff >= 0 ? `还有 ${totalHours}小时` : `${pastText} ${totalHours}小时`;
                break;
            case 7:
                displayText = diff >= 0 ? `还有 ${totalDays}天` : `${pastText} ${totalDays}天`;
                break;
            case 8:
                let r8_parts = [];
                if (ymd.years > 0) r8_parts.push(`${ymd.years}年`);
                if (ymd.months > 0) r8_parts.push(`${ymd.months}月`);
                if (ymd.days > 0) r8_parts.push(`${ymd.days}天`);
                if (ymd.hours > 0) r8_parts.push(`${ymd.hours}时`);
                if (ymd.minutes > 0) r8_parts.push(`${ymd.minutes}分`);
                r8_parts.push(`${ymd.seconds}秒`);
                displayText = diff >= 0 ? `还有 ${r8_parts.join(' ')}` : `${pastText} ${r8_parts.join(' ')}`;
                break;
        }
        return displayText;
    } catch (error) {
        console.error("格式化实时倒计时出错:", error);
        return "计算错误";
    }
}

// ======================= 倒计时更新函数 =======================
function updateCountdown() {
    try {
        const now = new Date();
        const diff = CONFIG.countdownTarget.getTime() - now.getTime();
        const displayElement = document.getElementById('countdown-display');
        if (displayElement) {
            const baseText = formatRealTimeCountdown(diff, countdownMode, "已拿房", CONFIG.countdownTarget);
            const pct = calcCountdownPercentage(diff, CONFIG.huaduReferenceStart, CONFIG.countdownTarget);
            const pctText = formatCountdownPercentage(pct, "动态");
            displayElement.textContent = baseText + pctText;
            if (diff < 0) {
                displayElement.classList.add('expired');
            } else {
                displayElement.classList.remove('expired');
            }
        }
    } catch (error) {
        console.error("更新华都云境悦府倒计时出错:", error);
    }
}

function updateGta6Countdown() {
    try {
        const now = new Date();
        const diff = CONFIG.gta6CountdownTarget.getTime() - now.getTime();
        const displayElement = document.getElementById('gta6-countdown-display');
        if (displayElement) {
            const baseText = formatRealTimeCountdown(diff, gta6CountdownMode, "已发售", CONFIG.gta6CountdownTarget);
            displayElement.textContent = baseText;
            if (diff < 0) {
                displayElement.classList.add('expired');
            } else {
                displayElement.classList.remove('expired');
            }
        }
    } catch (error) {
        console.error("更新GTA6倒计时出错:", error);
    }
}

function updateGta6T3Countdown() {
    try {
        const now = new Date();
        const diff = CONFIG.gta6T3CountdownTarget.getTime() - now.getTime();
        const displayElement = document.getElementById('gta6t3-countdown-display');
        if (displayElement) {
            const baseText = formatRealTimeCountdown(diff, gta6T3CountdownMode, "GTA6第三支预告片已发布", CONFIG.gta6T3CountdownTarget);
            displayElement.textContent = baseText;
            if (diff < 0) {
                displayElement.classList.add('expired');
            } else {
                displayElement.classList.remove('expired');
            }
        }
    } catch (error) {
        console.error("更新GTA6第三支预告片倒计时出错:", error);
    }
}

function updateAllCountdowns() {
    updateCountdown();
    updateGta6Countdown();
    updateGta6T3Countdown();
}

function calculateAndDisplayFixedCountdowns() {
    const countdownDiff = CONFIG.countdownTarget.getTime() - CONFIG.pageLoadTime.getTime();
    const gta6Diff = CONFIG.gta6CountdownTarget.getTime() - CONFIG.pageLoadTime.getTime();
    const gta6T3Diff = CONFIG.gta6T3CountdownTarget.getTime() - CONFIG.pageLoadTime.getTime();

    updateFixedCountdownDisplay(countdownDiff, 'fixed-countdown-time', 'fixed-countdown-note', fixedCountdownMode, "已拿房", CONFIG.pageLoadTime, CONFIG.countdownTarget, CONFIG.huaduReferenceStart, "静态");
    updateFixedCountdownDisplay(gta6Diff, 'gta6-fixed-countdown-time', 'gta6-fixed-countdown-note', fixedGta6CountdownMode, "GTA6 游戏已发售", CONFIG.pageLoadTime, CONFIG.gta6CountdownTarget, null, null);
    updateFixedCountdownDisplay(gta6T3Diff, 'gta6t3-fixed-countdown-time', 'gta6t3-fixed-countdown-note', fixedGta6T3CountdownMode, "GTA6第三支预告片已发布", CONFIG.pageLoadTime, CONFIG.gta6T3CountdownTarget, null, null);
}

// ======================= 事件监听 =======================
function initEventListeners() {
    document.getElementById('countdown-container').addEventListener('click', function(e) {
        if (e.target.closest('.fixed-countdown')) {
            fixedCountdownMode = (fixedCountdownMode + 1) % 9;
            calculateAndDisplayFixedCountdowns();
            return;
        }
        if (e.target.closest('.countdown-title') || e.target.closest('.fixed-countdown-note')) return;
        countdownMode = (countdownMode + 1) % 9;
        updateAllCountdowns();
    });

    document.getElementById('gta6-countdown-container').addEventListener('click', function(e) {
        if (e.target.closest('.fixed-countdown')) {
            fixedGta6CountdownMode = (fixedGta6CountdownMode + 1) % 9;
            calculateAndDisplayFixedCountdowns();
            return;
        }
        if (e.target.closest('.countdown-title') || e.target.closest('.fixed-countdown-note')) return;
        gta6CountdownMode = (gta6CountdownMode + 1) % 9;
        updateAllCountdowns();
    });

    document.getElementById('gta6t3-countdown-container').addEventListener('click', function(e) {
        if (e.target.closest('.fixed-countdown')) {
            fixedGta6T3CountdownMode = (fixedGta6T3CountdownMode + 1) % 9;
            calculateAndDisplayFixedCountdowns();
            return;
        }
        if (e.target.closest('.countdown-title') || e.target.closest('.fixed-countdown-note')) return;
        gta6T3CountdownMode = (gta6T3CountdownMode + 1) % 9;
        updateAllCountdowns();
    });
}

// ======================= 初始化 =======================
function initializeAllCountdowns() {
    try {
        updateAllCountdowns();
        calculateAndDisplayFixedCountdowns();
        setInterval(updateAllCountdowns, 1000);
    } catch (error) {
        console.error("倒计时初始化失败:", error);
    }
}

function init() {
    initTheme();
    loadTheme();
    updateTitle();
    updateTime();
    setInterval(updateTime, 1000);
    initEventListeners();
    initializeAllCountdowns();
}

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
