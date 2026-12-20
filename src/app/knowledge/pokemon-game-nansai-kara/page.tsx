import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ポケモンのゲームは何歳から？Switchの主な作品はCERO A、ポケモンGOは13歳未満に子ども用アカウント【2026年12月】",
  description:
    "ポケモンのゲームは何歳から遊べるかを公式情報で確認しました。Switchの主な作品はCERO A（全年齢対象）、スマホアプリはストアごとに年齢区分が異なり、ポケモンGOは13歳未満に保護者の同意と子ども用アカウントが必要です。",
  keywords: "ポケモン ゲーム 何歳から,ポケモン 何歳から,ポケモンGO 何歳から,ポケモン 年齢制限,ポケモン CERO",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "ポケモンのゲームは何歳から遊べますか？",
    a: "Switchの主な作品（LEGENDS Z-A、スカーレット・バイオレット、ぽこ あ ポケモン、Pokémon Champions）はいずれもCERO A（全年齢対象）です。公式の対象年齢の表記はありません（2026年12月20日確認）。",
  },
  {
    q: "ポケモンGOは何歳から遊べますか？",
    a: "運営会社は年齢制限はないとしていますが、子どもの場合は保護者の同意が必要です。13歳未満は子ども向けの「Kids @ Scopely Explore」でログインします。ストアの区分はApp Store 9+、Google Play 16歳以上です。",
  },
  {
    q: "ポケモンのゲームはひらがなで遊べますか？",
    a: "今回確認したLEGENDS Z-Aなどの公式ページには、ひらがな表示の設定についての記載がありませんでした。購入前にソフトの公式情報やサポートで確認してください。",
  },
  {
    q: "ポケモンのゲームに課金はありますか？",
    a: "Switchの買い切り作品のほか、Pokémon Champions（基本プレイ無料）やスマホのポケモンGO、ポケポケ、Pokémon Sleepにはアプリ内購入があります。",
  },
  {
    q: "子どもがSwitchでポケモンをオンラインで遊ぶには何が必要ですか？",
    a: "ニンテンドーアカウント（0〜17歳は保護者が作成する子どもアカウント）と、作品によっては有料のNintendo Switch Online への加入が必要です。",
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

export default function PokemonGameNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ポケモンのゲームは何歳から", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ポケモンのゲームは何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ポケモンのゲームは何歳から？作品ごとの年齢区分</h1>
          <p className="text-g600 text-lg">Switchのポケモン作品とスマホのポケモンアプリの年齢区分、ポケモンGOの13歳未満の扱い、課金とアカウントの設定を、ポケモン公式・マイニンテンドーストア・各ストア・運営会社の公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：Switchの主な作品はCERO A。スマホアプリは作品とストアで区分が違う</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・LEGENDS Z-A・スカーレット・バイオレット・ぽこ あ ポケモン・Pokémon Champions（Switch）はいずれもCERO A</li>
              <li>・ポケモンGOはApp Store 9+、Google Play 16歳以上。13歳未満は保護者の同意と子ども用アカウントが必要</li>
              <li>・Pokémon UNITEは2027年3月23日でサービス終了予定</li>
            </ul>
          </div>

          <h2 className="section-title">Switchのポケモンは、現在販売中の主な作品がすべてCERO A（全年齢対象）</h2>
          <p className="text-sm text-g700 mb-3">マイニンテンドーストアの商品ページでは、下の表の作品はいずれもCEROの年齢区分「A（全年齢対象）」と表示されています。CERO Aは「年齢区分の対象となる表現・内容は含まれておらず、全年齢対象であることを表示」する区分で、何歳なら遊べるかを示すものではありません。各作品の公式サイトに、CERO以外の対象年齢の表記は見当たりませんでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">作品</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応機種・発売日</th>
                  <th className="p-3 text-left border-b-2 border-blue">希望小売価格（税込）</th>
                  <th className="p-3 text-left border-b-2 border-blue">遊べる人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon LEGENDS Z-A</td>
                  <td className="p-3 text-left text-g700">Switch／Switch 2 Edition・2025年10月16日</td>
                  <td className="p-3 text-left text-g700">パッケージ版 7,128円（Switch 2 Edition 8,128円）</td>
                  <td className="p-3 text-left text-g700">1人（対戦・交換など：2〜4人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ポケットモンスター スカーレット・バイオレット</td>
                  <td className="p-3 text-left text-g700">Switch（Switch 2 でも遊べる）・2022年11月18日</td>
                  <td className="p-3 text-left text-g700">パッケージ版 各6,578円／ダウンロード版 各6,500円</td>
                  <td className="p-3 text-left text-g700">1人（対戦・交換など：2〜4人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ぽこ あ ポケモン</td>
                  <td className="p-3 text-left text-g700">Switch 2・2026年3月5日</td>
                  <td className="p-3 text-left text-g700">パッケージ版（キーカード）・ダウンロード版とも 8,980円</td>
                  <td className="p-3 text-left text-g700">1人（ローカル通信・インターネット通信では最大4人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon Champions</td>
                  <td className="p-3 text-left text-g700">Switch・2026年4月8日（スマホ版は2026年6月17日）</td>
                  <td className="p-3 text-left text-g700">基本プレイ無料（一部アイテム課金あり）</td>
                  <td className="p-3 text-left text-g700">1人（インターネット通信 2人）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">マイニンテンドーストアでは、LEGENDS Z-Aとスカーレット・バイオレットについて、インターネット接続と有料のNintendo Switch Online への加入が必要なモードや機能があると案内されています。このほか、Switch向けに『ポケットモンスター ファイアレッド・リーフグリーン』（各2,000円・ダウンロード版・ローカル通信による交換や対戦）も配信されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pokemon.co.jp/ex/legends_z-a/ja/lineup/250722_01/", "ポケモン公式「Pokémon LEGENDS Z-A」")}、{a("https://store-jp.nintendo.com/item/software/D70010000094233", "マイニンテンドーストア「Pokémon LEGENDS Z-A」")}、{a("https://www.pokemon.co.jp/ex/sv/ja/", "ポケモン公式「スカーレット・バイオレット」")}、{a("https://store-jp.nintendo.com/item/software/D70010000053970", "マイニンテンドーストア「バイオレット」")}、{a("https://www.pocoapokemon.jp/ja/", "「ぽこ あ ポケモン」公式")}、{a("https://www.pokemonchampions.jp/ja/", "「Pokémon Champions」公式")}、{a("https://www.pokemon.co.jp/ex/switch-frlg/", "ポケモン公式「ファイアレッド・リーフグリーン」")}、{a("https://www.cero.gr.jp/publics/index/17/", "CERO 年齢区分マーク")}（{CHECKED}）</p>
          <h2 className="section-title">スマホのポケモンアプリはストアによって年齢区分が違う</h2>
          <p className="text-sm text-g700 mb-3">スマホ向けのポケモンアプリは、App StoreとGoogle Playで審査の仕組みが違うため、同じアプリでも年齢区分の表示が異なります。2026年12月20日に各ストアのページで確認した結果は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">アプリ</th>
                  <th className="p-3 text-left border-b-2 border-blue">App Store（日本）</th>
                  <th className="p-3 text-left border-b-2 border-blue">Google Play（日本）</th>
                  <th className="p-3 text-left border-b-2 border-blue">課金</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon GO</td>
                  <td className="p-3 text-left text-g700">9+</td>
                  <td className="p-3 text-left text-g700">16歳以上（位置情報の共有、ゲーム内購入〔ランダムな商品を含む〕）</td>
                  <td className="p-3 text-left text-g700">アプリ内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon Sleep</td>
                  <td className="p-3 text-left text-g700">4+</td>
                  <td className="p-3 text-left text-g700">3歳以上（ゲーム内購入）</td>
                  <td className="p-3 text-left text-g700">アプリ内購入あり（プレミアムパス1ヶ月 ¥980 など）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon Trading Card Game Pocket</td>
                  <td className="p-3 text-left text-g700">9+（ルートボックスを含む）</td>
                  <td className="p-3 text-left text-g700">16歳以上（ゲーム内購入〔ランダムな商品を含む〕）</td>
                  <td className="p-3 text-left text-g700">アプリ内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon Champions</td>
                  <td className="p-3 text-left text-g700">4+</td>
                  <td className="p-3 text-left text-g700">7歳以上（暴力〔軽度〕、ユーザー インタラクション、ゲーム内購入）</td>
                  <td className="p-3 text-left text-g700">アプリ内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Pokémon UNITE</td>
                  <td className="p-3 text-left text-g700">4+（メッセージとチャットを含む）</td>
                  <td className="p-3 text-left text-g700">16歳以上（ユーザー インタラクション、ゲーム内購入〔ランダムな商品を含む〕）</td>
                  <td className="p-3 text-left text-g700">2026年10月27日にジェムの販売を停止</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Pokémon UNITEは、Switch版・スマホ版とも2027年3月23日9:00でサービスを終了すると公式に発表されています。これから始めるゲームとしては選ばない方がよいでしょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id1094591345", "App Store「Pokémon GO」")}、{a("https://apps.apple.com/jp/app/id1579464667", "App Store「Pokémon Sleep」")}、{a("https://apps.apple.com/jp/app/id6479970832", "App Store「ポケポケ」")}、{a("https://apps.apple.com/jp/app/id6741503079", "App Store「Pokémon Champions」")}、{a("https://apps.apple.com/jp/app/id1512321575", "App Store「Pokémon UNITE」")}、{a("https://play.google.com/store/apps/details?hl=ja&gl=JP&id=com.nianticlabs.pokemongo", "Google Play「Pokémon GO」")}、{a("https://play.google.com/store/apps/details?hl=ja&gl=JP&id=jp.pokemon.pokemonsleep", "Google Play「Pokémon Sleep」")}、{a("https://play.google.com/store/apps/details?hl=ja&gl=JP&id=jp.pokemon.pokemontcgp", "Google Play「ポケポケ」")}、{a("https://play.google.com/store/apps/details?hl=ja&gl=JP&id=jp.pokemon.pokemonchampions", "Google Play「Pokémon Champions」")}、{a("https://play.google.com/store/apps/details?hl=ja&gl=JP&id=jp.pokemon.pokemonunite", "Google Play「Pokémon UNITE」")}、{a("https://www.pokemonunite.jp/ja/topics/notice/20261027/", "Pokémon UNITE サービス終了のお知らせ")}（{CHECKED}）</p>
          <h2 className="section-title">ポケモンGO：年齢制限はないが、13歳未満は保護者の同意と子ども用アカウント</h2>
          <p className="text-sm text-g700 mb-3">ポケモンGOは現在、Scopely Explore, Inc. が運営しています。運営会社の案内では「Pokémon GO：トレーナーに年齢制限はありません！ただし、トレーナーがお子様の場合は保護者の同意が必要になります」とされ、日本を含む地域では13歳未満が子どもとして扱われます。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・アプリの初回起動時に生年月日を入力し、13歳未満の場合は子ども向けのログイン方法「Kids @ Scopely Explore（旧：Niantic Kids）」だけが表示される</li>
            <li>・保護者は Parent Portal で、端末のGPSと位置情報へのアクセス、フレンドやソーシャル機能（ギフトの送受信など）、スポンサーのコンテンツや広告、AR体験の共有を許可するかどうかを管理できる</li>
            <li>・公式サイトは未成年者に対し「有料アイテムを購入する際は、必ず保護者の方の許可をもらうか、一緒に買うようにしてください」と案内している</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ポケモンGOは外を歩いて遊ぶゲームで、位置情報を使います。子どもが一人で遊ぶ場合は、歩きスマホをしない、行ってよい場所を決めるなど、家庭のルールを先に決めておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://explore.scopely.com/gameresources?hl=ja", "Scopely Explore「ゲームリソース」")}、{a("https://scopelyexplore.helpshift.com/hc/ja/9-kids-scopely-explore/faq/116-what-is-kids-at-scopely-explore/?p=web", "Kids @ Scopely Explore ヘルプ「Kids at Scopely Explore とは」")}、{a("https://pokemongo.com/ja", "Pokémon GO 公式サイト")}（{CHECKED}）</p>
          <h2 className="section-title">Switchで遊ぶときのアカウントと保護者の設定</h2>
          <p className="text-sm text-g700 mb-3">Switchのオンライン機能やポケモンHOMEを使うには、ニンテンドーアカウントが必要です。任天堂サポートによると、一般のアカウントは13歳以上で作成でき、0〜17歳は「子どもアカウント」を作成できます。子どもアカウントの作成には、保護者の18歳以上の一般のニンテンドーアカウントが必要です。ポケモンHOMEの案内では、ニンテンドーアカウントの作成は無料で、HOMEの利用にNintendo Switch Online への加入は必要ないとされています。</p>
          <p className="text-sm text-g700 mb-3">オンラインの対戦や交換を始める前に、『Nintendo みまもり Switch』で遊ぶ時間やほかの人とのやり取りを制限できます。制限レベルの内容は「Switchは何歳から」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/nintendo_account/index.html", "任天堂サポート「ニンテンドーアカウント」")}、{a("https://www.pokemon.co.jp/ex/pokemonhome/ja/howto/", "ポケモン公式「Pokémon HOME」遊び方")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から始めるかの判断材料</h2>
          <p className="text-sm text-g700 mb-3">ポケモンのゲームに公式の「何歳から」の表記はありません。当サイトでは、次の点を家庭で確かめてから始めることをおすすめします。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 文字：今回確認した公式ページに、ひらがなだけで表示する設定の記載はありませんでした。文字を読めるか、一緒に読む人がいるかを確かめる</li>
            <li>2. 課金：Switchの買い切り作品とは別に、Pokémon Champions やスマホアプリにはアプリ内購入がある。ランダムな商品を含むものもある</li>
            <li>3. オンライン：対戦や交換でほかの人とつながる作品は、子どもアカウントと『Nintendo みまもり Switch』で設定してから始める</li>
            <li>4. 位置情報：ポケモンGOは13歳未満なら子ども用アカウントで、位置情報へのアクセスを保護者が管理する</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://store-jp.nintendo.com/item/software/D70010000094233", "マイニンテンドーストア「Pokémon LEGENDS Z-A」")}、{a("https://explore.scopely.com/gameresources?hl=ja", "Scopely Explore「ゲームリソース」")}、{a("https://support.nintendo.com/jp/nintendo_account/index.html", "任天堂サポート「ニンテンドーアカウント」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/switch-nansai-kara/" className="btn-primary">Switchは何歳から</Link>
              <Link href="/knowledge/minecraft-nansai-kara/" className="btn-accent">マインクラフトは何歳から</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-primary">子どもの課金の返金</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
