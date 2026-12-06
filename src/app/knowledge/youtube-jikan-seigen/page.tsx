import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'YouTubeの時間制限のかけ方｜YouTube Kidsのタイマー・ショート動画の上限・ファミリーリンク・スクリーンタイムを公式ヘルプで比較【2026年12月】',
  description:
    '子どもの YouTube に時間制限をかける方法を公式ヘルプで整理しています。YouTube Kids のタイマー、管理対象アカウントのショート フィード上限、休憩・おやすみ時間の通知、ファミリーリンクとスクリーンタイムでの制限を、止まり方の違いで比較しています。',
  keywords: ['YouTube 時間制限', 'YouTube 時間制限 子供', 'YouTube Kids タイマー', 'YouTube ショート 時間制限', 'YouTube 休憩 リマインダー'],
};

const CHECKED = '2026年12月7日確認';
const YT = (id: string) => `https://support.google.com/youtube/answer/${id}?hl=ja`;

const methods: [string, string, string, string][] = [
  ['YouTube Kids のタイマー', '主に13歳未満（YouTube Kids アプリ）', '時間になるとアプリがロックされます', '保護者が設定画面から終了するまで再開できません'],
  ['ショート フィードの上限（管理対象アカウント）', '保護者が管理するアカウント', 'その日の残りはショート フィードをスクロールできません', '毎朝自動でリセット。通常の動画には上限がかかりません'],
  ['休憩・おやすみ時間の通知', '13〜17歳は初期設定でオン', '通知が出るだけで、視聴は続けられます', '自分で閉じられるため、強制力はありません'],
  ['ファミリーリンクのアプリの上限', '子どもが Android（7.0以降）', 'YouTube アプリが1日の上限で使えなくなります', 'すべての Android・ChromeOS 端末の合計にかかります'],
  ['iPhone のスクリーンタイム', '子どもが iPhone・iPad', 'カテゴリ（エンターテインメントなど）の許容時間で制限します', '新しいバージョンではカテゴリ単位。以前のバージョンでは App使用時間の制限'],
];

