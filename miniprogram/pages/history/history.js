// pages/history/history.js
const app = getApp()

Page({
    data: {
        historyList: []
    },

    onShow: function () {
        this.loadHistory();
    },

    loadHistory: function () {
        wx.showLoading({ title: '加载中' });
        wx.cloud.callFunction({
            name: 'getHistory',
            success: res => {
                wx.hideLoading();
                if (res.result && res.result.code === 0) {
                    const list = res.result.data.map(item => {
                        // Simple date formatting
                        const date = new Date(item.createTime);
                        item.formatDate = `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${date.getMinutes()}`;
                        return item;
                    });
                    this.setData({ historyList: list });
                }
            },
            fail: err => {
                wx.hideLoading();
                console.error('Failed to load history', err);
            }
        });
    },

    viewDetail: function (e) {
        const item = e.currentTarget.dataset.item;
        app.globalData.generatedNames = item.result;
        wx.navigateTo({
            url: '../result/result'
        });
    }
});
