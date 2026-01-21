import { ApiRouteConfig, Handlers } from 'motia';
import { z } from 'zod';
import { createCanvas } from '@napi-rs/canvas';
import dayjs from 'dayjs';
import dayOfYear from 'dayjs/plugin/dayOfYear.js';
import isLeapYear from 'dayjs/plugin/isLeapYear.js';

// 启用 dayjs 插件
dayjs.extend(dayOfYear);
dayjs.extend(isLeapYear);

const querySchema = z.object({
  date: z.string().optional(),
  year: z.string().optional(),
});

export const config: ApiRouteConfig = {
  name: 'LifeGridImage',
  type: 'api',
  path: '/lifegrid',
  method: 'GET',
  description: '生成365天生命网格图片，展示年度进度',
  emits: [],
  queryParams: [
    {
      name: 'date',
      description: '指定日期 (格式: YYYY-MM-DD)，默认为今天'
    },
    {
      name: 'year',
      description: '指定年份，默认为今年'
    }
  ],
  responseSchema: {
    200: z.any(), // Buffer/Image response
  }
};

export const handler: Handlers['LifeGridImage'] = async (req, { logger }) => {
  try {
    // 解析查询参数
    const query = req.queryParams;
    const dateParam = typeof query.date === 'string' ? query.date : undefined;
    const yearParam = typeof query.year === 'string' ? query.year : undefined;

    // 确定当前日期
    let currentDate = dayjs();
    if (dateParam) {
      currentDate = dayjs(dateParam);
    } else if (yearParam) {
      currentDate = dayjs(`${yearParam}-01-01`);
    }

    // 计算一年中的第几天 (1-365/366)
    const dayOfYearNum = currentDate.dayOfYear();
    const totalDaysInYear = currentDate.isLeapYear() ? 366 : 365;
    const daysLeft = totalDaysInYear - dayOfYearNum;
    const percentComplete = Math.round((dayOfYearNum / totalDaysInYear) * 100);

    logger.info('Generating life grid', {
      date: currentDate.format('YYYY-MM-DD'),
      dayOfYear: dayOfYearNum,
      totalDays: totalDaysInYear,
      percentComplete
    });

    // 画布配置
    const dotSize = 8; // 点的大小
    const dotSpacing = 12; // 点之间的间距
    const dotsPerRow = 15; // 每行点数
    const totalRows = Math.ceil(totalDaysInYear / dotsPerRow);
    
    const padding = 40;
    const canvasWidth = dotsPerRow * dotSpacing + padding * 2;
    const canvasHeight = totalRows * dotSpacing + padding * 2 + 80; // 额外空间给文字

    // 创建画布
    const canvas = createCanvas(canvasWidth, canvasHeight);
    const ctx = canvas.getContext('2d');

    // 背景色 (深色背景)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // 绘制365个点
    for (let i = 0; i < totalDaysInYear; i++) {
      const row = Math.floor(i / dotsPerRow);
      const col = i % dotsPerRow;
      
      const x = padding + col * dotSpacing;
      const y = padding + row * dotSpacing;

      // 根据是否完成设置颜色
      if (i < dayOfYearNum) {
        // 已完成的天数 - 白色
        ctx.fillStyle = '#FFFFFF';
      } else {
        // 未完成的天数 - 深灰色
        ctx.fillStyle = '#333333';
      }

      // 绘制圆点
      ctx.beginPath();
      ctx.arc(x, y, dotSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 绘制底部文字
    const textY = padding + totalRows * dotSpacing + 50;
    
    // 主文字: "345 days left"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${daysLeft} days left`, canvasWidth / 2, textY);

    // 副文字: "5% complete"
    ctx.fillStyle = '#888888';
    ctx.font = '16px Arial';
    ctx.fillText(`${percentComplete}% complete`, canvasWidth / 2, textY + 25);

    // 转换为 PNG buffer
    const buffer = canvas.toBuffer('image/png');

    return {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600', // 缓存1小时
      },
      body: buffer
    };
  } catch (error) {
    logger.error('Failed to generate life grid', { error: error instanceof Error ? error.message : String(error) });
    
    // 返回一个简单的错误图片
    const canvas = createCanvas(400, 300);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 400, 300);
    ctx.fillStyle = '#FF0000';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Error generating image', 200, 150);
    
    const buffer = canvas.toBuffer('image/png');
    
    return {
      status: 500,
      headers: {
        'Content-Type': 'image/png',
      },
      body: buffer
    };
  }
};
