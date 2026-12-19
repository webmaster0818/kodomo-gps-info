import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どものゲーム時間は1日何時間？｜平均62.9分の国の調査・学力調査の傾向・香川県条例の目安と、時間を守る設定【2026年12月】",
  description:
    "子どものゲーム時間の目安を公的データで整理。ゲーム機のネット利用は平日平均62.9分（こども家庭庁）、時間と正答率の傾向（学力調査）、香川県条例の60分の目安、Switch・PS5の時間制限の設定を確認しました（2026年12月20日）。",
  keywords: "子供 ゲーム 時間,子供 ゲーム 何時間,小学生 ゲーム 時間,ゲーム 時間 平均",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "子どものゲームは1日何時間までがよいですか？",
    a: "国が示した上限はありません。香川県の条例は1日60分（休業日は90分）を目安としていますが、罰則のない努力義務です。WHOは2〜4歳の画面の時間を1時間以内としています。家庭で平日と休日を分けて決めることをおすすめします。",
  },
  {
    q: "子どもは平均でどれくらいゲームをしていますか？",
    a: "こども家庭庁の令和7年度調査では、ゲーム機でインターネットを使う10〜17歳の平日の平均は62.9分（小学生68.6分・中学生61.3分・高校生57.9分）でした。オフラインやスマートフォンのゲームは含みません。",
  },
  {
    q: "ゲームの時間が長いと成績が下がりますか？",
    a: "全国学力・学習状況調査（令和6年度）では、ゲームの時間が短い子どもほど平均正答率が高い傾向が見られますが、因果関係を示したものではありません。",
  },
  {
    q: "ゲーム機で時間を制限できますか？",
    a: "Switch はみまもり Switch で1日の時間を設定し、時間になったらソフトを中断できます。PS5 はファミリー管理で遊ぶ時間と時間帯を設定し、終了時にログアウトさせることもできます。",
  },
  {
    q: "香川県の条例に罰則はありますか？",
    a: "条例の全文に罰則の規定はありません。第18条第2項は保護者が「目安」とし、ルールを守らせるよう「努めなければならない」とする努力義務です。",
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

export default function KodomoGameJikanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どものゲーム時間", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どものゲーム時間" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">データ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものゲーム時間は1日何時間？公的データと決め方</h1>
          <p className="text-g600 text-lg">子どものゲームの時間について、こども家庭庁・国立教育政策研究所・久里浜医療センターの調査、香川県の条例、WHOのガイドライン、ゲーム機の時間制限の機能を、公式資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：国の上限はない。データと機能を使って家庭で決める</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・ゲーム機でのネット利用は平日平均62.9分（10〜17歳・こども家庭庁 令和7年度）</li>
              <li>・ゲームの時間が短い子どもほど正答率が高い「傾向」がある（因果関係ではない）</li>
              <li>・公的な目安は香川県条例の60分（休業日90分・罰則なし）と、WHOの2〜4歳1時間以内のみ</li>
            </ul>
          </div>

          <h2 className="section-title">データ1：ゲーム機でのインターネット利用は平日平均約1時間</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査（令和7年11〜12月、10〜17歳の回答3,060人）では、ゲーム機でインターネットを使う子ども（2,026人）の平日の利用時間は平均62.9分でした。ゲーム機を使う目的は「ゲーム」が94.6％で最も多くなっています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校種別</th>
                  <th className="p-3 text-left border-b-2 border-blue">平日の平均利用時間（ゲーム機のインターネット利用）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（10歳以上）</td>
                  <td className="p-3 text-left text-g700">68.6分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-left text-g700">61.3分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-left text-g700">57.9分</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">0〜9歳（保護者の回答・619人）</td>
                  <td className="p-3 text-left text-g700">55.2分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この数字はゲーム機でのインターネットの利用時間で、インターネットにつながないで遊ぶ時間や、スマートフォンでのゲームは含みません。「ゲームの時間」そのものの全国平均を示した国の統計は見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」43・51・174頁")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "同 概要")}（{CHECKED}）</p>
          <h2 className="section-title">データ2：ゲームの時間が短い子どもほど正答率が高い「傾向」</h2>
          <p className="text-sm text-g700 mb-3">文部科学省・国立教育政策研究所の全国学力・学習状況調査（令和6年4月）では、平日のゲームの時間と教科の平均正答率の関係が公表されています。令和7年度・8年度の質問からはゲームの時間の項目がなくなっているため、令和6年度が最新です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">平日のゲームの時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">小6 割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">小6 国語</th>
                  <th className="p-3 text-left border-b-2 border-blue">小6 算数</th>
                  <th className="p-3 text-left border-b-2 border-blue">中3 割合</th>
                  <th className="p-3 text-left border-b-2 border-blue">中3 国語</th>
                  <th className="p-3 text-left border-b-2 border-blue">中3 数学</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4時間以上</td>
                  <td className="p-3 text-left text-g700">17.3％</td>
                  <td className="p-3 text-left text-g700">57.6</td>
                  <td className="p-3 text-left text-g700">52.1</td>
                  <td className="p-3 text-left text-g700">16.0％</td>
                  <td className="p-3 text-left text-g700">48.6</td>
                  <td className="p-3 text-left text-g700">40.7</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3〜4時間</td>
                  <td className="p-3 text-left text-g700">12.5％</td>
                  <td className="p-3 text-left text-g700">62.6</td>
                  <td className="p-3 text-left text-g700">57.2</td>
                  <td className="p-3 text-left text-g700">12.3％</td>
                  <td className="p-3 text-left text-g700">53.1</td>
                  <td className="p-3 text-left text-g700">46.4</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2〜3時間</td>
                  <td className="p-3 text-left text-g700">18.8％</td>
                  <td className="p-3 text-left text-g700">66.7</td>
                  <td className="p-3 text-left text-g700">62.0</td>
                  <td className="p-3 text-left text-g700">19.8％</td>
                  <td className="p-3 text-left text-g700">56.7</td>
                  <td className="p-3 text-left text-g700">51.4</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1〜2時間</td>
                  <td className="p-3 text-left text-g700">25.1％</td>
                  <td className="p-3 text-left text-g700">71.0</td>
                  <td className="p-3 text-left text-g700">67.4</td>
                  <td className="p-3 text-left text-g700">21.6％</td>
                  <td className="p-3 text-left text-g700">61.2</td>
                  <td className="p-3 text-left text-g700">57.7</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1時間より少ない</td>
                  <td className="p-3 text-left text-g700">18.0％</td>
                  <td className="p-3 text-left text-g700">74.9</td>
                  <td className="p-3 text-left text-g700">71.7</td>
                  <td className="p-3 text-left text-g700">18.0％</td>
                  <td className="p-3 text-left text-g700">65.6</td>
                  <td className="p-3 text-left text-g700">61.4</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全くしない</td>
                  <td className="p-3 text-left text-g700">8.2％</td>
                  <td className="p-3 text-left text-g700">76.8</td>
                  <td className="p-3 text-left text-g700">74.0</td>
                  <td className="p-3 text-left text-g700">11.5％</td>
                  <td className="p-3 text-left text-g700">67.0</td>
                  <td className="p-3 text-left text-g700">61.7</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国立教育政策研究所は「時間が短い児童生徒ほど、教科の平均正答率が高い傾向が見られる」と説明しています。これは同じ時点の関係を示したもので、ゲームの時間を減らせば正答率が上がるという因果関係を示したものではありません。小6では平日2時間以上ゲームをする子どもが48.6％（当サイトで4時間以上・3〜4時間・2〜3時間を合計）でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nier.go.jp/24chousakekkahoukoku/factsheet/data/24p_424.xlsx", "国立教育政策研究所 令和6年度 クロス集計（小学校）質問5")}、{a("https://www.nier.go.jp/24chousakekkahoukoku/factsheet/data/24m_424.xlsx", "同（中学校）")}、{a("https://www.nier.go.jp/24chousakekkahoukoku/report/data/24qn_03.pdf", "同 報告書【質問調査】90頁")}（{CHECKED}）</p>
          <h2 className="section-title">データ3：ゲームの時間が長いほど、生活の問題を答えた割合が高い</h2>
          <p className="text-sm text-g700 mb-3">久里浜医療センターが2019年に10〜29歳を対象に行った全国調査（厚生労働省の補助事業）では、ゲームの使用時間が長いほど、学業や生活の問題があったと答えた割合が高くなっています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ゲームの使用時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">学業成績・仕事のパフォーマンスの低下</th>
                  <th className="p-3 text-left border-b-2 border-blue">昼夜逆転またはその傾向（過去12か月で30日以上）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">60分未満</td>
                  <td className="p-3 text-left text-g700">5.0％</td>
                  <td className="p-3 text-left text-g700">2.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1〜2時間</td>
                  <td className="p-3 text-left text-g700">11.9％</td>
                  <td className="p-3 text-left text-g700">5.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2〜3時間</td>
                  <td className="p-3 text-left text-g700">20.4％</td>
                  <td className="p-3 text-left text-g700">11.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3〜4時間</td>
                  <td className="p-3 text-left text-g700">20.3％</td>
                  <td className="p-3 text-left text-g700">16.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4〜5時間</td>
                  <td className="p-3 text-left text-g700">22.4％</td>
                  <td className="p-3 text-left text-g700">19.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5〜6時間</td>
                  <td className="p-3 text-left text-g700">23.6％</td>
                  <td className="p-3 text-left text-g700">29.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">6時間以上</td>
                  <td className="p-3 text-left text-g700">29.8％</td>
                  <td className="p-3 text-left text-g700">50.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この調査も時間と問題の関係を示したもので、何時間までなら問題がないという基準を示したものではありません。ゲーム障害が心配な場合のチェック方法と相談先は、関連ページ「ゲーム依存症のチェック方法」で整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ncasa-japan.jp/pdf/document15.pdf", "久里浜医療センター「ネット・ゲーム使用と生活習慣についてのアンケート結果（概要）」（令和元年11月27日）2〜3頁")}（{CHECKED}）</p>
          <h2 className="section-title">公的な「目安」：香川県の条例とWHOの幼児向けガイドライン</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">性格</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">香川県ネット・ゲーム依存症対策条例 第18条第2項（令和2年4月1日施行）</td>
                  <td className="p-3 text-left text-g700">コンピュータゲームの利用は1日60分まで（学校等の休業日は90分まで）を上限とし、スマートフォン等は義務教育修了前の子どもは午後9時まで、それ以外の子どもは午後10時までにやめることを「目安」とする</td>
                  <td className="p-3 text-left text-g700">保護者の努力義務。条例の全文に罰則の規定はない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">WHO 5歳未満の身体活動・座位行動・睡眠のガイドライン（2019年4月）</td>
                  <td className="p-3 text-left text-g700">1歳以下は座ったままの画面の時間（テレビ・動画・ゲームなど）は勧めない。2〜4歳は1時間以内で、少ないほどよい</td>
                  <td className="p-3 text-left text-g700">5歳未満向け。小学生以上の時間は示していない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国（文部科学省・こども家庭庁）が子どものゲームの時間の上限を示した資料は見当たりませんでした。全国で決まった「何分まで」はなく、家庭でルールを決めることになります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.kagawa.lg.jp/documents/1150/jourei.pdf", "香川県「ネット・ゲーム依存症対策条例」")}、{a("https://www.pref.kagawa.lg.jp/kosodate/tiikikosodate/wvl90x200716114340.html", "香川県「ネット・ゲーム依存症対策」")}、{a("https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more", "WHO（2019年4月24日）")}（{CHECKED}）</p>
          <h2 className="section-title">決めた時間を守るための機能（ゲーム機）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機器</th>
                  <th className="p-3 text-left border-b-2 border-blue">時間の設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">時間になったとき</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch 2／Switch（みまもり Switch・無料）</td>
                  <td className="p-3 text-left text-g700">1日に遊ぶ時間・おやすみ時間・曜日ごとの時間</td>
                  <td className="p-3 text-left text-g700">アラームで知らせる。「時間になったらソフトを中断する」をオンにすると自動で止まる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation 5（ファミリー管理）</td>
                  <td className="p-3 text-left text-g700">毎日または曜日ごとの遊ぶ時間の長さと、遊べる時間帯</td>
                  <td className="p-3 text-left text-g700">「通知のみ」か「ログアウト」を選べる。PS Family アプリから当日の時間を延ばせる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Nintendo みまもり Switch の時間は本体を使う全員の合計で、ユーザーごとには設定できません。きょうだいで1台を使う場合は、子どもごとの時間を家庭のルールで決める必要があります。スマートフォンのゲームの時間は、iPhoneのスクリーンタイムやAndroidのファミリーリンクで設定します（関連ページ参照）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「Nintendo みまもり Switch」")}、{a("https://www.playstation.com/ja-jp/support/account/play-time-controls-playstation/", "PlayStation「プレイ時間の管理」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/index.html", "任天堂サポート「みまもり Switch でできること」")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でゲームの時間を決めるときの手順（当サイト整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 平日と休日の時間を分けて決めます（香川県の条例の目安も平日と休業日で分けています）。</li>
            <li>2. 「何時までにやめるか」を決めます。睡眠の時間から逆算すると決めやすくなります。</li>
            <li>3. ゲーム機のタイマー機能を設定し、時間になったときの動き（通知だけか、止めるか）を子どもと確認します。</li>
            <li>4. 宿題・食事・入浴など、ゲームより先に済ませることを決めます。</li>
            <li>5. 守れなかったときの約束と、見直す時期（学期ごとなど）を決めます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この手順は上の公的データと各社の機能をもとに当サイトがまとめたもので、医学的な基準ではありません。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁 令和7年度調査 報告書")}、{a("https://www.nier.go.jp/24chousakekkahoukoku/report/data/24qn_03.pdf", "国立教育政策研究所 令和6年度 報告書")}、{a("https://www.pref.kagawa.lg.jp/documents/1150/jourei.pdf", "香川県 条例")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「みまもり Switch」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/game-izonsho-check/" className="btn-primary">ゲーム依存症のチェック方法</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/switch-nansai-kara/" className="btn-primary">Switchは何歳から</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
