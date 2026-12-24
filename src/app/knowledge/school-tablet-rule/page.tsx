import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "学校のタブレットのルール｜使う時間・寝る前・学習以外の利用と、壊したときの費用を5つの自治体・学校の例で比較【2026年12月】",
  description:
    "学校で配られるタブレットのルールを、文部科学省の資料と5つの自治体・学校の例で整理しました。学習以外に使わない、寝る1時間前から使わないなどが基本です。うっかり壊した場合は負担なし、故意や紛失は負担を求める例があります。",
  keywords: ["学校 タブレット ルール", "小学校 タブレット ルール", "学校 タブレット 壊した 弁償", "GIGA端末 家庭 ルール"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "学校のタブレットでYouTubeを見てもよいですか？",
    a: "学習に関係のない動画を見ることを禁止している学校があります。授業や宿題で使う動画は、先生の指示に従ってください。見られる範囲は学校によって違います。",
  },
  {
    q: "学校のタブレットに、自分でアプリを入れられますか？",
    a: "文部科学省は、アプリの追加や削除、設定の変更は、学校の指示に沿って行うことを例に挙げています。京都市のように、個人では入れられない仕組みにしている自治体もあります。",
  },
  {
    q: "家にWi-Fiがない場合はどうなりますか？",
    a: "対応は自治体によって違います。京都市は、Wi-Fi環境がない場合は学校に相談するよう案内しています。持ち帰りが始まる前に、担任の先生に伝えてください。",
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

export default function SchoolTabletRulePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "学校のタブレットのルール", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "学校のタブレットのルール" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">学校</span>
            <span className="tag-pill bg-orange text-white">タブレット</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">学校のタブレットのルール：使い方と壊したときの費用</h1>
          <p className="text-g600 text-lg">学校で配られるタブレットの使い方のルールと、壊したときの費用の扱いを、国の資料と自治体・学校の公開資料で比べています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">学習以外に使わない、人に貸さない、寝る1時間前から使わないのが基本です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・使う時間は、数字で決めている学校と、家庭の話し合いに任せる学校があります。</li>
              <li>・勉強中にうっかり壊した場合は、保護者の負担がないと明記する自治体があります。</li>
              <li>・故意・紛失・学習以外の使い方で壊した場合は、負担を求められることがあります。</li>
            </ul>
          </div>

          <h2 className="section-title">学校のタブレットの基本ルール：国が示す4つの項目</h2>
          <p className="text-sm text-g700 mb-3">学校で配られるタブレットやパソコンは、多くの場合、市区町村などから借りているものです。文部科学省は、学校と保護者の間で確認しておくことが望ましい内容を、4つに分けて示しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">安全に使うため</td>
                  <td className="p-3 text-left text-g700">使用時間を守る。他人に貸さない。IDとパスワードを教えない。アプリや設定を勝手に変えない。学習に関係のない目的で使わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人情報と相手への配慮</td>
                  <td className="p-3 text-left text-g700">許可なく撮影や録音をしない。名前や住所を書き込まない。人を傷つけることを書かない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">健康</td>
                  <td className="p-3 text-left text-g700">画面から30cm以上離す。30分に1回は20秒以上、遠くを見る。寝る1時間前から使わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">トラブルのとき</td>
                  <td className="p-3 text-left text-g700">故障・紛失・盗難などの連絡先と手順を、家庭と学校で共有する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20220303-mxt_shuukyo01-000020967_4.pdf", "文部科学省「学校設置者・学校・保護者等との間で確認・共有しておくことが望ましい主なポイント」（2022年3月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">自治体・学校のルールを比較：時間と使い道</h2>
          <p className="text-sm text-g700 mb-3">細かいルールは、自治体や学校によって違います。公開されている4つの例を比べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                  <th className="p-3 text-left border-b-2 border-blue">家庭で使う時間</th>
                  <th className="p-3 text-left border-b-2 border-blue">寝る前</th>
                  <th className="p-3 text-left border-b-2 border-blue">使い道</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">京都市</td>
                  <td className="p-3 text-left text-g700">ルールの例として、1時間以内</td>
                  <td className="p-3 text-left text-g700">1時間前から控える</td>
                  <td className="p-3 text-left text-g700">学習目的や学校との連絡など、学校が伝えた用途だけ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">西粟倉村（岡山県）</td>
                  <td className="p-3 text-left text-g700">保護者と決めた家庭のルールを守る</td>
                  <td className="p-3 text-left text-g700">1時間前は使わない</td>
                  <td className="p-3 text-left text-g700">学習活動以外は禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">染井野小学校（千葉県佐倉市）</td>
                  <td className="p-3 text-left text-g700">親子で話し合う。休日は9時から17時まで</td>
                  <td className="p-3 text-left text-g700">60分前は使わない</td>
                  <td className="p-3 text-left text-g700">ゲームや、学習に関係のない動画は禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">北光小学校（北海道苫小牧市）</td>
                  <td className="p-3 text-left text-g700">家の人と決める。インターネットは20時まで</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                  <td className="p-3 text-left text-g700">SNSやゲームなど、学習以外は禁止</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">4つの例に共通するのは、学習以外に使わないことと、使う時間を家庭で話し合うことです。時間を数字で決めているかどうかは分かれました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000310/310832/kashidashileaflet.pdf", "京都市「1人1台GIGA端末をお貸しします」（PDF）")}、{a("https://www.vill.nishiawakura.okayama.jp/wp/wp-content/uploads/2026/04/829b5084d8d4918669bab2258cd7a417.pdf", "西粟倉村教育委員会「タブレット活用のルール」（2026年1月・PDF）")}、{a("https://www.city.sakura.lg.jp/material/files/group/96/R8tabletkatuyounoru-ru.pdf", "佐倉市立染井野小学校「タブレット活用のルール」（2026年4月・PDF）")}、{a("https://www.city.tomakomai.hokkaido.jp/files/00012000/00012060/20260422065745.pdf", "苫小牧市立北光小学校「家庭での使用のルール」（2026年4月・PDF）")}。京都市の資料には作成日の記載がありません。4例は全国の傾向を示すものではありません（{CHECKED}）</p>
          <h2 className="section-title">壊したときの費用：うっかりは負担なし、故意や紛失は負担の例が多い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者の負担がない場合</th>
                  <th className="p-3 text-left border-b-2 border-blue">負担を求められることがある場合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">羽曳野市（大阪府）</td>
                  <td className="p-3 text-left text-g700">勉強中にうっかり落とした、ランドセルの中で水筒の中身がもれた、盗難（警察への届け出が必要）</td>
                  <td className="p-3 text-left text-g700">わざと壊した、風呂や雨の屋外で使った、勝手に改造した、紛失、ペットがかんだ。上限は52,800円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">西粟倉村</td>
                  <td className="p-3 text-left text-g700">学習中・登下校中・家庭内での不慮の衝撃など</td>
                  <td className="p-3 text-left text-g700">たたく・投げる・水没などの故意、学校の指示なく家の外へ持ち出した、使用者以外が壊した</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">京都市</td>
                  <td className="p-3 text-left text-g700">記載なし（まず学校に相談）</td>
                  <td className="p-3 text-left text-g700">故意や重大な過失など</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">染井野小学校</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                  <td className="p-3 text-left text-g700">使い方が悪く壊した、なくした。学校と教育委員会で話し合って決める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">北光小学校</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                  <td className="p-3 text-left text-g700">なくした、ルールを守らずに壊した。本体は約5万〜10万円と案内</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ「水ぬれ」でも、羽曳野市では水筒のもれは負担なし、風呂での使用は負担ありの例になっています。壊れたかどうかより、どう使っていたかで判断されます。自分の学校の決まりは、配付のときの案内や同意書で確かめてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.habikino.lg.jp/material/files/group/58/GIGA2nd_habikino_troble.pdf", "羽曳野市教育委員会の案内（2026年3月・PDF）")}、{a("https://www.vill.nishiawakura.okayama.jp/wp/wp-content/uploads/2026/04/829b5084d8d4918669bab2258cd7a417.pdf", "西粟倉村教育委員会「タブレット活用のルール」（2026年1月・PDF）")}、{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000310/310832/kashidashileaflet.pdf", "京都市「1人1台GIGA端末をお貸しします」（PDF）")}、{a("https://www.city.sakura.lg.jp/material/files/group/96/R8tabletkatuyounoru-ru.pdf", "佐倉市立染井野小学校「タブレット活用のルール」（2026年4月・PDF）")}、{a("https://www.city.tomakomai.hokkaido.jp/files/00012000/00012060/20260422065745.pdf", "苫小牧市立北光小学校「家庭での使用のルール」（2026年4月・PDF）")}。2つ目の文は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">壊れた・なくしたときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 使うのをやめます。画面が割れているときは、手を切らないように袋などに入れます。</li>
            <li>2. いつ、どこで、何をしていて壊れたかをメモします。</li>
            <li>3. 次の登校日までに学校へ連絡します。紛失や盗難は、すぐに連絡します。</li>
            <li>4. 学校の案内に沿って、書類の提出や警察への届け出をします。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">家電量販店などの修理店には持ち込まないでください。羽曳野市は、指定業者以外が分解すると、学校で使えなくなる可能性があると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.habikino.lg.jp/material/files/group/58/GIGA2nd_habikino_troble.pdf", "羽曳野市教育委員会の案内（2026年3月・PDF）")}、{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000310/310832/kashidashileaflet.pdf", "京都市「1人1台GIGA端末をお貸しします」（PDF）")}。手順は資料を参考に当サイトがまとめました（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたい5つのこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>場所</strong>：リビングなど、家の人の目が届くところで使う</li>
            <li>・<strong>終わりの時刻</strong>：寝る1時間前より早い時刻にする</li>
            <li>・<strong>充電</strong>：借りている充電器を使い、寝る前に充電を始める</li>
            <li>・<strong>食べ物・飲み物</strong>：タブレットの近くに置かない</li>
            <li>・<strong>困ったとき</strong>：変な画面が出たら、閉じて、すぐに家の人に見せる</li>
          </ul>
          <p className="text-sm text-g700 mb-3">京都市は、閲覧の履歴を把握していて、子どもが消すことはできないと案内しています。「学校も見ているから使い方を守ろう」と伝えるだけでなく、履歴を一緒に見て、何に使ったかを話すきっかけにする方法もあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20220303-mxt_shuukyo01-000020967_4.pdf", "文部科学省「学校設置者・学校・保護者等との間で確認・共有しておくことが望ましい主なポイント」（2022年3月・PDF）")}、{a("https://www.city.tomakomai.hokkaido.jp/files/00012000/00012060/20260422065745.pdf", "苫小牧市立北光小学校「家庭での使用のルール」（2026年4月・PDF）")}、{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000310/310832/kashidashileaflet.pdf", "京都市「1人1台GIGA端末をお貸しします」（PDF）")}。5項目は各資料を参考に当サイトがまとめました（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.city.sakura.lg.jp/material/files/group/96/R8tabletkatuyounoru-ru.pdf", "佐倉市立染井野小学校「タブレット活用のルール」（2026年4月・PDF）")}、{a("https://www.mext.go.jp/content/20220303-mxt_shuukyo01-000020967_4.pdf", "文部科学省「学校設置者・学校・保護者等との間で確認・共有しておくことが望ましい主なポイント」（2022年3月・PDF）")}、{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000310/310832/kashidashileaflet.pdf", "京都市「1人1台GIGA端末をお貸しします」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-me-warukunaru/" className="btn-primary">スマホ・タブレットと目への影響</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-accent">スマホリテラシー</Link>
              <Link href="/knowledge/password-tsukaimawashi/" className="btn-primary">パスワードの使い回し</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
