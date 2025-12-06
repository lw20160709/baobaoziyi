# 实施计划

- [ ] 1. 云函数更新 <!-- id: 1 -->
  - 修改 `cloudfunctions/generateNames/index.js` 中的 Prompt。
  - 调整名字数量为 4 大名 + 2 乳名。
  - 增加 `fortune_analysis` 字段及 JSON 结构定义。
- [ ] 2. Index 页面 Loading 优化 <!-- id: 2 -->
  - 修改 `miniprogram/pages/index/index.wxml`，添加自定义 Loading 遮罩和进度条。
  - 修改 `miniprogram/pages/index/index.wxss`，添加 Loading 样式。
  - 修改 `miniprogram/pages/index/index.js`，实现进度条定时器逻辑，替换 `wx.showLoading`。
- [ ] 3. Result 页面运势功能 <!-- id: 3 -->
  - 修改 `miniprogram/pages/result/result.wxml`，添加“查看运势详解”按钮和弹窗组件。
  - 修改 `miniprogram/pages/result/result.wxss`，添加按钮和弹窗样式。
  - 修改 `miniprogram/pages/result/result.js`，实现弹窗显示/隐藏逻辑。
