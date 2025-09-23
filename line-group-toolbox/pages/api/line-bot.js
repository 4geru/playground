
import { Client, middleware } from '@line/bot-sdk';
import dotenv from 'dotenv';
dotenv.config();

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN || '',
  channelSecret: process.env.LINE_CHANNEL_SECRET || '',
};

const client = new Client(config);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  // LINE webhook event
  const events = req.body.events;
  if (!events) {
    res.status(400).send('Bad Request');
    return;
  }

  // メンションが含まれるメッセージのみ返信
  const results = await Promise.all(events.map(async (event) => {
    console.log({event})
    // グループでメンションを受け取った時
    if (
      event.type === 'message' &&
      event.message.type === 'text' &&
      event.message.mention &&
      event.message.mention.mentionees &&
      Array.isArray(event.message.mention.mentionees)
    ) {
      // mentionees の中に isSelf: true があれば bot へのメンション
      const isMentioned = event.message.mention.mentionees.some(
        (m) => m.isSelf === true
      );
      if (isMentioned) {
        return client.replyMessage(event.replyToken, {
          type: 'text',
          text: '呼んだ？'
        });
      }
    }
    // ユーザーから直接メッセージを受け取った時
    if (
      event.type === 'message' &&
      event.message.type === 'text' &&
      event.source.type === 'user'
    ) {
      const baseUrl = `https://literate-fishstick-gj9jpq95g6f949g-3000.app.github.dev`;
      console.log({baseUrl})
      return client.replyMessage(event.replyToken, [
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
    }

    return Promise.resolve(null);
  }));

  res.status(200).json({ results });
}
