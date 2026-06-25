import { contentService } from "../../services/content";
import {
  AnswerTask,
  ContentKind,
  PublishDraft,
  RewardRequest
} from "../../types/index";

const CREATOR_KINDS: Array<{
  value: ContentKind;
  label: string;
  note: string;
}> = [
  { value: "knowledge", label: "知识分享", note: "长文、资料与经验整理" },
  { value: "question", label: "付费提问", note: "设置赏金等待有效回答" },
  { value: "chat", label: "闲聊动态", note: "校园生活与找搭子" },
  { value: "errand", label: "跑腿需求", note: "填写地点、费用和时限" }
];

Page({
  data: {
    mode: "select",
    creatorKinds: CREATOR_KINDS,
    activeKind: "knowledge",
    tags: ["资料分享", "课程答疑", "校园信息", "竞赛经验", "新生指南"],
    activeTag: "资料分享",
    title: "",
    body: "",
    attachments: [] as string[],
    tasks: contentService.listAnswerTasks(),
    taskFilter: "open",
    visibleTasks: contentService.listAnswerTasks().filter((task) => task.state === "open"),
    selectedTask: null as AnswerTask | null,
    answerText: ""
  },

  onShow() {
    const tabBar = typeof this.getTabBar === "function" ? this.getTabBar() : null;
    if (tabBar) tabBar.setData({ selected: 2 });
  },

  chooseRole(event: any) {
    this.setData({ mode: event.currentTarget.dataset.role });
  },

  backToSelect() {
    this.setData({
      mode: "select",
      selectedTask: null,
      answerText: ""
    });
  },

  selectKind(event: any) {
    this.setData({ activeKind: event.currentTarget.dataset.kind });
  },

  selectTag(event: any) {
    this.setData({ activeTag: event.currentTarget.dataset.tag });
  },

  updateField(event: any) {
    const field = event.currentTarget.dataset.field;
    this.setData({ [field]: event.detail.value });
  },

  chooseMedia() {
    wx.chooseMedia({
      count: 3,
      mediaType: ["image", "video"],
      sourceType: ["album", "camera"],
      success: (result: any) => {
        const files = result.tempFiles.map((file: any, index: number) =>
          file.fileType === "video" ? `视频 ${index + 1}` : `图片 ${index + 1}`
        );
        this.setData({
          attachments: [...this.data.attachments, ...files].slice(0, 6)
        });
      }
    });
  },

  chooseFile() {
    wx.chooseMessageFile({
      count: 3,
      type: "file",
      success: (result: any) => {
        const files = result.tempFiles.map((file: any) => file.name);
        this.setData({
          attachments: [...this.data.attachments, ...files].slice(0, 6)
        });
      }
    });
  },

  removeAttachment(event: any) {
    const index = Number(event.currentTarget.dataset.index);
    const attachments = this.data.attachments.filter(
      (_item: string, itemIndex: number) => itemIndex !== index
    );
    this.setData({ attachments });
  },

  submitDraft() {
    if (!this.data.title.trim() || !this.data.body.trim()) {
      wx.showToast({ title: "请填写标题和正文", icon: "none" });
      return;
    }

    const draft: PublishDraft = {
      role: "creator",
      kind: this.data.activeKind,
      tag: this.data.activeTag,
      title: this.data.title.trim(),
      body: this.data.body.trim(),
      attachments: this.data.attachments,
      auditState: "pending"
    };

    contentService.saveDraft(draft);
    wx.showModal({
      title: "已保存 Demo 草稿",
      content: "正式版发布前会经过文本、图片和人工审核。",
      showCancel: false,
      success: () => {
        this.setData({
          title: "",
          body: "",
          attachments: [],
          mode: "select"
        });
      }
    });
  },

  selectTaskFilter(event: any) {
    const taskFilter = event.currentTarget.dataset.filter;
    const visibleTasks =
      taskFilter === "all"
        ? this.data.tasks
        : this.data.tasks.filter((task: AnswerTask) => task.state === taskFilter);
    this.setData({ taskFilter, visibleTasks });
  },

  openAnswer(event: any) {
    const id = event.currentTarget.dataset.id;
    const selectedTask = this.data.tasks.find((task: AnswerTask) => task.id === id);
    this.setData({
      mode: "answer",
      selectedTask,
      answerText: ""
    });
  },

  submitAnswer() {
    if (this.data.answerText.trim().length < 20) {
      wx.showToast({ title: "回答至少需要 20 个字", icon: "none" });
      return;
    }

    const id = this.data.selectedTask?.id;
    const tasks = this.data.tasks.map((task: AnswerTask) =>
      task.id === id ? { ...task, state: "answered", deadline: "已提交" } : task
    );
    this.setData({
      tasks,
      visibleTasks: tasks.filter((task: AnswerTask) => task.state === "open"),
      taskFilter: "open",
      mode: "answerer",
      selectedTask: null,
      answerText: ""
    });
    wx.showToast({ title: "回答已提交审核", icon: "none" });
  },

  requestRaise(event: any) {
    const id = event.currentTarget.dataset.id;
    const task = this.data.tasks.find((item: AnswerTask) => item.id === id);
    if (!task || task.requestedRaise) return;

    const request: RewardRequest = {
      questionId: id,
      requestedAmount: task.reward + 2,
      reason: "问题需要更多整理与验证时间",
      state: "pending"
    };
    contentService.requestRewardIncrease(request);

    const tasks = this.data.tasks.map((item: AnswerTask) =>
      item.id === id ? { ...item, requestedRaise: true } : item
    );
    const visibleTasks = tasks.filter((item: AnswerTask) =>
      this.data.taskFilter === "all" ? true : item.state === this.data.taskFilter
    );
    this.setData({ tasks, visibleTasks });

    wx.showModal({
      title: "加价申请已发送",
      content: `已申请将赏金提高到 ${request.requestedAmount} 元，等待提问者处理。`,
      showCancel: false
    });
  },

  openPlaceholder(event: any) {
    wx.showToast({
      title: `${event.currentTarget.dataset.title}将在后续接入`,
      icon: "none"
    });
  }
});
