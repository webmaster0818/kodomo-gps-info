import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'TikTokの子どもの制限｜13歳以上の年齢条件・18歳未満の初期設定（1日1時間・夜の通知停止・DM）とペアレンタルコントロールを公式で確認【2026年12月】',
  description:
    '子どもの TikTok に制限をかける方法を TikTok 公式のヘルプと保護者向けガイドで整理しています。利用できる年齢、13〜15歳・16〜17歳の初期設定の違い、保護者が使えるペアレンタルコントロール（ファミリーペアリング）でできることと設定手順をまとめています。',
  keywords: ['TikTok 子供 制限', 'TikTok ペアレンタルコントロール', 'TikTok ファミリーペアリング', 'TikTok 何歳から', 'TikTok 視聴時間 制限'],
};

const CHECKED = '2026年12月8日確認';
const FAQ = (id: string) => `https://www.tiktok.com/support/faq_detail?id=${id}`;

const rows: [string, string, string][] = [
  ['1日の視聴時間', '初期状態でオン・上限1時間（13〜17歳）', '同左'],
  ['プッシュ通知の停止', '21:00〜翌8:00（変更不可）', '22:00〜翌8:00（変更不可）'],
  ['アカウントの公開範囲', '初期設定で非公開（18歳未満）', '初期設定で非公開（18歳未満）'],
  ['ダイレクトメッセージ', '使えない（グループチャットを含む）', '使える'],
  ['コメントできる相手', '「友達」に固定（変更不可）', '公開アカウントは初期設定「誰でも」・非公開は「フォロワー」'],
  ['ダウンロード・デュエット・リミックス', 'オフ（変更不可）', '公開アカウントは初期設定「友達」で「誰でも」に変更可'],
  ['LIVE 配信・ギフト', '使えない（18歳以上）', '使えない（18歳以上）'],
];

