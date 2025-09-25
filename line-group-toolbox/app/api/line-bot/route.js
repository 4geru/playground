import { Client } from '@line/bot-sdk';
import dotenv from 'dotenv';
dotenv.config();

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN || '',
  channelSecret: process.env.LINE_CHANNEL_SECRET || '',
};

const client = new Client(config);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return new Response('Bad Request: Invalid JSON', { status: 400 });
  }
  const events = body?.events;
  if (!events) {
    return new Response('Bad Request: No events', { status: 400 });
  }

  const results = await Promise.all(events.map(async (event) => {
    // グループでメンションを受け取った時
    if (
      event.type === 'message' &&
      event.message.type === 'text' &&
      event.message.mention &&
      event.message.mention.mentionees &&
      Array.isArray(event.message.mention.mentionees)
    ) {
      const isMentioned = event.message.mention.mentionees.some(
        (m) => m.isSelf === true
      );
      if (isMentioned) {
        await client.replyMessage(event.replyToken, {
          type: 'text',
          text: '呼んだ？'
        });
        return 'mentioned';
      }
    }
    // ユーザーから直接メッセージを受け取った時
    if (
      event.type === 'message' &&
      event.message.type === 'text' &&
      event.source.type === 'user'
    ) {
      const baseUrl = `https://literate-fishstick-gj9jpq95g6f949g-3000.app.github.dev`;
      await client.replyMessage(event.replyToken, [
          {
            type: 'text',
            text: '呼んだ？',
            sender: {
              name: '天使',
              iconUrl: `${baseUrl}/icon01.png`
            }
          },
          {
            type: 'text',
            text: '呼んだ？',
            sender: {
              name: '悪魔',
              iconUrl: `${baseUrl}/icon02.png`
            }
          }
      ]);
      return 'user';
    }
    return null;
  }));

  return new Response(JSON.stringify({ results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
