# AI 宝宝起名小程序

## 简介
基于微信小程序 + 腾讯云开发 (CloudBase) 的 AI 起名工具，已接入 Moonshot (Kimi) 大模型。

## 快速开始

### 1. 环境配置

1.  **填写环境 ID**:
    *   打开 `cloudbaserc.json`，将 `{{ENV_ID}}` 替换为您的真实环境 ID。
    *   打开 `miniprogram/app.js`，在 `wx.cloud.init` 中填入相同的环境 ID。

2.  **配置 Moonshot API Key**:
    *   登录 [腾讯云开发控制台](https://console.cloud.tencent.com/tcb)。
    *   进入您的环境 -> **云函数** -> 点击 `generateNames`。
    *   切换到 **函数配置** -> **环境变量**。
    *   点击“编辑”，添加变量：
        *   Key: `MOONSHOT_API_KEY`
        *   Value: `您的 Moonshot API Key` (例如 `sk-xxxxxxxx`)
    *   保存配置。

### 2. 部署云函数

1.  在微信开发者工具中，右键点击 `cloudfunctions/generateNames` 文件夹。
2.  选择“上传并部署：云端安装依赖” (确保安装 `openai` 包)。

### 3. 数据库配置
1.  登录 [腾讯云开发控制台](https://console.cloud.tencent.com/tcb)。
2.  进入您的环境 -> **数据库**。
3.  点击“新建集合”，集合名称填写 `naming_history`。
4.  (可选) 设置权限为“所有用户可读，仅创建者可读写”。

### 4. 运行测试

1.  点击“编译”。
2.  在模拟器中输入信息并点击“开始起名”。
3.  系统将调用 Moonshot AI 生成名字并保存到历史记录。
4.  点击首页“查看历史记录”验证功能。

## 目录结构
*   `miniprogram/`: 小程序前端代码
*   `cloudfunctions/`: 云函数代码
