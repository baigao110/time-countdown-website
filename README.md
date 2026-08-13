# 时间显示与倒计时工具

一个具有科技感设计的网页倒计时工具，支持多个倒计时事件、主题切换和多种显示模式。

## 项目结构

```
time-countdown-website/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 核心逻辑
└── README.md           # 项目说明
```

## 功能特性

### 1. 实时时间显示
- 顶部固定横条显示当前时间
- 支持黄帝纪年显示
- 自适应移动端显示格式

### 2. 三个倒计时事件
- **华都云境悦府收房倒计时** — 目标：2026年10月31日
- **GTA6发售倒计时** — 目标：2026年11月19日
- **GTA6第三支预告片倒计时** — 目标：2026年8月28日 上午9点

### 3. 显示模式切换（点击切换）
支持9种显示格式：
- 0: 天/时/分/秒
- 1: 年/月/天/时/分/秒
- 2: 总小时/分/秒
- 3: 周/天
- 4: 总秒数
- 5: 总分钟数
- 6: 总小时数
- 7: 总天数
- 8: 年/月/天/时/分/秒（默认）

### 4. 固定倒计时
- 记录从页面加载时刻到目标时间的静态倒计时
- 华都云境悦府显示进度百分比

### 5. 主题切换
- 深色模式（默认）
- 浅色模式
- 自动保存用户偏好到 localStorage

### 6. 标题动画
- 浏览器标签页标题逐字打字机效果
- 循环显示多条信息

### 7. 视觉效果
- 科技感渐变背景
- 扫描线动画
- 悬浮动画效果
- 响应式设计（适配手机/平板/桌面）

## 使用方法

### 本地运行
直接用浏览器打开 `index.html` 文件即可。

### 部署到服务器
将整个文件夹上传到任意静态网站托管服务：
- GitHub Pages
- Netlify
- Vercel
- 腾讯云/阿里云 OSS
- 任意 Web 服务器（Nginx/Apache）

### 修改倒计时目标
编辑 `js/app.js` 中的 `CONFIG` 对象：

```javascript
const CONFIG = {
    countdownTarget: new Date(2026, 9, 31, 0, 0, 0),        // 月份从0开始
    gta6CountdownTarget: new Date(2026, 10, 19, 0, 0, 0),
    gta6T3CountdownTarget: new Date(2026, 7, 28, 9, 0, 0),
    huaduReferenceStart: new Date(2025, 3, 20, 0, 0, 0),
    pageLoadTime: new Date()
};
```

> **注意**：JavaScript 的 `Date` 构造函数中月份从 0 开始（0=一月，11=十二月）。

### 修改标题循环消息
编辑 `js/app.js` 中的 `titleMessages` 数组：

```javascript
const titleMessages = [
    "你的自定义标题1",
    "你的自定义标题2",
    // ...
];
```

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- 移动端浏览器（iOS Safari / Chrome Android）

## 技术栈

- HTML5
- CSS3（动画、渐变、Flexbox、响应式）
- 原生 JavaScript（ES6+）
- 无第三方依赖

## 许可证

版权所有 © 2026-2027
