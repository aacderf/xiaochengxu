import { chatCategories } from "../../mock/data";
import { contentService } from "../../services/content";
import { ChatPost } from "../../types/index";

Page({
  data: {
    keyword: "",
    categories: chatCategories,
    activeCategory: "全部",
    posts: contentService.listChat(),
    newTopics: [
      "新生群常见问题整理",
      "本周羽毛球搭子增加 24 人",
      "二手闲置发布规范已更新"
    ]
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 1 });
  },

  onPullDownRefresh() {
    this.refreshPosts();
    setTimeout(() => wx.stopPullDownRefresh(), 350);
  },

  refreshPosts() {
    this.setData({
      posts: contentService.listChat(
        this.data.activeCategory,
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

  selectCategory(event: any) {
    this.setData({ activeCategory: event.currentTarget.dataset.category });
    this.refreshPosts();
  },

  updatePost(id: string, updater: (post: ChatPost) => ChatPost) {
    const posts = this.data.posts.map((post: ChatPost) =>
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

  takeErrand(event: any) {
    const id = event.currentTarget.dataset.id;
    this.updatePost(id, (post) => {
      post.status = "已模拟接单";
      return post;
    });
    wx.showToast({ title: "接单状态已更新", icon: "none" });
  },

  openComments() {
    wx.showToast({ title: "评论区将在下一阶段接入", icon: "none" });
  },

  openMore(event: any) {
    const type = event.currentTarget.dataset.type;
    wx.showActionSheet({
      itemList: type === "ad"
        ? ["举报广告", "不再展示此商家"]
        : ["举报内容", "减少此类推荐"],
      success: () => {
        wx.showToast({ title: "已提交处理", icon: "none" });
      }
    });
  },

  goPublish() {
    wx.switchTab({ url: "/pages/publish/index" });
  },

  onShareAppMessage(event: any) {
    const id = event.target?.dataset?.id || "";
    const post = this.data.posts.find((item: ChatPost) => item.id === id);
    return {
      title: post?.title || "校园互助闲聊区",
      path: "/pages/chat/index"
    };
  }
});
