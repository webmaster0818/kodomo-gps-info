import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "エルサゲートとは｜子ども向けに見せかけた不適切動画へのYouTubeの対策とYouTube Kidsの設定・報告の手順【2026年12月】",
  description:
    "エルサゲートは、子どもに人気のキャラクターを使って子ども向けに見せかけ、暴力や性的な表現などを含む動画が広まった問題の呼び名です。YouTubeのポリシーでの扱い、2017年の対策、YouTube Kidsの設定と報告の手順を公式資料で整理しました。",
  keywords: ["エルサゲート", "Elsagate", "YouTube 不適切 動画 子供", "YouTube Kids 設定"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "エルサゲートはYouTubeの公式な言葉ですか？",
    a: "いいえ。当サイトが確認したYouTubeの公式ブログ・ヘルプでは使われていません。YouTubeは「ファミリー コンテンツのように見せかけるコンテンツ」と表現しています。",
  },
  {
    q: "YouTube Kidsなら安全ですか？",
    a: "公式ヘルプは、検索結果はアルゴリズムで選ばれ人による確認を受けていないため、見せたくないコンテンツが表示される可能性があるとしています。検索をオフにするか、「保護者が許可したコンテンツ」に設定すると範囲を狭くできます。",
  },
  {
    q: "不適切な動画を何度も報告すれば早く消えますか？",
    a: "YouTube Kidsのヘルプは、繰り返し報告しても削除される可能性が高まることはないとしています。1回報告し、チャンネルをブロックしてください。",
  },
  {
    q: "子どもが怖い動画を見てしまいました。どうすればよいですか？",
    a: "まず動画を止め、子どもの話を聞いてください。そのうえで動画を報告し、チャンネルをブロックします。眠れない・怖がるなどの様子が続く場合は、かかりつけの小児科などに相談してください。",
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

export default function ElsagatePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "エルサゲートとは", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "エルサゲートとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">YouTube</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">エルサゲートとは：子ども向けに見せかけた不適切動画と、保護者ができる設定</h1>
          <p className="text-g600 text-lg">エルサゲートの意味、YouTubeのポリシーと2017年の対策、YouTube Kidsの設定と報告の方法を、YouTubeの公式ブログとヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">子ども向けのキャラクターを使い、暴力などを含む動画が広まった問題の呼び名です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・YouTubeのポリシーは、子ども向けに見せかけて成人向けのテーマを含む動画を禁止しています。</li>
              <li>・YouTube Kidsでも、検索結果は人による確認を受けておらず、不適切な動画が出る可能性があると公式が明記しています。</li>
              <li>・「保護者が許可したコンテンツ」と検索オフで、見られる範囲を狭くできます。</li>
            </ul>
          </div>

          <h2 className="section-title">エルサゲートとは</h2>
          <p className="text-sm text-g700 mb-3">エルサゲート（Elsagate）は、子どもに人気のアニメや映画のキャラクターを使い、子ども向けに見せかけて、暴力・性的な表現・注射などの医療行為・怖い場面を含む動画が広まった問題を指す呼び名です。2017年ごろに海外で大きく取り上げられ、キャラクターの名前から呼ばれるようになりました。</p>
          <p className="text-sm text-g700 mb-3">この呼び名はYouTubeの公式用語ではありません。当サイトが確認したYouTubeの公式ブログ・ヘルプには「エルサゲート」という言葉は使われておらず、YouTubeは「ファミリー コンテンツのように見せかけるコンテンツ」と表現しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://blog.youtube/news-and-events/5-ways-were-toughening-our-approach-to/", "YouTube 公式ブログ「5 ways we're toughening our approach to protect families on YouTube and YouTube Kids」（2017年11月22日）")}、{a("https://support.google.com/youtube/answer/2801999?hl=ja", "YouTube ヘルプ「子どもの安全に関するポリシー」")}。呼び名の由来の説明は一般的な用法によるもので、公式の定義ではありません（{CHECKED}）</p>
          <h2 className="section-title">YouTubeのルールでは禁止されています</h2>
          <p className="text-sm text-g700 mb-3">YouTubeの「子どもの安全に関するポリシー」は、未成年者やファミリーを対象としたコンテンツに見せかけて、性的なテーマや暴力など未成年にふさわしくないテーマを含むものを認めないとしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ポリシーの扱い</th>
                  <th className="p-3 text-left border-b-2 border-blue">ポリシーに挙がっている例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">削除の対象</td>
                  <td className="p-3 text-left text-g700">暴力や性などの成人向けテーマなのに、子ども向けの漫画・人形・ファミリー向けのキャラクターを使う動画。注射器を使うなど不適切な行為を描く動画</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">見せかけの例として挙がっているテーマ</td>
                  <td className="p-3 text-left text-g700">医療処置、自傷行為、大人向けのホラーキャラクター</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">年齢制限の対象</td>
                  <td className="p-3 text-left text-g700">成人向けだが、ファミリー向けと間違えやすいコンテンツ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/2801999?hl=ja", "YouTube ヘルプ「子どもの安全に関するポリシー」")}。同ページには AI 技術による翻訳が含まれる場合がある旨の注記があります（{CHECKED}）</p>
          <h2 className="section-title">2017年11月にYouTubeが発表した対策</h2>
          <p className="text-sm text-g700 mb-3">YouTubeは2017年11月22日の公式ブログで、家族向けに見せかけた不適切な動画が増えていると認め、次の対策を発表しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対策</th>
                  <th className="p-3 text-left border-b-2 border-blue">発表の内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">チャンネルの停止・動画の削除</td>
                  <td className="p-3 text-left text-g700">直近1週間で50以上のチャンネルを停止し、数千本の動画を削除</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">年齢制限</td>
                  <td className="p-3 text-left text-g700">家族向けのキャラクターを使い、成人向けのテーマを含む動画は、18歳以上でログインした人だけが見られるようにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">広告の停止</td>
                  <td className="p-3 text-left text-g700">2017年6月以降、300万本の動画から広告を外し、さらに50万本の違反動画から広告を外した</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">コメントの無効化</td>
                  <td className="p-3 text-left text-g700">未成年が映る動画に不適切なコメントが付いた場合、コメント欄をすべて無効にする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">審査の強化</td>
                  <td className="p-3 text-left text-g700">この分野で協力する専門家を増やし、Trusted Flagger（信頼できる報告者）を倍にする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://blog.youtube/news-and-events/5-ways-were-toughening-our-approach-to/", "YouTube 公式ブログ「5 ways we're toughening our approach to protect families on YouTube and YouTube Kids」（2017年11月22日）")}（{CHECKED}）</p>
          <h2 className="section-title">YouTube Kidsでも完全には防げません</h2>
          <p className="text-sm text-g700 mb-3">YouTube Kidsは子ども向けのアプリですが、公式ヘルプは、検索結果はアルゴリズムで選ばれており人による確認を受けていないこと、子どもに見せたくないコンテンツが表示される可能性があることを明記しています。保護者の設定で、見られる範囲を狭めることができます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">年齢別モード</td>
                  <td className="p-3 text-left text-g700">「未就学児向け（4歳以下）」「小学校低学年向け（5〜8歳）」「小学校高学年向け（9〜12歳）」の3つ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">保護者が許可したコンテンツ</td>
                  <td className="p-3 text-left text-g700">保護者が選んだ動画・チャンネル・コレクションだけを見られるようにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">検索をオフ</td>
                  <td className="p-3 text-left text-g700">見られる動画とチャンネルが、YouTube Kidsが確認したものだけに限られる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ブロック</td>
                  <td className="p-3 text-left text-g700">見せたくない動画・チャンネルを個別にブロックする（別のチャンネルに再アップロードされた動画はブロックされない）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">設定画面へは、アプリの鍵のアイコンから、掛け算の問題に答えるか、保護者が決めたパスコードを入れて進みます。不適切な動画を確実に避けたい場合は、「保護者が許可したコンテンツ」が最も範囲を狭くできる設定です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtubekids/answer/7554914?hl=ja", "YouTube Kids ヘルプ「年齢に応じたコンテンツ設定」")}、{a("https://support.google.com/youtubekids/answer/6162907?hl=ja", "YouTube Kids ヘルプ「検索をオン/オフにする」")}、{a("https://support.google.com/youtubekids/answer/7178746?hl=ja", "YouTube Kids ヘルプ「動画やチャンネルをブロックする」")}、{a("https://support.google.com/youtubekids/answer/6172308?hl=ja", "YouTube Kids ヘルプ「保護者向け設定」")}。最後の文は各設定の内容から当サイトがまとめたものです（{CHECKED}）</p>
          <h2 className="section-title">見つけたときの報告の方法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">アプリ</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                  <th className="p-3 text-left border-b-2 border-blue">補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">YouTube</td>
                  <td className="p-3 text-left text-g700">ログインして、動画の下の「その他」アイコンから［報告］を押し、理由を選んで送る</td>
                  <td className="p-3 text-left text-g700">報告は匿名。報告されても自動では削除されず、審査で違反なら削除、未成年に不適切なら年齢制限になる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">YouTube Kids</td>
                  <td className="p-3 text-left text-g700">動画の「その他」アイコンから［報告］を押し、理由（不適切な映像・不適切な音声・その他）を選ぶ</td>
                  <td className="p-3 text-left text-g700">ログイン中なら報告した動画は自動でブロックされる。何度報告しても削除される可能性は高まらない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じチャンネルに不適切な動画が多い場合は、動画ごとではなくチャンネルを報告するよう案内されています。審査はどちらも24時間体制です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/2802027?hl=ja", "YouTube ヘルプ「不適切な動画、チャンネル、その他のコンテンツを報告する」")}、{a("https://support.google.com/youtubekids/answer/6130562?hl=ja", "YouTube Kids ヘルプ「動画を報告する」")}、{a("https://support.google.com/youtube/answer/2801999?hl=ja", "YouTube ヘルプ「子どもの安全に関するポリシー」")}（{CHECKED}）</p>
          <h2 className="section-title">背景：子ども向け動画のルールが2020年に変わりました</h2>
          <p className="text-sm text-g700 mb-3">米連邦取引委員会（FTC）とニューヨーク州は2019年9月4日、子どものプライバシーを守る法律（COPPA）に違反したとして、GoogleとYouTubeが総額1億7,000万ドルを支払うことで和解したと発表しました。これを受けてYouTubeは2020年1月6日から、子ども向けに作られた動画では、パーソナライズド広告・コメント・通知などの機能を止めています。</p>
          <p className="text-sm text-g700 mb-3">この仕組みは、動画の作り手が「子ども向け」と申告するものです。子ども向けに見せかけた動画が「子ども向け」と申告されていなくても、保護者の側からは見分けがつきにくい点には注意が必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ftc.gov/news-events/news/press-releases/2019/09/google-youtube-will-pay-record-170-million-alleged-violations-childrens-privacy-law", "米連邦取引委員会（FTC）プレスリリース（2019年9月4日）")}、{a("https://blog.youtube/news-and-events/an-update-on-kids/", "YouTube 公式ブログ「An update on kids and data protection on YouTube」（2019年9月4日）")}、{a("https://blog.youtube/news-and-events/better-protecting-kids-privacy-on-youtube/", "YouTube 公式ブログ「Better protecting kids' privacy on YouTube」（2020年1月6日）")}、{a("https://support.google.com/youtube/answer/9528076?hl=ja", "YouTube ヘルプ「子ども向けコンテンツの設定」")}。FTC のページは自動アクセスを遮断しているため、Internet Archive の保存版（2026年12月16日保存）で確認しました。2段落目は当サイトの補足です（{CHECKED}）</p>
          <h2 className="section-title">家庭でできること</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 小さい子どもには、YouTube本体ではなくYouTube Kidsを使い、年齢別モードか「保護者が許可したコンテンツ」に設定する。</li>
            <li>2. 検索をオフにする。</li>
            <li>3. 知っているキャラクターでも、サムネイルやタイトルが不自然な動画（注射・けが・怖い表情など）は再生しないよう、子どもと約束する。</li>
            <li>4. 怖い動画を見てしまったら、叱らずに保護者に話せるようにしておく。</li>
            <li>5. 見つけた動画は報告し、チャンネルごとブロックする。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">3〜4は当サイトの提案です。YouTubeの時間の制限やチャンネルのブロックの詳しい手順は、関連ページで説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/youtubekids/answer/6162907?hl=ja", "YouTube Kids ヘルプ「検索をオン/オフにする」")}、{a("https://support.google.com/youtubekids/answer/6130562?hl=ja", "YouTube Kids ヘルプ「動画を報告する」")}。最後の質問の回答は当サイトの案内です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/youtube-channel-block/" className="btn-primary">チャンネルのブロック</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-accent">YouTubeの時間制限</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
