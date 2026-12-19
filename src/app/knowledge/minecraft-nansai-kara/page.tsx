import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "マインクラフトは何歳から？｜CERO A・アプリ7〜9歳以上の年齢区分と、16歳未満の子どもアカウントの設定を公式で確認【2026年12月】",
  description:
    "マインクラフトの年齢区分を Switch・PS・スマートフォン・Windows の公式表示で比較し、日本で16歳未満に必要な Microsoft の子どもアカウント、マルチプレイ・チャット・購入の保護者設定、みまもり Switch、Minecraft Education の違いをまとめました。",
  keywords: ["マインクラフト 何歳から", "マイクラ 何歳から", "マインクラフト 年齢制限", "マインクラフト 子ども 設定"],
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "マインクラフトは何歳から遊べますか？",
    a: "公式に「何歳から」という下限は示されていません。日本の家庭用ゲーム機版は CERO A（全年齢対象）で、スマートフォン版と Windows 版は7歳以上〜9歳以上と表示されています。オンラインで遊ぶ場合、日本では16歳未満は保護者が管理する Microsoft の子どもアカウントが必要です。",
  },
  {
    q: "小学生がひとりでマルチプレイをしても大丈夫ですか？",
    a: "子どもアカウントでは、マルチプレイは初期状態でオフになっています。許可する場合は、遊ぶ相手をフレンドに限るか、チャットを誰に許すかを保護者が設定できます。最初はシングルプレイから始め、親子でルールを決めてから許可する方法が考えられます。",
  },
  {
    q: "マインクラフトで勝手に課金されないようにするには？",
    a: "Microsoft ファミリー セーフティか Xbox Family Settings アプリで「購入のリクエスト／承認が必要」をオンにすると、子どもの購入リクエストが保護者に届きます。Switch 版はニンテンドーアカウントの「保護者による利用制限」でeショップの購入制限をかけます。任天堂は初期状態では制限がかかっていないと説明しています。",
  },
  {
    q: "学校で使っているマインクラフトと家で買うマインクラフトは同じですか？",
    a: "別の製品です。学校で使われる Minecraft Education は教育機関向けの年間ライセンスで、利用には Microsoft 365 のアカウントが必要です。家庭用の Minecraft は各ストアで購入し、年齢区分や保護者の設定も家庭用の仕組みで管理します。",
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

export default function MinecraftNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "マインクラフトは何歳から", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "マインクラフトは何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢制限</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">マインクラフトは何歳から？年齢区分と子どもアカウントの設定</h1>
          <p className="text-g600 text-lg">マインクラフトを何歳から遊べるかと、子どもに遊ばせるときの設定を、各ストアの年齢区分とマインクラフト・Microsoft・任天堂の公式の説明で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：年齢の下限は示されていません。区分は CERO A（全年齢）〜アプリの9歳以上で、オンラインは保護者の設定が前提です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>年齢区分</strong>：Switch・PS 版は CERO A（全年齢対象）。Windows 版は IARC 7才以上、App Store は9+、Google Play は7歳以上。</li>
              <li>・<strong>オンライン</strong>：日本では16歳未満は保護者が管理する Microsoft の子どもアカウント。マルチプレイは初期状態でオフ。</li>
              <li>・<strong>保護者の設定</strong>：マルチプレイ・チャット相手・購入の承認・利用時間を Microsoft ファミリー セーフティなどで設定できます。</li>
              <li>・<strong>Switch</strong>：みまもり Switch で時間・CERO 区分を、ニンテンドーアカウントでeショップの購入を制限します。</li>
            </ul>
          </div>

          <h2 className="section-title">年齢区分の一覧：日本の家庭用ゲーム機版は CERO A（全年齢対象）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">遊ぶ機器・販売元</th>
                  <th className="p-3 text-left border-b-2 border-blue">表示されている年齢区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">区分の主な理由・補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch 版（マイニンテンドーストア）</td>
                  <td className="p-3 text-left text-g700">CERO A</td>
                  <td className="p-3 text-left text-g700">Switch 2 版も CERO A</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation 4／5 版（PlayStation 公式）</td>
                  <td className="p-3 text-left text-g700">CERO A</td>
                  <td className="p-3 text-left text-g700">オンラインプレイには PS Plus が必要と表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Windows 版（Microsoft Store）</td>
                  <td className="p-3 text-left text-g700">IARC 7才以上対象</td>
                  <td className="p-3 text-left text-g700">軽い暴力、恐怖</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone・iPad 版（App Store 日本）</td>
                  <td className="p-3 text-left text-g700">9+</td>
                  <td className="p-3 text-left text-g700">まれ／軽度なアニメまたはファンタジーバイオレンス、まれ／軽度なコンテスト</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android 版（Google Play 日本）</td>
                  <td className="p-3 text-left text-g700">7歳以上</td>
                  <td className="p-3 text-left text-g700">暴力（軽度）、恐怖を引き起こすコンテンツ。ユーザー インタラクション、ゲーム内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">欧州・米国（マインクラフト公式の保護者向けガイド）</td>
                  <td className="p-3 text-left text-g700">PEGI 7／ESRB E10+</td>
                  <td className="p-3 text-left text-g700">公式ガイドは「推奨」として紹介</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">CERO の区分のうち A は「年齢区分の対象となる表現・内容は含まれておらず、全年齢対象であることを表示しています」と定義されています。日本の家庭用ゲーム機向けの版はこの区分です。一方、スマートフォン版と Windows 版はアプリストアや IARC の基準で、<strong>7歳以上〜9歳以上</strong>と表示されています。基準を作った団体が違うため、同じゲームでも数字がそろっていません。</p>
          <p className="text-sm text-g700 mb-3">マインクラフトの公式の保護者向けガイドは、PEGI 7・ESRB E10+ を推奨の区分として紹介したうえで、「あらゆる年齢層のプレイヤーがプレイしています」としています。また、戦闘があるため軽度の暴力的要素はあるものの、出血の描写はなく、倒れてもリスポーン（復活）すると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://store-jp.nintendo.com/item/software/D70010000000965", "マイニンテンドーストア Minecraft（Switch）")}、{a("https://store-jp.nintendo.com/item/software/D70010000119402", "同 Minecraft（Switch 2）")}、{a("https://www.playstation.com/ja-jp/games/minecraft/", "PlayStation 公式 Minecraft")}、{a("https://apps.microsoft.com/detail/9nblggh2jhxj?hl=ja-JP&gl=JP", "Microsoft Store Minecraft for Windows")}、{a("https://apps.apple.com/jp/app/id479516143", "App Store Minecraft")}、{a("https://play.google.com/store/apps/details?id=com.mojang.minecraftpe&hl=ja&gl=JP", "Google Play Minecraft")}、{a("https://www.cero.gr.jp/publics/index/17/", "CERO「レーティング制度」")}、{a("https://www.minecraft.net/ja-jp/article/parents--guide-minecraft", "Minecraft 公式「保護者向けガイド」")}。年齢区分は各ストアの表示を当サイトが一覧にしたものです（{CHECKED}）</p>
          <h2 className="section-title">オンラインで遊ぶ年齢：日本では16歳未満は保護者が管理する子どもアカウント</h2>
          <p className="text-sm text-g700 mb-3">マインクラフトはどの機器で遊ぶ場合も、オンラインの機能に Microsoft アカウントを使います。Microsoft は、法定年齢に達していない子どもは保護者がアカウントを管理する必要があるとしており、日本の法定年齢は<strong>16歳</strong>と記載しています。つまり、日本に住む16歳未満の子どもは、保護者の Microsoft アカウントと同じファミリーグループに入った「子どもアカウント」で遊ぶことになります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもアカウントでの扱い（公式の説明）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">マルチプレイ</td>
                  <td className="p-3 text-left text-g700">初期状態はオフ。保護者が「マルチプレイに参加」を許可すると、マルチプレイ・Realms・ほかのサーバーに参加できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation・Switch など他社機器の人と遊ぶ</td>
                  <td className="p-3 text-left text-g700">「クロスネットワークプレイに参加」で保護者が許可・不許可を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チャット</td>
                  <td className="p-3 text-left text-g700">「音声・テキスト・招待でのやりとり」で、全員・フレンド・ブロックのいずれかを保護者が選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">不適切な言葉フィルター</td>
                  <td className="p-3 text-left text-g700">子どもアカウントでは初期設定でオンになっており、オフにできない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">設定の変更</td>
                  <td className="p-3 text-left text-g700">保護者のアカウントだけが変更できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">子どもアカウントでマルチプレイに入ろうとして「Microsoft アカウントの設定によりオンラインマルチプレイができません」と表示された場合は、保護者がプライバシー設定を見直す必要があると、マインクラフトのヘルプに書かれています。設定を変えた後は、マインクラフトからいったんサインアウトして再起動すると反映されます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.microsoft.com/ja-jp/account-billing/list-of-countries-or-regions-that-have-statutory-age-limits-for-children-a7393f56-5107-44b1-be44-655589bdeb92", "Microsoft サポート「子供の法定年齢制限がある国または地域の一覧」")}、{a("https://www.minecraft.net/ja-jp/article/parents--guide-minecraft", "Minecraft 公式「保護者向けガイド」")}、{a("https://help.minecraft.net/hc/ja/articles/24302916594701", "Minecraft ヘルプ「子どもアカウントのマルチプレイゲームアクセスを管理する」")}、{a("https://help.minecraft.net/hc/ja/articles/360058605852", "同「子どものオンライン安全のためのソーシャル機能の理解」")}、{a("https://help.minecraft.net/hc/ja/articles/360042221252", "同「子供アカウントでマルチプレイゲームのエラーを解決する方法」")}。マインクラフト公式の記事には「米国と EU では16歳未満」の例が書かれていますが、日本の年齢は Microsoft サポートの一覧で確認しました（{CHECKED}）</p>
          <h2 className="section-title">保護者が設定できること：Microsoft ファミリー セーフティと Xbox Family Settings アプリ</h2>
          <p className="text-sm text-g700 mb-3">マインクラフトの保護者向け設定は、Xbox 本体を持っていなくても、Microsoft ファミリー セーフティのウェブサイトか、スマートフォン用の Xbox Family Settings アプリで行えます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ファミリーグループ</td>
                  <td className="p-3 text-left text-g700">保護者のアカウントで作成し、子どもアカウントを追加する（新規作成も既存アカウントの追加も可）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">マルチプレイ・Realms</td>
                  <td className="p-3 text-left text-g700">許可・不許可を選ぶ。アプリには、ほかのゲームでマルチプレイを許可していなくてもマインクラフトだけ例外として許可する機能がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">購入（マーケットプレイス）</td>
                  <td className="p-3 text-left text-g700">「購入のリクエスト／承認が必要」をオンにすると、子どもの購入リクエストが保護者に通知される。子どもアカウントに使える金額を入金しておく方法もある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用時間</td>
                  <td className="p-3 text-left text-g700">Xbox 本体と Windows で、曜日ごとの利用時間のスケジュールや、ゲーム・アプリごとの時間制限を設定できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">活動記録</td>
                  <td className="p-3 text-left text-g700">子どもごとに毎日・毎週の活動記録レポートを確認できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">利用時間の制限とレポートは、Xbox 本体と Windows が対象と説明されています。Switch・PlayStation・スマートフォンで遊ぶ場合の利用時間は、それぞれの機器の保護者向け機能で管理してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.minecraft.net/hc/ja/articles/4408968616077", "Minecraft ヘルプ「保護者による制限のために Microsoft ファミリーグループを設定する」")}、{a("https://help.minecraft.net/hc/ja/articles/24302243825677", "同「マーケットプレイスで子どもアカウントの支出を管理する」")}、{a("https://help.minecraft.net/hc/ja/articles/24302916594701", "同「マルチプレイゲームアクセスを管理する」")}、{a("https://www.xbox.com/ja-JP/apps/family-settings-app", "Xbox Family Settings アプリ")}、{a("https://www.xbox.com/ja-JP/family-hub", "Xbox ファミリー ハブ")}（{CHECKED}）</p>
          <h2 className="section-title">Nintendo Switch で遊ぶ場合：みまもり Switch とeショップの購入制限</h2>
          <p className="text-sm text-g700 mb-3">Switch 版では、Microsoft の設定とは別に、任天堂の保護者向け機能も使えます。任天堂の説明では、次のように役割が分かれています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">任天堂の機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo みまもり Switch（無料アプリ）</td>
                  <td className="p-3 text-left text-g700">1日に遊ぶ時間の設定と、時間になったらソフトを中断する設定。CERO の年齢区分に合わせた遊べるソフトの制限。ゲーム内のメッセージなど自由なコミュニケーションの制限（ソフトごとに設定可）。保護者2名まで</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ニンテンドーアカウントの「保護者による利用制限」</td>
                  <td className="p-3 text-left text-g700">ニンテンドーeショップでの購入制限と閲覧制限。購入制限は、ダウンロードソフト・追加コンテンツ・ゲーム内アイテムなどの購入が対象</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・任天堂は、みまもり Switch で本体に制限をかけただけではeショップの購入・閲覧は制限されず、<strong>初期状態ではどの機能も制限されていない</strong>と説明しています。</li>
            <li>・みまもり Switch の利用には、18歳以上の保護者のニンテンドーアカウントが必要です。</li>
            <li>・Switch 版でほかの機器の人とクロスプレイをするには Microsoft アカウントでのサインインが必要です。また、マイニンテンドーストアには、インターネット通信と Nintendo Switch Online（有料）の加入が必要なモードや機能があると書かれています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「Nintendo みまもり Switch」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/nintendo_account.html", "任天堂サポート「ニンテンドーeショップの購入制限」")}、{a("https://help.minecraft.net/hc/ja/articles/4408894129933", "Minecraft ヘルプ「Nintendo Switch で Microsoft アカウントを使って Minecraft にサインイン」")}、{a("https://store-jp.nintendo.com/item/software/D70010000000965", "マイニンテンドーストア Minecraft")}（{CHECKED}）</p>
          <h2 className="section-title">Minecraft Education：学校や団体向けの別の製品</h2>
          <p className="text-sm text-g700 mb-3">Minecraft Education は、学校などの教育機関向けに作られた学習用のマインクラフトです。公式サイトでは、600以上のレッスン、最大30人の生徒が別のサーバーなしで一緒に取り組めるマルチプレイ、Windows・Mac・Chromebook・iPad・Android・iOS での利用が紹介されています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・ライセンスは年間契約で、教育機関向けは1ユーザー年 US$5.04、キャンプ・クラブなどの営利団体向けは1ユーザー年 US$36 と表示されています（米ドル表示）。</li>
            <li>・利用には Microsoft 365 のアカウントが必要です。保護者向けには、体験版のレッスンやマーケットプレイスの Education Collection が案内されています。</li>
            <li>・学校で使っている Minecraft Education と、家庭で買う Minecraft は別の製品です。家庭でも遊ぶ場合は、上の年齢区分と保護者の設定を確認してください。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://education.minecraft.net/ja-jp/discover/what-is-minecraft", "Minecraft Education「Minecraft Education とは」")}、{a("https://education.minecraft.net/ja-jp/licensing", "同「ライセンス」")}（{CHECKED}）</p>
          <h2 className="section-title">価格の目安（公式ストアの表示）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">版</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ストアの表示価格（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone・iPad 版</td>
                  <td className="p-3 text-left text-g700">App Store 1,300円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android 版</td>
                  <td className="p-3 text-left text-g700">Google Play 1,300円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch 版</td>
                  <td className="p-3 text-left text-g700">マイニンテンドーストア 通常価格4,730円（確認日はセール中で3,960円）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Windows 版（Java & Bedrock Edition for PC）</td>
                  <td className="p-3 text-left text-g700">Microsoft Store 通常価格4,730円（確認日はセール中）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">どの版も、ゲーム内のマーケットプレイスでマインコインを使ってスキンやワールドなどを購入できます。本体の価格とは別にお金がかかる場面があるため、購入の承認や制限を先に設定しておくと安心です。価格はセールで変わるため、購入前に各ストアで確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id479516143", "App Store Minecraft")}、{a("https://play.google.com/store/apps/details?id=com.mojang.minecraftpe&hl=ja&gl=JP", "Google Play Minecraft")}、{a("https://store-jp.nintendo.com/item/software/D70010000000965", "マイニンテンドーストア Minecraft")}、{a("https://apps.microsoft.com/detail/9nblggh2jhxj?hl=ja-JP&gl=JP", "Microsoft Store Minecraft for Windows")}、{a("https://www.minecraft.net/ja-jp/article/parents--guide-minecraft", "Minecraft 公式「保護者向けガイド」")}（{CHECKED}）</p>
          <h2 className="section-title">遊ばせる前に親子で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>どの機器で遊ぶか</strong>を決め、その機器の保護者向け機能（Switch ならみまもり Switch、Windows・Xbox なら Microsoft ファミリー セーフティ）を設定します。</li>
            <li>2. <strong>保護者の Microsoft アカウントとファミリーグループ</strong>を作り、子どもアカウントを追加します。</li>
            <li>3. <strong>最初はひとりで遊ぶ（シングルプレイ）</strong>から始め、マルチプレイを許可するときは、遊ぶ相手をフレンドに限るかどうか、チャットを誰に許すかを決めます。</li>
            <li>4. <strong>購入の承認</strong>をオンにし、マインコインの購入は保護者の承認を通すルールにします。</li>
            <li>5. <strong>1日の遊ぶ時間</strong>と、時間になったらどうするか（セーブして終わる、など）を話し合います。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">国民生活センターには、子どもが親のスマートフォンやタブレット、クレジットカードでオンラインゲームに課金していた、という相談が寄せられています。マインクラフトに限った統計ではありませんが、支払い方法の管理は年齢を問わず必要です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/soudan_topics/data/game.html", "国民生活センター「オンラインゲーム」（2026年7月31日更新）")}、{a("https://www.minecraft.net/ja-jp/article/parental-controls", "Minecraft 公式「ペアレンタル コントロール」")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「Nintendo みまもり Switch」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://store-jp.nintendo.com/item/software/D70010000000965", "マイニンテンドーストア Minecraft")}、{a("https://support.microsoft.com/ja-jp/account-billing/list-of-countries-or-regions-that-have-statutory-age-limits-for-children-a7393f56-5107-44b1-be44-655589bdeb92", "Microsoft サポート 法定年齢の一覧")}、{a("https://help.minecraft.net/hc/ja/articles/24302916594701", "Minecraft ヘルプ マルチプレイ管理")}、{a("https://help.minecraft.net/hc/ja/articles/24302243825677", "同 支出管理")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/nintendo_account.html", "任天堂サポート eショップの購入制限")}、{a("https://education.minecraft.net/ja-jp/licensing", "Minecraft Education ライセンス")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金の返金</Link>
              <Link href="/knowledge/game-izonsho-check/" className="btn-primary">ゲーム依存症のチェック</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
