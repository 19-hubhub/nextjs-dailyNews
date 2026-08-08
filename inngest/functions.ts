import { Resend } from "resend";

import { fetchAllNews, formatNewsSummary } from "@/lib/rss-utils";

import { inngest } from "./client";

const resend = new Resend(process.env.RESEND_API_KEY);

export const dailyNewsletter = inngest.createFunction(
  {
    id: "daily-newsletter",
    name: "Send Daily AI News Brief",
    retries: 2,
    triggers: { cron: "TZ=Asia/Shanghai 0 8 * * *" },
  },
  async ({ step }) => {
    // 1. 抓取所有 RSS 源的新闻
    const news = await step.run("Fetch RSS news", async () =>
      fetchAllNews()
    );

    // 2. 生成日报（纯文本 + HTML）
    const { summary, html } = await step.run("Format newsletter", () =>
      formatNewsSummary(news)
    );

    // 3. 从 Resend 订阅列表拉取联系人并群发
    const sent = await step.run("Send emails", async () => {
      const audienceId = process.env.RESEND_AUDIENCE_ID;
      if (!audienceId) {
        throw new Error("RESEND_AUDIENCE_ID is not set");
      }

      const list = await resend.contacts.list({ audienceId });
      const contacts = list.data?.data ?? [];
      const emails = contacts
        .filter((contact) => !contact.unsubscribed)
        .map((contact) => contact.email);

      const results: {
        email: string;
        messageId: string | null;
        error: string | null;
      }[] = [];

      for (const email of emails) {
        const { data, error } = await resend.emails.send({
          from: "onboarding@resend.dev",
          to: email,
          subject: `📰 Daily AI News Brief — ${new Date().toLocaleDateString(
            "en-CA"
          )}`,
          text: summary,
          html,
        });
        results.push({
          email,
          messageId: data?.id ?? null,
          error: error?.message ?? null,
        });
      }

      return results;
    });

    return {
      newsCount: news.length,
      sent,
    };
  }
);