const faqData = [
  {
    q: 'YouTube アプリだけで子どもの視聴時間を制限できますか？',
    a: 'YouTube Kids アプリにはタイマーがあり、設定時間になるとアプリがロックされます。通常の YouTube アプリでは、保護者が管理する子どものアカウントでショート フィードの1日の上限を設定できますが、通常の動画の視聴時間全体を止める機能は公式ヘルプでは確認できませんでした（2026年12月7日確認）。動画全体を止めたい場合は、ファミリーリンクやスクリーンタイムで YouTube アプリ自体に上限をかけます。',
  },
  {
    q: 'YouTube Kids のタイマーは何分まで設定できますか？',
    a: '公式ヘルプでは、スライドバーまたは＋・−のアイコンで制限時間を設定すると案内されていますが、設定できる最短・最長の時間は記載されていません。',
  },
  {
    q: '休憩のリマインダーは子どもが自分で消せますか？',
    a: 'はい。休憩のリマインダーやおやすみ時間の通知は表示されるだけで、閉じれば視聴を続けられます。13〜17歳のユーザーは初期設定でオンになっています。アプリを閉じる、ログアウトする、端末を変える、30分以上一時停止するとタイマーはリセットされます。',
  },
  {
    q: 'ショート動画だけを制限できますか？',
    a: '保護者が管理する子どものアカウントでは、ファミリー センターの［時間管理］タブでショート フィードの1日の上限を設定できます。上限に達すると、その日の残りの時間はショート フィードをスクロールできなくなり、上限は毎朝自動的にリセットされます。自動再生とショート動画の自動スクロールを無効にする設定もあります。',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const a = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue underline">{label}</a>
);

export default function YoutubeJikanSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'YouTubeの時間制限のかけ方', datePublished: '2026-12-07', dateModified: '2026-12-07', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'YouTubeの時間制限のかけ方' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">動画</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの YouTube に時間制限をかける方法</h1>
          <p className="text-g600 text-lg">YouTube・YouTube Kids の機能と、スマホ側（ファミリーリンク・スクリーンタイム）の制限を、YouTube・Google・Apple の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：動画全体を止めるならスマホ側、ショート動画だけなら YouTube の設定です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>小さい子ども</strong>：YouTube Kids のタイマーを使うと、時間になったときにアプリがロックされます。</li>
              <li>・<strong>ショート動画の見すぎ</strong>：保護者が管理するアカウントなら、ファミリー センターでショート フィードの1日の上限を設定できます。</li>
              <li>・<strong>YouTube 全体の時間</strong>：Android はファミリーリンクのアプリの上限、iPhone はスクリーンタイムで YouTube アプリそのものを制限します。休憩・おやすみ時間の通知は表示されるだけで、止める力はありません。</li>
            </ul>
          </div>

          <h2 className="section-title">5つの方法の比較（当サイト整理）</h2>
          <p className="text-sm text-g700 mb-3">公式ヘルプの記載をもとに、「時間になったら何が起きるか」で当サイトが比べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">時間になると</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意点</th>
                </tr>
              </thead>
              <tbody>
                {methods.map(([m, t, s, n]) => (
                  <tr key={m} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{m}</td>
                    <td className="p-3 text-g700">{t}</td>
                    <td className="p-3 text-g700">{s}</td>
                    <td className="p-3 text-g700">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：以下の各節の公式ヘルプ（{CHECKED}）</p>

          <h2 className="section-title">YouTube Kids のタイマー</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>YouTube Kids アプリの設定アイコン（鍵のマーク）をタップします。</li>
            <li>表示されたかけ算を解くか、設定したパスコードを入力します。</li>
            <li>［タイマーを設定］を選び、スライドバーまたは＋・−のアイコンで制限時間を決めて［タイマーを開始］をタップします。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">制限時間に達すると「時間だよ、またね！」と表示され、アプリがロックされます。保護者が手動でアプリを止める必要はありません。再開するには、設定からタイマーを終了するか新しいタイマーを開始します。設定できる時間の範囲は公式ヘルプに記載がありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/youtubekids/answer/6130558?hl=ja', 'YouTube Kids ヘルプ「利用時間を制限する」')}（{CHECKED}）</p>

          <h2 className="section-title">管理対象アカウントのショート フィードの上限</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・ファミリー センターで子どものアカウントを選び、［時間管理］タブでショート フィードの1日の上限を設定します。</li>
            <li>・上限に達すると子どもにメッセージが表示され、その日の残りの時間はショート フィードをスクロールできなくなります。上限は毎朝自動的にリセットされます。</li>
            <li>・同じタブで、13歳以上の管理対象アカウントの休憩・おやすみ時間の通知のタイマーも設定できます。</li>
            <li>・［自動再生とショート動画の自動スクロールを無効にする］を選ぶこともできます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/youtubekids/answer/13877231?hl=ja', 'YouTube 保護者向けツールに関するサポート「使用制限と会話のトピック」')}・{a(YT('15253498'), 'YouTube ヘルプ「管理対象の 10 代のアカウント」')}（{CHECKED}）</p>

          <h2 className="section-title">休憩・おやすみ時間の通知（18歳未満の初期設定）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>休憩のリマインダー</strong>：プロフィール写真→［設定］→［全般］→［休憩を取るように通知する］で頻度を選びます。13〜17歳は初期設定でオン、18歳以上はオフです。アプリを閉じる、ログアウト、端末の切り替え、30分以上の一時停止でタイマーはリセットされます。</li>
            <li>・<strong>おやすみ時間の通知</strong>：［設定］→［全般］→［おやすみ時間になったら通知する］で開始・終了時刻を選びます。13〜17歳は初期設定でオンです。［再度通知する］で15分後にもう一度通知されます。</li>
            <li>・<strong>自動再生</strong>：13〜17歳は初期設定でオフです。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：YouTube ヘルプ {a(YT('9012523'), '休憩のリマインダー')}・{a(YT('9884905'), 'おやすみ時間の通知')}・{a(YT('6327615'), '自動再生')}（{CHECKED}）</p>

          <h2 className="section-title">スマホ側で YouTube アプリを制限する</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>Android（ファミリーリンク）</strong>：ファミリーリンク アプリの［利用時間］→［アプリの制限］で YouTube を選び、［利用時間の上限を設定］で時間と分を選びます。Android 7 以降（または ChromeOS 83 以降）で使え、子どものすべての Android・ChromeOS 端末にかかります。</li>
            <li>・<strong>iPhone（スクリーンタイム）</strong>：新しいペアレンタルコントロールでは「許容時間」で、「エンターテインメント」「ゲーム」「ソーシャルメディア」などのカテゴリごとに使える時間を管理します。ファミリーの中にアップデートできない端末がある場合は、以前のバージョンのスクリーンタイム（App使用時間の制限）を使えます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://support.google.com/families/answer/15957417?hl=ja', 'Google For Families ヘルプ「アプリの制限時間を設定する」')}・Apple {a('https://support.apple.com/ja-jp/guide/child-safety/azgjjn208bw9/web', 'スクリーンタイムのスケジュールと許容時間を設定する')}・{a('https://support.apple.com/ja-jp/108806', 'スクリーンタイムでお子様を守る')}（{CHECKED}）</p>

          <h2 className="section-title">データ：子どものネット利用の中心は動画視聴</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の「令和7年度 青少年のインターネット利用環境実態調査」（令和8年3月公表）では、インターネットの利用内容で動画視聴が上位でした。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・小学生（10歳以上）88.8%・中学生 92.0%・高校生 95.3%（青少年本人の回答）</li>
            <li>・0〜9歳の低年齢層 93.4%（保護者の回答）</li>
            <li>・インターネットの平均利用時間：青少年 約5時間27分（小学生〔10歳以上〕約3時間54分）、低年齢層 約2時間18分</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a('https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/', 'こども家庭庁「青少年のインターネット利用環境実態調査」調査結果（概要）')} 概要7・8・10（{CHECKED}）。平均利用時間はインターネット全体の時間で、YouTube だけの時間ではありません。青少年は本人、低年齢層は保護者の回答のため、そのままは比べられません。</p>
          <p className="text-sm text-g700 mb-8">利用時間の決め方の例は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」、スマホ全体の使いすぎ対策は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホ依存対策に使える無料の公式機能</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の YouTube・Google・Apple の公式ヘルプ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定方法</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
