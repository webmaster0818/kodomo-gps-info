import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Threadsのゴースト投稿とは？24時間で見えなくなる仕組みと子どもが使うときの注意｜返信・アーカイブ・保護者の管理機能を公式情報で確認【2026年12月】",
  description:
    "ゴースト投稿は、Threadsで投稿から24時間後に自動でアーカイブされるテキスト投稿です。返信はDMで届き、反応を見られるのは本人だけです。通常の投稿との違い、消えてもスクリーンショットで残る点、10代の初期設定と保護者の管理機能をまとめました。",
  keywords: ["ゴースト投稿", "ゴースト投稿 とは", "Threads ゴースト投稿", "ゴースト投稿 子供"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "ゴースト投稿は何時間で消えますか？",
    a: "投稿から24時間で自動的にアーカイブされ、ほかの利用者からは見えなくなります。投稿者本人は「設定」の「アーカイブ」から見られます。",
  },
  {
    q: "ゴースト投稿で写真は送れますか？",
    a: "送れません。Metaの発表では、ゴースト投稿で使えるのはテキストのみです。",
  },
  {
    q: "ゴースト投稿をスクリーンショットされたら通知されますか？",
    a: "Metaの発表には、スクリーンショットの通知についての記載はありません。撮られても分からない前提で、書く内容を考えてください。",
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

export default function GhostToukouPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Threadsのゴースト投稿とは", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Threadsのゴースト投稿とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Threadsのゴースト投稿とは？仕組みと子どもが使うときの注意</h1>
          <p className="text-g600 text-lg">Threadsの「ゴースト投稿」の仕組みと、子どもが使うときの注意点をMetaの発表と公的資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">ゴースト投稿は、投稿から24時間後に自動でアーカイブされるThreadsのテキスト投稿です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・返信はDMとして届き、いいね・返信をした人を見られるのは投稿者本人だけです。</li>
              <li>・24時間で見えなくなっても、見た人がスクリーンショットを撮れば残ります。</li>
              <li>・13〜17歳のThreadsのアカウントは初期設定で非公開です。</li>
            </ul>
          </div>

          <h2 className="section-title">ゴースト投稿はThreadsの機能です</h2>
          <p className="text-sm text-g700 mb-3">「ゴースト投稿」は、Meta社のSNS「Threads（スレッズ）」が2025年10月27日（米国時間）に導入した機能の名前です。投稿から24時間たつと自動的にアーカイブされ、ほかの利用者からは見えなくなります。</p>
          <p className="text-sm text-g700 mb-3">Metaは、24時間後に自動でアーカイブされるため「より気軽に率直な考えを共有したり、新しいことを試したりすることができます」と説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.fb.com/ja/news/2025/10/threads-ghostposts/", "Meta「Threads、投稿してから24時間後に消える『ゴースト投稿』をローンチ」（2025年10月30日）")}、{a("https://about.fb.com/news/2025/10/introducing-disappearing-posts-on-threads/", "Meta \"Introducing Disappearing Posts on Threads\"（英語）")}（{CHECKED}）</p>
          <h2 className="section-title">通常の投稿との違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">ゴースト投稿</th>
                  <th className="p-3 text-left border-b-2 border-blue">通常の投稿</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">見える期間</td>
                  <td className="p-3 text-left text-g700">投稿から24時間</td>
                  <td className="p-3 text-left text-g700">削除するまで</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">使えるもの</td>
                  <td className="p-3 text-left text-g700">テキストのみ</td>
                  <td className="p-3 text-left text-g700">テキスト・写真・動画など</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フィードでの見え方</td>
                  <td className="p-3 text-left text-g700">点線の吹き出しで囲まれ、アーカイブまでの時間が表示される</td>
                  <td className="p-3 text-left text-g700">通常の表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">返信</td>
                  <td className="p-3 text-left text-g700">DMとして投稿者の受信箱に届く</td>
                  <td className="p-3 text-left text-g700">投稿の下に表示される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">いいね・返信をした人</td>
                  <td className="p-3 text-left text-g700">投稿者本人だけが見られる</td>
                  <td className="p-3 text-left text-g700">ほかの利用者も見られる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">24時間後</td>
                  <td className="p-3 text-left text-g700">投稿者のアーカイブに移る（「設定」→「アーカイブ」で見られる）</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">返信ができるのは投稿者がフォローしている人だけで、それ以外の利用者からの返信は「メッセージリクエスト」のフォルダに届きます。また、24時間たつ前に投稿を削除すると、アーカイブには残りません。表はMetaの発表をもとに当サイトが作成しました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.fb.com/ja/news/2025/10/threads-ghostposts/", "Meta「Threads、投稿してから24時間後に消える『ゴースト投稿』をローンチ」（2025年10月30日）")}（{CHECKED}）</p>
          <h2 className="section-title">「消える」のはThreadsの画面の中だけです</h2>
          <p className="text-sm text-g700 mb-3">ゴースト投稿が24時間で見えなくなっても、見た人がその間にスクリーンショットを撮れば、画像として残ります。Metaの発表には、ゴースト投稿のスクリーンショットを撮ったときに投稿者へ通知されるかどうかの記載は見当たりませんでした。</p>
          <p className="text-sm text-g700 mb-3">総務省のインターネットトラブル事例集は、「非公開や短時間で消える場合でも投稿前にチェック」することを呼びかけています。事例18では、身内だけに見せるつもりの投稿が拡散し、大炎上することもあると説明しています。</p>
          <p className="text-sm text-g700 mb-3">北海道警察も、インターネットに広がった写真や動画は「かん全に消すことはできません」と注意しています。ゴースト投稿はテキストだけですが、名前・学校・待ち合わせの場所など、書いた内容から本人が特定されるおそれは通常の投稿と変わりません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "総務省「インターネットトラブル事例集」事例17")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "同 事例18")}、{a("https://www.police.pref.hokkaido.lg.jp/info/seian/cyber-bouhan-hiroba/bouhan-kyositu/news/3-syber-news/0710-seihigai/0710-seihigai.pdf", "北海道警察 性被害防止のチラシ（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">10代のThreadsの初期設定と保護者の管理機能</h2>
          <p className="text-sm text-g700 mb-3">Metaによると、Threadsでは以前から13歳から17歳のアカウントを初期設定で非公開にし、不適切なコンテンツや非表示ワードの設定を初期設定でオンにしています。</p>
          <p className="text-sm text-g700 mb-3">2026年9月に発表された保護者の管理機能では、保護者が子どものアプリの利用時間を確認したり、1日の利用時間の上限やスリープモードを設定したりできます。13〜15歳の利用者が初期設定を緩めるには、保護者の承認が必要になります。</p>
          <p className="text-sm text-g700 mb-3">ゴースト投稿だけを使えなくする設定があるかどうかは、Metaの発表には書かれていませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://about.fb.com/ja/news/2026/09/new-parental-supervision-tools-coming-threads/", "Meta「Threadsにもペアレンタルコントロールを導入、10代の体験を保護者が見守りやすく」（2026年9月）")}（{CHECKED}）</p>
          <h2 className="section-title">SNSをきっかけにした子どもの被害の数</h2>
          <p className="text-sm text-g700 mb-3">警察庁によると、SNSに起因する事犯の被害児童は2025年（令和7年）に1,566人で、2024年の1,486人から増えました。このうち小学生は167人で、過去10年で最多です。</p>
          <p className="text-sm text-g700 mb-3">同じ資料では、SNSで知り合った中学生の画像を性的に加工し、「拡散する」と脅して電子マネーを要求した事例が紹介されています。消える機能があることで気が緩み、知らない相手とのやり取りに進まないよう注意が必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもがゴースト投稿を使う前に話し合いたいこと（当サイトの整理）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・24時間で消えても、スクリーンショットで残ることがある</li>
            <li>・名前・学校・最寄り駅・待ち合わせの予定は書かない</li>
            <li>・フォローしていない人からのDMは、メッセージリクエストに届く。知らない相手には返信しない</li>
            <li>・嫌なメッセージが来たら、画面を残して保護者や先生に相談する</li>
          </ul>
          <p className="text-sm text-g700 mb-3">最後の項目は、総務省の事例01が「スクリーンショットなどに残して保護者や先生に相談」するよう勧めている内容です。ネットに残った投稿を消す方法は「デジタルタトゥーとは」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case01.html", "同 事例01")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://about.fb.com/ja/news/2025/10/threads-ghostposts/", "Meta「Threads、投稿してから24時間後に消える『ゴースト投稿』をローンチ」（2025年10月30日）")}、{a("https://about.fb.com/ja/news/2026/09/new-parental-supervision-tools-coming-threads/", "Meta「Threadsにもペアレンタルコントロールを導入、10代の体験を保護者が見守りやすく」（2026年9月）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
              <Link href="/knowledge/uraaka-kiken/" className="btn-accent">裏垢の危険</Link>
              <Link href="/knowledge/kodomo-sns-trouble/" className="btn-primary">子どものSNSトラブル</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
