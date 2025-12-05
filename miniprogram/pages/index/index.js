// index.js
const app = getApp()

Page({
    data: {
        date: '2024-01-01',
        time: '12:00',
        loading: false
    },

    bindDateChange: function (e) {
        this.setData({
            date: e.detail.value
        })
    },

    bindTimeChange: function (e) {
        this.setData({
            time: e.detail.value
        })
    },

    formSubmit: function (e) {
        if (this.data.loading) return;

        const { surname, gender, requirements } = e.detail.value;
        const birthdate = `${this.data.date} ${this.data.time}`;

        if (!surname) {
            wx.showToast({
                title: '请输入姓氏',
                icon: 'none'
            });
            return;
        }

        this.setData({ loading: true });

        wx.showLoading({
            title: '请耐心等待15秒',
            mask: true
        });

        wx.cloud.callFunction({
            name: 'generateNames',
            data: {
                surname,
                gender,
                birthdate,
                requirements
            },
            success: res => {
                wx.hideLoading();
                this.setData({ loading: false });
                if (res.result && res.result.code === 0) {
                    // Store result in global data or pass via url (if small)
                    // Passing via event channel is better for large data, but simple global var works for MVP
                    app.globalData.generatedNames = res.result.data;
                    wx.navigateTo({
                        url: '../result/result'
                    });
                } else {
                    wx.showToast({
                        title: res.result.message || '生成失败，请重试',
                        icon: 'none'
                    });
                }
            },
            fail: err => {
                wx.hideLoading();
                console.error('[云函数] [generateNames] 调用失败', err);
                this.setData({ loading: false });
                wx.showToast({
                    title: '网络错误，请稍后重试',
                    icon: 'none'
                });
            }
        });
    },

    goToHistory: function () {
        wx.navigateTo({
            url: '../history/history'
        });
    }
});
