import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'あんしんウォッチャー vs ソラノメ どっちがいい？10項目比較',
  description:
    'あんしんウォッチャーとソラノメを、月額料金・本体価格・精度・バッテリーなど10項目で比較します。2台目のコストの違いも解説します。ソラノメの現行端末は2026年4月1日付の公式告知で販売を終了しています（2026年10月17日 公式確認）。',
};

const faqData = [
  { q: 'あんしんウォッチャーとソラノメ、月額はどちらが安い？', a: 'あんしんウォッチャーは月額539円、ソラノメは月額539円で同額です。ただし、あんしんウォッチャーは1つのau IDで2台目まで月額の追加なしで使えるため、兄弟で使う場合はあんしんウォッチャーのほうが割安です。' },
  { q: '2台目のコストはどう違いますか？', a: 'あんしんウォッチャーは、2台目の月額が無料（本体代のみ）です。ソラノメは、2台目も月額539円がかかります。兄弟2人に持たせる場合、年間で約6,468円の差が生じます。' },
  { q: 'バッテリー持ちはどちらが良い？', a: 'あんしんウォッチャーは最大約1.5カ月、ソラノメは最大約1週間です。バッテリー持ちでは、あんしんウォッチャーが大きく優れています。' },
  { q: '精度に違いはありますか？', a: '測位方式が異なります。あんしんウォッチャーはGPS+Wi-Fi+基地局の複合測位です。ソラノメは公式仕様で「GPS（単独測位モード）、WiFi（SOS発動時）」とされ、通常時はGPS・GLONASS・BeiDou・Galileo・みちびき等の衛星測位のみです（2026年11月12日 公式確認）。' },
  { q: '結局どちらがおすすめですか？', a: 'ソラノメの現行端末は2026年4月1日付の公式告知で販売を終了しており、新規の購入はできません（2026年10月17日 公式確認）。また、2026年11月18日からサイバー攻撃への対策として停止していた専用アプリ「Pocket GPS」は、2026年12月2日18時頃に再開しました。11月分の月額料金は全額免除、12月分は停止期間に応じて減額とされています（2026年12月2日付の公式のお知らせ・2026年12月3日 公式確認）。これから購入する場合は、販売中のあんしんウォッチャーが対象になります。兄弟で使う場合も、1つのau IDで2台目まで月額の追加なしで使えます。' },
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

const compareItems = [
  { item: '月額料金', anshin: '539円', soranome: '539円' },
  { item: '本体価格', anshin: '5,680円', soranome: '14,520円' },
  { item: '2台目月額', anshin: '0円（1つのau IDで2台まで）', soranome: '539円' },
  { item: 'バッテリー', anshin: '最大約1.5カ月', soranome: '最大約1週間' },
  { item: '測位方式', anshin: 'GPS+Wi-Fi+基地局', soranome: 'GPS単独測位（GLONASS・BeiDou・Galileo・みちびき対応）＋Wi-Fi（SOS発動時のみ）' },
  { item: '見守り人数', anshin: '最大9人', soranome: '最大4人' },
  { item: 'エリア通知', anshin: '対応', soranome: '対応' },
  { item: 'SOS機能', anshin: 'ボタン通知', soranome: 'SOS通知' },
  { item: 'サイズ', anshin: '約50×50×15mm', soranome: '約51×51×15mm' },
  { item: '通信回線', anshin: 'au LTE', soranome: 'docomo LTE' },
];

export default function AnshinVsSoranomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "あんしんウォッチャー vs ソラノメ どっちがいい？10項目比較", "datePublished": "2026-03-15", "dateModified": "2026-11-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: 'あんしんウォッチャー vs ソラノメ' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">10項目比較</span>
            <span className="tag-pill bg-orange text-white">2台目コスト</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            あんしんウォッチャー vs ソラノメ 比較
          </h1>
          <p className="text-g600 text-lg">兄弟で使う場合のコストを含め、精度・機能を10項目で比較します。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 mb-6 text-sm text-gray-700">
            <strong>【販売終了・2026年10月17日 公式確認】</strong>ソラノメ（soranome）は、公式サイトの2026年4月1日付の告知で現行端末の販売を終了しています（次期端末は開発中と発表）。以下の比較は現行端末の情報で、これから購入する場合は販売中のあんしんウォッチャーなどが対象になります。
            <br /><strong>【2026年12月2日にサービス再開・2026年12月3日 公式確認】</strong><a href="https://soranome.net/page/news20261118" target="_blank" rel="noopener noreferrer nofollow" className="underline">公式の2026年11月18日付のお知らせ</a>によると、運営サーバーがサイバー攻撃を受けたため、同日16時頃から専用アプリ「Pocket GPS」のログイン・利用が停止されました。<a href="https://soranome.net/page/news20261202" target="_blank" rel="noopener noreferrer nofollow" className="underline">2026年12月2日付の公式のお知らせ</a>によると、安全対策と動作確認が完了し、2026年12月2日18時頃に再開しています（お客様の情報の漏洩は現時点で確認されていないとのことです）。11月分の月額料金は全額免除、12月分は停止期間に応じて減額とされています。
          </div>
          <h2 className="section-title">10項目比較表</h2>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="py-3 px-4 text-left font-bold text-g800">比較項目</th>
                  <th className="py-3 px-4 text-left font-bold text-blue">あんしんウォッチャー</th>
                  <th className="py-3 px-4 text-left font-bold text-orange">ソラノメ（販売終了）</th>
                </tr>
              </thead>
              <tbody>
                {compareItems.map((row) => (
                  <tr key={row.item} className="border-b border-g100">
                    <td className="py-3 px-4 font-semibold text-g700">{row.item}</td>
                    <td className="py-3 px-4 text-g600">{row.anshin}</td>
                    <td className="py-3 px-4 text-g600">{row.soranome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-title">2台目のコスト比較</h2>
          <div className="card-hover p-6 mb-8">
            <p className="text-g600 mb-4">兄弟2人にGPSを持たせた場合の年間コストを比較します。</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-green-light rounded-xl p-4">
                <h3 className="font-bold text-green-dark mb-2">あんしんウォッチャー（2台）</h3>
                <p className="text-sm text-g700">月額: 539円（2台目0円）</p>
                <p className="text-sm text-g700">年間: 6,468円 + 本体代</p>
                <p className="text-lg font-extrabold text-green-dark mt-2">2台目の月額が不要</p>
              </div>
              <div className="bg-orange-light rounded-xl p-4">
                <h3 className="font-bold text-orange-dark mb-2">ソラノメ（2台・販売終了）</h3>
                <p className="text-sm text-g700">月額: 1,078円（539円 x 2台）</p>
                <p className="text-sm text-g700">年間: 12,936円 + 本体代</p>
                <p className="text-lg font-extrabold text-orange-dark mt-2">年間差額: 約6,468円</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">各機種の詳細レビュー</h2>
            <p className="text-g600 mb-6 text-sm">各機種の詳しい機能・口コミは、レビューページにてご確認ください。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/anshin-watcher/" className="btn-primary">あんしんウォッチャーのレビュー</Link>
              <Link href="/review/soranome/" className="btn-accent">ソラノメのレビュー（販売終了）</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
