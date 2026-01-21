import { ApiRouteConfig, Handlers } from 'motia';
import { z } from 'zod';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const config: ApiRouteConfig = {
  name: 'LifeGridDemo',
  type: 'api',
  path: '/lifegrid/demo',
  method: 'GET',
  description: '生命网格演示页面',
  emits: [],
  responseSchema: {
    200: z.any(), // HTML response
  }
};

export const handler: Handlers['LifeGridDemo'] = async (req, { logger }) => {
  try {
    const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>生命网格 - Life Grid</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .container {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 600px;
            width: 100%;
        }

        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 10px;
            font-size: 2.5em;
        }

        .subtitle {
            text-align: center;
            color: #666;
            margin-bottom: 30px;
            font-size: 1.1em;
        }

        .image-container {
            display: flex;
            justify-content: center;
            margin: 30px 0;
            padding: 20px;
            background: #000;
            border-radius: 15px;
        }

        .image-container img {
            max-width: 100%;
            height: auto;
            border-radius: 10px;
        }

        .controls {
            display: flex;
            flex-direction: column;
            gap: 15px;
            margin-bottom: 20px;
        }

        .control-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        label {
            font-weight: 600;
            color: #555;
            font-size: 0.95em;
        }

        input[type="date"] {
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 8px;
            font-size: 1em;
            transition: border-color 0.3s;
        }

        input[type="date"]:focus {
            outline: none;
            border-color: #667eea;
        }

        .button-group {
            display: flex;
            gap: 10px;
        }

        button {
            flex: 1;
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 1em;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        }

        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
            background: #f0f0f0;
            color: #555;
        }

        .btn-secondary:hover {
            background: #e0e0e0;
        }

        .info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-top: 20px;
        }

        .info h3 {
            color: #333;
            margin-bottom: 10px;
            font-size: 1.2em;
        }

        .info p {
            color: #666;
            line-height: 1.6;
            margin-bottom: 10px;
        }

        .info code {
            background: #e9ecef;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: 'Monaco', 'Courier New', monospace;
            font-size: 0.9em;
        }

        .footer {
            text-align: center;
            margin-top: 20px;
            color: #999;
            font-size: 0.9em;
        }

        @media (max-width: 600px) {
            .container {
                padding: 20px;
            }

            h1 {
                font-size: 2em;
            }

            .button-group {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🌟 生命网格</h1>
        <p class="subtitle">可视化你的年度进度</p>

        <div class="image-container">
            <img id="lifegrid-image" src="/lifegrid" alt="Life Grid">
        </div>

        <div class="controls">
            <div class="control-group">
                <label for="date-input">选择日期：</label>
                <input type="date" id="date-input" value="">
            </div>

            <div class="button-group">
                <button class="btn-primary" onclick="updateImage()">🔄 更新图片</button>
                <button class="btn-secondary" onclick="resetToToday()">📅 今天</button>
            </div>
        </div>

        <div class="info">
            <h3>📖 说明</h3>
            <p>
                <strong>白色圆点</strong>：已完成的天数<br>
                <strong>灰色圆点</strong>：未完成的天数<br>
                <strong>总计</strong>：365个点代表一年的每一天
            </p>
            <p>
                API端点：<code>GET /lifegrid</code><br>
                查询参数：<code>?date=YYYY-MM-DD</code>
            </p>
        </div>

        <div class="footer">
            Powered by Motia Framework
        </div>
    </div>

    <script>
        // 初始化日期为今天
        const dateInput = document.getElementById('date-input');
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;

        function updateImage() {
            const date = dateInput.value;
            const img = document.getElementById('lifegrid-image');
            
            if (date) {
                // 添加时间戳避免缓存
                const timestamp = new Date().getTime();
                img.src = \`/lifegrid?date=\${date}&_=\${timestamp}\`;
            } else {
                alert('请选择一个日期');
            }
        }

        function resetToToday() {
            dateInput.value = today;
            updateImage();
        }

        // 监听Enter键
        dateInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                updateImage();
            }
        });
    </script>
</body>
</html>`;

    return {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
      body: htmlContent
    };
  } catch (error) {
    logger.error('Failed to serve demo page', { error: error instanceof Error ? error.message : String(error) });
    
    return {
      status: 500,
      headers: {
        'Content-Type': 'text/plain',
      },
      body: 'Error loading demo page'
    };
  }
};
