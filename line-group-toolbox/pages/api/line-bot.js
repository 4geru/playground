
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

  // Echo bot: 受信メッセージをそのまま返信
  const results = await Promise.all(events.map(async (event) => {
    if (event.type === 'message' && event.message.type === 'text') {
      return client.replyMessage(event.replyToken, {
        type: 'text',
        text: event.message.text,
      });
    }
    return Promise.resolve(null);
  }));

  res.status(200).json({ results });
}
