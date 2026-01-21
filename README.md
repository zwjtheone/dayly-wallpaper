# 生命网格（Life Grid） - Daily Wallpaper

一个基于 [Motia](https://motia.dev) 构建的年度进度可视化项目，通过365个点展示时间的流逝。

## 🌟 功能特性

- 📊 **365天可视化**：每个点代表一年中的一天
- 🎨 **进度展示**：白色圆点表示已完成，灰色圆点表示未完成
- 📅 **日期查询**：支持查询任意日期的年度进度
- 🖼️ **PNG图片输出**：高质量图片生成，支持缓存
- 🌐 **交互式演示**：美观的Web界面，实时预览
- ⚡ **高性能**：使用 @napi-rs/canvas 原生渲染

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm run dev
```

服务器将在 `http://localhost:3001` 启动（如果3000端口被占用）。

### 访问应用

1. **API接口**：`http://localhost:3001/lifegrid`
   - 直接返回今天的生命网格图片（PNG格式）

2. **演示页面**：`http://localhost:3001/lifegrid/demo`
   - 交互式Web界面，可以选择日期并实时查看

3. **Motia工作台**：`http://localhost:3001`
   - 查看所有API端点和工作流

## 📖 API文档

### GET `/lifegrid`

生成365天生命网格图片。

**查询参数：**
- `date` (可选)：指定日期，格式 `YYYY-MM-DD`，例如 `2026-07-01`
- `year` (可选)：指定年份，例如 `2026`

**响应：**
- Content-Type: `image/png`
- 图片尺寸：260×460像素

**示例：**
```bash
# 获取今天的进度
curl http://localhost:3001/lifegrid > today.png

# 获取指定日期的进度
curl "http://localhost:3001/lifegrid?date=2026-07-01" > july.png
```

### GET `/lifegrid/demo`

访问交互式演示页面，可以：
- 选择任意日期
- 实时查看生命网格
- 了解API使用方法

## 🛠️ 技术栈

- **框架**：[Motia](https://motia.dev) - 事件驱动的TypeScript后端框架
- **图片渲染**：[@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) - 高性能Canvas原生模块
- **日期处理**：[dayjs](https://day.js.org/) - 轻量级日期库
- **类型验证**：[Zod](https://github.com/colinhacks/zod) - TypeScript优先的schema验证

## 📁 项目结构

```
dayly-wallpaper/
├── src/
│   └── lifegrid/
│       ├── lifegrid-api.step.ts  # 生命网格API（图片生成）
│       ├── demo.step.ts          # 演示页面API
│       └── README.md             # 详细文档
├── example.html                   # 独立的HTML示例
├── package.json
├── motia.config.ts               # Motia配置
└── README.md                     # 本文档
```

## 🎨 图片说明

生成的图片包含：

1. **网格布局**：15列 × 25行 = 375个点（覆盖365天 + 闰年）
2. **颜色编码**：
   - 🤍 白色：已完成的天数
   - ⚫ 深灰色：未完成的天数
3. **底部信息**：
   - 剩余天数（例如：`343 days left`）
   - 完成百分比（例如：`6% complete`）

## 🔧 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器（支持热重载）
pnpm run dev

# 生成TypeScript类型定义
pnpm run generate-types

# 启动生产服务器
pnpm run start

# 构建项目
pnpm run build

# 清理项目
pnpm run clean
```

## 💡 使用场景

- 📱 **桌面壁纸**：设置为每日更新的壁纸，提醒时间珍贵
- 🌐 **个人主页**：嵌入网站展示年度进度
- 📊 **时间管理**：可视化时间流逝，激励行动
- 🎨 **创意项目**：作为艺术装置或数字展示

## 📚 更多资源

- **详细API文档**：`src/lifegrid/README.md`
- **Motia文档**：[motia.dev/docs](https://motia.dev/docs)
- **项目GitHub**：[github.com/MotiaDev/motia](https://github.com/MotiaDev/motia)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

使用 Motia Framework 构建 ❤️
