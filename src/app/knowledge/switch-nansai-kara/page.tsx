import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Switchは何歳から？｜本体に対象年齢はなく、CERO区分とみまもり Switch の制限レベルで決める【2026年12月・任天堂公式】",
  description:
    "Nintendo Switch 2・Switch・Lite に本体の対象年齢はなく、公式の年齢はソフトのCEROとVRモードの7歳以上。小さな子どもへの注意事項、価格、子どもアカウント、みまもり Switch の3段階の制限レベルを任天堂公式で確認しました。",
  keywords: "switch 何歳から,スイッチ 何歳から,Switch 2 何歳から,switch 子供 年齢",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "Switchは何歳から使えますか？",
    a: "任天堂は本体の対象年齢を示していません。取扱説明書では、小さなお子様が使う場合は保護者が内容を説明し、付き添うよう求めています。年齢の目安はソフトごとのCERO区分と、VRモードの7歳以上です。",
  },
  {
    q: "Switch 2 と Switch Lite の価格はいくらですか？",
    a: "希望小売価格（税込）は、Switch 2（日本語・国内専用）59,980円、Switch（有機ELモデル）47,980円、Switch Lite 29,980円です（2026年5月25日改定後）。",
  },
  {
    q: "子どもアカウントは何歳までですか？",
    a: "任天堂のニンテンドーアカウントのページは0歳から17歳まで、Switch の保護者向けのページは12歳以下と書いており、公式の記載が食い違っています。13歳になると一般のアカウントに変更できます。",
  },
  {
    q: "みまもり Switch の「小学生」ではどのソフトが遊べますか？",
    a: "「小学生」は13歳以上向けのソフト（CERO C以上）を制限するため、CERO AとBのソフトが遊べます。特定のソフトを対象外にする設定もあります。",
  },
  {
    q: "スマートフォンが無くても制限できますか？",
    a: "Switch 2 の本体の設定だけでも、ソフト・コミュニケーション・VRの制限はできます。1日に遊ぶ時間とゲームチャットの制限には、保護者のスマートフォンでみまもり Switch を使う必要があります。",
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

export default function SwitchNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Switchは何歳から", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Switchは何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Switchは何歳から？本体の注意事項と年齢に合わせた設定</h1>
          <p className="text-g600 text-lg">Nintendo Switch 2・Switch・Switch Lite を何歳から使わせるかを判断するために、任天堂の取扱説明書・本体の商品ページ・保護者向けのサポートページで年齢に関わる記載を確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：本体に対象年齢はない。ソフトのCEROと制限レベルで年齢に合わせる</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・本体の対象年齢は公式に書かれていない。取扱説明書は「小さなお子様だけで使わせない」と注意している</li>
              <li>・公式の年齢はソフトのCERO区分と、VRモードの7歳以上だけ</li>
              <li>・みまもり Switch の「幼児」「小学生」「中学・高校生」で、遊べるソフト・やり取り・時間を年齢に合わせて制限できる</li>
            </ul>
          </div>

          <h2 className="section-title">本体に対象年齢はない。年齢の目安はソフトのCERO区分とVRモード</h2>
          <p className="text-sm text-g700 mb-3">任天堂の本体の商品ページ・仕様のページには、Nintendo Switch 2、Nintendo Switch（有機ELモデル）、Nintendo Switch Lite の本体の対象年齢は書かれていません。取扱説明書の「安全に使用するために」にも、何歳以上という年齢の記載はなく、「小さなお子様」についての注意が書かれています。公式に年齢が示されているのは、ソフトごとのCERO区分と、Nintendo Labo などで使うVRモード（7歳以上）です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">公式の記載</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小さなお子様が使う場合</td>
                  <td className="p-3 text-left text-g700">保護者の方が内容をよく読んだうえで、お子様に説明する</td>
                  <td className="p-3 text-left text-g700">安全に使用するために（Switch 2・Switch）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小さなお子様だけで使わせない</td>
                  <td className="p-3 text-left text-g700">保護者が付き添う。小さなお子様の手の届くところに機器を設置・保管しない</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">休憩のめやす</td>
                  <td className="p-3 text-left text-g700">1時間ごとに10〜15分休憩する（振動を使う場合は30分ごとに5分以上）</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">誤飲の防止</td>
                  <td className="p-3 text-left text-g700">ゲームカードやメモリーカード、梱包用の袋・結束バンドを小さなお子様の手の届く場所に置かない</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">VRモード</td>
                  <td className="p-3 text-left text-g700">対象年齢は7歳以上。6歳以下のお子様は使用を控える（3D映像の視覚の発達への影響について専門家の監修を受けて設定）</td>
                  <td className="p-3 text-left text-g700">任天堂サポート「VRモードについての注意」</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Switch 2 の「安全に使用するために」には、本体や周辺機器に磁石を内蔵しているため、植込み型医療機器から15cm以上離すよう書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/anzen/switch2/switch2_anzen.pdf", "任天堂「Nintendo Switch 2 安全に使用するために」")}、{a("https://www.nintendo.com/jp/anzen/switch/switch_anzen.pdf", "任天堂「Nintendo Switch 安全に使用するために」")}、{a("https://support.nintendo.com/jp/switch/vr/notice/index.html", "任天堂サポート「VRモードについての注意」")}、{a("https://www.nintendo.com/jp/hardware/switch2/lineup/", "任天堂「Nintendo Switch 2 ラインナップ」")}（{CHECKED}）</p>
          <h2 className="section-title">ソフトの年齢区分（CERO）の見方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">帯の色</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">A</td>
                  <td className="p-3 text-left text-g700">全年齢対象</td>
                  <td className="p-3 text-left text-g700">黒</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">B</td>
                  <td className="p-3 text-left text-g700">12才以上対象</td>
                  <td className="p-3 text-left text-g700">緑</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">C</td>
                  <td className="p-3 text-left text-g700">15才以上対象</td>
                  <td className="p-3 text-left text-g700">青</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">D</td>
                  <td className="p-3 text-left text-g700">17才以上対象</td>
                  <td className="p-3 text-left text-g700">橙</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Z</td>
                  <td className="p-3 text-left text-g700">18才以上のみ対象（18才未満に販売・頒布しない前提）</td>
                  <td className="p-3 text-left text-g700">赤</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">CEROの区分は表現の内容を審査したもので、Z以外は販売を制限する区分ではありません。任天堂は、CEROの年齢区分は通信プレイなどで得られる追加の表現には適用されないと説明しています。オンラインで知らない人とやり取りするソフトは、区分とは別にやり取りの設定を確認する必要があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cero.gr.jp/publics/index/17/", "CERO「年齢区分マーク」")}、{a("https://www.nintendo.co.jp/support/rating/index.html", "任天堂「年齢区分（レーティング）について」")}（{CHECKED}）</p>
          <h2 className="section-title">本体の価格（希望小売価格・税込）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">本体</th>
                  <th className="p-3 text-left border-b-2 border-blue">価格</th>
                  <th className="p-3 text-left border-b-2 border-blue">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch 2（日本語・国内専用）</td>
                  <td className="p-3 text-left text-g700">59,980円</td>
                  <td className="p-3 text-left text-g700">2026年5月25日に49,980円から改定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch 2（多言語対応）</td>
                  <td className="p-3 text-left text-g700">69,980円</td>
                  <td className="p-3 text-left text-g700">マイニンテンドーストアのみで販売・価格は変更なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch（有機ELモデル）</td>
                  <td className="p-3 text-left text-g700">47,980円</td>
                  <td className="p-3 text-left text-g700">2026年5月25日に37,980円から改定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch</td>
                  <td className="p-3 text-left text-g700">43,980円</td>
                  <td className="p-3 text-left text-g700">2026年5月25日に32,978円から改定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch Lite</td>
                  <td className="p-3 text-left text-g700">29,980円</td>
                  <td className="p-3 text-left text-g700">2026年5月25日に21,978円から改定</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/hardware/switch2/lineup/", "任天堂「Nintendo Switch 2 ラインナップ」")}、{a("https://www.nintendo.com/jp/hardware/detail/switch-oled/", "任天堂「Nintendo Switch（有機ELモデル）」")}、{a("https://www.nintendo.com/jp/hardware/detail/switch/", "任天堂「Nintendo Switch」")}、{a("https://www.nintendo.com/jp/hardware/detail/switch-lite/", "任天堂「Nintendo Switch Lite」")}、{a("https://www.nintendo.co.jp/corporate/release/2026/260508.html", "任天堂 IR（2026年5月8日）")}（{CHECKED}）</p>
          <h2 className="section-title">子どものニンテンドーアカウント：子どもアカウント</h2>
          <p className="text-sm text-g700 mb-3">子どもアカウントは、18歳以上の保護者のニンテンドーアカウントから作るアカウントで、メールアドレスは不要です。対象年齢について、任天堂のニンテンドーアカウントのページは「0歳から17歳まで」、Switch の保護者向けのページは「12歳以下」と書いており、公式の記載が食い違っています（2026年12月20日時点）。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>購入の制限</strong>：保護者による利用制限で、ニンテンドーeショップでの購入と、対象年齢に満たないソフトの閲覧を制限できます。初期状態では何も制限されていません。</li>
            <li>・<strong>CERO Z のページ</strong>：18歳未満のアカウントは、設定に関係なく CERO Z のソフトのページを閲覧できません。</li>
            <li>・<strong>12歳以下の制限</strong>：スマートフォンアプリ「Nintendo Switch App」のボイスチャットや、SNSシェア機能は使えません。</li>
            <li>・<strong>13歳になったら</strong>：お子様自身のメールアドレスを登録すると、一般のニンテンドーアカウントに変更できます。</li>
            <li>・<strong>ファミリーグループ</strong>：子どもアカウントを含めて最大8アカウントまで参加できます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/nintendo_account/family/child/index.html", "任天堂サポート「子どもアカウント」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/index.html", "任天堂サポート「保護者による使用制限」")}、{a("https://support.nintendo.com/jp/nintendo_account/family/parental_controls/index.html", "任天堂サポート「ニンテンドーアカウントの保護者による利用制限」")}、{a("https://support.nintendo.com/jp/nintendo_account/family/about/index.html", "任天堂サポート「ファミリーグループ」")}（{CHECKED}）</p>
          <h2 className="section-title">年齢に合わせた制限：みまもり Switch の「制限レベル」</h2>
          <p className="text-sm text-g700 mb-3">Nintendo みまもり Switch は、最大2名の保護者のスマートフォンから設定できる無料のアプリです（保護者は18歳以上のニンテンドーアカウントが必要）。「幼児」「小学生」「中学・高校生」の3段階の制限レベルが用意されています。表の「制限するソフト」は任天堂のページの表記のままです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">制限レベル</th>
                  <th className="p-3 text-left border-b-2 border-blue">制限するソフト</th>
                  <th className="p-3 text-left border-b-2 border-blue">SNSへの投稿</th>
                  <th className="p-3 text-left border-b-2 border-blue">ほかの人との自由なコミュニケーション</th>
                  <th className="p-3 text-left border-b-2 border-blue">VRモード</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">幼児</td>
                  <td className="p-3 text-left text-g700">8歳以上向けのソフト（CERO B以上、IARC 12+以上）</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生</td>
                  <td className="p-3 text-left text-g700">13歳以上向けのソフト（CERO C以上、IARC 16+以上）</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                  <td className="p-3 text-left text-g700">制限しない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学・高校生</td>
                  <td className="p-3 text-left text-g700">17歳以上向けのソフト（CERO D以上、IARC 18+以上）</td>
                  <td className="p-3 text-left text-g700">制限しない</td>
                  <td className="p-3 text-left text-g700">制限する</td>
                  <td className="p-3 text-left text-g700">制限しない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">当サイトで表を読み替えると、遊べるソフトは「幼児」がCERO Aのみ、「小学生」がCERO AとB、「中学・高校生」がCERO AからCです。「CERO規定適合」や「CEROレーティング審査予定」のソフトは18歳以上向けとして扱われます。特定のソフトだけを遊べるようにする「対象外のソフト」の設定もあります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>遊ぶ時間</strong>：1日に遊ぶ時間・おやすみ時間・曜日ごとの時間を設定でき、「時間になったらソフトを中断する」も選べます。時間は本体を使う全員の合計で、ユーザーごとには設定できません。</li>
            <li>・<strong>ゲームチャット（Switch 2）</strong>：16歳未満またはみまもり対象の子どもは、保護者がみまもり Switch で許可した相手とだけ使えます。ビデオ通話は始めるたびに保護者の許可が必要です。Nintendo Switch Online（有料）への加入と、保護者の電話番号登録・本人認証も必要です。</li>
            <li>・<strong>スマートフォンが無い場合</strong>：Switch 2 の本体の設定だけでは、1日に遊ぶ時間とゲームチャットの制限はできません（ソフト・コミュニケーション・VRの制限は本体でもできます）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/hardware/switch/parentalcontrols/", "任天堂「Nintendo みまもり Switch」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/index.html", "任天堂サポート「みまもり Switch でできること」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/setting_change.html", "任天堂サポート「設定変更」")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/usage/index.html", "任天堂サポート「ゲーム機の使いかたをみまもる」（Switch 2）")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/only-switch2/index.html", "任天堂サポート「本体だけで設定する場合」")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/gamechat/setup/index.html", "任天堂サポート「ゲームチャットの利用設定」")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/gamechat/permission-videochat/index.html", "任天堂サポート「ゲームチャットの許可」")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から持たせるかを家庭で決めるときの確認項目</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・小さな子どもが使う場合は、保護者が付き添える時間と場所で遊ぶ（任天堂の注意事項）</li>
            <li>・遊ばせたいソフトのCERO区分と、オンラインで知らない人とやり取りする機能があるか</li>
            <li>・みまもり Switch の制限レベルと1日に遊ぶ時間（保護者のスマートフォンが必要）</li>
            <li>・購入の制限（ニンテンドーアカウントの保護者による利用制限）</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ゲームの時間の決め方は「子どものゲーム時間」、ソフト別の年齢区分は関連ページをご覧ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.nintendo.com/jp/anzen/switch2/switch2_anzen.pdf", "任天堂「Nintendo Switch 2 安全に使用するために」")}、{a("https://www.nintendo.com/jp/hardware/switch2/lineup/", "任天堂「ラインナップ」")}、{a("https://support.nintendo.com/jp/nintendo_account/family/child/index.html", "任天堂サポート「子どもアカウント」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/setting_change.html", "任天堂サポート「設定変更」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-game-jikan/" className="btn-primary">子どものゲーム時間</Link>
              <Link href="/knowledge/splatoon-nansai-kara/" className="btn-accent">スプラトゥーンは何歳から</Link>
              <Link href="/knowledge/atsumori-online/" className="btn-primary">あつ森のオンラインと安全設定</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
