import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '楽天モバイル「最強こども割」とは｜対象年齢・割引額（最大440円）・適用方法・最強家族割との併用を公式で確認【2026年11月】',
  description:
    '楽天モバイルの「最強こども割」の対象年齢（13歳の誕生月前月まで）、割引額、Rakuten Link アプリでの適用手順、最強家族割と併用した場合の月額、18歳未満に必要なフィルタリングの料金を、公式ページで確認して整理しています。',
  keywords: ['最強こども割', '楽天モバイル 最強こども割', '最強こどもプログラム', '楽天モバイル 子供', '楽天モバイル キッズ'],
};

const CHECKED = '2026年11月30日確認';

type Row = { tier: string; base: number; family: number };
const rows: Row[] = [
  { tier: '3GBまで', base: 1078, family: 968 },
  { tier: '3GB超〜20GB', base: 2178, family: 2068 },
  { tier: '20GB超', base: 3278, family: 3168 },
];
const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;
const kidsDiscount = (tier: string) => (tier === '3GBまで' ? 440 : 110);

const faqData = [
  {
    q: '最強こども割は何歳まで使えますか？',
    a: '楽天モバイルの公式ページでは「13歳の誕生月前月まで適用」と案内されています。お子さま名義での契約と Rakuten Link アプリが必要です。13歳から22歳までは、別の割引「最強青春割」（月110円引き・23歳の誕生月前月まで）の対象になります（2026年11月30日確認）。',
  },
  {
    q: '割引額はいくらですか？',
    a: 'データ利用量が3GBまでの月は税込440円、3GBを超えた月は税込110円が割引されます。Rakuten最強U-NEXT を契約している場合は、データ利用量に関係なく110円引きです。',
  },
  {
    q: '申し込みは必要ですか？',
    a: '必要です。プランの申し込み後、my 楽天モバイル（Rakuten Link アプリ内）のホーム画面下部にある「適用する」をタップし、「参加する」をタップします。「最強こども割の適用が完了しました。」と表示されれば完了です。Rakuten Link アプリの対応OSは Android 10以上・iOS 16以上です。',
  },
  {
    q: '最強家族割と一緒に使えますか？',
    a: '併用できます。公式ページには「最強家族＆最強こども割適用後」の Rakuten最強U-NEXT の料金（税込4,158円）が掲載されています。公式の料金（最強家族割の適用後）から当サイトで計算すると、3GBまでの月は968円−440円＝528円、3GB超〜20GBは2,068円−110円＝1,958円です（いずれも税込）。',
  },
  {
    q: '以前の「最強こどもプログラム」とは違いますか？',
    a: '公式ページによると、2025年11月18日に「最強こどもプログラム」から「最強こども割」に名称が変わりました。また、2025年2月利用分から、ポイント還元ではなく利用料金の割引に変わっています。',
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

export default function RakutenSaikyoKodomoWariPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '楽天モバイル「最強こども割」とは｜対象年齢・割引額・適用方法', datePublished: '2026-11-30', dateModified: '2026-11-30', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '楽天モバイル「最強こども割」とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">料金プラン</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">楽天モバイル「最強こども割」とは｜対象年齢・割引額・適用方法</h1>
          <p className="text-g600 text-lg">楽天モバイルの子ども向け割引「最強こども割」の条件と、割引後の月額を公式ページで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：12歳までの子ども名義の回線が、毎月最大440円（税込）割引されます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>対象</strong>：Rakuten最強プランを使う、13歳の誕生月前月までのお子さま名義の回線です。</li>
              <li>・<strong>割引額</strong>：データ3GBまでの月は440円、3GBを超えた月は110円です（税込）。</li>
              <li>・<strong>手続き</strong>：申し込み後、Rakuten Link アプリの my 楽天モバイルで「適用する」→「参加する」をタップします。</li>
              <li>・<strong>注意</strong>：18歳未満が利用する場合は、有償のフィルタリング「あんしんコントロール」（月額550円）の申し込みが原則必須です。</li>
            </ul>
          </div>

          <h2 className="section-title">割引後の月額（税込）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">データ利用量</th>
                  <th className="p-3 text-left border-b-2 border-blue">通常</th>
                  <th className="p-3 text-left border-b-2 border-blue">最強こども割</th>
                  <th className="p-3 text-left border-b-2 border-blue">こども割のみ</th>
                  <th className="p-3 text-left border-b-2 border-blue">最強家族割＋こども割</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.tier} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{r.tier}</td>
                    <td className="p-3 text-g700">{yen(r.base)}</td>
                    <td className="p-3 text-g700">−{yen(kidsDiscount(r.tier))}</td>
                    <td className="p-3 text-g700">{yen(r.base - kidsDiscount(r.tier))}</td>
                    <td className="p-3 text-g700">{yen(r.family - kidsDiscount(r.tier))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a('https://network.mobile.rakuten.co.jp/fee/saikyo-plan/', '楽天モバイル Rakuten最強プラン')}（通常料金）、{a('https://network.mobile.rakuten.co.jp/fee/family/', '最強家族割')}（家族割適用後の料金・1人あたり110円引き）、{a('https://network.mobile.rakuten.co.jp/fee/kids/', '最強こども割')}（割引額）（{CHECKED}）。割引後の額は公式の料金から当サイトで計算した値です。通話料・各種手数料・フィルタリングの料金は含みません。</p>

          <h2 className="section-title">適用の条件</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・13歳の誕生月前月まで適用されます。</li>
            <li>・お子さま名義での契約と、Rakuten Link アプリ（Android 10以上・iOS 16以上）が必要です。</li>
            <li>・楽天IDを使わずに申し込んだ場合は適用できません。</li>
            <li>・複数の回線を契約している場合は、割引額が大きい回線に適用されます。</li>
            <li>・「Apple Watch ファミリー共有」は対象外です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://network.mobile.rakuten.co.jp/fee/kids/', '楽天モバイル 最強こども割')}（{CHECKED}）。終了日は告知されていませんが、公式ページには各キャンペーンは予告なく変更・終了する場合があると記載されています。</p>

          <h2 className="section-title">適用の手順</h2>
          <ol className="space-y-2 text-sm text-g700 mb-3 list-decimal pl-5">
            <li>Rakuten最強プランを申し込みます。</li>
            <li>my 楽天モバイル（Rakuten Link アプリ内）のホーム画面下部にある「適用する」をタップします。</li>
            <li>基本情報・注意事項を確認し、「参加する」をタップします。</li>
            <li>「最強こども割の適用が完了しました。」と表示されれば完了です。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a('https://network.mobile.rakuten.co.jp/fee/kids/', '楽天モバイル 最強こども割')}（{CHECKED}）。iPad で契約した回線に適用する場合は、お持ちのスマートフォンの Rakuten Link アプリから操作します。</p>

          <h2 className="section-title">18歳未満のフィルタリング</h2>
          <p className="text-sm text-g700 mb-3">楽天モバイルは、18歳未満が申し込む場合にフィルタリングサービス「あんしんコントロール」の申し込みを原則必須としています。月額は550円で、1回線につき1回限り3か月無料となるキャンペーンが案内されています。他社のあんしんフィルターが無料であるのとは異なる点にご注意ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://network.mobile.rakuten.co.jp/service/anshin-control/', '楽天モバイル あんしんコントロール')}（{CHECKED}）。他社の比較は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルターとは</Link>」をご覧ください。</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              ドコモ・au・ソフトバンク・ワイモバイル・UQ mobile の子ども向けプランとの比較は「<Link href="/compare/smartphone-debut/" className="text-blue underline">スマホデビューのプラン比較</Link>」でまとめています。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の楽天モバイル公式ページ（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/compare/smartphone-debut/" className="btn-primary">スマホデビューのプラン比較</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/smartphone-vs-gps/" className="btn-primary">スマホとGPS、どっちがいい？</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
