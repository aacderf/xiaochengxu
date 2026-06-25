import {
  answerTasks,
  chatPosts,
  hotTopics,
  knowledgeFeatures,
  knowledgePosts
} from "../mock/data";
import {
  AnswerState,
  AnswerTask,
  ChatPost,
  FeatureEntry,
  KnowledgePost,
  PublishDraft,
  RewardRequest
} from "../types/index";

const clone = <T>(data: T): T => JSON.parse(JSON.stringify(data));

export const contentService = {
  listFeatures(): FeatureEntry[] {
    return clone(knowledgeFeatures);
  },

  listHotTopics(): string[] {
    return clone(hotTopics);
  },

  listKnowledge(filter: "all" | AnswerState = "all", keyword = ""): KnowledgePost[] {
    const normalized = keyword.trim().toLowerCase();
    return clone(knowledgePosts).filter((post) => {
      const matchesFilter = filter === "all" || post.answerState === filter;
      const matchesKeyword =
        !normalized ||
        `${post.title}${post.summary}${post.tag}`.toLowerCase().includes(normalized);
      return matchesFilter && matchesKeyword;
    });
  },

  listChat(category = "全部", keyword = ""): ChatPost[] {
    const normalized = keyword.trim().toLowerCase();
    return clone(chatPosts).filter((post) => {
      const matchesCategory = category === "全部" || post.category === category;
      const matchesKeyword =
        !normalized ||
        `${post.title}${post.body}${post.category}`.toLowerCase().includes(normalized);
      return matchesCategory && matchesKeyword;
    });
  },

  listAnswerTasks(): AnswerTask[] {
    return clone(answerTasks);
  },

  saveDraft(draft: PublishDraft): PublishDraft {
    wx.setStorageSync("latestPublishDraft", draft);
    return clone(draft);
  },

  requestRewardIncrease(request: RewardRequest): RewardRequest {
    wx.setStorageSync(`rewardRequest:${request.questionId}`, request);
    return clone(request);
  }
};
