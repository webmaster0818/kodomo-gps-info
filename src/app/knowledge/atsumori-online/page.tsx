import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "あつ森のオンラインに必要なもの｜Nintendo Switch Online の料金と子どもの安全設定（みまもり Switch・フレンド・夢番地）を任天堂公式で確認【2026年12月】",
  description:
    "あつまれ どうぶつの森をオンラインで遊ぶのに必要なNintendo Switch Onlineの料金と加入条件、遊べる人数、Switch 2 Editionの違い、みまもり Switchでのコミュニケーション制限やフレンド・夢番地の公開範囲を任天堂公式で確認しました。",
  keywords: ["あつ森 オンライン", "あつまれどうぶつの森 オンライン", "あつ森 Nintendo Switch Online", "あつ森 子供 設定"],
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "あつ森のオンラインプレイに Nintendo Switch Online は必要ですか？",
    a: "インターネット通信で他の島へおでかけしたり、島に招いたり、夢番地で島を見学したりするには、有料の Nintendo Switch Online への加入が必要です。本体を持ち寄るローカル通信には加入の記載がありません。",
  },
  {
    q: "Nintendo Switch Online はいくらですか？",
    a: "個人プランは1か月400円、3か月1,000円、12か月3,000円です。ファミリープランは12か月5,800円で最大8アカウントが加入できます。追加パック付きは個人12か月5,900円、ファミリー12か月9,900円です（いずれも税込）。",
  },
  {
    q: "あつ森のオンラインは何人まで遊べますか？",
    a: "Nintendo Switch 版はローカル通信・インターネット通信とも最大8人です。Nintendo Switch 2 Edition 同士のインターネット通信は最大12人で、Switch 版と通信するときは最大8人です。",
  },
  {
    q: "子どもが知らない人とやりとりしないようにできますか？",
    a: "みまもり Switch の「ほかの人との自由なコミュニケーションの制限」でゲーム内のメッセージやチャットを制限でき、ソフトごとに設定できます。Switch 2 のゲームチャットは、16歳未満の場合、保護者が許可した相手としか使えません。Nintendo Switch App のボイスチャットはスマートフォン側で管理します。",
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

export default function AtsumoriOnlinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "あつ森のオンラインと子どもの安全設定", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "あつ森のオンラインと子どもの安全設定" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">安全設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">あつ森をオンラインで遊ぶには？必要なものと子どもの安全設定</h1>
          <p className="text-g600 text-lg">『あつまれ どうぶつの森』をオンラインで遊ぶのに必要なものと、子どもが遊ぶときの設定を、任天堂の公式サイトと任天堂サポートで確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：あつ森のオンラインには Nintendo Switch Online（個人は月400円から）が必要です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>必要なもの</strong>：ソフト（本体1台につき1本）、Nintendo Switch Online、ニンテンドーアカウント、インターネット接続。</li>
              <li>・<strong>人数</strong>：Switch 版はオンライン最大8人。Switch 2 Edition 同士は最大12人。</li>
              <li>・<strong>料金</strong>：個人12か月3,000円、ファミリー12か月5,800円（最大8アカウント）。18歳未満は自動継続購入なし。</li>
              <li>・<strong>安全設定</strong>：みまもり Switch でゲーム内のコミュニケーションをソフトごとに制限。Switch 2 のゲームチャットは保護者が相手を許可。</li>
            </ul>
          </div>

          <h2 className="section-title">オンラインで遊ぶのに必要なもの</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">必要なもの</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフト</td>
                  <td className="p-3 text-left text-g700">1台の本体につき1本。ローカル通信もインターネット通信も、本体の台数分のソフトが必要です</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch Online</td>
                  <td className="p-3 text-left text-g700">インターネット通信で他の島へおでかけする・島に招く・夢番地で島を見学する・ほかの島のフレンドに手紙を送るには加入が必要です（有料）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ニンテンドーアカウント</td>
                  <td className="p-3 text-left text-g700">ゲーム機のユーザーにニンテンドーアカウント（子どもは子どもアカウント）を連携します。フレンド機能の利用にも連携が必要です</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">インターネット接続</td>
                  <td className="p-3 text-left text-g700">本体をインターネットにつなぎます。近くの人とのローカル通信だけなら Nintendo Switch Online は不要です</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">『あつまれ どうぶつの森』のオンラインプレイには、有料の Nintendo Switch Online への加入が必要であると、公式サイトと商品情報ページに書かれています。一方、本体を持ち寄って遊ぶローカル通信には加入の記載がありません。同じ本体で家族が交代・同時に遊ぶ場合（同じ島の住人同士は最大4人）も、通信は使いません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/switch/acbaa/products/soft.html", "任天堂『あつまれ どうぶつの森』商品情報")}、{a("https://www.nintendo.com/jp/switch/acbaa/guide/index.html", "同「気ままに 島DAYS」")}、{a("https://support.nintendo.com/jp/switch/friends/index.html", "任天堂サポート「フレンド」")}（{CHECKED}）</p>
          <h2 className="section-title">一緒に遊べる人数とCERO区分</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">Nintendo Switch 版</th>
                  <th className="p-3 text-left border-b-2 border-blue">Nintendo Switch 2 Edition</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">本体1台で同時に遊べる人数</td>
                  <td className="p-3 text-left text-g700">1〜4人（携帯モードは1人）</td>
                  <td className="p-3 text-left text-g700">1〜4人（携帯モードは1人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1つの島に住めるユーザー</td>
                  <td className="p-3 text-left text-g700">8人</td>
                  <td className="p-3 text-left text-g700">8人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ローカル通信</td>
                  <td className="p-3 text-left text-g700">最大8人</td>
                  <td className="p-3 text-left text-g700">最大8人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">インターネット通信</td>
                  <td className="p-3 text-left text-g700">最大8人</td>
                  <td className="p-3 text-left text-g700">最大12人（Switch 2 Edition 同士の場合。Switch 版と通信するときは最大8人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">価格（税込）</td>
                  <td className="p-3 text-left text-g700">6,578円</td>
                  <td className="p-3 text-left text-g700">7,128円。Switch 版を持っている場合はアップグレードパス550円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">CERO</td>
                  <td className="p-3 text-left text-g700">公式サイトにCEROマークを掲載</td>
                  <td className="p-3 text-left text-g700">A（全年齢対象）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Nintendo Switch 2 Edition は2026年1月15日に発売されました。Nintendo Switch 2 本体が必要で、マウス操作、内蔵マイク、インターネット通信の最大12人、ゲームチャット中に参加者の顔をゲーム内に表示する「カメラプレイ」（USBカメラが別途必要・同時表示は4人まで）が加わっています。Switch 版の公式サイトではCEROマークが画像で表示されており、当サイトは区分の文字をテキストで確認できたSwitch 2 Edition の公式ページ（CERO A 全年齢対象）を出典としています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/switch/acbaa/products/soft.html", "任天堂 Switch 版 商品情報")}、{a("https://www.nintendo.com/jp/games/switch2/acbaa/index.html", "任天堂『あつまれ どうぶつの森 Nintendo Switch 2 Edition』")}、{a("https://www.nintendo.com/jp/games/switch2/acbaa/products/soft.html", "同 商品情報")}、{a("https://www.nintendo.com/jp/switch/acbaa/faq/index.html", "同 よくあるご質問")}（{CHECKED}）</p>
          <h2 className="section-title">Nintendo Switch Online の料金（税込）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">プラン</th>
                  <th className="p-3 text-left border-b-2 border-blue">期間と料金</th>
                  <th className="p-3 text-left border-b-2 border-blue">当サイトの計算（1か月あたり・1人あたり）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人プラン</td>
                  <td className="p-3 text-left text-g700">1か月400円／3か月1,000円／12か月3,000円</td>
                  <td className="p-3 text-left text-g700">12か月なら月250円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ファミリープラン</td>
                  <td className="p-3 text-left text-g700">12か月5,800円（最大8アカウント）</td>
                  <td className="p-3 text-left text-g700">8アカウントで分けると1人あたり年725円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人プラン＋追加パック</td>
                  <td className="p-3 text-left text-g700">12か月5,900円</td>
                  <td className="p-3 text-left text-g700">月約492円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ファミリープラン＋追加パック</td>
                  <td className="p-3 text-left text-g700">12か月9,900円（最大8アカウント）</td>
                  <td className="p-3 text-left text-g700">8アカウントで分けると1人あたり年約1,238円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・個人プランには7日間の無料体験があります。無料体験はニンテンドーアカウントごとに原則1回です。</li>
            <li>・<strong>18歳未満のニンテンドーアカウントは自動継続購入を利用できません</strong>。期限が来たら改めて購入します。18歳以上のアカウントは加入時に自動継続購入が有効になります。</li>
            <li>・ニンテンドーeショップの残高の追加にPayPalを使う方法は、18歳未満のアカウントでは利用できません。</li>
            <li>・ファミリープランの加入には、クレジットカードかPayPalアカウントの登録が必要です。</li>
            <li>・加入は本体1台ごとではなく、ニンテンドーアカウントごとです。Switch と Switch 2 で料金は変わりません。</li>
            <li>・追加パックに加入すると、有料追加コンテンツ『あつまれ どうぶつの森 ハッピーホームパラダイス』を加入期間中だけ遊べます（本編ソフトが別に必要です）。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">兄弟で別々のユーザーを使って島に住む場合、オンラインで遊ぶ人ごとに加入が必要です。2人以上で使うならファミリープランを任天堂も勧めています。右の列の1人あたりの金額は、公式の料金を8アカウントで割った当サイトの目安です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/nintendo-switch-online/plan/index.html", "任天堂 Nintendo Switch Online「料金プラン」")}、{a("https://www.nintendo.com/jp/nintendo-switch-online/faq/index.html", "同 よくあるご質問")}、{a("https://www.nintendo.com/jp/nintendo-switch-online/expansion-pack/index.html", "同「追加パック」")}、{a("https://www.nintendo.com/jp/switch/acbaa/faq/index.html", "『あつまれ どうぶつの森』よくあるご質問")}（{CHECKED}）</p>
          <h2 className="section-title">誰とつながるか：島に呼ぶ・おでかけ・夢番地・ベストフレンド</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">相手</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式の説明</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">島へおでかけ・島に招く</td>
                  <td className="p-3 text-left text-g700">友だち（ローカル通信は近くの人）</td>
                  <td className="p-3 text-left text-g700">チャットで島を案内したり、家具やフルーツを交換したりできる。遠くの友だちと遊ぶには Nintendo Switch Online が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ベストフレンドリスト</td>
                  <td className="p-3 text-left text-g700">Nintendo Switch のフレンド</td>
                  <td className="p-3 text-left text-g700">飛行場で「インターネットの島」→「フレンドを招く」と進めると、ゲーム内のスマホにリストが追加される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">夢番地</td>
                  <td className="p-3 text-left text-g700">知らない人も含む</td>
                  <td className="p-3 text-left text-g700">「ゆめみ」に夢番地を伝えると、知らない人の島を夢の中で見学できる。自分の島を公開することもできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">タヌポータル（Nintendo Switch App）</td>
                  <td className="p-3 text-left text-g700">ベストフレンド</td>
                  <td className="p-3 text-left text-g700">ベストフレンドのオンライン状況の確認やメッセージの送信、スマホのキーボードでのゲーム内チャット入力ができる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Nintendo Switch のフレンドは、自分から申請を送るか、相手からの申請を承認するとつながります。申請を受け取りたくない場合は「フレンド申請を受け取る」をOFFにでき、フレンドやいっしょに遊んだ人をブロックすることもできます。ブロックしても相手には知らされません。</p>
          <p className="text-sm text-g700 mb-3">夢番地は、知らない人の島を見る仕組みです。島を公開する場合は、島の看板や部屋、マイデザインに本名や学校名などの個人情報を書いていないか、公開前に親子で確認してください。なお、島に呼ぶときに使う番号（ドードーコード）の公開範囲の選び方は、今回確認した任天堂公式のページには説明が見当たりませんでした。ゲーム内の画面で確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/switch/acbaa/guide/index.html", "任天堂『あつまれ どうぶつの森』「気ままに 島DAYS」")}、{a("https://support-jp.nintendo.com/app/answers/detail/a_id/36893", "任天堂サポート「ベストフレンドリストがありません」")}、{a("https://www.nintendo.com/jp/switch/acbaa/portal/index.html", "同 タヌポータル")}、{a("https://support.nintendo.com/jp/switch/friends/index.html", "任天堂サポート「フレンド」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが遊ぶときの安全設定（みまもり Switch）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること・注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ほかの人との自由なコミュニケーションの制限</td>
                  <td className="p-3 text-left text-g700">ゲーム内のメッセージ交換やチャット、自由入力のプロフィールなどを制限します。制限レベル「幼児」「小学生」「中学・高校生」ではいずれも「制限する」になります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフトごとの許可</td>
                  <td className="p-3 text-left text-g700">カスタム設定で「制限する」にしたうえで、ソフトごとに制限する・しないを選べます。「対象外のソフト」に入れたソフトは、起動とコミュニケーション機能の制限が外れます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ゲームチャット（Switch 2）</td>
                  <td className="p-3 text-left text-g700">上の制限は適用されません。16歳未満またはみまもり対象の子どもが使うには、保護者のアプリでの許可が必要で、相手も保護者が許可した人に限られます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch App のボイスチャット</td>
                  <td className="p-3 text-left text-g700">みまもり Switch では制限できません。スマートフォン側の使用制限で管理します。12歳以下の子どもアカウントではこのボイスチャットを利用できません</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1日にあそぶ時間</td>
                  <td className="p-3 text-left text-g700">時間になったらソフトを中断する設定ができます。オンラインプレイ中は通信が切れたり、セーブしていない内容が消えたりする場合があります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">みまもり設定は、制限レベルを選ぶとソフトの年齢区分（CERO）と機能の制限がまとめて決まります。『あつまれ どうぶつの森』はCERO Aのため、年齢区分では止まりません。友だちとのオンラインのやりとりだけを許したい場合は、コミュニケーションの制限を「制限する」にしたまま、このソフトを個別に許可するかどうかを家庭で決める形になります。ただし、制限したときにこのソフトのどの機能が使えなくなるかは、任天堂の公式ページで個別の説明を確認できませんでした。設定後に実際の画面で確かめてください。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・みまもり Switch の利用には、18歳以上の保護者のニンテンドーアカウントが必要です。</li>
            <li>・設定は本体のユーザー全員に同じ内容で効きます（ゲームチャットだけはアカウントごと）。兄弟で使う場合は年齢の低い子に合わせます。</li>
            <li>・保護者が遊ぶときは、本体で暗証番号を入れて一時OFFにします。スリープすると元に戻ります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/usage/index.html", "任天堂サポート「ゲーム機の使いかたをみまもる」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/index.html", "同『Nintendo みまもり Switch』")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂『Nintendo みまもり Switch』")}、{a("https://www.nintendo.com/jp/parents/switch/online/communication.html", "任天堂から保護者のみなさまへ「ゲーム内のコミュニケーション機能を制限する」")}、{a("https://www.nintendo.com/jp/hardware/switch2/gamechat/index.html", "任天堂「ゲームチャット」")}、{a("https://support-jp.nintendo.com/app/answers/detail/a_id/36888", "任天堂サポート「ボイスチャットのはじめかた」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもアカウントでできること・できないこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・子どもアカウントは、18歳以上の保護者のニンテンドーアカウントで作るニンテンドーアカウントで、対象年齢は0〜17歳です。子どものメールアドレスは不要で、パスワードは保護者が管理します。</li>
            <li>・保護者による利用制限を設定すると、ニンテンドーeショップでの購入を制限できます。初期状態では何も制限されていないため、別途設定が必要です。</li>
            <li>・子どもアカウントで Nintendo Switch Online に加入していれば、ゲーム連携サービス「タヌポータル」も使えます。</li>
            <li>・12歳以下の子どもアカウントでは、Nintendo Switch App のボイスチャットは使えません。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">任天堂サポートの Nintendo Switch 向けページには、子どもアカウントを「12歳以下のお子様向け」とする記述も残っています。当サイトでは、ニンテンドーアカウント サポートの「子どもアカウント」のページ（0〜17歳）の記載を採用しています。購入の制限は、課金トラブルを防ぐためにも先に設定しておくことをおすすめします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/nintendo_account/family/child/index.html", "任天堂サポート「子どもアカウント」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/index.html", "同「みまもり設定（保護者による使用制限）」")}、{a("https://support-jp.nintendo.com/app/answers/detail/a_id/36883", "同「子どもはタヌポータルを利用できますか？」")}（{CHECKED}）</p>
          <h2 className="section-title">親子で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 島に呼ぶ相手・おでかけする相手は、学校や習い事で知っている友だちに限るかどうか。</li>
            <li>2. フレンド申請を受け取る設定をONにするか、知らない人の申請は承認しないか。</li>
            <li>3. 夢番地で自分の島を公開するか。公開する場合は看板やマイデザインに個人情報を書かない。</li>
            <li>4. チャットやボイスチャットを使うか。Switch 2 のゲームチャットは保護者が相手を許可する。</li>
            <li>5. 1日にあそぶ時間と、オンラインで遊ぶ時間帯。中断設定を使う場合はこまめにセーブする。</li>
            <li>6. Nintendo Switch Online の更新を誰がいつ行うか（18歳未満のアカウントは自動継続購入ができません）。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">嫌なことを言われた、知らない人から誘われたといった場合に、すぐ保護者に話せるよう、困ったときの相談先も先に決めておくと安心です。フレンドの削除とブロックは本体のマイページから行えます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/switch/friends/index.html", "任天堂サポート「フレンド」")}、{a("https://www.nintendo.com/jp/hardware/switch2/gamechat/index.html", "任天堂「ゲームチャット」")}、{a("https://www.nintendo.com/jp/nintendo-switch-online/plan/index.html", "任天堂 Nintendo Switch Online「料金プラン」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.nintendo.com/jp/nintendo-switch-online/plan/index.html", "任天堂 Nintendo Switch Online「料金プラン」")}、{a("https://www.nintendo.com/jp/switch/acbaa/products/soft.html", "『あつまれ どうぶつの森』商品情報")}、{a("https://www.nintendo.com/jp/games/switch2/acbaa/products/soft.html", "同 Nintendo Switch 2 Edition 商品情報")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/usage/index.html", "任天堂サポート「ゲーム機の使いかたをみまもる」")}、{a("https://www.nintendo.com/jp/hardware/switch2/gamechat/index.html", "任天堂「ゲームチャット」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロール</Link>
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミング</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
