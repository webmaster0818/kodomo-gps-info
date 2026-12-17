import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "YouTubeでチャンネルをブロックする方法｜「見せない」「おすすめに出さない」「コメントを止める」の3つの違いと解除手順【2026年12月】",
  description:
    "YouTubeでチャンネルをブロックする方法を公式ヘルプで整理しています。子どものアカウントで見せない設定、おすすめに出さない設定、コメントやチャットを止めるブロックの違いと、YouTube Kidsの手順、解除の方法も掲載しています。",
  keywords: ["YouTube チャンネル ブロック", "YouTube チャンネル 非表示", "YouTube Kids ブロック", "YouTube ブロック 解除"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "ブロックしたことは相手に伝わりますか？",
    a: "公式ヘルプは、自分のチャンネルで相手を非表示にした場合、相手に通知は届かないと説明しています。子どものためのブロックと「おすすめに表示しない」については、通知に関する記載を確認できませんでした。",
  },
  {
    q: "「子どものためにチャンネルをブロック」が表示されません。なぜですか？",
    a: "このメニューは、子どものアカウントとリンクした保護者のアカウントでログインしているときだけ表示されます。子どものアカウントが管理対象になっているか、別のアカウントでログインしていないかを確認してください。",
  },
  {
    q: "検索結果からもチャンネルを消せますか？",
    a: "子どものためのブロックは、そのチャンネルの動画自体を見られなくします。通常のアカウントの「おすすめに表示しない」は、ホームと「次のおすすめ」などに出さないための機能で、公式ヘルプに検索結果から消えるという説明は見当たりませんでした。",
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

export default function YoutubeChannelBlockPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "YouTubeのチャンネルをブロックする方法", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "YouTubeのチャンネルをブロックする方法" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">YouTube</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">YouTubeのチャンネルをブロックする方法｜3つの機能の違いと解除の手順</h1>
          <p className="text-g600 text-lg">YouTubeで特定のチャンネルを見せない・出さない方法を、公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">動画を見られなくできるのは、子ども用の管理対象アカウントとYouTube Kidsです。通常のアカウントでは「チャンネルをおすすめに表示しない」を使います</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>子どもに見せたくない</strong>：保護者のアカウントでチャンネルを開き、「子どものためにチャンネルをブロック」を選びます。</li>
              <li>・<strong>おすすめに出したくない</strong>：動画の横のメニューから「チャンネルをおすすめに表示しない」を選びます。</li>
              <li>・<strong>コメントやチャットを止めたい</strong>：相手のチャンネルをブロックします。動画を隠す機能ではありません。</li>
            </ul>
          </div>

          <h2 className="section-title">「ブロック」と呼ばれる3つの機能の違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                  <th className="p-3 text-left border-b-2 border-blue">できないこと</th>
                  <th className="p-3 text-left border-b-2 border-blue">使えるアカウント</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子どものためにチャンネルをブロック</td>
                  <td className="p-3 text-left text-g700">子どものアカウントで、そのチャンネルの動画を見られなくする</td>
                  <td className="p-3 text-left text-g700">ほかのチャンネルに転載された動画は止められない</td>
                  <td className="p-3 text-left text-g700">13歳未満の管理対象アカウント、YouTube Kids</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チャンネルをおすすめに表示しない</td>
                  <td className="p-3 text-left text-g700">ホームや「次のおすすめ」に出にくくする</td>
                  <td className="p-3 text-left text-g700">動画の再生を禁止する機能ではない</td>
                  <td className="p-3 text-left text-g700">ログインした通常のアカウント</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チャンネル（ユーザー）のブロック</td>
                  <td className="p-3 text-left text-g700">相手のコメント・チャット・メンションを表示しない</td>
                  <td className="p-3 text-left text-g700">動画を隠す機能としては案内されていない</td>
                  <td className="p-3 text-left text-g700">ログインした通常のアカウント</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「ブロックしたのに動画が出てくる」という場合は、3つ目のブロックを使っている可能性があります。公式ヘルプは、このブロックを、チャットとコメントに相手のメッセージを表示しないための機能として説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/13887963?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13歳未満）でチャンネルをブロックする」")}、{a("https://support.google.com/youtube/answer/6342839?hl=ja", "YouTube ヘルプ「おすすめと検索結果を管理する」")}、{a("https://support.google.com/youtube/answer/7663906?hl=ja", "YouTube ヘルプ「YouTube でチャンネルをブロックする」")}。表の整理は当サイトによるものです（{CHECKED}）</p>
          <h2 className="section-title">子どもに見せない設定（13歳未満の管理対象アカウント）</h2>
          <p className="text-sm text-g700 mb-3">保護者のアカウントと子どものアカウントがリンクしている場合に使えます。操作は保護者のアカウントで行います。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTubeアプリ</td>
                  <td className="p-3 text-left text-g700">ブロックするチャンネルのページを開く＞その他アイコン＞［子どものためにチャンネルをブロック］＞［続行］＞子どもの名前の横の［ブロック］＞［完了］</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パソコン</td>
                  <td className="p-3 text-left text-g700">チャンネルのページを開く＞［概要］＞［ユーザーを報告］＞［子ども向けチャンネルをブロック］＞［続行］＞子どもの名前の横の［ブロック］＞［完了］</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・メニューは、リンクされた保護者のアカウントでログインしているときだけ表示されます。出てこない場合は、ログイン中のアカウントを確認してください。</li>
            <li>・子どもがYouTubeとYouTube Kidsで同じGoogleアカウントを使っている場合は、YouTubeでブロックしたチャンネルがYouTube Kidsでもブロックされます。</li>
            <li>・止まるのは、そのチャンネルに投稿された動画だけです。同じ動画がほかのチャンネルに転載されていると、見ることができます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/13887963?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13歳未満）でチャンネルをブロックする」")}（{CHECKED}）</p>
          <h2 className="section-title">YouTube Kidsでブロックする手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. YouTube Kidsアプリにログインします。</li>
            <li>2. 動画の再生画面で、動画の上にあるその他アイコンをタップします。</li>
            <li>3. ［ブロック］をタップし、［チャンネル全体をブロック］を選びます。1本だけ止める場合は［この動画のみブロック］を選びます。</li>
            <li>4. ［ブロック］をタップし、画面に表示された数字か、設定したパスコードを入力します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">ログインしているときにブロックした動画は、ログアウトすると見られる状態に戻ります。子どもが使う端末では、ログインしたままにしてください。パスコードは、子どもが推測できない数字にします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtubekids/answer/7178746?hl=ja", "YouTube 保護者向けツール「YouTube Kids でコンテンツをブロック、共有する」")}。最後の2文は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">おすすめに出さない設定（通常のアカウント）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ホームや「次のおすすめ」で、表示したくないチャンネルの動画を探します。</li>
            <li>2. タイトルの横のその他アイコンを開きます。</li>
            <li>3. ［チャンネルをおすすめに表示しない］を選びます。投稿の場合は［このチャンネルの投稿をおすすめに表示しない］を選びます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">テレビやゲーム機では、動画を選んで決定ボタンを長押しし、［興味がない］＞［理由を教えてください］＞［チャンネルをおすすめに表示しない］の順に選びます。どの端末でも、ログインしていないと使えない場合があります。</p>
          <p className="text-sm text-g700 mb-3">ショート動画を減らしたい場合は、ホームのショート動画のその他アイコンから［ショート動画の表示を減らす］を選べます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/6342839?hl=ja", "YouTube ヘルプ「おすすめと検索結果を管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">コメントやチャットで相手をブロックする手順</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>ライブのチャット</strong>：相手のメッセージをタップし、［ブロック］を選びます。</li>
            <li>・<strong>メンションの通知</strong>：通知のアイコン＞［メンション］＞その他アイコン＞［このユーザーをブロック］を選びます。</li>
            <li>・<strong>自分のチャンネルのコメント</strong>：相手のコメントの横のその他アイコンから［チャンネルから非表示にする］を選びます。相手に通知は届きません。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">YouTubeでブロックした相手は、ほかのGoogleのサービスでもブロックされます。動画を投稿している子どもの場合は、コメントの「非表示」のほうが、自分のチャンネルを見る人全員の画面から相手の書き込みを消せます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/7663906?hl=ja", "YouTube ヘルプ「YouTube でチャンネルをブロックする」")}、{a("https://support.google.com/youtube/answer/9482361?hl=ja", "YouTube ヘルプ「チャンネルでユーザーを非表示にする／再表示する」")}（{CHECKED}）</p>
          <h2 className="section-title">ブロックを解除する手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定したもの</th>
                  <th className="p-3 text-left border-b-2 border-blue">解除の方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子どものためのブロック</td>
                  <td className="p-3 text-left text-g700">保護者のアカウントで同じメニューを開き、子どもの名前の横の［ブロックを解除］を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">おすすめに表示しない</td>
                  <td className="p-3 text-left text-g700">マイ アクティビティ＞［その他のアクティビティ］＞［YouTubeの「興味なし」のフィードバック］で［削除］を選ぶ。チャンネルごとではなく、すべて削除される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ユーザーのブロック</td>
                  <td className="p-3 text-left text-g700">myaccount.google.com/blocklist を開き、相手を一覧から外す</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/13887963?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13歳未満）でチャンネルをブロックする」")}、{a("https://support.google.com/youtube/answer/6342839?hl=ja", "YouTube ヘルプ「おすすめと検索結果を管理する」")}、{a("https://support.google.com/youtube/answer/7663906?hl=ja", "YouTube ヘルプ「YouTube でチャンネルをブロックする」")}（{CHECKED}）</p>
          <h2 className="section-title">年齢と目的で選ぶ方法</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">子どもの状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">向いている方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">未就学〜小学校低学年</td>
                  <td className="p-3 text-left text-g700">YouTube Kidsを使い、気になるチャンネルをその場でブロックする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生（13歳未満）でYouTubeを使う</td>
                  <td className="p-3 text-left text-g700">管理対象アカウントにして、保護者のスマホからブロックする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生以上で自分のアカウントを使う</td>
                  <td className="p-3 text-left text-g700">本人と話し合い、「おすすめに表示しない」を一緒に設定する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">共用のテレビで見る</td>
                  <td className="p-3 text-left text-g700">テレビでログインしているアカウントを確認し、子ども用に切り替える</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">チャンネルを1つずつ止める方法には限りがあります。見る時間や場所の約束、コンテンツの設定と組み合わせてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/13887963?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13歳未満）でチャンネルをブロックする」")}、{a("https://support.google.com/youtubekids/answer/7178746?hl=ja", "YouTube 保護者向けツール「YouTube Kids でコンテンツをブロック、共有する」")}。選び方は当サイトの見解です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/youtube/answer/13887963?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13歳未満）でチャンネルをブロックする」")}、{a("https://support.google.com/youtube/answer/6342839?hl=ja", "YouTube ヘルプ「おすすめと検索結果を管理する」")}、{a("https://support.google.com/youtube/answer/9482361?hl=ja", "YouTube ヘルプ「チャンネルでユーザーを非表示にする／再表示する」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
              <Link href="/knowledge/family-link-settei/" className="btn-accent">ファミリーリンクの設定</Link>
              <Link href="/knowledge/filter-bubble/" className="btn-primary">おすすめ表示の仕組み</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
