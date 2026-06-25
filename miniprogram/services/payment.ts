import { PaymentState } from "../types/index";

export interface DemoPaymentResult {
  state: PaymentState;
  message: string;
}

export const paymentService = {
  async unlockKnowledge(): Promise<DemoPaymentResult> {
    return {
      state: "disabled",
      message: "Demo 尚未接入微信支付，正式版将在云函数创建订单后调用支付。"
    };
  }
};
