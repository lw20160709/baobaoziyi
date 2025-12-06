const app = getApp()

const now = new Date();
const year = now.getFullYear();
const month = (now.getMonth() + 1).toString().padStart(2, '0');
const defaultDate = `${year}-${month}-01`;

Page({
    data: {
        date: defaultDate,
        time: '12:00',
        loading: false,
        progress: 0,
        timer: null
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

        this.setData({ loading: true, progress: 0 });
        this.startLoading();

        wx.cloud.callFunction({
            name: 'generateNames',
            data: {
                surname,
                gender,
                birthdate,
                requirements
            },
            success: res => {
                this.setData({ progress: 100 });
                setTimeout(() => {
                    if (res.result && res.result.code === 0) {
                        // Store result in global data or pass via url (if small)
                        // Passing via event channel is better for large data, but simple global var works for MVP
                        app.globalData.generatedNames = res.result.data;
                        wx.navigateTo({
                            url: '../result/result',
                            success: () => {
                                // Reset loading state after navigation succeeds
                                // Or rely on onShow to reset it when returning
                                this.stopLoading();
                            }
                        });
                    } else {
                        this.stopLoading();
                        wx.showToast({
                            title: res.result.message || '生成失败，请重试',
                            icon: 'none'
                        });
                    }
                }, 500);
            },
            fail: err => {
                this.stopLoading();
                console.error('[云函数] [generateNames] 调用失败', err);
                wx.showToast({
                    title: '网络错误，请稍后重试',
                    icon: 'none'
                });
            }
        });
    },

    onShow: function () {
        // Ensure loading state is reset when returning to the page
        if (this.data.loading) {
            this.stopLoading();
            this.setData({ progress: 0 });
        }
    },

    goToHistory: function () {
        wx.navigateTo({
            url: '../history/history'
        });
    },

    startLoading: function () {
        let p = 0;
        const timer = setInterval(() => {
            if (p < 95) {
                p += 1; // Increment by 1%
                this.setData({ progress: p });
            }
        }, 263); // 263ms * 95 ~= 24.985s
        this.setData({ timer });
    },

    stopLoading: function () {
        if (this.data.timer) {
            clearInterval(this.data.timer);
            this.setData({ timer: null, loading: false });
        }
    }
});
