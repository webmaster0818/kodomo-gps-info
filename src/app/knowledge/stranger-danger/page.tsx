import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子供の不審者対策にGPSは有効？【見守り機能の活用法】',
  description:
    '子供の不審者対策にGPS端末がどのように役立つかを解説します。SOS通知・速度異常検知・エリア通知（ジオフェンス）など各機種の防犯機能を比較し、GPS以外の対策との併用方法もご紹介します。',
};

const faqData = [
  { q: '子供が不審者に遭遇する件数はどのくらいですか？', a: '声掛け・つきまとい等の全国の年間件数は、当サイトでは公表値を確認できていません。警察庁「令和7年版警察白書」では、13歳未満の子供が被害者となった略取誘拐は令和6年に217件（認知件数588件の36.9％）と公表されています。地域の発生状況は都道府県警察の不審者情報でご確認ください。' },
  { q: 'GPS端末で不審者から子供を守れますか？', a: 'GPS端末は「犯罪を直接防ぐ」ものではなく、「異常を素早く察知し対応する」ためのツールです。エリア通知（ジオフェンス）による逸脱の通知やSOS機能により、危険な状況をいち早く把握できます。' },
  { q: 'SOS機能はどの機種に搭載されていますか？', a: 'myFirst Fone などにSOS/緊急ボタンが搭載されています。ハミックポケットは、同梱の「SOSストラップ」を引くとアラート音が鳴り、アプリと登録メールアドレスに通知が届く仕組みです（BoTトークは公式サイトにSOSボタンの記載がありません。2026年10月28日確認）。みもりGPSトークには、周囲の音を録音して現在地とともに通知するボタンがあります。ボタンを押すと、保護者のスマートフォンに即座に通知と位置情報が届きます。' },
  { q: '不審者情報と連動するGPS端末はありますか？', a: 'みもりGPSトーク（ドリームエリア）は、日本不審者情報センターと連携しています。公式サイトでは、近くで不審者の目撃情報があるとお子さまに注意を知らせ、家族にも自動で通知すると説明しています。' },
  { q: 'エリア通知は防犯にどのように役立ちますか？', a: '自宅・学校・通学路にエリア通知を設定すると、お子さまがエリアを逸脱した際に即座に通知が届きます。通常と異なる行動パターンをいち早く検知でき、不審者による連れ去り等の異常に気づけます。' },
  { q: 'GPS以外に、子供の不審者対策として有効なものはありますか？', a: '防犯ブザー、子供110番の家の確認、防犯教室への参加、「いかのおすし」の教育が効果的です。GPSと防犯ブザーを併用すると、周囲に助けを求める手段と保護者への通知手段の両方を確保できるため、併用をおすすめします。' },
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

export default function StrangerDangerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "子供の不審者対策にGPSは有効？【見守り機能の活用法】", "datePublished": "2026-03-15", "dateModified": "2026-11-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/knowledge/' }, { name: '不審者対策とGPS' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">不審者対策</span>
            <span className="tag-pill bg-orange text-white">防犯GPS活用</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            子供の不審者対策にGPSは有効？【見守り機能の活用法】
          </h1>
          <p className="text-g600 text-lg">GPS端末の防犯機能を活かした不審者対策を解説します。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">不審者遭遇の現状と統計</h2>
          <div className="card-hover p-6 mb-8">
            <p className="text-g600 mb-4">
              警察庁「令和7年版警察白書」によると、13歳未満の子供が被害者となった刑法犯のうち、認知件数に占める子供の被害の割合が最も高い罪種は略取誘拐で、令和6年は認知件数588件のうち217件（36.9％）でした。
              また、都道府県警察の子供女性安全対策班（JWAT）が、子供や女性を対象とする性犯罪等の前兆とみられる声掛け・つきまとい等の事案について情報を集め、行為者の検挙や指導・警告を行っています（<a href="https://www.npa.go.jp/hakusyo/r07/honbun/html/bb2213000.html" target="_blank" rel="noopener noreferrer" className="text-blue underline">警察白書 第2章第3項</a>・2026年11月28日確認）。
              声掛け・つきまとい等の年間件数や、被害が多い年齢・時間帯について、全国の公表値は当サイトでは確認できていません。お住まいの地域の発生状況は、都道府県警察の不審者情報や自治体のメール配信でご確認ください。
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-blue-light rounded-xl p-4 text-center">
                <p className="text-2xl font-extrabold text-blue">217件</p>
                <p className="text-sm text-g600">13歳未満が被害者の略取誘拐（令和6年）</p>
              </div>
              <div className="bg-orange-light rounded-xl p-4 text-center">
                <p className="text-2xl font-extrabold text-orange">36.9％</p>
                <p className="text-sm text-g600">略取誘拐の認知件数588件に占める割合</p>
              </div>
            </div>
          </div>

          <h2 className="section-title">GPS見守りが不審者対策に有効な理由</h2>
          <div className="space-y-4 mb-8">
            {[
              { title: 'リアルタイムの位置把握', desc: '子供の現在地をスマートフォンからいつでも確認できます。下校中や習い事の移動中にいつもと違う場所にいれば、すぐに異変に気づけます。' },
              { title: 'エリア通知による逸脱検知', desc: '通学路・自宅・学校にエリアを設定すると、エリア外に出た時点で自動的に通知されます。連れ去りや誘い出しによる異常移動をいち早く検知できます。' },
              { title: 'SOSボタンによる緊急通報', desc: '子供自身が危険を感じた際に、ボタンひとつで保護者に通知できます。位置情報が同時に送信されるため、駆けつけや通報を迅速に行えます。' },
              { title: '移動履歴の記録', desc: '過去の移動ルートを確認できるため、万が一の事件発生時に警察への情報提供として活用できます。毎日の行動パターンの把握にも役立ちます。' },
              { title: '抑止効果', desc: 'GPS端末を持っていること自体が「見守られている」という意識を子供に持たせ、知らない人について行かない意識づけにつながります。' },
            ].map((item) => (
              <div key={item.title} className="card-hover p-5">
                <h3 className="font-bold text-g800 mb-1">{item.title}</h3>
                <p className="text-sm text-g600">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title">各機種の防犯機能比較</h2>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left font-bold text-g800">機能</th>
                  <th className="p-3 text-center font-bold text-g800">みもりGPSトーク</th>
                  <th className="p-3 text-center font-bold text-g800">ソラノメ（販売終了）</th>
                  <th className="p-3 text-center font-bold text-g800">BoTトーク</th>
                  <th className="p-3 text-center font-bold text-g800">myFirst Fone</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'SOS通知', mimori: 'あり', soranome: 'あり', bot: 'なし', myfirst: 'あり' },
                  { feature: 'エリア通知', mimori: 'あり', soranome: 'あり', bot: 'あり', myfirst: 'あり' },
                  { feature: '不審者情報連動', mimori: 'あり', soranome: 'なし', bot: 'なし', myfirst: 'なし' },
                  { feature: '速度異常検知', mimori: '公式に記載なし', soranome: 'なし', bot: 'あり（AI学習）', myfirst: 'なし' },
                  { feature: '警告音', mimori: 'あり', soranome: 'なし', bot: 'なし', myfirst: 'あり' },
                  { feature: '移動履歴', mimori: '保存期間は公式に記載なし', soranome: '30日間', bot: '1週間', myfirst: '3日間' },
                ].map((row) => (
                  <tr key={row.feature} className="border-b border-gray-200">
                    <td className="p-3 font-bold text-g700">{row.feature}</td>
                    <td className="p-3 text-center text-g600">{row.mimori}</td>
                    <td className="p-3 text-center text-g600">{row.soranome}</td>
                    <td className="p-3 text-center text-g600">{row.bot}</td>
                    <td className="p-3 text-center text-g600">{row.myfirst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">※ソラノメは2026年4月1日付の公式告知で現行端末の販売を終了しています。2026年11月18日からはサイバー攻撃への対策として専用アプリ「Pocket GPS」が停止しており、公式は12月7日の再開を目標としています（2026年11月30日付のお知らせ・<a href="https://soranome.net/page/news20261130" target="_blank" rel="noopener noreferrer nofollow" className="underline">2026年11月30日付の公式のお知らせ</a>・2026年11月29日確認）。</p>

          <h2 className="section-title">GPS以外の防犯対策との併用</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">子供に教える「いかのおすし」</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・「いか」ない（知らない人についていかない）</li>
                <li>・「の」らない（知らない人の車にのらない）</li>
                <li>・「お」おごえを出す（危険を感じたら大声を出す）</li>
                <li>・「す」ぐにげる（危険を感じたらすぐ逃げる）</li>
                <li>・「し」らせる（大人にすぐ知らせる）</li>
              </ul>
            </div>
            <div className="bg-blue-light rounded-xl p-6">
              <h3 className="font-bold text-blue mb-3">併用をおすすめする防犯グッズ</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・防犯ブザー（周囲への助けを求める）</li>
                <li>・反射材付きランドセルカバー（視認性向上）</li>
                <li>・子供110番の家マップ（緊急避難先の確認）</li>
                <li>・防犯笛（ブザーの電池切れ対策に）</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">保護者ができる事前対策</h2>
          <div className="card-hover p-6 mb-8">
            <div className="space-y-3">
              {[
                { step: '1', title: '通学路を一緒に歩く', desc: '入学前や新学期に通学路を一緒に歩き、危険な場所（見通しの悪い場所、人通りの少ない場所）を確認することをおすすめします。' },
                { step: '2', title: '逃げ込める場所を教える', desc: 'コンビニ、子供110番の家、交番など、危険を感じたときに駆け込める場所を具体的に教えてください。' },
                { step: '3', title: '定期的なロールプレイ', desc: '「知らない人に声をかけられたらどうするか」を定期的に練習します。SOSボタンの押し方も繰り返し確認してください。' },
                { step: '4', title: '地域の防犯情報を確認', desc: '自治体や警察の不審者情報メール配信に登録し、地域の治安状況を把握することをおすすめします。みもりGPSトークは、日本不審者情報センターの情報と連動して通知します。' },
                { step: '5', title: 'GPS端末のエリア通知を設定', desc: '自宅・学校・通学路・習い事先にエリア通知を設定し、エリア逸脱時の通知を有効にしておいてください。' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3 bg-blue-light rounded-lg p-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue text-white rounded-full flex items-center justify-center font-bold text-sm">{item.step}</span>
                  <div>
                    <p className="font-bold text-g800 text-sm">{item.title}</p>
                    <p className="text-sm text-g600">{item.desc}</p>
                  </div>
                </div>
              ))}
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
            <h2 className="text-xl font-extrabold text-g800 mb-3">防犯機能に優れたGPS端末の比較</h2>
            <p className="text-g600 mb-6 text-sm">SOS機能や不審者連動など、お子さまの安全を守る機種を比較できます。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/review/mimori/" className="btn-primary">みもりGPSトークのレビュー</Link>
              <Link href="/knowledge/safety/" className="btn-accent">犯罪対策ページ</Link>
              <Link href="/" className="btn-accent">おすすめランキング</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
