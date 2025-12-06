// cloudfunctions/generateNames/index.js
const cloud = require('wx-server-sdk')
const OpenAI = require('openai');

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
})

exports.main = async (event, context) => {
    const { surname, gender, birthdate, requirements } = event;

    console.log('Received request:', { surname, gender, birthdate, requirements });

    const apiKey = process.env.MOONSHOT_API_KEY;
    if (!apiKey) {
        return {
            code: -1,
            message: 'Server Error: MOONSHOT_API_KEY not configured'
        };
    }

    const client = new OpenAI({
        apiKey: apiKey,
        baseURL: "https://api.moonshot.cn/v1"
    });

    const prompt = `
    请做一个专业的起名大师，为宝宝起名。
    
    【宝宝信息】
    姓氏：${surname}
    性别：${gender}
    出生日期：${birthdate}
    其他要求：${requirements || '无'}

    【任务】
    1. 生成4个寓意美好的正式名字（包含拼音、详细寓意和八字运势解析）。
    2. 生成2个好听的乳名/小名（包含寓意）。

    【输出格式】
    必须严格返回合法的 JSON 格式，不要包含 markdown 代码块标记，结构如下：
    {
      "formal_names": [
        { 
          "name": "全名(含姓)", 
          "pinyin": "拼音(带声调)", 
          "meaning": "详细寓意",
          "fortune_analysis": {
            "career": "事业运程分析(约80字)",
            "love": "情感姻缘分析(约80字)",
            "health": "健康体质分析(约80字)",
            "wealth": "财运分析(约80字)"
          }
        }
      ],
      "nicknames": [
        { "name": "小名", "meaning": "寓意" }
      ]
    }
  `;

    try {
        const completion = await client.chat.completions.create({
            messages: [
                { role: "system", content: "你是专业的起名大师，擅长引经据典，精通周易五行。" },
                { role: "user", content: prompt }
            ],
            model: "kimi-k2-turbo-preview",
            temperature: 0.7,
            response_format: { type: "json_object" }
        });

        const result = JSON.parse(completion.choices[0].message.content);

        // Save to database
        const db = cloud.database();
        try {
            await db.collection('naming_history').add({
                data: {
                    _openid: cloud.getWXContext().OPENID,
                    createTime: db.serverDate(),
                    input: { surname, gender, birthdate, requirements },
                    result: result
                }
            });
        } catch (dbErr) {
            console.error('Database Save Failed:', dbErr);
            // We don't fail the request if saving history fails, just log it
        }

        return {
            code: 0,
            data: result,
            message: "success"
        };
    } catch (err) {
        console.error('AI Call Failed:', err);
        return {
            code: -2,
            message: 'AI生成失败，请稍后重试',
            error: err.message
        };
    }
}
