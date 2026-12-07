import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どもにSpotifyを使わせるときの設定｜13歳以上の年齢条件・Premium Family（月額1,880円・最大6アカウント）・Spotify Kids・露骨な表現のフィルターを公式で確認【2026年12月】',
  description:
    '子どもが Spotify を使うときの年齢条件と設定を、Spotify 公式の利用規約・料金ページ・サポートで整理しています。日本の Premium Family の月額と人数、Spotify Kids、露骨な表現を含むコンテンツのフィルター、管理対象アカウントの日本での提供状況をまとめています。',
  keywords: ['Spotify 子供', 'Spotify Kids', 'Spotify ファミリープラン 子供', 'Spotify 年齢制限', 'Spotify 露骨な表現'],
};

const CHECKED = '2026年12月8日確認';
const SP = (slug: string) => `https://support.spotify.com/jp/article/${slug}/`;

const rows: [string, string, string][] = [
  ['対象', '13歳以上（未成年は保護者の同意が必要）', 'Premium Family の加入世帯の子ども'],
  ['アプリ', 'Spotify（通常のアプリ）', 'Spotify Kids（専用アプリ）'],
  ['内容の管理', '主契約者がメンバーごとに露骨な表現のオン・オフ、ビデオと Canvas のオン・オフを設定', '保護者が Kids アカウントの作成・削除、プレイリストのシェア、再生のブロックを管理（設定は暗証番号で保護）'],
  ['アカウント数', 'Premium Family の最大6アカウントの1つ', '同左（Kids アカウントも6つの枠の1つ）'],
];

const faqData = [
  {
    q: 'Spotify は何歳から使えますか？',
    a: 'Spotify の利用規約（日本、2025年8月26日更新）では、13歳以上（または居住国における同等の最低年齢）であること、居住国で未成年者の場合は親または保護者の同意を得ていることが条件です。未成年の場合は、親または保護者が本人に代わって規約を締結する必要があると定められています（2026年12月8日確認）。',
  },
  {
    q: '13歳未満の子どもは Spotify を使えませんか？',
    a: '最低年齢に満たない人はユーザーとして登録できません。日本の Premium Family では、専用アプリの Spotify Kids を利用できると料金ページに記載されています。海外で提供されている13歳未満向けの「管理対象アカウント」は、2026年7月15日の Spotify の発表で示された提供国16か国に日本は含まれておらず、日本語サポートの該当ページも確認日時点で表示されませんでした。',
  },
  {
    q: '子どもに歌詞が過激な曲を聴かせない設定はありますか？',
    a: '「露骨な表現を含むコンテンツを許可」をオフにすると、Explicit タグの付いたコンテンツはグレー表示になり、再生できず自動でスキップされます。Premium Family の主契約者は、アカウントページでメンバーを選んで、この設定をメンバーごとに変更できます。ただし、タグは著作権保有者からの情報に基づくため、すべての曲が判定されているとは限りません。',
  },
  {
    q: '無料プランでも子どもの設定はできますか？',
    a: '露骨な表現の設定は、各自のアプリの［設定とプライバシー］から変更できます。主契約者がメンバーの設定を管理する機能と Spotify Kids は、料金ページで Premium Family の特典として案内されています。',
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

export default function SpotifyKodomoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どもにSpotifyを使わせるときの設定', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どもにSpotifyを使わせるときの設定' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">音楽アプリ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもに Spotify を使わせるときの年齢条件と設定</h1>
          <p className="text-g600 text-lg">Spotify の年齢条件、Premium Family と Spotify Kids、露骨な表現のフィルターを、Spotify 公式の利用規約・料金ページ・サポートで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：13歳以上は保護者の同意のうえで通常のアプリ、13歳未満は Premium Family の Spotify Kids です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>年齢</strong>：利用規約では13歳以上が条件で、未成年は親または保護者の同意が必要です。</li>
              <li>・<strong>Premium Family</strong>：日本の料金ページでは月額￥1,880で、一緒に住む家族の最大6アカウント（Premium または Kids）を使えます。</li>
              <li>・<strong>内容の管理</strong>：主契約者はメンバーごとに露骨な表現を含むコンテンツをオフにできます。</li>
            </ul>
          </div>

          <h2 className="section-title">13歳以上のメンバーと Spotify Kids の違い（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">Premium Family のメンバー（13歳以上）</th>
                  <th className="p-3 text-left border-b-2 border-blue">Spotify Kids</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, m, kids]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{m}</td>
                    <td className="p-3 text-g700">{kids}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">出典：{a('https://www.spotify.com/jp/legal/end-user-agreement/', 'Spotify 利用規約（2025年8月26日更新）')}・{a('https://www.spotify.com/jp/premium/', 'Spotify Premium（料金ページ）')}・サポート {a(SP('family-plan'), 'Premium Family')}・{a(SP('spotify-kids'), 'Spotify Kids')}・{a(SP('explicit-content'), '露骨な表現を含むコンテンツ')}・{a(SP('video-settings'), 'ビデオの設定')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">料金ページの￥1,880 に税込の表記はありませんでした。最新の料金と条件は、申し込み前に料金ページでご確認ください。Spotify Kids でも、保護者がシェアしたプレイリストの曲は露骨な表現を含むものもすべて子どもに表示されると案内されています。</p>

          <h2 className="section-title">露骨な表現を含むコンテンツをオフにする手順</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>スマホ（本人の端末）</strong>：プロフィール画像 →［設定とプライバシー］→［コンテンツと表示］→［露骨な表現を含むコンテンツを許可］をオフにします。</li>
            <li>・<strong>パソコン</strong>：［設定］→［露骨な表現を含むコンテンツの再生を許可する］をオフにします。</li>
            <li>・<strong>Premium Family の主契約者</strong>：Premium Family プランのアカウントページでメンバーを選び、そのメンバーの設定をオフにします。メンバーの「ビデオと Canvas」もオン・オフできます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：サポート {a(SP('explicit-content'), '露骨な表現を含むコンテンツ')}・{a(SP('video-settings'), 'ビデオの設定')}（{CHECKED}）</p>

          <h2 className="section-title">13歳未満向けの管理対象アカウントは日本では未確認です</h2>
          <p className="text-sm text-g700 mb-3">Spotify は、Premium Family の保護者が13歳未満の子ども向けに作る「管理対象アカウント」を海外で提供しています。2026年7月15日の発表で示された提供国は、アルゼンチン・オーストラリア・ブラジル・コロンビア・デンマーク・フランス・ドイツ・イタリア・メキシコ・オランダ・ニュージーランド・ポルトガル・スペイン・スウェーデン・米国・英国の16か国で、日本は含まれていません。日本語サポートの管理対象アカウントのページも、確認日時点では表示されませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://newsroom.spotify.com/2026-07-15/managed-accounts-for-families-expansion/', 'Spotify Newsroom（2026年7月15日）')}（{CHECKED}）</p>

          <p className="text-sm text-g700 mb-8">スマホでの利用時間は Spotify では管理できないため、Android はファミリーリンク、iPhone はスクリーンタイムで制限します。各機能は「<Link href="/knowledge/parental-control/" className="text-blue underline">ペアレンタルコントロールとは</Link>」、家庭のルールの例は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：上記の Spotify 公式ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールとは</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-accent">YouTubeの時間制限</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
