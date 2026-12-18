import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "YouTubeの自動再生をオフにする方法｜スマホ・パソコン・テレビ別の手順と、子どもが戻せない設定をYouTube公式ヘルプで確認【2026年12月】",
  description:
    "YouTubeの自動再生をオフにする手順を、スマホ・パソコン・テレビ・キャスト中の端末別に整理しました。オフでも流れるプレビューとショートの止め方、13〜17歳の初期設定、保護者が固定する方法も公式ヘルプで確認しています。",
  keywords: ["YouTube 自動再生 オフ", "YouTube 自動再生 止め方", "YouTube 自動再生 子供", "YouTube 自動再生 テレビ"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "YouTubeの自動再生をオフにしたのに次の動画が流れます。なぜですか？",
    a: "ホームや検索結果のプレビュー（フィードで再生）、ショート動画の自動スクロールは、自動再生とは別の設定です。それぞれ設定からオフにしてください。また、自動再生の設定は端末ごとに保存されるため、別の端末ではオンのままのことがあります。",
  },
  {
    q: "子どもが自動再生をオンに戻せないようにできますか？",
    a: "保護者が管理する子どものアカウントや YouTube Kids のプロフィールでは、保護者がファミリー センターやファミリー リンクで［自動再生を無効にする］をオンにすると、子どもはオンにできなくなります。",
  },
  {
    q: "中学生・高校生のアカウントは最初から自動再生がオフですか？",
    a: "YouTube ヘルプによると、13〜17歳のユーザーは自動再生が初期設定でオフです。ただし本人が切り替えられるため、ときどき設定を一緒に確認することをお勧めします。",
  },
  {
    q: "テレビのYouTubeで自動再生を止めるには？",
    a: "テレビの YouTube アプリで［設定］→［自動再生］を［オフ］にします。スマホからキャストしている場合は、スマホ側の画面下部のコントロール バーからキューを開き、自動再生をオフにします。",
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

export default function YoutubeJidouSaiseiOffPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "YouTubeの自動再生をオフにする方法", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "YouTubeの自動再生をオフにする方法" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">YouTube</span>
            <span className="tag-pill bg-orange text-white">設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">YouTubeの自動再生をオフにする方法｜端末別の手順と子どもの設定</h1>
          <p className="text-g600 text-lg">YouTubeの自動再生を止める手順を、端末別と、保護者が子どものアカウントで固定する方法に分けて、YouTube 公式ヘルプで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：動画プレーヤーの［自動再生］スイッチか、設定の［自動再生］でオフにします。子どもが戻せないようにするには保護者の管理画面で固定します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>スマホ・パソコン</strong>：動画プレーヤーの［自動再生］スイッチをオフ。設定は端末ごとに別です。</li>
              <li>・<strong>オフでも流れるもの</strong>：ホームのプレビュー（フィードで再生）とショートの自動スクロールは別の設定です。</li>
              <li>・<strong>13〜17歳</strong>：初期設定でオフ。ただし本人が切り替えられます。</li>
              <li>・<strong>保護者が固定</strong>：ファミリー センターかファミリー リンクで［自動再生を無効にする］をオン。</li>
            </ul>
          </div>

          <h2 className="section-title">端末別：自動再生をオフにする手順</h2>
          <p className="text-sm text-g700 mb-3">YouTube ヘルプの「動画の自動再生」に載っている手順を、端末ごとに整理しました。設定は<strong>端末ごとに別々</strong>に保存されるため、子どもが使うスマホ・タブレット・テレビのそれぞれで確認してください。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順（YouTube ヘルプの表記）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スマホ・タブレット（視聴画面）</td>
                  <td className="p-3 text-left text-g700">動画プレーヤー上部の［自動再生］の切り替えスイッチをタップしてオフにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android・iPhone（設定から）</td>
                  <td className="p-3 text-left text-g700">プロフィール写真 →設定アイコン →［自動再生］→オンとオフを切り替える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パソコン</td>
                  <td className="p-3 text-left text-g700">動画プレーヤー下部の自動再生スイッチをクリックしてオフにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">テレビの YouTube アプリ</td>
                  <td className="p-3 text-left text-g700">［設定］→［自動再生］までスクロール →［オフ］に切り替える</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">テレビにキャスト中</td>
                  <td className="p-3 text-left text-g700">画面下部のコントロール バーをタップしてキューを展開 →自動再生のスイッチをオフ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スマートディスプレイ</td>
                  <td className="p-3 text-left text-g700">Google Home アプリ →スマートディスプレイ →［設定］→［通知と Digital Wellbeing］→［YouTube の設定］</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ゲーム機やストリーミング端末だけの手順はヘルプに個別の記載がありません。テレビの YouTube アプリと同じく［設定］の中の［自動再生］を確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/6327615?hl=ja", "YouTube ヘルプ「動画の自動再生」")}。表は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">オフにしても動画が流れる3つの場面</h2>
          <p className="text-sm text-g700 mb-3">自動再生をオフにしても、次のような場面では動画が再生されます。どれも自動再生とは別の設定です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">止め方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ホームや検索結果のプレビュー（スマホ）</td>
                  <td className="p-3 text-left text-g700">フィードをスクロールすると、動画が音声なしで再生される</td>
                  <td className="p-3 text-left text-g700">設定 →［全般］→［フィードで再生］を［オフ］（常にオン・Wi-Fi のみ・オフから選ぶ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カーソルを合わせたときのプレビュー（パソコン）</td>
                  <td className="p-3 text-left text-g700">動画にカーソルを合わせると音声なしで再生される</td>
                  <td className="p-3 text-left text-g700">設定 →［再生とパフォーマンス］→［インライン再生］をオフ（オフでも3秒間のプレビューは表示）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ショート動画の自動スクロール</td>
                  <td className="p-3 text-left text-g700">次のショート動画へ自動で進む</td>
                  <td className="p-3 text-left text-g700">ショート プレーヤーのその他メニューで［自動スクロール］をオフ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">YouTube ヘルプは、プレビューの再生が一定時間を超えると再生履歴に記録されることがあるとしています。再生リストやミックスで次の動画が流れるかどうかは、ヘルプに記載が見当たらなかったため、この記事では扱っていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/7640367?hl=ja", "YouTube ヘルプ「インライン プレーヤーを使用する」")}、{a("https://support.google.com/youtube/answer/6327615?hl=ja", "同「動画の自動再生」")}（{CHECKED}）</p>
          <h2 className="section-title">年齢で変わる初期設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">利用者</th>
                  <th className="p-3 text-left border-b-2 border-blue">自動再生の初期設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">ショートの自動スクロール</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13〜17歳</td>
                  <td className="p-3 text-left text-g700">オフ（本人が切り替えられる）</td>
                  <td className="p-3 text-left text-g700">スマホではオフ。18歳未満はオフで、本人がオンにできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18歳以上</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                  <td className="p-3 text-left text-g700">スマホではオフ。パソコンとスマートテレビでは、ほとんどの人がオン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者が管理する子どものアカウント</td>
                  <td className="p-3 text-left text-g700">保護者が無効にすると、子どもはオンにできない</td>
                  <td className="p-3 text-left text-g700">保護者が無効にすると、子どもはオンにできない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">YouTube ヘルプは、13〜17歳でも保護者が管理するアカウントで自動再生がオフにされている場合、本人は自動再生やショートの自動スクロールを変更できないことがあるとしています。13歳未満の管理対象アカウントの初期値は、ヘルプに記載が見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/6327615?hl=ja", "YouTube ヘルプ「動画の自動再生」")}。表は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">保護者が子どものアカウントで固定する方法</h2>
          <p className="text-sm text-g700 mb-3">保護者の端末から設定すると、子どもは自動再生をオンに戻せなくなります。画面によって項目名が「自動再生を無効にする」と「自動再生と自動スクロールを無効にする」の2通りあります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">使う画面</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube アプリ（保護者のスマホ）</td>
                  <td className="p-3 text-left text-g700">保護者アカウントでログイン →［マイページ］→設定 →［ファミリー センター］→子どものプロフィールまたはアカウント →［自動再生と自動スクロールを無効にする］をオン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パソコン</td>
                  <td className="p-3 text-left text-g700">プロフィール写真 →［設定］→［ファミリー センター］→［お子様用プロフィールとティーンエイジャー向けの機能の管理］→子どもを選択 →オン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ファミリー リンク</td>
                  <td className="p-3 text-left text-g700">子どもを選択 →［管理］→［YouTube］→［全般設定］→［自動再生を無効にする］をオン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube Kids のプロフィール</td>
                  <td className="p-3 text-left text-g700">ファミリー センターで子どものプロフィール →［自動再生を無効にする］をオン</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ファミリー リンクの［全般設定］は YouTube と YouTube Kids の両方に適用されるとヘルプに書かれています。13歳以上の管理対象アカウントで保護者が設定できる項目の一覧には、自動再生は含まれていませんでした（2026年12月18日時点の YouTube ヘルプ）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtubekids/answer/13877231?hl=ja", "YouTube ヘルプ「管理対象のお子様のアカウント（13 歳未満）に対する保護者による使用制限」")}、{a("https://support.google.com/youtubekids/answer/6172308?hl=ja", "同「YouTube Kids プロフィールの保護者による使用制限」")}、{a("https://support.google.com/youtubekids/answer/10495678?hl=ja", "同「お子様向けの YouTube と YouTube Kids のオプションについて」")}、{a("https://support.google.com/youtube/answer/15253498?hl=ja", "同 13歳以上の管理対象アカウント")}（{CHECKED}）</p>
          <h2 className="section-title">自動で止まる条件と、時間の上限との使い分け</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・モバイル ネットワークでは30分間操作がないと、Wi-Fi では4時間たつと、自動再生は自動的に止まります。</li>
            <li>・プレーヤーより下にスクロールしたり、コメントや検索を入力し始めたりすると、次の動画は自動再生されません。</li>
            <li>・次の動画を1回だけ止めたいときは、動画の終了時に［キャンセル］をタップします。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">自動再生のオフは「次の動画に流れない」ための設定で、見る時間の合計は制限できません。1日の時間を決めたいときは、YouTube Kids のタイマーや、ショート フィードの上限（0にもできます）を組み合わせてください。詳しくは「YouTubeの時間制限のかけ方」で整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/6327615?hl=ja", "YouTube ヘルプ「動画の自動再生」")}、{a("https://support.google.com/youtube/answer/16671528?hl=ja", "同 ショート フィードの上限")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.google.com/youtube/answer/6327615?hl=ja", "YouTube ヘルプ「動画の自動再生」")}、{a("https://support.google.com/youtubekids/answer/6172308?hl=ja", "同「YouTube Kids プロフィールの保護者による使用制限」")}、{a("https://support.google.com/youtubekids/answer/10495678?hl=ja", "同 ファミリー リンクの設定")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
              <Link href="/knowledge/youtube-channel-block/" className="btn-accent">YouTubeのチャンネルをブロック</Link>
              <Link href="/knowledge/short-douga-izon/" className="btn-primary">ショート動画への依存</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
