export type ContentKind = "knowledge" | "question" | "chat" | "errand";
export type AnswerState = "answered" | "unanswered" | "settled";
export type AuditState = "draft" | "pending" | "approved" | "rejected";
export type PaymentState = "disabled" | "pending" | "paid";
export type UserRole = "creator" | "answerer";

export interface FeatureEntry {
  id: string;
  title: string;
  note: string;
  glyph: string;
  tone: string;
}

export interface KnowledgePost {
  id: string;
  tag: string;
  title: string;
  summary: string;
  author: string;
  answerState: AnswerState;
  paid: boolean;
  price?: number;
  views: number;
  likes: number;
  coins: number;
  liked: boolean;
  favorited: boolean;
  thumbnailTone: string;
  thumbGlyph: string;
}

export interface ChatPost {
  id: string;
  type: "post" | "ad" | "errand";
  category: string;
  author: string;
  avatar: string;
  time: string;
  title: string;
  body: string;
  likes: number;
  comments: number;
  liked: boolean;
  favorited: boolean;
  imageTones?: string[];
  from?: string;
  to?: string;
  fee?: number;
  status?: string;
}

export interface PublishDraft {
  role: UserRole;
  kind: ContentKind;
  tag: string;
  title: string;
  body: string;
  attachments: string[];
  auditState: AuditState;
}

export interface RewardRequest {
  questionId: string;
  requestedAmount: number;
  reason: string;
  state: "pending" | "accepted" | "rejected";
}

export interface AnswerTask {
  id: string;
  tag: string;
  title: string;
  reward: number;
  deadline: string;
  state: "open" | "answered";
  requestedRaise: boolean;
}
