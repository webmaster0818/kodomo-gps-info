import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スマホ育児とは｜2歳未満は画面を見せないのが目安（WHO・日本小児科医会）・乳幼児の利用率と時間、研究で分かっていること【2026年12月】",
  description:
    "スマホ育児（乳幼児にスマホやタブレットで動画を見せること）について、WHOと日本小児科医会・米国小児科学会の目安、こども家庭庁の調査での年齢別の利用率と利用時間、発達との関連の研究、見せるときの工夫を整理しました。",
  keywords: ["スマホ育児", "スマホ育児 影響", "スマホ 子守り", "乳幼児 スマホ 何歳から"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "スマホ育児とは何ですか？",
    a: "乳幼児にスマートフォンやタブレットで動画などを見せて、あやしたり静かにさせたりすることを指して使われる言葉です。公的な定義はありません。",
  },
  {
    q: "赤ちゃんに動画を見せてもいいのは何歳からですか？",
    a: "WHOは1歳以下の画面を見る時間を推奨しておらず、2〜4歳は1日1時間以内としています。日本小児科医会も2歳までは見せることを控えるよう勧めています。",
  },
  {
    q: "乳幼児はどのくらい動画を見ていますか？",
    a: "こども家庭庁の令和7年度調査では、ネットを利用している1〜5歳の子どもの平日1日の平均は97.5〜118.1分でした。利用内容は動画視聴が9割を超えています。",
  },
  {
    q: "スマホを見せると発達が遅れますか？",
    a: "東北大学などの研究では、1歳時に1日4時間以上画面を見ていた子どもに、2歳時点のコミュニケーションの発達の遅れが多い傾向がありました。ただし原因か結果かは分かっていません。",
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

export default function SmartphoneIkujiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スマホ育児", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スマホ育児" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">乳幼児</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スマホ育児とは：乳幼児にスマホを見せるときの目安と実態</h1>
          <p className="text-g600 text-lg">WHOと小児科の団体の目安、こども家庭庁の調査での乳幼児の利用率と時間、研究で分かっていることを公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">2歳未満は画面を見せない、2〜4歳は1日1時間以内が国際的な目安です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・WHOは1歳以下の画面時間を推奨せず、2〜4歳は1日1時間以内としています。日本小児科医会も2歳までは控えるよう勧めています。</li>
              <li>・令和7年度の調査では、ネットを利用する子どもは2歳で63.5％、1〜5歳の平均利用時間は約1時間40分〜2時間でした。</li>
              <li>・1歳時の長いスクリーンタイムと発達の遅れの関連を示す研究がありますが、原因かどうかは分かっていません。</li>
            </ul>
          </div>

          <h2 className="section-title">国際的な目安：2歳未満は画面を見せない、2〜4歳は1日1時間以内</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">WHO（2019年）</th>
                  <th className="p-3 text-left border-b-2 border-blue">日本小児科医会</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳未満</td>
                  <td className="p-3 text-left text-g700">画面を見る時間は推奨しない</td>
                  <td className="p-3 text-left text-g700">2歳まではテレビ・DVD・スマホ・タブレットなどを見せることは控える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳</td>
                  <td className="p-3 text-left text-g700">座ったまま画面を見る時間は推奨しない</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2歳</td>
                  <td className="p-3 text-left text-g700">1日1時間以内（少ないほどよい）</td>
                  <td className="p-3 text-left text-g700">メディアに接する総時間は1日2時間までが目安（2004年の提言）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3〜4歳</td>
                  <td className="p-3 text-left text-g700">1日1時間以内（少ないほどよい）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">WHOは、座ったままの時間は保護者との読み聞かせやお話の時間にすることを勧めています。この推奨は「強い推奨」ですが、根拠となる研究の質は「非常に低い」と明記されています。</p>
          <p className="text-sm text-g700 mb-3">米国小児科学会（AAP）も、乳児の画面はビデオ通話を除き、まれに短い良質な動画に限ること、18か月を過ぎた幼児は1日1時間以内にすることを勧めています（2026年の新しい指針の紹介）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.who.int/publications/i/item/9789241550536", "WHO「Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age」（2019年）")}、{a("https://www.jpa-web.org/dcms_media/other/smh_leaflet.pdf", "同 リーフレット（PDF）")}、{a("https://www.jpa-web.org/dcms_media/other/ktmedia_teigenzenbun.pdf", "日本小児科医会「『子どもとメディア』の問題に対する提言」（2004年2月・PDF）")}、{a("https://www.jpa-web.org/about/organization-chart/cm-committee/", "日本小児科医会「子どもとメディア」委員会のページ")}、{a("https://www.aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/qa-portal/qa-portal-library/qa-portal-library-questions/discussing-screen-time-with-parents/", "米国小児科学会（AAP）Q&A「Discussing screen time with parents」（2026年10月8日更新）")}。WHO は本文8頁。日本小児科医会の「1日2時間」は委員会のページで目安と説明されています（{CHECKED}）</p>
          <h2 className="section-title">日本小児科医会「スマホに子守りをさせないで！」</h2>
          <p className="text-sm text-g700 mb-3">日本小児科医会のポスターは、「ムズかる赤ちゃんに、子育てアプリの画面で応えることは、赤ちゃんの育ちをゆがめる可能性があります」と呼びかけています。同じポスターには「親も子どももメディア機器接触時間のコントロールが大事です。親子の会話や体験を共有する時間が奪われてしまいます」とも書かれています。</p>
          <p className="text-sm text-g700 mb-3">2004年の提言は、2歳までのテレビ・ビデオ視聴を控える、授乳中・食事中の視聴はやめる、子ども部屋にテレビやパソコンを置かない、保護者と子どもでメディアを上手に利用するルールをつくる、などを挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.jpa-web.org/dcms_media/other/smh_poster.pdf", "日本小児科医会「スマホに子守りをさせないで！」ポスター（PDF）")}、{a("https://www.jpa-web.org/dcms_media/other/ktmedia_teigenzenbun.pdf", "日本小児科医会「『子どもとメディア』の問題に対する提言」（2004年2月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">乳幼児の何割がスマホ・動画を見ているか</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査（0〜9歳の子どもの保護者1,907人が回答）で、インターネットを利用している子どもの割合と、機器ごとの利用率です（どちらも回答者全体に占める割合）。テレビ放送の視聴は含みません（テレビでの動画配信の視聴は含みます）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">ネットを利用（いずれかの機器）</th>
                  <th className="p-3 text-left border-b-2 border-blue">スマートフォンで利用</th>
                  <th className="p-3 text-left border-b-2 border-blue">契約していないスマートフォンで利用</th>
                  <th className="p-3 text-left border-b-2 border-blue">テレビで利用（ネット経由）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">0歳（74人）</td>
                  <td className="p-3 text-left text-g700">12.2％</td>
                  <td className="p-3 text-left text-g700">4.1％</td>
                  <td className="p-3 text-left text-g700">4.1％</td>
                  <td className="p-3 text-left text-g700">12.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳（135人）</td>
                  <td className="p-3 text-left text-g700">31.9％</td>
                  <td className="p-3 text-left text-g700">11.9％</td>
                  <td className="p-3 text-left text-g700">3.7％</td>
                  <td className="p-3 text-left text-g700">28.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2歳（156人）</td>
                  <td className="p-3 text-left text-g700">63.5％</td>
                  <td className="p-3 text-left text-g700">19.9％</td>
                  <td className="p-3 text-left text-g700">10.9％</td>
                  <td className="p-3 text-left text-g700">54.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3歳（152人）</td>
                  <td className="p-3 text-left text-g700">64.5％</td>
                  <td className="p-3 text-left text-g700">21.7％</td>
                  <td className="p-3 text-left text-g700">13.2％</td>
                  <td className="p-3 text-left text-g700">50.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4歳（165人）</td>
                  <td className="p-3 text-left text-g700">67.9％</td>
                  <td className="p-3 text-left text-g700">26.7％</td>
                  <td className="p-3 text-left text-g700">17.0％</td>
                  <td className="p-3 text-left text-g700">52.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5歳（191人）</td>
                  <td className="p-3 text-left text-g700">79.6％</td>
                  <td className="p-3 text-left text-g700">22.5％</td>
                  <td className="p-3 text-left text-g700">21.5％</td>
                  <td className="p-3 text-left text-g700">58.6％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2歳で6割を超え、最も多い機器はテレビ、次いでスマートフォンやタブレットです。利用している子どもの利用内容は、1〜5歳のどの年齢でも「動画視聴」が9割を超えていました（1歳97.7％・2歳98.0％）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}。報告書 152頁（図表2-3-1-2-4）、概要 7頁・14頁（{CHECKED}）</p>
          <h2 className="section-title">利用時間：1〜5歳の平均は約1時間40分〜2時間</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">平日1日の平均（全機器の合計）</th>
                  <th className="p-3 text-left border-b-2 border-blue">2時間以上の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">1歳</td>
                  <td className="p-3 text-left text-g700">114.0分</td>
                  <td className="p-3 text-left text-g700">37.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2歳</td>
                  <td className="p-3 text-left text-g700">97.5分</td>
                  <td className="p-3 text-left text-g700">39.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">3歳</td>
                  <td className="p-3 text-left text-g700">110.9分</td>
                  <td className="p-3 text-left text-g700">46.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">4歳</td>
                  <td className="p-3 text-left text-g700">115.5分</td>
                  <td className="p-3 text-left text-g700">45.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">5歳</td>
                  <td className="p-3 text-left text-g700">118.1分</td>
                  <td className="p-3 text-left text-g700">49.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">インターネットを利用している子どもの平均で、機器ごとの時間を足しています。どの年齢でもWHOの目安（2〜4歳は1日1時間以内）を上回っており、1歳でも利用している子どもの37.2％が2時間以上でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。概要 17頁（概要12）、報告書 178頁（図表2-3-1-5-4）（{CHECKED}）</p>
          <h2 className="section-title">研究で分かっていること</h2>
          <p className="text-sm text-g700 mb-3">東北大学などの研究チーム（2023年）は、7,097人の子どもについて、1歳の時点のスクリーンタイムと2歳・4歳の時点の発達の関係を調べました。1日4時間以上の子どもは1時間未満の子どもと比べて、コミュニケーションの領域で発達の遅れがある割合が、2歳で4.78倍、4歳で2.68倍と推定されました。</p>
          <p className="text-sm text-g700 mb-3">ただし大学の発表は、スクリーンタイムが発達の違いの原因なのか結果なのかは分からないこと、スクリーンタイムの制限を推奨するものではないことを明記しています。日本小児科学会の委員会が2004年に公表した1歳6か月児1,900人の調査でも、テレビの長時間視聴と言葉の遅れの関連が報告されていますが、委員会自身が研究は十分でないとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tohoku.ac.jp/japanese/2023/08/press20230822-01-screentime.html", "東北大学 プレスリリース（2023年8月22日）")}、{a("https://www.jpeds.or.jp/uploads/files/20040401_TV_teigen.pdf", "日本小児科学会 こどもの生活環境改善委員会「乳幼児のテレビ・ビデオ長時間視聴は危険です」（2004年4月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が実際にしていること</h2>
          <p className="text-sm text-g700 mb-3">同じこども家庭庁の調査で、スマートフォンでネットを使う0〜9歳の子どもの保護者（435人）の取組は、「目の前（画面が見える距離）で使わせている」58.6％、「利用する時間や場所を決めている」57.0％、「年齢に合ったサービスを使わせている」45.7％でした。フィルタリングは24.8％、機器の時間設定は11.3％にとどまります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}。概要 21頁（概要16）（{CHECKED}）</p>
          <h2 className="section-title">見せるときの工夫（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 2歳未満は、ビデオ通話以外は見せない時間を基本にする（WHO・日本小児科医会の目安）。</li>
            <li>2. 見せるときは時間を決め、保護者がそばで一緒に見て声をかける。</li>
            <li>3. 動画は YouTube Kids など子ども向けのアプリで見せ、タイマーを使う。YouTube Kids は「未就学児向け（4歳以下）」の設定があり、時間が来るとアプリがロックされます。</li>
            <li>4. ぐずったときにすぐ画面を渡す習慣にしない。抱っこ・外遊び・絵本など、ほかの落ち着かせ方を用意する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">YouTube Kids でも自動の仕組みで動画を選んでおり、すべての動画を人が確認しているわけではないと公式に書かれています。設定の詳しい手順は「YouTubeの時間制限のかけ方」、保護者自身の使い方は「親のスマホ依存」で解説しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtubekids/answer/6130561?hl=ja", "YouTube Kids ヘルプ（年齢層の設定）")}、{a("https://support.google.com/youtubekids/answer/6130558?hl=ja", "YouTube Kids ヘルプ（タイマー）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.who.int/publications/i/item/9789241550536", "WHO「Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age」（2019年）")}、{a("https://www.jpa-web.org/dcms_media/other/smh_leaflet.pdf", "同 リーフレット（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 調査結果（概要）（PDF）")}、{a("https://www.tohoku.ac.jp/japanese/2023/08/press20230822-01-screentime.html", "東北大学 プレスリリース（2023年8月22日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
              <Link href="/knowledge/oya-smartphone-izon/" className="btn-accent">親のスマホ依存</Link>
              <Link href="/knowledge/smartphone-me-warukunaru/" className="btn-primary">スマホで目が悪くなる？</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
