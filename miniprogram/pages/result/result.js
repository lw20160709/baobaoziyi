// pages/result/result.js
const app = getApp()

Page({
    data: {
        formalNames: [],
        nicknames: [],
        showModal: false,
        currentName: null
    },

    onLoad: function (options) {
        if (app.globalData.generatedNames) {
            this.setData({
                formalNames: app.globalData.generatedNames.formal_names || [],
                nicknames: app.globalData.generatedNames.nicknames || []
            });
        }
    },

    goBack: function () {
        wx.navigateBack();
    },

    showFortune: function (e) {
        const index = e.currentTarget.dataset.index;
        const name = this.data.formalNames[index];
        this.setData({
            currentName: name,
            showModal: true
        });
    },

    hideFortune: function () {
        this.setData({
            showModal: false,
            currentName: null
        });
    },

    preventBubble: function () {
        // Prevent tap event from bubbling to mask
    }
});
