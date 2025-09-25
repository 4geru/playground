"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import liff from '@line/liff';

export default function Home() {
  const [message, setMessage] = useState("LIFF SDKを読み込み中...");
  useEffect(() => {
    setMessage("LIFF SDKを初期化中...");
    liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID || '' })
      .then(() => {
        if (!liff.isLoggedIn()) {
          setMessage("LINEログインが必要です。リダイレクトします...");
          liff.login();
        } else {
          setMessage("LIFF初期化・LINEログイン済み！Share Target Pickerを使えます。");
          setPickerEnabled(true);
        }
      })
      .catch((err) => {
        setMessage("LIFF初期化失敗: " + err.message);
      });
  }, []);

  // ShareTargetPickerボタン押下時のUI変更
  const [pickerEnabled, setPickerEnabled] = useState(false);
  const handleShareTargetPicker = () => {
    if (!pickerEnabled) return;
    liff.shareTargetPicker([
      {
        type: 'text',
        text: 'Hello from LIFF!',
        quoteText: '5BWw6CoaWCdILhwSUersb2ApSxlj0G5RqYfTB0yam48D7xAun9C5irgAhY3ksB5N1njYNY2KUFLv8mowcaL9Mf1asfvao6vVsB1DoxJRUezO_sNEhDruNJ1sIanb8rd1kREmy5k1nNp4ZhVG1mgGXA'
      },
      // {
      //   "type": "image",
      //   "originalContentUrl": "https://literate-fishstick-gj9jpq95g6f949g-3000.app.github.dev/icon01.png",
      //   "previewImageUrl": "https://literate-fishstick-gj9jpq95g6f949g-3000.app.github.dev/icon01.png"
      // }
      // {
      //   "type": "location",
      //   "title": "my location",
      //   "address": "〒102-8282 東京都千代田区紀尾井町1番3号",
      //   "latitude": 35.67966,
      //   "longitude": 139.73669
      // }
      // {
      //   "type": "flex",
      //   "altText": "this is a flex message",
      //   "contents": {
      //     "type": "bubble",
      //     "body": {
      //       "type": "box",
      //       "layout": "vertical",
      //       "contents": [
      //         {
      //           "type": "text",
      //           "text": "hello"
      //         },
      //         {
      //           "type": "text",
      //           "text": "world"
      //         }
      //       ]
      //     }
      //   }
      // }
    ]).then(() => {
      setMessage("Share Target Pickerを起動しました。");
    }).catch((err) => {
      setMessage("Share Target Pickerエラー: " + err.message);
    });
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <div className="mb-4 text-center text-base text-blue-700 font-bold">{message}</div>
          <button
            className="rounded bg-blue-500 text-white px-4 py-2 mb-4"
            onClick={handleShareTargetPicker}
            disabled={!pickerEnabled}
          >
            Share Target Picker
          </button>
        </main>
      </div>
    );
  }

