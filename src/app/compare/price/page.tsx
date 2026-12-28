import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子供GPS 月額料金比較一覧 | 全10機種の費用を比較',
  description:
    '子供用GPS端末10機種の月額料金・本体価格・初期費用・年間コストを一覧で比較します。2年間の総コストを安い順に掲載し、費用面で最も有利なGPS端末をお示しします。',
};

const faqData = [
  { q: '月額が最も安い子供GPS端末はどれですか？', a: 'みてねみまもりGPS（月額528円）とBoTトーク（月額528円）が最安クラスです。基本的な位置確認機能のみであれば、月額500円台から利用できます。' },
  { q: '本体価格が最も安い機種はどれですか？', a: 'あんしんウォッチャーは本体5,680円で、比較的安価です。みてねみまもりGPSも5,280円と手頃な価格です。時期により、キャンペーン割引が実施される場合もあります。' },
  { q: '初期費用はかかりますか？', a: '多くのGPS端末は本体価格のみで、初期費用（事務手数料）は不要です。なお、2026年4月1日付で現行端末の販売を終了したソラノメは、初期事務手数料3,300円が必要でした。なお、2026年11月18日から停止していた専用アプリ「Pocket GPS」は、2026年12月2日18時頃に再開しました（2026年12月3日 公式確認）。' },
  { q: '2年間の総コストはどのくらいですか？', a: '最も安いみてねみまもりGPS（基本プラン）で、約17,952円（本体5,280円＋月額528円×24カ月）です。高額な機種では、5万円を超えるものもあります。' },
  { q: '解約金はかかりますか？', a: 'ほとんどのGPS端末は契約期間の縛りや解約金がありません。ただし、一部の機種では最低利用期間が設定されている場合があるため、契約時にご確認ください。' },
  { q: '兄弟割引や割安なプランはありますか？', a: 'あんしんウォッチャーには、2台目の月額が無料になるキャンペーンがあります。また、年払いプランで割引になる機種もあります。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

const priceData = [
  { name: 'みてねみまもりGPS', monthly: 528, device: 5280, initial: 0, annual: 11616, twoYear: 17952 },
  { name: 'BoTトーク', monthly: 528, device: 5280, initial: 0, annual: 11616, twoYear: 17952 },
  { name: 'あんしんウォッチャー', monthly: 539, device: 5680, initial: 0, annual: 12148, twoYear: 18616 },
  { name: 'ソラノメ（販売終了）', monthly: 539, device: 14520, initial: 3300, annual: 10068, twoYear: 30756 },
  { name: 'みもりGPSトーク', monthly: 748, device: 4480, initial: 0, annual: 13456, twoYear: 22432 },
  { name: 'まもサーチ', monthly: 528, device: 5280, initial: 0, annual: 11616, twoYear: 17952 },
  { name: 'ハミック（POCKET L・公式ストア売り切れ）', monthly: 1100, device: 18700, initial: 0, annual: 31900, twoYear: 45100 },
  { name: 'キッズケータイ（docomo）', monthly: 660, device: 14256, initial: 3850, annual: 26026, twoYear: 33946 },
  { name: 'はろここトーク（音声あり）', monthly: 748, device: 5940, initial: 0, annual: 14916, twoYear: 23892 },
  { name: 'SayuU 2', monthly: 1210, device: 19800, initial: 0, annual: 34320, twoYear: 48840 },
];

export default function PricePage() {
  const sorted = [...priceData].sort((a, b) => a.twoYear - b.twoYear);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "子供GPSの月額料金比較一覧", "datePublished": "2026-03-15", "dateModified": "2026-12-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: '月額料金比較' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">料金比較</span>
            <span className="tag-pill bg-orange text-white">全10機種</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            子供GPSの月額料金比較一覧
          </h1>
          <p className="text-g600 text-lg">全10機種の料金・本体価格・総コストを一覧で比較します。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">全10機種の料金比較表</h2>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-3 text-left font-bold text-g800">機種名</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">月額</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">本体価格</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">初期費用</th>
                  <th className="py-3 px-3 text-right font-bold text-g800">年間コスト</th>
                </tr>
              </thead>
              <tbody>
                {priceData.map((d) => (
                  <tr key={d.name} className="border-b border-g100">
                    <td className="py-3 px-3 font-semibold text-g700">{d.name}</td>
                    <td className="py-3 px-3 text-right text-g600">{d.monthly.toLocaleString()}円</td>
                    <td className="py-3 px-3 text-right text-g600">{d.device.toLocaleString()}円</td>
                    <td className="py-3 px-3 text-right text-g600">{d.initial === 0 ? '無料' : `${d.initial.toLocaleString()}円`}</td>
                    <td className="py-3 px-3 text-right text-g600">{d.annual.toLocaleString()}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">※ 価格は税込です。はろここトーク・ハミック（Hamic POCKET L）・SayuU 2 は2026年10月26日に各社の公式サイトで確認しました。ハミックは後継のHamic MIELS nicoも販売を終了しており、新規の購入はできません（2026年12月29日 公式確認）。</p>
          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 mb-2">参考：上記10機種の表に含めていない機種（2026年12月2日 公式確認）</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-blue-light">
                    <th className="py-2 px-3 text-left font-bold text-g800">機種名</th>
                    <th className="py-2 px-3 text-right font-bold text-g800">月額</th>
                    <th className="py-2 px-3 text-right font-bold text-g800">初期登録料（本体代含む）</th>
                    <th className="py-2 px-3 text-right font-bold text-g800">年間コスト</th>
                    <th className="py-2 px-3 text-right font-bold text-g800">2年総コスト</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-g100">
                    {/* ASP: A8 s00000027044001 承認後に設置 */}
                    <td className="py-2 px-3 font-semibold text-g700"><Link href="/review/mimamorume-gps/" className="text-blue underline">ミマモルメGPS2</Link></td>
                    <td className="py-2 px-3 text-right text-g600">638円（登下校ミマモルメ等の契約者は528円）</td>
                    <td className="py-2 px-3 text-right text-g600">6,380円</td>
                    <td className="py-2 px-3 text-right text-g600">14,036円（528円の場合 12,716円）</td>
                    <td className="py-2 px-3 text-right text-g600">21,692円（528円の場合 19,052円）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-g500 mt-2">※ 税込。年間コスト＝初期登録料＋月額×12か月、2年総コスト＝初期登録料＋月額×24か月で、上の表と同じ計算式です。初期登録料に本体代が含まれます。出典：株式会社ミマモルメ公式サイト「ミマモルメGPS2」（2026年12月2日確認）。</p>
          </div>

          <h2 className="section-title">2年間の総コスト（安い順）</h2>
          <div className="space-y-3 mb-8">
            {sorted.map((d, i) => (
              <div key={d.name} className="flex items-center gap-4 card-hover p-4">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i < 3 ? 'bg-orange text-white' : 'bg-g100 text-g600'}`}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="font-bold text-g800 text-sm">{d.name}</p>
                  <p className="text-xs text-g500">月額 {d.monthly.toLocaleString()}円 / 本体 {d.device.toLocaleString()}円</p>
                </div>
                <p className="font-extrabold text-blue text-lg">{d.twoYear.toLocaleString()}円</p>
              </div>
            ))}
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">費用対効果の高いGPS端末の選び方</h2>
            <p className="text-g600 mb-6 text-sm">料金だけでなく、機能・精度もあわせて比較したうえでお選びいただくことをおすすめします。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">総合ランキング</Link>
              <Link href="/compare/accuracy/" className="btn-accent">精度比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
