import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "フィルターバブルとは｜エコーチェンバーとの違い・10代の認知度33.5％・YouTube/TikTok/Instagramのおすすめをリセットする手順【2026年12月】",
  description:
    "フィルターバブルの意味とエコーチェンバーとの違いを、総務省の白書と教材で整理しています。10代の認知度、学校で習った割合、影響について見解が分かれている点、YouTube・TikTok・Instagramのおすすめ表示をリセットする公式手順も掲載しています。",
  keywords: ["フィルターバブル", "フィルターバブル とは", "フィルターバブル エコーチェンバー 違い", "フィルターバブル 対策"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "フィルターバブルとエコーチェンバーの違いは何ですか？",
    a: "総務省の教材は、フィルターバブルをアルゴリズムによって強化される現象、エコーチェンバーを好きなものだけを選びがちな人間の振る舞いによる現象と整理しています。両方が同時に起きることもあります。",
  },
  {
    q: "子どものおすすめ表示はリセットできますか？",
    a: "TikTokは「おすすめ」フィードの更新、Instagramはおすすめのコンテンツのリセットができます。どちらも元に戻せません。YouTubeは再生履歴を削除する方法があります。",
  },
  {
    q: "フィルターバブルは子どもに悪い影響がありますか？",
    a: "総務省の教材は、多様な考えに触れにくくなる可能性を挙げています。ただし影響の大きさは研究でも見解が分かれており、子どもへの影響を数値で示した公的な資料は、当サイトが確認した範囲では見つかりませんでした。",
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

export default function FilterBubblePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "フィルターバブルとは", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "フィルターバブルとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">動画</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">フィルターバブルとは？子どものおすすめ表示の仕組みと対策</h1>
          <p className="text-g600 text-lg">「おすすめ」に似た情報ばかりが並ぶフィルターバブルについて、意味と影響、家庭でできる対策を総務省の資料と各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">フィルターバブルは、アルゴリズムが好みを学習し、見たい情報ばかりが表示される状態です。おすすめ表示は自分で調整できます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>違い</strong>：フィルターバブルはアルゴリズム、エコーチェンバーは似た人とつながる人間の行動が主な理由です。</li>
              <li>・<strong>認知度</strong>：言葉を聞いたことがある人を含め、全体で20.2％、10代（15歳以上）で33.5％です。</li>
              <li>・<strong>対策</strong>：おすすめをリセットし、自分から調べる習慣をつけます。影響の大きさは研究でも見解が分かれています。</li>
            </ul>
          </div>

          <h2 className="section-title">フィルターバブルの意味とエコーチェンバーとの違い</h2>
          <p className="text-sm text-g700 mb-3">総務省の情報通信白書は、フィルターバブルを、アルゴリズムが検索履歴やクリック履歴を学習して利用者の見たい情報を優先的に表示し、観点に合わない情報から隔離され、自分の考え方や価値観の「バブル（泡）」の中に孤立する情報環境と説明しています。子どもの場合は、動画アプリの「おすすめ」が身近な例です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">用語</th>
                  <th className="p-3 text-left border-b-2 border-blue">起きる理由（総務省の教材の整理）</th>
                  <th className="p-3 text-left border-b-2 border-blue">身近な例（当サイト作成）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フィルターバブル</td>
                  <td className="p-3 text-left text-g700">アルゴリズムによって強化される現象</td>
                  <td className="p-3 text-left text-g700">同じ種類の動画を見続け、おすすめ欄が似た動画で埋まる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">エコーチェンバー</td>
                  <td className="p-3 text-left text-g700">好きなものだけを選びがちな、人間の振る舞いによる現象</td>
                  <td className="p-3 text-left text-g700">似た意見の人ばかりをフォローし、反対の意見を目にしなくなる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r01/html/nd114210.html", "総務省 令和元年版 情報通信白書")}・{a("https://www.soumu.go.jp/use_the_internet_wisely/special/filterbuble_echochamber/", "総務省「はじめてのフィルターバブル＆エコーチェンバー」")}（14頁）（{CHECKED}）</p>
          <h2 className="section-title">言葉の認知度と、学校で習った割合</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">調査</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">フィルターバブルの割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省 令和5年度の意識調査（言葉を聞いたことがある人を含む）</td>
                  <td className="p-3 text-left text-g700">日本の15歳以上 2,000人</td>
                  <td className="p-3 text-left text-g700">全体20.2％、10代（15歳以上）33.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">総務省 ILAS 2025年度の併設アンケート（学校で教えてもらった）</td>
                  <td className="p-3 text-left text-g700">高校1年生 4,501人</td>
                  <td className="p-3 text-left text-g700">23.2％（前年度15.6％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同上</td>
                  <td className="p-3 text-left text-g700">中学生</td>
                  <td className="p-3 text-left text-g700">8.2％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ意識調査では、米国59.2％、韓国48.3％、英国44.5％で、日本の認知度は低めです。学校で教わったと答えた高校1年生は前年度から増えましたが、4人に1人に届きません。家庭で話題にする意味がある数値といえます。</p>
          <p className="text-sm text-g700 mb-3">総務省が別の会社に委託した2023年12月〜2024年1月の調査では、おすすめされた商品やコンテンツを「とりあえず見る」と答えた10代（15歳以上）は48.2％で、全体の35.1％を上回りました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000945550.pdf", "総務省 令和5年度 国内外における意識調査")}（16・52・53頁）・{a("https://www.soumu.go.jp/main_content/001070857.pdf", "総務省 2025年度 ILAS 調査結果")}（21・31頁）・{a("https://www.soumu.go.jp/main_content/000948333.pdf", "総務省 請負調査報告書")}（21頁）。調査ごとに設問と対象が異なるため、割合どうしの比較はできません（{CHECKED}）</p>
          <h2 className="section-title">子どもへの影響について分かっていること</h2>
          <p className="text-sm text-g700 mb-3">総務省の保護者向け教材は、自分が好む情報ばかりが表示され、反対の意見や多様な考えに触れにくくなる可能性を挙げています。一方で、影響の大きさは研究者の間でも見解が分かれています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・令和元年版の情報通信白書は、インターネット自体が意見の分極化を進めているかは「引き続き議論の余地がある」としています。</li>
            <li>・総務省の請負調査は、先行研究の多くで信念や意見への影響は小規模かつ一時的だったと整理しています。</li>
            <li>・同じ調査が疑似アカウント50件で14日間行ったYouTubeの検証では、継続的な極端な偏りは見られませんでした。ただし、短期間かつ1つの話題に限った検証で、発生の可能性は否定できないとしています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">子どもへの影響を数値で示した公的な資料は、確認した範囲では見つかりませんでした。過度に恐れるよりも、仕組みを知ったうえで使うことが現実的な対応になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/Ictliteracy_for_yps/data/Ictliteracy_for_yps_parent.pdf", "総務省 保護者向け教材")}（17頁）・{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r01/html/nd114220.html", "令和元年版 情報通信白書")}・{a("https://www.soumu.go.jp/main_content/000948333.pdf", "総務省 請負調査報告書")}（7・17頁）（{CHECKED}）</p>
          <h2 className="section-title">おすすめ表示をリセット・調整する手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順（公式ヘルプの表記）</th>
                  <th className="p-3 text-left border-b-2 border-blue">注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">YouTube（Android）</td>
                  <td className="p-3 text-left text-g700">プロフィール写真＞［設定］＞［すべての履歴を管理］から履歴を削除。個別の動画は、その他アイコン＞［興味がない］または［チャンネルをおすすめに表示しない］</td>
                  <td className="p-3 text-left text-g700">［削除］では、選んだ期間の検索履歴も消えます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">TikTok</td>
                  <td className="p-3 text-left text-g700">プロフィール＞メニュー（☰）＞設定とプライバシー＞コンテンツ設定＞「おすすめ」フィードを更新</td>
                  <td className="p-3 text-left text-g700">元に戻せません。「フォロー中」や広告には影響しません</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Instagram（アプリ）</td>
                  <td className="p-3 text-left text-g700">プロフィール＞［メニュー］＞［コンテンツ設定］＞［おすすめのコンテンツをリセット］</td>
                  <td className="p-3 text-left text-g700">元に戻せません。フォロー中の人と広告は変わりません</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X</td>
                  <td className="p-3 text-left text-g700">［フォロー中］タブに切り替えると、フォローしている人のポストだけが表示されます</td>
                  <td className="p-3 text-left text-g700">一括でリセットする機能は、確認したヘルプには記載がありません</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">リセットしても、同じ使い方を続ければ再び似た内容が増えます。子どもと一緒におすすめ欄を見て、なぜこの動画が出てくるのかを話す機会にすると、仕組みの理解につながります（当サイトの提案）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/95725?hl=ja&co=GENIE.Platform%3DAndroid", "YouTube 再生履歴の管理")}・{a("https://support.google.com/youtube/answer/6342839?hl=ja", "YouTube おすすめの管理")}・{a("https://support.tiktok.com/ja/using-tiktok/exploring-videos/refresh-your-for-you-feed", "TikTok サポート")}・{a("https://help.instagram.com/556617736965724/?locale=ja_JP&cms_platform=android-app", "Instagram ヘルプ")}・{a("https://help.x.com/ja/using-x/x-timeline", "X ヘルプ")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でできる対策</h2>
          <p className="text-sm text-g700 mb-3">総務省と文部科学省の教材に書かれている対策は、次のとおりです。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・おすすめで受け取る情報だけに頼らず、<strong>自分から情報を探す</strong></li>
            <li>・自分が見ている情報が、<strong>世の中のすべてではない</strong>ことを意識する</li>
            <li>・家族や親せきなど、<strong>年の離れた人と一つのテーマで話し合う</strong></li>
            <li>・新聞・テレビ・ラジオなど、<strong>インターネット以外のメディアも使う</strong></li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/filterbuble_echochamber/", "総務省「はじめてのフィルターバブル＆エコーチェンバー」")}（30頁）・{a("https://www.mext.go.jp/content/20210406-mxt_jogai01-100003206_001.pdf", "文部科学省委託 情報モラル指導の手引き")}（21〜22頁）（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">短い動画を見続けてしまう場合は「<Link href="/knowledge/short-douga-izon/" className="text-blue underline">ショート動画依存</Link>」、YouTubeの時間制限は「<Link href="/knowledge/youtube-jikan-seigen/" className="text-blue underline">YouTubeの時間制限</Link>」、年齢別のネットの知識は「<Link href="/knowledge/smartphone-literacy/" className="text-blue underline">スマホリテラシー</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/special/filterbuble_echochamber/", "総務省")}・{a("https://support.tiktok.com/ja/using-tiktok/exploring-videos/refresh-your-for-you-feed", "TikTok")}・{a("https://help.instagram.com/556617736965724/?locale=ja_JP&cms_platform=android-app", "Instagram")}・{a("https://support.google.com/youtube/answer/95725?hl=ja&co=GENIE.Platform%3DAndroid", "YouTube")}・{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r01/html/nd114220.html", "情報通信白書")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/short-douga-izon/" className="btn-primary">ショート動画依存</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-accent">スマホリテラシー</Link>
              <Link href="/knowledge/youtube-jikan-seigen/" className="btn-primary">YouTubeの時間制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
