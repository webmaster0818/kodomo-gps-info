import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '子どものショート動画依存｜医学的な定義の有無・10代の動画視聴時間（総務省・こども家庭庁の調査）・YouTube/TikTok/Instagramの制限機能を公的資料で確認【2026年12月】',
  description:
    '子どものショート動画の見すぎ・依存が心配な保護者向けに、医学的な定義の有無（WHO の ICD-11・久里浜医療センター）、10代の動画視聴時間と利用率（総務省・こども家庭庁の調査）、YouTube ショート・TikTok・Instagram の時間制限機能、相談先を整理しています。',
  keywords: ['ショート動画 依存', 'ショート動画 依存 子供', 'ショート動画 見すぎ', 'ショート動画 制限', 'スマホ依存 子供'],
};

const CHECKED = '2026年12月8日確認';

const rows: [string, string, string][] = [
  ['YouTube ショート', '保護者が管理するアカウントで、ショート フィードの1日の上限を設定', '上限に達するとその日はショート フィードをスクロールできない（毎朝リセット）'],
  ['TikTok', '18歳未満のアカウントは1日60分の視聴時間制限が自動で設定', 'パスコードを入れると続けられる。保護者がペアレンタルコントロールで管理できる'],
  ['Instagram（リールを含む）', '13〜17歳のティーンアカウントは1日の合計60分で、閉じるよう促すリマインダー', 'アプリ全体の時間が対象。保護者は上限時の「ブロック」を選べる'],
];

