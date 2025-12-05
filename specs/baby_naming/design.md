# 技术方案设计

## 1. 架构设计

本项目采用 **微信小程序 + 腾讯云开发 (CloudBase)** 的 Serverless 架构。

*   **前端 (Mini Program)**: 负责用户交互、表单收集、结果展示。
*   **后端 (Cloud Functions)**: 负责业务逻辑、调用 AI 模型接口。
*   **数据库 (Cloud Database)**: 存储用户起名记录。
    *   **集合**: `naming_history`
    *   **权限**: 所有用户可读，仅创建者可读写
    *   **Schema**:
        ```json
        {
          "_openid": "string", // 用户 OpenID
          "createTime": "Date", // 创建时间
          "input": {
            "surname": "string",
            "gender": "string",
            "birthdate": "string",
            "requirements": "string"
          },
          "result": {
            "formal_names": "Array",
            "nicknames": "Array"
          }
        }
        ```

```mermaid
graph LR
    A[小程序前端] -->|调用| B(云函数 generateNames)
    B -->|请求| C[AI 大模型 API]
    C -->|返回| B
    B -->|返回| A
```

## 2. 技术栈

*   **前端**: WXML, WXSS, JavaScript/TypeScript
*   **后端**: Node.js (云函数)
*   **AI**: 调用第三方大模型 API (如 DeepSeek, Hunyuan 等，待定)

## 3. 接口设计

### 云函数: `generateNames`

**请求参数:**
```json
{
  "surname": "李",
  "gender": "男",
  "birthdate": "2024-01-01 12:00",
  "requirements": "希望名字响亮"
}
```

**返回数据:**
```json
{
  "code": 0,
  "data": {
    "formal_names": [
      { "name": "李逍遥", "pinyin": "lǐ xiāo yáo", "meaning": "..." },
      ... // 10个
    ],
    "nicknames": [
      { "name": "壮壮", "meaning": "..." },
      ... // 5个
    ]
  },
  "message": "success"
}
```

## 4. 安全性
*   云函数鉴权：默认仅允许已登录用户（匿名登录或微信登录）调用。
*   内容安全：AI 生成内容需经过简单的敏感词过滤（可选，依赖 AI 模型自身能力）。
