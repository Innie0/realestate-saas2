import { getStarterProComparisonAnswer, MONEY_BACK_DAYS, MONTHLY_RESEARCH_CREDITS } from '@/lib/pricing';

export type MarketingFaqItem = {
  question: string;
  answer: string;
};

export const MARKETING_FAQ_ITEMS: MarketingFaqItem[] = [
  {
    question: 'What do I get when I look up an address?',
    answer:
      "The owner's name from county records, their phone numbers (mobile and landline when available) and email addresses, plus property details like beds, baths, square footage, tax and sale history. Phone numbers come with Do Not Call flags where available.",
  },
  {
    question: 'How is this different from RPR?',
    answer:
      "RPR shows owner names and property data, but not owner phone numbers or emails. Agents usually export names from RPR and run them through a separate skip tracing service. Oikaro does both in one search, and adds a CMA on the same address.",
  },
  {
    question: 'How much does it cost?',
    answer: getStarterProComparisonAnswer(),
  },
  {
    question: 'Is there a free trial?',
    answer: `No free trial, but there's a ${MONEY_BACK_DAYS}-day money-back guarantee. You pay for your first month up front and get all ${MONTHLY_RESEARCH_CREDITS} credits right away. If it's not for you, email support@oikaro.com within ${MONEY_BACK_DAYS} days of your first payment and we'll refund it in full, no questions asked.`,
  },
  {
    question: 'Do repeat searches use credits?',
    answer:
      "No. Results for an address you've already looked up are saved for a while, so opening them again doesn't use another credit.",
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      "Yes. Cancel anytime with no fee from Plan & Credits → Manage billing. You keep access until the end of your billing period. Extra credits you bought stay on your account.",
  },
  {
    question: 'Is my data secure?',
    answer:
      "Yes. Your data is encrypted in transit and at rest, hosted on Supabase with row-level security. Payments are handled by Stripe; we never store card numbers. We don't sell your data.",
  },
  {
    question: 'Can I call or text the numbers I find?',
    answer:
      "You're responsible for following Do Not Call and telemarketing rules (like the TCPA) in your state. Check the Do Not Call flags before cold calling, and don't send automated texts without consent.",
  },
];