const faqData = [
  {
    q: '「ショート動画依存」は病気ですか？',
    a: 'WHO の国際疾病分類 ICD-11 では、行動の嗜癖による障害としてギャンブル障害とゲーム障害（ゲーム行動症）が定められていますが、ショート動画や SNS の項目はありません。国立病院機構久里浜医療センターも「医学的にはネット依存は存在しませんが、一般には広く使われている用語です」と説明しています。ただし、定義がないことは問題がないことを意味しません。生活に支障が出ている場合は相談先を利用してください（2026年12月8日確認）。',
  },
  {
    q: '10代はどのくらい動画を見ていますか？',
    a: '総務省の令和7年度の調査では、10代（13〜19歳）が動画投稿・共有サービスを見る時間は、平日1日平均127.2分、休日166.1分でした（全年代は平日54.5分・休日73.1分）。ショート動画だけを分けた公的な統計は、確認した範囲では見当たりませんでした。',
  },
  {
    q: 'ショート動画だけを制限する方法はありますか？',
    a: 'YouTube では、保護者が管理する子どものアカウントでショート フィードの1日の上限を設定できます。TikTok は18歳未満に1日60分の視聴時間制限が初期設定され、Instagram はティーンアカウントでアプリ全体の利用が60分になると通知が出ます。端末ごとに止めたい場合は、スマホのファミリーリンクやスクリーンタイムでアプリ単位の上限をかけます。',
  },
  {
    q: 'どこに相談すればよいですか？',
    a: '厚生労働省の依存症対策のサイトでは、保健所や都道府県・政令市の精神保健福祉センターが相談先として案内されています。久里浜医療センターは、ゲーム障害・ネット依存・スマホ依存の治療施設リスト（2025年11月改定）を公開しています。',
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

const CFA = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf';

export default function ShortDougaIzonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '子どものショート動画依存', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '子どものショート動画依存' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">動画</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものショート動画の見すぎ・依存が心配なときに</h1>
          <p className="text-g600 text-lg">医学的な定義の有無、10代の動画視聴の実態、各サービスの時間制限機能と相談先を、WHO・厚生労働省・総務省・こども家庭庁・久里浜医療センターと各社の公式情報で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：病名としての定義はありませんが、時間の上限は各サービスとスマホの機能で設定できます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>定義</strong>：WHO の ICD-11 にあるのはゲーム障害とギャンブル障害で、ショート動画の項目はありません。</li>
              <li>・<strong>実態</strong>：10代の動画投稿・共有サービスの視聴は平日1日平均127.2分（総務省 令和7年度）。ショート動画だけの公的統計は見当たりませんでした。</li>
              <li>・<strong>対策</strong>：YouTube ショートの1日の上限、TikTok・Instagram の10代向け初期設定、スマホのアプリ単位の上限を組み合わせます。</li>
            </ul>
          </div>

          <h2 className="section-title">「ショート動画依存」に医学的な定義はあるか</h2>
          <p className="text-sm text-g700 mb-3">WHO の国際疾病分類 ICD-11（2025年1月版）では、「嗜癖行動による障害」としてギャンブル障害（6C50）とゲーム障害（6C51）が定められています。ゲーム障害は、ゲームの制御ができない、ほかの関心や日常の活動よりゲームを優先する、問題が起きても続ける、といった状態が通常12か月以上続くことで判断されます。ショート動画や SNS の利用はこの分類に含まれていません。</p>
          <p className="text-sm text-g700 mb-3">久里浜医療センターは「医学的にはネット依存は存在しませんが、一般には広く使われている用語です」「スマホ依存という医学用語は存在しません」と説明しています。当サイトでは、「依存」という言葉を、生活に支障が出るほど使う時間を自分で調整できない状態を指す一般的な意味で使っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://icd.who.int/browse/2025-01/mms/en#1448597234', 'WHO ICD-11（2025-01）')}・{a('https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder', 'WHO「Addictive behaviours: Gaming disorder」')}・{a('https://kurihama.hosp.go.jp/hospital/section/internet.html', '久里浜医療センター「ネット依存」')}・{a('https://kurihama.hosp.go.jp/hospital/screening/', 'スクリーニングテスト')}（{CHECKED}）</p>

          <h2 className="section-title">子ども・10代の動画視聴の実態（公的調査）</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>動画を見る時間</strong>：総務省の令和7年度の調査では、10代（13〜19歳）が動画投稿・共有サービスを見る時間は平日1日平均127.2分、休日166.1分で、全年代（平日54.5分・休日73.1分）の2倍以上でした。</li>
            <li>・<strong>動画視聴の利用率</strong>：こども家庭庁の令和7年度の調査では、インターネットで動画を見ている割合は高校生95.3%、中学生92.0%、小学生（10歳以上）88.8%でした。</li>
            <li>・<strong>ネットの利用時間</strong>：同調査で、青少年の平日1日の平均利用時間は約5時間27分（高校生6時間44分・中学生5時間24分・小学生3時間54分）でした。</li>
            <li>・<strong>生活への影響</strong>：同調査で「インターネットにのめりこんで勉強に集中できなかったり、睡眠不足になったりしたことがある」と答えた高校生は26.2%でした。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">文部科学省の令和8年度全国学力・学習状況調査では、SNS や動画視聴などの利用時間が長い児童生徒ほど、各教科の正答率が低い傾向が見られたと報告されています（相関の分析で、因果関係を示したものではありません）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.soumu.go.jp/main_content/001079136.pdf', '総務省「令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書（概要）」')}・{a(CFA, 'こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査（概要）」')}・{a('https://www.nier.go.jp/26chousakekkahoukoku/report/data/26summary_shitumon.pdf', '国立教育政策研究所「令和8年度 全国学力・学習状況調査 質問調査」')}（{CHECKED}）</p>

          <h2 className="section-title">ショート動画を見られる主なサービスの時間制限（当サイト整理）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">10代・子ども向けの機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">止まり方</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, f, s]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{k}</td>
                    <td className="p-3 text-g700">{f}</td>
                    <td className="p-3 text-g700">{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-3">出典：{a('https://support.google.com/youtube/answer/13877231?hl=ja', 'YouTube ヘルプ（保護者による使用制限）')}・{a('https://www.tiktok.com/safety/ja-jp/tools-and-guides/well-being-guide', 'TikTok ウェルビーイングガイド')}・{a('https://about.instagram.com/ja-jp/community/teen-accounts', 'Instagram「ティーンアカウント」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">設定手順は「<Link href="/knowledge/youtube-jikan-seigen/" className="text-blue underline">YouTubeの時間制限</Link>」「<Link href="/knowledge/tiktok-kodomo-seigen/" className="text-blue underline">TikTokの子どもの制限</Link>」「<Link href="/knowledge/instagram-jikan-seigen/" className="text-blue underline">インスタの時間制限</Link>」で、スマホ側でアプリごとに上限をかける方法は「<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">子どものスマホ依存対策アプリ</Link>」で紹介しています。</p>

          <h2 className="section-title">家庭でできることと相談先</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>時間を見える化する</strong>：スクリーンタイムやファミリーリンク、各アプリの利用時間の画面で、実際に使っている時間を親子で確認します。</li>
            <li>・<strong>上限と時間帯を決める</strong>：1日の上限と、寝る前・食事中など見ない時間帯を家庭のルールにします。ルールの例は「<Link href="/knowledge/kodomo-smartphone-rule/" className="text-blue underline">子どものスマホのルール</Link>」をご覧ください。</li>
            <li>・<strong>相談する</strong>：睡眠や登校など生活に支障が出ている場合は、保健所や精神保健福祉センターに相談できます。久里浜医療センターは治療施設リストと、ネット依存の自己チェック（IAT）を公開しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://izonsho.mhlw.go.jp/relation.html', '厚生労働省 依存症対策「相談先」')}・{a('https://kurihama.hosp.go.jp/hospital/net_list.html', '久里浜医療センター「治療施設リスト」（2025年11月改定）')}・{a('https://kurihama.hosp.go.jp/hospital/screening/iat.html', 'IAT')}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：上記の各資料（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-accent">YouTubeの時間制限</Link>
              <Link href="/knowledge/tiktok-kodomo-seigen/" className="btn-primary">TikTokの子どもの制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
