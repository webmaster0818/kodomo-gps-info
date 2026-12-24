import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Yahoo!マップの防犯マップの使い方｜不審者情報の見方・通知・情報の提供元と、警視庁の犯罪情報マップとの違いを公式で確認【2026年12月】",
  description:
    "Yahoo!マップの「防犯マップ」は、不審者などの情報を9種類のアイコンで地図に表示する無料の機能です。表示の手順、新しい情報の通知、位置がおおよそである点などの注意、警視庁の地図との違い、通学路の確認に使う方法を公式情報で整理しました。",
  keywords: ["Yahoo 防犯マップ", "Yahoo マップ 不審者情報", "防犯マップ アプリ", "不審者情報 地図"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "防犯マップの情報は誰が登録しているのですか？",
    a: "情報の提供元は日本不審者情報センターです。2018年2月19日以降に登録された情報が掲載されていると、アプリの公式説明に書かれています。",
  },
  {
    q: "不審者を見かけたら、防犯マップに投稿できますか？",
    a: "アプリの公式説明に、利用者が防犯マップへ投稿する機能の記載は見当たりませんでした。不審者を見かけたら、アプリではなく110番に通報してください。",
  },
  {
    q: "地図に出た場所の近くに住んでいます。どうすればよいですか？",
    a: "表示はおおよその位置です。発生した時間帯と内容を確認し、その時間の一人歩きを避ける、明るい道を選ぶなどの対応を考えます。心配なことがあれば、警察相談専用電話「#9110」や学校に相談してください。",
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

export default function YahooBouhanMapPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Yahoo!マップの防犯マップ", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Yahoo!マップの防犯マップ" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">アプリ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Yahoo!マップの防犯マップ：使い方と見るときの注意</h1>
          <p className="text-g600 text-lg">Yahoo!マップで不審者情報を見る「防犯マップ」の使い方と注意点を、公式のアプリ説明と発表をもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">Yahoo!マップのアプリで、地図の種類を「防犯マップ」に切り替えると表示できます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・不審者・わいせつ・暴力行為など、防犯に関わる情報を9種類のアイコンで表示します。</li>
              <li>・自宅や現在地の周辺に新しい情報が追加されると、通知を受け取れます。</li>
              <li>・アイコンの位置はおおよそです。表示がない地域が安全だという意味ではありません。</li>
            </ul>
          </div>

          <h2 className="section-title">防犯マップでわかること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使えるアプリ</td>
                  <td className="p-3 text-left text-g700">Yahoo!マップ（iPhone・Android）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">料金</td>
                  <td className="p-3 text-left text-g700">無料（App Storeの表示）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">表示される情報</td>
                  <td className="p-3 text-left text-g700">不審者・わいせつ・暴力行為など、防犯に関わる情報を9種類のアイコンで表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">詳細</td>
                  <td className="p-3 text-left text-g700">アイコンをタップすると、内容を確認できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通知</td>
                  <td className="p-3 text-left text-g700">自宅や現在地の周辺で新しい情報が追加されると、プッシュ通知が届く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">情報の提供元</td>
                  <td className="p-3 text-left text-g700">日本不審者情報センター（2018年2月19日以降に登録された情報）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id289567151", "App Store「Yahoo!マップ」")}、{a("https://play.google.com/store/apps/details?id=jp.co.yahoo.android.apps.map&hl=ja", "Google Play「Yahoo!マップ」")}、{a("https://www.lycorp.co.jp/news/archive/Y/ja/ja20190408_A.pdf", "ヤフー株式会社 プレスリリース（2019年4月8日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">使い方</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. Yahoo!マップのアプリを開き、右上の地図切り替えボタンをタップします。</li>
            <li>2. 「防犯マップ」をタップします。</li>
            <li>3. 見たい場所まで地図を動かし、再読込をタップします。</li>
            <li>4. アイコンをタップして、いつ・どこで・何があったかを確認します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この手順は、2019年4月の公式発表に載っているものです。当時の発表では、24時間以内に登録された情報は赤丸で囲まれ、期間の絞り込みもできると説明されています。現在のアプリでは、ボタンの位置や表示が変わっている可能性があります。自宅付近の情報を確認するには、アプリで「自宅」を登録しておきます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.lycorp.co.jp/news/archive/Y/ja/ja20190408_A.pdf", "ヤフー株式会社 プレスリリース（2019年4月8日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">見るときに注意したい3つの点</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>場所はおおよその位置</strong>：公式の説明では、アイコンはおおよその位置を示すもので、発生場所をピンポイントで表示するものではありません。「この家の前」「この角」とは判断できません。</li>
            <li>・<strong>アイコンがない地域が安全とは限らない</strong>：表示されるのは、情報として登録されたものだけです。届け出がなかった出来事は表示されません。</li>
            <li>・<strong>アイコンが多い地域が危険とも限らない</strong>：住民の通報や、自治体・警察の情報の出し方によって件数は変わります。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">2つ目と3つ目は、登録された情報を表示する仕組みから当サイトが整理した注意点です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id289567151", "App Store「Yahoo!マップ」")}、{a("https://play.google.com/store/apps/details?id=jp.co.yahoo.android.apps.map&hl=ja", "Google Play「Yahoo!マップ」")}（{CHECKED}）</p>
          <h2 className="section-title">警察の地図・通知アプリとの使い分け</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">向いている使い方</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象の地域</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Yahoo!マップの防犯マップ</td>
                  <td className="p-3 text-left text-g700">引っ越し先や塾の周辺など、場所を選んで過去の情報を見る</td>
                  <td className="p-3 text-left text-g700">全国</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Yahoo!防災速報の防犯情報</td>
                  <td className="p-3 text-left text-g700">警察が発表した情報を通知で受け取る</td>
                  <td className="p-3 text-left text-g700">現在地と、登録した国内最大3地点</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警視庁犯罪情報マップ</td>
                  <td className="p-3 text-left text-g700">子ども・女性への声かけやつきまとい、ひったくりなどの発生状況を地図で見る</td>
                  <td className="p-3 text-left text-g700">東京都</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">都道府県警察の防犯アプリ</td>
                  <td className="p-3 text-left text-g700">住んでいる地域の情報と、防犯ブザーなどの機能を使う</td>
                  <td className="p-3 text-left text-g700">各都道府県</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">防犯マップの情報は民間の不審者情報センターが提供し、警視庁の地図は警察が公開しています。東京都内では両方を見ると、情報の偏りに気づきやすくなります。警察の公式アプリは「不審者情報アプリ」のページで比較しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id289567151", "App Store「Yahoo!マップ」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/jiken_jiko/hassei/map_annai.html", "警視庁「事件事故発生マップ」")}、{a("https://fushinsha-joho.co.jp/", "日本不審者情報センター")}。Yahoo!防災速報の内容は、関連ページ「不審者情報アプリ」で確認したものです（{CHECKED}）</p>
          <h2 className="section-title">通学路の確認に使う手順（当サイトの提案）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 防犯マップで、自宅から学校までの道と、塾や公園の周辺を見ます。</li>
            <li>2. 起きた時間帯と内容を確認します。下校の時間に多ければ、帰り道を重点的に見ます。</li>
            <li>3. 親子で実際に歩き、人通りの少ない道や、逃げ込める店・こども110番の家を確かめます。</li>
            <li>4. 「この時間は大きい通りを歩く」など、1つか2つの約束にまとめます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">事件の詳しい内容をそのまま子どもに見せると、不安を強めることがあります。地図は保護者が確認し、子どもには行動の約束だけを伝える方法が使いやすいでしょう。居場所の確認が必要な場合は、子ども用GPSとの併用も選択肢になります。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://apps.apple.com/jp/app/id289567151", "App Store「Yahoo!マップ」")}、{a("https://play.google.com/store/apps/details?id=jp.co.yahoo.android.apps.map&hl=ja", "Google Play「Yahoo!マップ」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/fushinsha-joho-app/" className="btn-primary">不審者情報アプリ</Link>
              <Link href="/knowledge/chiiki-anzen-map/" className="btn-accent">地域安全マップ</Link>
              <Link href="/knowledge/fushinsha-tokucho/" className="btn-primary">不審者の特徴</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