const faqData = [
  {
    q: 'TikTok は何歳から使えますか？',
    a: 'TikTok の利用規約（日本語版）では、本サービスは13歳以上の方のみが利用できると定められています。保護者向けガイドでも、TikTok を使うには13歳以上である必要があり、一部の地域では最低利用年齢が異なる場合があると案内されています（2026年12月8日確認）。',
  },
  {
    q: '18歳未満は1日1時間しか使えないのですか？',
    a: 'TikTok ヘルプセンターでは、13〜17歳の場合「1日の視聴時間」の設定が初期状態でオンになっており、1日の上限は1時間に設定されていると案内されています。上限に達するとパスコードの入力を求められ、入力すれば視聴を続けられます。利用を確実に止めたい場合は、保護者がペアレンタルコントロールで時間を設定し、延長用のパスコードを保護者が管理します。',
  },
  {
    q: '保護者が子どもの TikTok を管理するには何が必要ですか？',
    a: '保護者の TikTok アカウントと子どものアカウントを、ペアレンタルコントロール（ファミリーペアリング）でリンクします。プロフィール →［☰］→［設定とプライバシー］→［ペアレンタルコントロール］から、保護者側と子ども側でそれぞれ「親」「お子様」を選んで画面の手順どおりにリンクします。',
  },
  {
    q: '子どもが自分で制限を外すことはできますか？',
    a: 'TikTok ヘルプセンターでは、子どもは制限を強めることはできますが、保護者が設定した制限を緩めることはできないと説明されています。ただし、リンクの解除などは保護者に通知が届く仕組みです。別の端末や別のアカウントへの備えとして、スマホ側の利用時間の制限もあわせて使うことをおすすめします。',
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

export default function TiktokKodomoSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'TikTokの子どもの制限', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'TikTokの子どもの制限' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">SNS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの TikTok に制限をかける方法</h1>
          <p className="text-g600 text-lg">TikTok の年齢条件、18歳未満のアカウントの初期設定、保護者が使えるペアレンタルコントロールを、TikTok 公式のヘルプセンターと保護者向けガイドで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：初期設定に加えて、保護者のペアレンタルコントロールで時間と連絡相手を決めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>年齢</strong>：TikTok の利用規約では13歳以上が条件です。</li>
              <li>・<strong>初期設定</strong>：13〜17歳は1日の視聴時間の上限が1時間に設定され、夜間はプッシュ通知が止まります。ただし、上限はパスコードを入れると延長できます。</li>
              <li>・<strong>保護者の設定</strong>：ペアレンタルコントロールでリンクすると、保護者が1日の視聴時間・休憩タイム・DM を送れる相手・検索の可否などを決められ、子どもはその制限を緩められません。</li>
            </ul>
          </div>

          <h2 className="section-title">18歳未満のアカウントの初期設定（13〜15歳と16〜17歳の違い・当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">13〜15歳</th>
                  <th className="p-3 text-left border-b-2 border-blue">16〜17歳</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, y, o]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{y}</td>
                    <td className="p-3 text-g700">{o}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">出典：TikTok ヘルプセンター {a(FAQ('7543597459155687941'), '視聴時間')}・{a(FAQ('7543604790358448646'), 'プッシュ通知のスケジュール')}・{a(FAQ('7611839632052853259'), '10代のアカウントの初期設定')}・{a(FAQ('7543604790438451768'), 'LIVE の年齢条件')}・{a('https://www.tiktok.com/safety/ja-JP/tools-and-guides/guardians-guide', '保護者向けガイド')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">夜間の通知停止は、保護者がほかの時間帯を追加することもできますが、重なる場合は初期設定の時間帯が優先されます。たとえば13歳の子どもに22時〜8時を設定しても、初期設定の21時〜8時が適用されます。</p>

          <h2 className="section-title">ペアレンタルコントロールで保護者ができること</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>時間</strong>：1日の視聴時間の設定（すべての端末に適用）、延長用パスコードの発行、曜日・時間帯ごとの休憩タイム、通知をミュートする時間帯の追加、過去3週間分までの視聴時間の確認。</li>
            <li>・<strong>見る内容</strong>：キーワードフィルター、制限モード、検索を使えるかどうか、子どもが管理しているトピックの確認。</li>
            <li>・<strong>人とのつながり</strong>：アカウントの公開・非公開、DM を送れる相手、コメントできる相手、「いいね」した投稿を見られる相手、デュエットなどの再利用、フォロー中・フォロワー・ブロック済みの一覧の確認。</li>
            <li>・<strong>通知</strong>：リンクの解除などの通知、子どもが報告したときに保護者へ通知が届く設定。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">制限モードと1日の視聴時間の制限を使うと、子どもはログアウトやアカウントの切り替えができなくなると案内されています。STEM フィードや保護者からのブロックなど、一部の機能は地域によって使えない場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(FAQ('7543604781667867142'), 'TikTok ヘルプセンター「ペアレンタルコントロール」')}（{CHECKED}）</p>

          <h2 className="section-title">ペアレンタルコントロールの設定手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>保護者と子どもが、それぞれの端末で TikTok にログインします。</li>
            <li>プロフィール →［☰］→［設定とプライバシー］→［ペアレンタルコントロール］→［続行］をタップします。</li>
            <li>保護者の端末では「親」、子どもの端末では「お子様」を選んで［次へ］をタップし、画面の手順に沿ってアカウントをリンクします。</li>
            <li>リンクできたら、保護者の端末で視聴時間や DM などの設定を決めます。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a(FAQ('7543604781667867142'), 'TikTok ヘルプセンター「ペアレンタルコントロール」')}（{CHECKED}）</p>

          <h2 className="section-title">スマホ側でも TikTok を制限する</h2>
          <p className="text-sm text-g700 mb-3">TikTok の設定はアカウントにかかります。端末ごとに止めたい場合は、Android はファミリーリンクのアプリの制限、iPhone はスクリーンタイムで TikTok やソーシャルメディアのカテゴリに上限をかけます。各機能の違いは「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」と「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">子どものスマホ依存対策アプリ</Link>」で、ショート動画の見すぎ全般は「<Link href="/knowledge/youtube-jikan-seigen/" className="text-blue underline">YouTubeの時間制限</Link>」「<Link href="/knowledge/instagram-jikan-seigen/" className="text-blue underline">インスタの時間制限</Link>」で紹介しています。</p>
          <p className="text-sm text-g700 mb-8">なお、TikTok のサポートページには更新日の表示がありません。本ページの内容は確認日時点の表示に基づくものであり、日本の端末で実際にどの機能が使えるかは、アプリの設定画面でご確認ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a('https://www.tiktok.com/legal/page/row/terms-of-service/ja', 'TikTok 利用規約')}・{a('https://www.tiktok.com/safety/ja-JP/tools-and-guides/guardians-guide', 'TikTok 保護者向けガイド')}ほか上記（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/instagram-jikan-seigen/" className="btn-primary">インスタの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
