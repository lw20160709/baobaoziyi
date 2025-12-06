# 技术方案设计

## 架构

保持现有架构：小程序前端 + 云开发（云函数 + 云数据库）。

## 云函数 (`generateNames`)

### Prompt 优化
修改 Prompt 以包含以下指令：
1.  **数量调整**：生成 4 个正式名字，2 个乳名。
2.  **运势解析**：为每个正式名字生成 `fortune_analysis` 对象，包含 `career` (事业), `love` (情感), `health` (健康), `wealth` (财运)。

### 数据结构
```json
{
  "formal_names": [
    {
      "name": "李某某",
      "pinyin": "Lǐ Mǒu Mǒu",
      "meaning": "寓意...",
      "fortune_analysis": {
        "career": "事业运程...",
        "love": "情感姻缘...",
        "health": "健康体质...",
        "wealth": "财运分析..."
      }
    }
  ],
  "nicknames": [
    { "name": "小名", "meaning": "寓意..." }
  ]
}
```

## 前端 UI

### Index 页面 (Loading 优化)
*   **移除**：`wx.showLoading`。
*   **新增**：全屏覆盖层 `<view class="loading-mask" wx:if="{{loading}}">`。
*   **内容**：
    *   文本：`大师正在取名中...`
    *   进度条：`<progress percent="{{progress}}" stroke-width="6" activeColor="#ff5722" />`。
*   **逻辑**：点击提交后，设置 `loading=true`，启动定时器每 100ms 增加进度，约 14-15s 到达 95%，成功回调后设为 100% 并跳转。

### Result 页面 (运势详情)
*   **新增**：在每个 `name-card` 底部增加 `<view class="fortune-btn" bindtap="showFortune" data-index="{{index}}">查看运势详解</view>`。
*   **交互**：点击按钮弹出模态框（使用 `<page-container>` 或自定义 `view` 弹窗）。
*   **弹窗内容**：显示当前选中名字的 4 个维度的运势分析。

## 数据库
*   `naming_history` 集合将自动存储新的 JSON 结构，无需修改 Schema（NoSQL）。
