App({
  globalData: {
    brandName: "本命草本局"
  },

  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: "your-cloud-env-id",
        traceUser: true
      });
    }
  }
});
