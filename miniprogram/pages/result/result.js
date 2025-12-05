// pages/result/result.js
const app = getApp()

Page({
    data: {
        formalNames: [],
        nicknames: []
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
    }
});
