// cloudfunctions/getHistory/index.js
const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
})

exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();

    try {
        const res = await db.collection('naming_history')
            .where({
                _openid: wxContext.OPENID
            })
            .orderBy('createTime', 'desc')
            .limit(20)
            .get();

        return {
            code: 0,
            data: res.data,
            message: "success"
        }
    } catch (err) {
        console.error(err);
        return {
            code: -1,
            message: '获取历史记录失败',
            error: err
        }
    }
}
