import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "フォートナイトの年齢制限｜CERO C（15才以上）とスマホ版12〜13歳、13歳未満の機能限定アカウントをEpic公式で確認【2026年12月】",
  description:
    "フォートナイトは家庭用ゲーム機でCERO C（15才以上対象）、App Store 13+、Google Play 12歳以上。13歳未満の機能限定アカウント、チャット・課金・時間制限の設定をEpic Gamesの公式ページで確認しました（2026年12月20日）。",
  keywords: "フォートナイト 年齢制限,フォートナイト 何歳から,フォートナイト CERO,フォートナイト ペアレンタルコントロール",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "フォートナイトは何歳から遊べますか？",
    a: "日本の家庭用ゲーム機版はCERO C（15才以上対象）です。スマートフォン版はApp Storeで13+、Google Playで12歳以上と表示されています。CERO C は販売を制限する区分ではないため、15歳未満に遊ばせるかは保護者の判断になります。",
  },
  {
    q: "子どもがアカウントを作るとどうなりますか？",
    a: "13歳または自国のデジタル同意年齢の高い方を下回ると申告した場合は機能限定アカウントになり、ボイスチャット・自由入力のチャット・現実のお金での購入などが使えなくなります。保護者が同意して設定すると使えるようになります。",
  },
  {
    q: "ボイスチャットを知らない人とさせない設定はありますか？",
    a: "Epicのペアレンタルコントロールで「フレンドのみ」または「誰ともしない」を選べます。10歳未満は「フレンドのみ」までしか選べません。",
  },
  {
    q: "課金を止める方法はありますか？",
    a: "Epicの支払いにはPINを必須にできますが、ゲーム機での支払いとV-Bucksでの購入には適用されません。ゲーム機のストア側の購入制限も設定してください。13歳未満は1日の利用限度額が100ドルに設定されます。",
  },
  {
    q: "遊ぶ時間を制限できますか？",
    a: "Epicのペアレンタルコントロールで1日の合計時間と遊べる時間帯を設定でき、残り30分で通知が出ます。同じアカウントで遊ぶすべての端末に適用されます。",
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

export default function FortniteNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "フォートナイトの年齢制限", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "フォートナイトの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">フォートナイトの年齢制限と保護者の設定</h1>
          <p className="text-g600 text-lg">フォートナイトの年齢区分（CERO・App Store・Google Play）、13歳未満の機能限定アカウント、チャット・課金・利用時間の設定を、各ストアとEpic Gamesの公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：ゲーム機版はCERO C（15才以上対象）。13歳未満は機能が限定される</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・家庭用ゲーム機版はCERO C（15才以上対象・暴力）。App Storeは13+、Google Playは12歳以上</li>
              <li>・13歳または自国のデジタル同意年齢を下回るとチャット・課金などが使えない機能限定アカウントになる</li>
              <li>・チャットの範囲・有料ランダムアイテム・利用時間は、保護者がEpicの設定とPINで管理できる</li>
            </ul>
          </div>

          <h2 className="section-title">フォートナイトの年齢区分：家庭用ゲーム機はCERO C（15才以上対象）</h2>
          <p className="text-sm text-g700 mb-3">日本の家庭用ゲーム機向けのストアでは、フォートナイトの年齢区分はCERO C（15才以上対象）、内容の表示は「暴力」です。スマートフォン版はストアごとの区分で、App Storeは13+、Google Playは12歳以上と表示されています。同じゲームでも、ストアによって基準と年齢が違います。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ストア</th>
                  <th className="p-3 text-left border-b-2 border-blue">表示されている年齢区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な理由として表示されている内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch／Switch 2（マイニンテンドーストア）</td>
                  <td className="p-3 text-left text-g700">CERO C</td>
                  <td className="p-3 text-left text-g700">暴力</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation Store（PS5）</td>
                  <td className="p-3 text-left text-g700">CERO C</td>
                  <td className="p-3 text-left text-g700">Violence（暴力）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Microsoft Store（Xbox）</td>
                  <td className="p-3 text-left text-g700">CERO 15才以上対象</td>
                  <td className="p-3 text-left text-g700">暴力・アプリ内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store（iPhone）</td>
                  <td className="p-3 text-left text-g700">13+</td>
                  <td className="p-3 text-left text-g700">アニメまたはファンタジーバイオレンス、銃などの武器、ルートボックス、メッセージとチャット、ユーザ生成コンテンツ、アプリ内購入</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play（Android）</td>
                  <td className="p-3 text-left text-g700">12歳以上（保護者の指導を推奨）</td>
                  <td className="p-3 text-left text-g700">ユーザー インタラクション、ゲーム内購入（ランダムな商品を含む）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">CERO C は「15才以上を対象とする表現内容が含まれていることを表示」する区分です。18才以上のみを対象とするCERO Zと違い、CERO C には15才未満への販売を制限する前提はありません。14歳以下の子どもに遊ばせるかどうかは、保護者が内容を確認して判断することになります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://store-jp.nintendo.com/item/software/D70010000010193", "マイニンテンドーストア「フォートナイト」（Switch）")}、{a("https://store-jp.nintendo.com/item/software/D70010000096732", "同（Switch 2）")}、{a("https://store.playstation.com/ja-jp/product/UP1477-PPSA01922_00-FNBNDL0000000000", "PlayStation Store「フォートナイト」")}、{a("https://www.xbox.com/ja-JP/games/store/fortnite/BT5P2X999VH2", "Xbox「フォートナイト」")}、{a("https://apps.apple.com/jp/app/id6483539426", "App Store「フォートナイト」")}、{a("https://play.google.com/store/apps/details?id=com.epicgames.fortnite&hl=ja&gl=JP", "Google Play「フォートナイト」")}、{a("https://www.cero.gr.jp/publics/index/17/", "CERO「年齢区分マーク」")}（{CHECKED}）</p>
          <h2 className="section-title">13歳未満などは「機能限定アカウント」になる</h2>
          <p className="text-sm text-g700 mb-3">Epic Gamesは、利用者が「13歳または自国のデジタル同意年齢のいずれか高い方」を下回っていると申告した場合、そのアカウントを機能限定アカウントにし、保護者のメールアドレスの入力を求めています。日本でのデジタル同意年齢の値は、Epicの公式ページでは確認できませんでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能限定アカウントで使えない主な機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">解除の方法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ボイスチャットや自由入力のテキストチャット</td>
                  <td className="p-3 text-left text-g700">保護者が同意してアカウントの設定を完了する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">現実のお金を使ったアイテムの購入</td>
                  <td className="p-3 text-left text-g700">同上（または13歳・地域のデジタル同意年齢に達する）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Epicが所有していないゲームのダウンロード</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カスタムディスプレイネーム・マーケティングメール・プッシュ通知など</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">保護者には「お子様がEpic Gamesアカウントを作成しました」という件名のメールが届きます。保護者の確認では、クレジットカードへの少額の返金可能な請求などで成人であることを確かめ、その際に決めたPINコードで以後の設定を変更します。この仕組みは2022年12月に導入されました。</p>
          <p className="text-sm text-g700 mb-3">Epicの利用規約は一律の最低年齢を定めていませんが、成人でない場合は保護者と一緒に規約を読むよう求めており、未成年者が行った購入も含めアカウントでの購入はアカウントの持ち主が責任を負うとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://safety.epicgames.com/ja/cabined-accounts", "Epic Games セーフティ「機能限定アカウント」")}、{a("https://www.epicgames.com/help/ja/account-c-45487929/parental-controls-c-43755296/a14756525", "Epic Games ヘルプ「保護者の確認」")}、{a("https://www.epicgames.com/site/ja/news/introducing-cabined-accounts-a-new-way-for-kids-to-join-the-metaverse", "Epic Games ニュース（2022年12月7日）")}、{a("https://www.epicgames.com/site/ja/tos", "Epic Games 利用規約（2026年9月10日更新）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が設定できること（Epicのペアレンタルコントロール）</h2>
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
                  <td className="p-3 text-left font-bold text-g800">ボイスチャット・テキストチャット</td>
                  <td className="p-3 text-left text-g700">「全員」「フレンド、チームメンバー、つながり」「フレンドのみ」「誰ともしない」から選ぶ。10歳未満は「フレンドのみ」まで、13歳未満は「フレンド、チームメンバー、つながり」まで</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">言葉のフィルター</td>
                  <td className="p-3 text-left text-g700">13歳未満はすべてのテキストチャットで常にオン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フレンド申請</td>
                  <td className="p-3 text-left text-g700">フレンドの追加にPINを必須にできる（PlayStation などのゲーム機側のフレンドは対象外）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">体験（島）の年齢評価</td>
                  <td className="p-3 text-left text-g700">フォートナイト内の体験には個別に年齢評価があり、設定を超える体験はPINを入れないと遊べない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">有料ランダムアイテム</td>
                  <td className="p-3 text-left text-g700">V-Bucksで有料ランダムアイテムを使えるかどうかを選べる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1日の利用限度額</td>
                  <td className="p-3 text-left text-g700">13歳未満は1日100ドルに設定される（ゲーム機の支払いとV-Bucksでの購入は対象外）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用時間の制限</td>
                  <td className="p-3 text-left text-g700">1日の合計時間・遊べる時間帯を設定でき、残り30分で通知が出る。同じアカウントならすべての端末に適用</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">プレイ時間レポート</td>
                  <td className="p-3 text-left text-g700">アカウントポータルで最大4週間分を確認できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Epicの支払いサービスでのPINは、PlayStation・Xbox・Nintendo Switch などのゲーム機での支払いやV-Bucksでの購入には適用されません。ゲーム機で遊ぶ場合は、ゲーム機側の購入制限も合わせて設定する必要があります。利用時間の制限は2024年10月に導入され、2026年9月に遊ぶ時間と作る時間を別々に制限できるようになりました。</p>
          <p className="text-sm text-g700 mb-3">体験の年齢評価の上限について、Epicの開発者向け資料は北米・欧州・韓国などを個別に挙げていますが、日本は名前が挙がっていません。日本で表示される区分の名称は、公式ページでは確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://safety.epicgames.com/ja/parental-controls", "Epic Games セーフティ「ペアレンタルコントロール」")}、{a("https://www.epicgames.com/help/ja/epic-accounts-c5719348850459/parental-controls-c5719341581595/daily-spending-limits-for-players-under-13-a9935454506011", "Epic Games ヘルプ「13歳未満の1日の利用限度額」")}、{a("https://www.epicgames.com/help/ja/account-c-45487929/parental-controls-c-43755296/a22600595", "Epic Games ヘルプ「利用時間の制限」")}、{a("https://www.epicgames.com/site/ja/news/introducing-time-limit-controls-and-time-reports-for-fortnite-and-uefn", "Epic Games ニュース「利用時間の制限とレポート」")}、{a("https://www.epicgames.com/help/ja/account-c-45487929/parental-controls-c-43755296/a22727781", "Epic Games ヘルプ「ロックされた体験」")}、{a("https://dev.epicgames.com/documentation/ja-jp/fortnite/iarc-overview-and-faqs-in-fortnite-creative", "Epic Developer「IARCの概要とFAQ」")}（{CHECKED}）</p>
          <h2 className="section-title">遊ばせる前に家庭で決めておきたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>誰と話してよいか</strong>：チャットの範囲（フレンドのみ・誰ともしない）を、年齢の上限の範囲で決めます。</li>
            <li>・<strong>お金の使い方</strong>：ゲーム機のストアでの購入制限と、Epicの有料ランダムアイテムの設定を両方確認します。</li>
            <li>・<strong>遊ぶ時間</strong>：Epicの時間制限はアカウント単位、ゲーム機の時間制限は本体単位で、別々に働きます。</li>
            <li>・<strong>遊ぶ体験の範囲</strong>：体験ごとの年齢評価の上限を決め、クリエイティブの体験を使わせるかどうかも決めます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ゲームでの課金トラブル全般は、国民生活センターの発表（2024年3月）で小中高生のオンラインゲームの相談が4,024件（2022年度）、平均約33万円とされています。詳しくは関連ページをご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/pdf/n-20240313_1.pdf", "国民生活センター（2024年3月13日）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://safety.epicgames.com/ja/parental-controls", "Epic Games セーフティ「ペアレンタルコントロール」")}、{a("https://safety.epicgames.com/ja/cabined-accounts", "Epic Games セーフティ「機能限定アカウント」")}、{a("https://store-jp.nintendo.com/item/software/D70010000010193", "マイニンテンドーストア「フォートナイト」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金の返金</Link>
              <Link href="/knowledge/roblox-nenrei-seigen/" className="btn-primary">ロブロックスの年齢制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
