import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'みもりGPSトークとBoTトークの比較｜料金・電池・トーク・見守れる人数【2026年12月】',
  description:
    'みもりGPSトークとBoTトークを公式情報で比較しました。月額748円は同額、本体はみもりが期間限定4,480円・BoTが5,280円です。電池持ち・トークの長さ・通知ボタン・見守れる人数・重さの違いと、3年間の総額を掲載しています（2026年12月6日・11日確認）。',
};

const CHECKED = '2026年12月6日';

const faqData = [
  { q: 'みもりGPSトークとBoTトークは料金が違いますか？', a: '本体価格は、みもりGPSトークが期間限定4,480円（税込・送料別・定価5,280円・2027年1月8日まで・在庫限り／2026年12月11日確認）、BoTトークが5,280円（税込・送料別）で、トーク機能を使う場合の月額はどちらも748円（税込）です。BoTトークはトーク機能のない「GPSプラン」（月額528円）も選べ、同じ端末のままアプリからいつでもプランを変更できます。みもりGPSトークの月額は748円の1種類です（2026年12月6日に各公式サイトで確認）。' },
  { q: '電池はどちらが長持ちしますか？', a: '公式の最大値では、みもりGPSトークがエコモードで最大2ヶ月（更新間隔優先モードで最大1.5ヶ月）、BoTトークはGPS&トークプランのバッテリー優先モードで最長2週以上（頻度優先モードで最長1週間以上）です。BoTトークをGPSプランで使う場合は最長1ヶ月以上です。いずれも各社が定めた条件での目安で、電波環境や使い方によって短くなります。' },
  { q: 'トークは1回何秒まで送れますか？', a: 'みもりGPSトークは保護者・お子さまとも1回最大30秒、BoTトークは1秒以上40秒以下です。どちらも送信回数に制限はなく、追加料金もかかりません。BoTトークの公式サイトでは、トークは約1分の間隔で送受信され、完全なリアルタイムではないと案内されています。' },
  { q: '何人で見守れますか？', a: 'みもりGPSトークは1台につき最大8名です。BoTトークは公式FAQに人数の上限の記載がなく、「何人で見守っても追加料金はかかりません」と案内されています（2026年12月6日確認）。' },
  { q: '緊急時に子どもから知らせるボタンはありますか？', a: 'みもりGPSトークには、トークボタンとは別に「通知ボタン」があり、押すとその場の音を録音して現在地と一緒に保護者へ知らせます（録音は無効または5〜20秒でアプリから設定）。BoTトークの公式FAQでは、防犯ブザーやSOSボタンは搭載しておらず、声のトークで連絡を取る考え方であると説明されています。' },
  { q: '学校に持って行けますか？', a: 'どちらも音を鳴らさない使い方ができます。みもりGPSトークは、指定した時間帯・場所でスピーカー・ボタン・着信ランプを無効にする設定があります。BoTトークは着信音OFFが初期設定で、画面をOFFにすることもできます。持ち込みの可否は学校の規則によって異なりますので、学校にご確認ください。' },
  { q: '解約金や契約期間の縛りはありますか？', a: 'どちらも公式サイトで、契約期間の縛りと解約時の違約金はないと案内されています。みもりGPSトークは1ヶ月単位の自動更新で、契約満了日の5日前までの申請で解約できます。どちらも、一度解約した端末は再利用できません。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
};

const comparisonItems = [
  { item: '提供会社', mimori: 'ドリームエリア株式会社（学校連絡網「マチコミ」の運営会社）', bot: 'ビーサイズ株式会社' },
  { item: '本体価格（税込）', mimori: '4,480円＋送料（期間限定・定価5,280円・2027年1月8日まで）', bot: '5,280円＋送料' },
  { item: '月額料金（税込）', mimori: '748円（1種類）', bot: 'GPSプラン528円／GPS&トークプラン748円（アプリからいつでも変更可）' },
  { item: '月額がかかり始める日', mimori: '専用アプリで開通手続きが完了した日（購入後3ヶ月以内に開通）', bot: 'アプリへの登録と端末の充電の両方が完了した日' },
  { item: 'トーク1回の長さ', mimori: '最大30秒（保護者・お子さまとも）', bot: '1秒以上40秒以下' },
  { item: 'トークの回数・追加料金', mimori: '回数制限なし・追加料金なし', bot: '送り放題・追加料金なし（約1分間隔で送受信）' },
  { item: '文字→音声／音声→文字', mimori: 'どちらも対応（AIが変換）', bot: 'どちらも対応（音声AIが代読・文字起こし）' },
  { item: '子どもからの通知ボタン', mimori: 'あり（押すと周囲の音を録音し現在地と送信）', bot: 'なし（防犯ブザー・SOSボタンは非搭載と公式FAQで説明）' },
  { item: '画面', mimori: 'なし（ボタン2回押しで時刻を音声で案内）', bot: 'あり（時刻・トークの受信・電池残量を表示。画面OFFも可）' },
  { item: '位置の更新間隔', mimori: 'エコモード3〜5分／更新間隔優先モード1.5〜2分（7:00〜8:30は自動で1分間隔）', bot: 'バッテリー優先モード最短3分／頻度優先モード最短1.5分' },
  { item: '電池持ち（最大の目安）', mimori: 'エコモード最大2ヶ月／更新間隔優先モード最大1.5ヶ月', bot: 'GPSプラン最長1ヶ月以上／GPS&トークプラン最長2週以上（いずれもバッテリー優先モード）' },
  { item: 'バッテリー容量・充電時間', mimori: '2,000mAh・約2時間', bot: '容量の記載なし・3〜4時間' },
  { item: 'サイズ・重さ', mimori: '52×52×22mm・62g', bot: '50×50×21mm・58g' },
  { item: '通信', mimori: 'LTE-M（ドコモのLTE回線）', bot: 'LTE-M（ドコモLTEエリア）' },
  { item: '測位方式', mimori: 'GPS・みちびき・GLONASS・BeiDou・Galileo、A-GNSS、Wi-Fi、SBAS、携帯基地局', bot: 'GPS・みちびき・BeiDou・Galileo・SBAS、A-GPS、Wi-Fi・携帯基地局、モーションAI' },
  { item: '防水', mimori: '生活防水 IPX5', bot: '生活防水（IP等級の記載なし・水没不可）' },
  { item: '見守れる人数', mimori: '1台につき最大8名', bot: '上限の記載なし（何人でも追加料金なし）' },
  { item: '独自の機能', mimori: '不審者情報（日本不審者情報センター）と連携した音声注意、危険な場所の音声警告、活動範囲外の通知', bot: '見守りウォレット（別売ケースで交通系ICカードの残高・改札の入出場を確認）、行動範囲の学習' },
  { item: '縛り・解約金', mimori: 'なし（1ヶ月単位の自動更新）', bot: 'なし（契約事務手数料も0円）' },
  { item: 'USBケーブル', mimori: '付属しない（USB Type-C）', bot: '付属しない（USB Type-C）' },
];

// 当サイトの試算：本体（みもり4,480円・BoT 5,280円）＋月額×月数（税込・送料とケース等の別売品は含まない）
const costRows = [
  { plan: 'みもりGPSトーク（748円）', y1: 4480 + 748 * 12, y3: 4480 + 748 * 36, y6: 4480 + 748 * 72 },
  { plan: 'BoTトーク GPS&トークプラン（748円）', y1: 5280 + 748 * 12, y3: 5280 + 748 * 36, y6: 5280 + 748 * 72 },
  { plan: 'BoTトーク GPSプラン（528円・トークなし）', y1: 5280 + 528 * 12, y3: 5280 + 528 * 36, y6: 5280 + 528 * 72 },
];

const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;

export default function MimoriVsBotPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "みもりGPSトークとBoTトークの比較", "datePublished": "2026-12-06", "dateModified": "2026-12-06", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: '比較', href: '/compare/' }, { name: 'みもりGPSトーク vs BoTトーク' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">詳細比較</span>
            <span className="tag-pill bg-orange text-white">{comparisonItems.length}項目</span>
            <span className="tag-pill bg-green text-white">{CHECKED} 確認</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            みもりGPSトークとBoTトークの比較
          </h1>
          <p className="text-g600 text-lg">料金・電池持ち・トーク・通知ボタン・見守れる人数など{comparisonItems.length}項目を、各公式サイトの情報で比較しています。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8 bg-blue-light/50 border-l-4 border-blue rounded-xl">
            <h2 className="font-extrabold text-g800 mb-3">結論：料金は同じで、違いは電池・ボタン・画面です</h2>
            <ul className="space-y-2 text-sm text-g700">
              <li>・<strong>料金</strong>：トーク付きの月額748円は同額です。本体はみもりGPSトークが期間限定4,480円（2027年1月8日まで・定価5,280円）、BoTトークが5,280円です。トークが不要になったときに月額528円へ下げられるのはBoTトークです。</li>
              <li>・<strong>電池持ち</strong>：トークを使う前提の公式の最大値は、みもりGPSトークが最大2ヶ月、BoTトークが最長2週以上です。充電の回数を減らしたい場合は、みもりGPSトークが候補になります。</li>
              <li>・<strong>子どもからの合図</strong>：みもりGPSトークには周囲の音を録音して送る通知ボタンがあります。BoTトークは通知ボタンを持たず、声のトークで連絡する設計です。</li>
              <li>・<strong>画面と交通系IC</strong>：時刻やトークの受信を画面で見せたい場合、交通系ICカードの残高・改札の入出場を確認したい場合はBoTトークです。</li>
            </ul>
            <p className="text-xs text-g500 mt-3">
              出典（{CHECKED}確認）：<a href="https://machicomi.jp/mimori/" target="_blank" rel="noopener noreferrer" className="text-blue underline">みもりGPSトーク公式</a>・<a href="https://machicomi.jp/mimori/spec.html" target="_blank" rel="noopener noreferrer" className="text-blue underline">製品仕様</a>／<a href="https://www.bsize.com/bot/talk" target="_blank" rel="noopener noreferrer" className="text-blue underline">BoTトーク公式</a>・<a href="https://www.bsize.com/bot/talk/faq" target="_blank" rel="noopener noreferrer" className="text-blue underline">よくあるご質問</a>
            </p>
          </div>

          <h2 className="section-title">{comparisonItems.length}項目の比較表</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue text-white">
                  <th className="p-3 text-left">比較項目</th>
                  <th className="p-3 text-left">みもりGPSトーク</th>
                  <th className="p-3 text-left">BoTトーク</th>
                </tr>
              </thead>
              <tbody>
                {comparisonItems.map((row) => (
                  <tr key={row.item} className="border-b border-g100">
                    <td className="p-3 font-semibold text-g800">{row.item}</td>
                    <td className="p-3 text-g600">{row.mimori}</td>
                    <td className="p-3 text-g600">{row.bot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">出典（{CHECKED}確認）：<a href="https://machicomi.jp/mimori/" target="_blank" rel="noopener noreferrer" className="text-blue underline">みもりGPSトーク公式（料金・よくあるご質問）</a>・<a href="https://machicomi.jp/mimori/spec.html" target="_blank" rel="noopener noreferrer" className="text-blue underline">製品仕様（型番MR-03B・2026年2月発売）</a>／<a href="https://www.bsize.com/bot/talk" target="_blank" rel="noopener noreferrer" className="text-blue underline">BoTトーク公式（料金・仕様）</a>・<a href="https://www.bsize.com/bot/talk/faq" target="_blank" rel="noopener noreferrer" className="text-blue underline">BoTトーク よくあるご質問</a>。電池持ちは各社が定める条件での最大値の目安で、みもりGPSトークは自宅外の歩行時間を1日3時間として計算した値です。電波環境や使い方により短くなります。みもりGPSトークの対応OSは、製品仕様ページでは「Android 10以降・iOS 16以降」、よくあるご質問では「iOS 15以降・Android 7以降」と記載が分かれているため、ご購入前に公式サイトでご確認ください。</p>

          <h2 className="section-title">使い続けたときの総額（当サイトの試算）</h2>
          <p className="text-g600 text-sm mb-3">本体価格と月額料金だけを足した金額です。送料・専用ケース・USBケーブルなどの別売品は含みません。小学校の6年間使う場合も載せています（途中で電池の劣化や買い替えが必要になる場合があります）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue text-white">
                  <th className="p-3 text-left">機種・プラン</th>
                  <th className="p-3 text-right">1年</th>
                  <th className="p-3 text-right">3年</th>
                  <th className="p-3 text-right">6年</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((r) => (
                  <tr key={r.plan} className="border-b border-g100">
                    <td className="p-3 font-semibold text-g800">{r.plan}</td>
                    <td className="p-3 text-right text-g600">{yen(r.y1)}</td>
                    <td className="p-3 text-right text-g600">{yen(r.y3)}</td>
                    <td className="p-3 text-right text-g600">{yen(r.y6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">計算式：本体（みもり4,480円〔期間限定・2026年12月11日確認〕・BoT 5,280円）＋月額×月数（税込）。料金は{CHECKED}に各公式サイトで確認した値です。料金は変更される場合があります。</p>

          <h2 className="section-title">みもりGPSトークが合うご家庭</h2>
          <div className="card-hover p-5 mb-6">
            <ul className="space-y-2 text-g600">
              <li>✓ 充電の回数をできるだけ減らしたい方（エコモードで最大2ヶ月・2,000mAh）</li>
              <li>✓ 子どもが困ったときに、周囲の音と現在地をボタン1つで送れるようにしたい方（通知ボタン）</li>
              <li>✓ 不審者情報や危険な場所に近づいたとき、端末から子どもに音声で注意してほしい方</li>
              <li>✓ 防水の等級（IPX5）が明記された機種を選びたい方</li>
            </ul>
          </div>

          <h2 className="section-title">BoTトークが合うご家庭</h2>
          <div className="card-hover p-5 mb-8">
            <ul className="space-y-2 text-g600">
              <li>✓ トークを使わない時期は月額528円に下げたい方（同じ端末でプラン変更）</li>
              <li>✓ 時刻やトークの受信、電池残量を子どもが画面で見られるようにしたい方</li>
              <li>✓ 交通系ICカードの残高や改札の入出場を確認したい方（見守りウォレット・別売ケースが必要）</li>
              <li>✓ 見守る家族が多い方（人数の上限の記載なし）、少しでも軽い端末がよい方（58g）</li>
            </ul>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">各機種の詳しい情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/mimori/" className="btn-accent">みもりGPSトークのレビュー</Link>
              <Link href="/review/bot-talk/" className="btn-accent">BoTトークのレビュー</Link>
              <Link href="/purpose/talk/" className="btn-accent">トーク機能付きGPSの比較</Link>
              <Link href="/compare/bot-vs-mitene/" className="btn-accent">BoTトークとみてねの比較</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
