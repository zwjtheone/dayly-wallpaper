# 生命网格（Life Grid）API

一个简单的API接口，用于生成可视化365天年度进度的图片。

## 功能特性

- 📊 生成365个点的网格图片（每个点代表一年中的一天）
- 🎨 白色点表示已完成的天数，灰色点表示未完成的天数
- 📅 支持自定义日期查询
- 💾 响应图片格式为PNG，包含缓存头
- ⚡ 使用 @napi-rs/canvas 高性能渲染

## API端点

### GET `/lifegrid`

生成生命网格图片，展示年度进度。

#### 查询参数

| 参数 | 类型 | 必填 | 描述 | 示例 |
|------|------|------|------|------|
| `date` | string | 否 | 指定日期，格式: YYYY-MM-DD | `2026-07-01` |
| `year` | string | 否 | 指定年份，默认为当前年份 | `2026` |

**注意**：如果不提供任何参数，将使用今天的日期。

#### 响应

- **Content-Type**: `image/png`
- **Cache-Control**: `public, max-age=3600` (缓存1小时)
- **状态码**: 
  - `200` - 成功生成图片
  - `500` - 生成图片失败

## 使用示例

### 1. 获取今天的生命网格

```bash
curl http://localhost:3001/lifegrid > lifegrid-today.png
```

或在浏览器中访问：
```
http://localhost:3001/lifegrid
```

### 2. 指定特定日期

```bash
# 查看2026年7月1日的进度
curl "http://localhost:3001/lifegrid?date=2026-07-01" > lifegrid-july.png
```

或在浏览器中访问：
```
http://localhost:3001/lifegrid?date=2026-07-01
```

### 3. 指定年份

```bash
# 查看2026年1月1日的进度
curl "http://localhost:3001/lifegrid?year=2026" > lifegrid-2026.png
```

## 图片说明

生成的图片包含以下元素：

1. **网格布局**：15列 × 25行的圆点网格
2. **颜色编码**：
   - 🤍 白色：已完成的天数
   - ⚫ 深灰色：未完成的天数
3. **底部文字**：
   - 第一行：剩余天数（例如：`343 days left`）
   - 第二行：完成百分比（例如：`6% complete`）

## 技术细节

### 依赖

- `@napi-rs/canvas`: 用于高性能Canvas渲染
- `dayjs`: 用于日期处理和计算
- `motia`: API框架

### 图片尺寸

- 宽度：260px
- 高度：460px
- 点大小：8px
- 点间距：12px

### 性能优化

- 响应包含 `Cache-Control` 头，浏览器会缓存图片1小时
- 使用 @napi-rs/canvas 原生模块，性能优异
- 轻量级图片输出（PNG格式）

## 开发

### 本地运行

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev

# 访问
open http://localhost:3001/lifegrid
```

### 生成类型

```bash
pnpm run generate-types
```

## 文件结构

```
src/lifegrid/
├── lifegrid-api.step.ts  # API Step定义和处理逻辑
└── README.md             # 本文档
```

## 可能的扩展

未来可以考虑添加以下功能：

- 🎨 自定义颜色主题
- 📏 自定义图片尺寸
- 🔢 显示具体日期
- 📊 添加月份分隔线
- 🌈 不同的可视化样式（方形、渐变等）
- 💾 SVG格式输出选项
