import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "複垢とは｜10代女性の約7割がInstagramで2個以上（2022年調査）・X・LINE・Instagramの複数アカウントのルールと保護者が確認したいこと【2026年12月】",
  description:
    "複垢（SNSの複数アカウント）とは何か、10代の保有率（モバイル社会研究所の調査CSVを当サイトで集計）、X・LINE・Instagram・TikTokの複数アカウントのルールと年齢条件、保護者が確認したいことを公式資料で整理しました。",
  keywords: ["複垢", "複垢 とは", "サブ垢", "複数アカウント 子供"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "複垢と裏垢は違いますか？",
    a: "複垢は複数のアカウントを持つこと全般を指す俗称です。裏垢は、そのうち身近な人に知られずに使うアカウントを指して使われることが多い言葉です。",
  },
  {
    q: "Xではいくつまでアカウントを持てますか？",
    a: "Xのポリシーでは、重複しない異なる目的で最大10個までアカウントを作成・操作できるとしています。同じ投稿への反応を複数のアカウントで行うことなどは禁止です。",
  },
  {
    q: "LINEで2つ目のアカウントを作れますか？",
    a: "LINEは1つの端末で1つのアカウントを使う前提で、同じ電話番号を複数のアカウントに登録することはできません。複数使う場合は端末を分けるよう案内しています。",
  },
  {
    q: "子どもの複垢をやめさせるべきですか？",
    a: "複数のアカウントを持つこと自体は、多くのSNSで認められています。アカウントごとの公開範囲や年齢の登録が適切かを、子どもと一緒に確認することが大切です。",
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

export default function FukuakaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "複垢とは", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "複垢とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">アカウント</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">複垢とは：10代の複数アカウントの実態とSNSごとのルール</h1>
          <p className="text-g600 text-lg">複垢の意味、10代の保有率、SNSごとの複数アカウントのルールと年齢に応じた保護、保護者の確認点を公式資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">1人が同じSNSで複数のアカウントを持つことです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・Instagramのアカウントを2個以上持つ10代女性は66.7％（2022年1月調査・当サイト集計）です。</li>
              <li>・Xは目的が重ならなければ最大10個まで認め、LINEは1端末1アカウントが前提です。</li>
              <li>・アカウントごとに公開範囲と年齢の登録を確認してください。</li>
            </ul>
          </div>

          <h2 className="section-title">複垢とは</h2>
          <p className="text-sm text-g700 mb-3">「複垢（ふくあか）」は、1人が同じSNSで複数のアカウントを持つことを指す俗称です。NTTドコモ モバイル社会研究所は、「複垢」「サブ垢」「裏垢」を、複数のアカウント・サブアカウント・裏アカウントの俗称と説明しています。友だち用・趣味用・家族向けなど、見せる相手ごとにアカウントを分けるのが一般的な使い方です。</p>
          <p className="text-sm text-g700 mb-3">このうち、身近な人に知られずに使う「裏垢」の注意点は「裏垢の危険性」で整理しています。本ページでは、複数のアカウントを持つこと全般について、各SNSのルールと家庭での確認点をまとめます。</p>
          <h2 className="section-title">10代はどのくらい複数のアカウントを持っているか</h2>
          <p className="text-sm text-g700 mb-3">モバイル社会研究所の2022年1月の調査（全国15〜79歳・Web調査・集計対象6,587人）で、Instagramのアカウントを2個以上持っている割合です。2個以上の値は、研究所が公開している図のCSV（2個・3個・4個以上）を当サイトで合計したものです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">性・年代</th>
                  <th className="p-3 text-left border-b-2 border-blue">Instagramで2個以上</th>
                  <th className="p-3 text-left border-b-2 border-blue">内訳</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">10代女性（195人）</td>
                  <td className="p-3 text-left text-g700">66.7％</td>
                  <td className="p-3 text-left text-g700">2個 29.2％・3個 22.6％・4個以上 14.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">10代男性（187人）</td>
                  <td className="p-3 text-left text-g700">30.5％</td>
                  <td className="p-3 text-left text-g700">2個 17.1％・3個 9.1％・4個以上 4.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">全体（6,587人）</td>
                  <td className="p-3 text-left text-g700">8.9％</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">研究所は同じ調査で、10代女性の約6割がTwitter（現X）のアカウントを2個以上持っているとしています。この調査の「10代」は15〜19歳で、中学生以下は含みません。2023年以降に、子どもの複数アカウントの保有率を調べた公的な調査は確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/service/20220912.html", "NTTドコモ モバイル社会研究所（2022年9月12日・図のCSV）")}（{CHECKED}）</p>
          <h2 className="section-title">SNSごとの複数アカウントのルール</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">SNS</th>
                  <th className="p-3 text-left border-b-2 border-blue">複数アカウントの扱い（2026年12月26日確認）</th>
                  <th className="p-3 text-left border-b-2 border-blue">最低年齢</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">X（旧Twitter）</td>
                  <td className="p-3 text-left text-g700">重複しない異なる目的で最大10個まで作成・操作できる。同じ投稿への反応や拡散を複数のアカウントで行うこと、凍結を逃れるための新しいアカウントは禁止</td>
                  <td className="p-3 text-left text-g700">13歳</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">LINE</td>
                  <td className="p-3 text-left text-g700">1つの端末で1つのアカウントを使う前提。同じ電話番号などを複数のアカウントに登録することはできない。LYPプレミアム会員は、同じアカウントの中で友だちごとに見せるサブプロフィールを最大2個追加できる</td>
                  <td className="p-3 text-left text-g700">規約は未成年に親権者などの同意を求めている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Instagram</td>
                  <td className="p-3 text-left text-g700">1つのアプリで複数のアカウントを切り替えて使える。追加できる数の上限は、当サイトでは公式ヘルプで確認できなかった</td>
                  <td className="p-3 text-left text-g700">13歳</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">TikTok</td>
                  <td className="p-3 text-left text-g700">切り替えの上限は、当サイトでは公式ヘルプで確認できなかった</td>
                  <td className="p-3 text-left text-g700">13歳</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">X は、複数のアカウントを使うことが主な違反の場合、残すアカウントを1つ選べることがあり、残りは凍結されるとしています。LINEの規約は、複数のアカウントを登録している場合、すべてのアカウントに措置をとることがあると定めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.x.com/ja/rules-and-policies/platform-manipulation", "X「プラットフォームの操作とスパムに関するポリシー」")}、{a("https://help.x.com/ja/rules-and-policies/information-for-parents-and-minor-users", "X「保護者および未成年ユーザー向けの情報」")}、{a("https://help.line.me/line/smartphone?contentId=20020049&lang=ja", "LINEヘルプ（登録情報の重複）")}、{a("https://help.line.me/line/smartphone/sp?contentId=200000371&lang=ja", "LINEヘルプ（サブプロフィール）")}、{a("https://terms.line.me/line_terms?lang=ja", "LINEヤフー「LINE利用規約」")}、{a("https://about.instagram.com/ja-jp/community/parents/guide", "Instagram 保護者向けガイド")}、{a("https://newsroom.tiktok.com/updates-to-how-we-enforce-age-appropriate-experiences?lang=en-GB", "TikTok Newsroom（2026年1月16日）")}。Instagram と TikTok の公式ヘルプは、当サイトの取得方針（robots.txt）により本文を確認していません（{CHECKED}）</p>
          <h2 className="section-title">年齢に応じた保護との関係</h2>
          <p className="text-sm text-g700 mb-3">Instagramでは、13〜17歳の利用者は自動的に「ティーンアカウント」になり、初期設定は非公開です。16歳未満が設定をゆるめるには保護者の許可が必要です（日本では2025年1月から）。Metaは、成人の生年月日で新しいアカウントを作ろうとした場合などに年齢の確認を求める仕組みを広げると発表しています。</p>
          <p className="text-sm text-g700 mb-3">ただし、同じ人の別のアカウントにも保護の設定が自動で及ぶと明記した公式の説明は、日本向けには確認できませんでした。Metaは米国の一部の州向けに、複数のアカウントの利用時間を合算して制限することや、10代が追加のアカウントを作ろうとしたときの保護者への通知（2027年2月から）を発表していますが、日本は対象外です。</p>
          <p className="text-sm text-g700 mb-3">LINEは、18歳未満にID検索や電話番号での友だち検索を使えなくしています。年齢の確認は、携帯電話会社の年齢判定の仕組みを使います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.fb.com/ja/news/2024/09/instagram-teen-accounts/", "Meta「Instagram ティーンアカウント」（2024年9月18日）")}、{a("https://about.fb.com/news/2026/05/ai-age-assurance-teens/", "Meta（2026年5月5日）")}、{a("https://about.fb.com/news/2026/12/introducing-strongest-standard-teens-instagram-and-facebook/", "Meta（2026年12月16日・米国の参加州向け）")}、{a("https://guide.line.me/ja/signup-and-migration/line-age-verification.html", "LINEみんなの使い方ガイド（年齢確認）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が確認したいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもがいくつアカウントを持ち、それぞれ誰に見せているかを聞く（Instagramの保護者向けガイドも、使い分けを子どもにたずねることを勧めている）。</li>
            <li>2. アカウントごとに公開範囲を確認する。総務省は、アカウントが複数あるならそれぞれの用途に合う設定をし、機種変更の際にも設定を確認するよう呼びかけている。</li>
            <li>3. 実際に知っている人だけに見せるアカウントでも、学校名・顔写真・位置が分かる投稿は控える。</li>
            <li>4. 年齢を偽って作ったアカウントがないかを確認する。年齢に応じた保護が働かなくなる。</li>
            <li>5. トラブルが起きたときに、どのアカウントで何があったかを話せる関係をつくっておく。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">3〜5番目は当サイトの整理です。総務省の事例集は、いつも使うアカウントには深刻なことやプライバシーに関することを書き込まないこと、鍵アカウントなど閲覧範囲を制限する機能を上手に使うことも勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.instagram.com/ja-jp/community/parents/guide", "Instagram 保護者向けガイド")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case03_more02.html", "総務省「インターネットトラブル事例集」特集（ネットで知り合った人とのやりとり）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "総務省「インターネットトラブル事例集」事例17")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.moba-ken.jp/project/service/20220912.html", "NTTドコモ モバイル社会研究所（2022年9月12日・図のCSV）")}、{a("https://help.x.com/ja/rules-and-policies/platform-manipulation", "X「プラットフォームの操作とスパムに関するポリシー」")}、{a("https://help.line.me/line/smartphone?contentId=20020049&lang=ja", "LINEヘルプ（登録情報の重複）")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case03_more02.html", "総務省「インターネットトラブル事例集」特集（ネットで知り合った人とのやりとり）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/uraaka-kiken/" className="btn-primary">裏垢の危険性</Link>
              <Link href="/knowledge/sns-nenrei-seigen/" className="btn-accent">SNSの年齢制限</Link>
              <Link href="/knowledge/sns-narisumashi/" className="btn-primary">SNSのなりすまし</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
