import { contentService } from "../../services/content";
import { paymentService } from "../../services/payment";
import { AnswerState, KnowledgePost } from "../../types/index";

const FILTERS: Array<{ label: string; value: "all" | AnswerState }> = [
  { label: "全部", value: "all" },
  { label: "已回答", value: "answered" },
  { label: "未回答", value: "unanswered" },
  { label: "已结算", value: "settled" }
];

Page({
  data: {
    keyword: "",
    activeFilter: "all",
    filters: FILTERS,
    features: contentService.listFeatures(),
    hotTopics: contentService.listHotTopics(),
    posts: contentService.listKnowledge(),
    showAd: false
  },

  onLoad() {
    const adClosed = Boolean(wx.getStorageSync("knowledgeAdClosed"));
    this.setData({ showAd: !adClosed });
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 0 });
  },

  onPullDownRefresh() {
    this.refreshPosts();
    setTimeout(() => wx.stopPullDownRefresh(), 350);
  },

  refreshPosts() {
    this.setData({
      posts: contentService.listKnowledge(
        this.data.activeFilter,
        this.data.keyword
      )
    });
  },

  onSearchInput(event: any) {
    this.setData({ keyword: event.detail.value });
  },

  onSearchConfirm() {
    this.refreshPosts();
  },

  clearSearch() {
    this.setData({ keyword: "" });
    this.refreshPosts();
  },

  selectFilter(event: any) {
    this.setData({ activeFilter: event.currentTarget.dataset.value });
    this.refreshPosts();
  },

  openFeature(event: any) {
    const title = event.currentTarget.dataset.title;
    wx.showToast({ title: `${title}入口已预留`, icon: "none" });
  },

  closeAd() {
    wx.setStorageSync("knowledgeAdClosed", true);
    this.setData({ showAd: false });
  },

  updatePost(id: string, updater: (post: KnowledgePost) => KnowledgePost) {
    const posts = this.data.posts.map((post: KnowledgePost) =>
      post.id === id ? updater({ ...post }) : post
    );
    this.setData({ posts });
  },

  toggleLike(event: any) {
    const id = event.currentTarget.dataset.id;
    this.updatePost(id, (post) => {
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      return post;
    });
  },

  toggleFavorite(event: any) {
    const id = event.currentTarget.dataset.id;
    this.updatePost(id, (post) => {
      post.favorited = !post.favorited;
      return post;
    });
  },

  addCoin(event: any) {
    const id = event.currentTarget.dataset.id;
    this.updatePost(id, (post) => {
      post.coins += 1;
      return post;
    });
    wx.showToast({ title: "已投 1 枚互助币", icon: "none" });
  },

  async unlockPost(event: any) {
    const result = await paymentService.unlockKnowledge();
    wx.showModal({
      title: "解锁内容",
      content: result.message,
      confirmText: "我知道了",
      showCancel: false
    });
  },

  openMore(event: any) {
    const id = event.currentTarget.dataset.id;
    wx.showActionSheet({
      itemList: ["举报内容", "减少此类推荐"],
      success: (result: any) => {
        if (result.tapIndex === 0) {
          wx.showToast({ title: `举报 ${id} 已记录`, icon: "none" });
        }
      }
    });
  },

  onShareAppMessage(event: any) {
    const id = event.target?.dataset?.id || "";
    const post = this.data.posts.find((item: KnowledgePost) => item.id === id);
    return {
      title: post?.title || "校园互助知识区",
      path: "/pages/knowledge/index"
    };
  }
});
