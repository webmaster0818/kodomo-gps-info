import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ブロスタは何歳から？App Store 13+・Google Play 16歳以上の年齢区分と保護者の設定をSupercell公式で確認【2026年12月】",
  description:
    "ブロスタ（ブロールスターズ）の年齢区分はApp Store 13+、Google Play 16歳以上。Supercellの規約では未成年は保護者の同意が必要です。若年齢プレイヤーの制限、クラブチャット、課金とランダム報酬を公式ページで確認しました。",
  keywords: "ブロスタ 何歳から,ブロスタ 年齢制限,ブロールスターズ 年齢,ブロスタ 課金 制限,ブロスタ チャット",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "ブロスタは何歳から遊べますか？",
    a: "Supercellは一律の年齢制限を設けていません。ストアの年齢区分はApp Storeが13+、Google Playが16歳以上です（2026年12月20日確認）。利用規約上、未成年は保護者の同意が必要です。",
  },
  {
    q: "小学生がブロスタで知らない人とチャットすることはありますか？",
    a: "325トロフィーに到達するとクラブに自動で加入し、クラブチャットで文字のやり取りができます。若年齢プレイヤーは「年齢制限なし」のクラブだけに参加でき、フィルターも厳しくなります。",
  },
  {
    q: "ブロスタにガチャのような要素はありますか？",
    a: "ランダムに報酬が手に入るスタードロップなどがあり、確率が公式ヘルプで公開されています。ストアの表示でも、有料のゲーム内購入にランダムな商品が含まれるとされています。",
  },
  {
    q: "課金を止めるにはどうすればよいですか？",
    a: "iPhoneはスクリーンタイムで「App内課金」を「許可しない」にします。AndroidはGoogle Playの購入時の認証を「毎回」にするか、ファミリーリンクで購入を承認制にします。",
  },
  {
    q: "子どもが勝手に課金したら返金されますか？",
    a: "Supercellは原則として返金対象外としています。iPhoneでの購入はAppleへの問い合わせになり、Androidでの購入はゲーム内のサポートなどから問い合わせます。",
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

export default function BrawlstarsNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ブロスタは何歳から", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ブロスタは何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ブロスタは何歳から？年齢区分と保護者の設定</h1>
          <p className="text-g600 text-lg">ブロスタ（ブロールスターズ）の年齢区分、Supercellの利用規約と若年齢プレイヤーの制限、クラブチャットや課金の仕組みを、各ストアとSupercellの公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：公式の一律の年齢制限はない。ストアの区分はApp Store 13+、Google Play 16歳以上</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・App Storeのアプリページは13+、Google Playは16歳以上（ユーザー間交流・ランダムな商品を含むゲーム内購入）</li>
              <li>・Supercellの規約では、成人年齢に達していない場合は保護者が規約に同意する必要がある</li>
              <li>・325トロフィーでクラブに自動加入しチャットが使える。課金は端末側の設定で止める</li>
            </ul>
          </div>

          <h2 className="section-title">ストアごとの年齢区分：App Storeは13+、Google Playは16歳以上</h2>
          <p className="text-sm text-g700 mb-3">ブロスタ（ブロールスターズ）はSupercellが提供する無料のスマホゲームです（アプリ内購入あり）。年齢区分はストアごとに審査の仕組みが違うため、同じアプリでも表示が異なります。当サイトで2026年12月20日に各ストアのページを確認した結果は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">表示されている年齢区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">あわせて表示されている内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store（日本）のアプリページ</td>
                  <td className="p-3 text-left text-g700">13+</td>
                  <td className="p-3 text-left text-g700">頻繁：銃またはその他の武器／まれ：アニメまたはファンタジーバイオレンス／メッセージとチャットを含む／アプリ内購入あり</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store の検索API（iTunes Search API）</td>
                  <td className="p-3 text-left text-g700">9+</td>
                  <td className="p-3 text-left text-g700">まれ／軽度なアニメまたはファンタジーバイオレンス</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play（日本）</td>
                  <td className="p-3 text-left text-g700">16 歳以上</td>
                  <td className="p-3 text-left text-g700">ユーザー インタラクション、ゲーム内購入（ランダムな商品を含む）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Supercell の保護者向けガイド</td>
                  <td className="p-3 text-left text-g700">一律の年齢制限はなし</td>
                  <td className="p-3 text-left text-g700">一部の機能は保護者の承認が必要な場合がある</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">App Store はアプリページの表示（13+）と検索APIの値（9+）が食い違っていました。当サイトでは、利用者が実際に見るアプリページの13+を基準として扱います。Supercell の保護者向けガイドは、ストアの年齢区分について「ゲーム内容の適性のみを示すもの」と説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id1229016807", "App Store「ブロスタ」")}、{a("https://itunes.apple.com/lookup?id=1229016807&country=jp", "iTunes Search API")}、{a("https://play.google.com/store/apps/details?id=com.supercell.brawlstars&hl=ja&gl=JP", "Google Play「ブロスタ」")}、{a("https://supercell.com/en/parents/jp/", "Supercell 保護者向けガイド")}（{CHECKED}）</p>
          <h2 className="section-title">利用規約：未成年は保護者の同意が必要</h2>
          <p className="text-sm text-g700 mb-3">Supercell の利用規約（日本語版）は、アカウント登録などでサービスを利用すると「居住する国又は地域において、ご自身が成人年齢に達していることを明言したことになります」とし、「成人年齢に達していない場合は、ご自身の法律上の保護者が本利用規約を検討し、その内容に同意する必要があります」と定めています。日本の成年年齢は18歳のため、18歳未満の子どもが遊ぶときは保護者が規約を読んで同意する形になります。</p>
          <p className="text-sm text-g700 mb-3">規約には、未成年者が保護者のクレジットカードなどを使った場合も保護者が責任を負うこと、仮想アイテムの購入は法律で義務付けられる場合を除き払い戻されないことも書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://supercell.com/en/terms-of-service/jp/", "Supercell 利用規約（日本語版）")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "民法（e-Gov法令検索）")}第4条（{CHECKED}）</p>
          <h2 className="section-title">若年齢プレイヤー向けの制限</h2>
          <p className="text-sm text-g700 mb-3">Supercell のヘルプには、若年齢プレイヤーのアカウントで使えない機能がまとめられています。何歳までを若年齢プレイヤーとするかは、このページには書かれていません。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・カスタムショップと広告を利用できない</li>
            <li>・閲覧・参加・招待を受けられるクラブは「年齢制限なし」に設定されたクラブだけで、チャットのフィルターがより厳しくなる</li>
            <li>・ブロスタでは、コンペのイベントスロットにマップを応募できない</li>
            <li>・Supercell ID のアカウント保護機能は使えない</li>
          </ul>
          <p className="text-sm text-g700 mb-3">保護者は自分のメールアドレスで子ども用のSupercell IDを作ることができ、「Supercell IDファミリー」では最大20人の若年齢プレイヤーのアカウントをまとめて管理できます。保護者向けガイドには、若年齢プレイヤーにパーソナライズされた広告やオファーを出さないことも書かれています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.supercell.com/brawl-stars/ja/articles/younger-players.html", "Supercell ヘルプ「若年齢プレイヤー」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/supercell-id-family.html", "Supercell ヘルプ「Supercell IDファミリー」")}、{a("https://supercell.com/en/parents/jp/", "Supercell 保護者向けガイド")}（{CHECKED}）</p>
          <h2 className="section-title">知らない人とつながる機能</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ヘルプの説明</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者が確認したい点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">クラブ</td>
                  <td className="p-3 text-left text-g700">325トロフィーに到達すると、おすすめのクラブに自動で加入する。参加方法は「参加自由」「承認制」「非公開」</td>
                  <td className="p-3 text-left text-g700">クラブチャットで知らない人と文字のやり取りができる。若年齢プレイヤーは「年齢制限なし」のクラブだけ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チームのチャット</td>
                  <td className="p-3 text-left text-g700">バトル中はキャラクターの横のクイックチャットボタンで定型文を送る</td>
                  <td className="p-3 text-left text-g700">「クイック参加」で知らない人がチームに入ることがある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">フレンド</td>
                  <td className="p-3 text-left text-g700">プレイヤーID・Supercell IDの検索、招待、QRコードで追加。上限は300人</td>
                  <td className="p-3 text-left text-g700">知らない人からの招待を承認しない約束をしておく</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">報告</td>
                  <td className="p-3 text-left text-g700">メッセージをタップして「報告」。調査に最長72時間ほどかかることがある</td>
                  <td className="p-3 text-left text-g700">嫌なメッセージを受けたら保護者に見せる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ブロスタの公式ヘルプには、ほかのプレイヤーを自分でブロックやミュートする方法の説明は見当たりませんでした（ミュートはルール違反をしたアカウントにSupercellがかける措置として説明されています）。困ったときはクラブを抜ける・報告するのが公式の案内です。また、ゲーム内で実名を使おうとするとフィルターでブロックされる仕組みがあります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.supercell.com/brawl-stars/ja/articles/clubs-and-club-roles-3.html", "Supercell ヘルプ「クラブとクラブの役職」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/creating-or-joining-a-club-3.html", "同「クラブの作成と参加」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/friendly-games-4.html", "同「フレンド戦」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/friends-4.html", "同「フレンド」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/fair-play-reporting-an-offensive-player.html", "同「不適切なプレイヤーの報告」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/the-word-filter.html", "同「ワードフィルター」")}（{CHECKED}）</p>
          <h2 className="section-title">課金とランダム報酬</h2>
          <p className="text-sm text-g700 mb-3">ブロスタは無料で始められますが、App Storeでは「エメラルド30個 ¥320」「Season Pass ¥1,100」「ブロスタパス＋ ¥2,000」などのアプリ内購入が表示されています。App Storeの説明文には「ランダムなアイテムを含む」有料アイテムがあると書かれ、Google Playでも「ゲーム内購入（ランダムな商品を含む）」と表示されています。</p>
          <p className="text-sm text-g700 mb-3">ゲーム内のランダム報酬「スタードロップ」の確率は、公式ヘルプでレア50％・スーパーレア28％・ハイパーレア15％・ウルトラレア5％・レジェンドレア2％と公開されています（80トロフィーで解放され、毎日最初の6勝で報酬を獲得）。</p>
          <p className="text-sm text-g700 mb-3">課金の制限は端末側で行います。Supercellのヘルプも、アプリ内購入の制限や無効化は端末の設定から行うよう案内しています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・iPhone：スクリーンタイムの「コンテンツとプライバシーの制限」で「App内課金」を「許可しない」にする（Apple サポート 102470）</li>
            <li>・Android：Google Play の「購入時には認証を必要とする」を「毎回」にする。ファミリーリンクでは承認が必要な購入の種類（すべて／有料コンテンツのみ／アプリ内購入のみ）を選べる</li>
          </ul>
          <p className="text-sm text-g700 mb-3">返金について、Supercellの保護者向けガイドは「原則として返金対象外」としたうえで、iPhoneでの購入はSupercellが直接返金できずAppleへの問い合わせになると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id1229016807", "App Store「ブロスタ」")}、{a("https://play.google.com/store/apps/details?id=com.supercell.brawlstars&hl=ja&gl=JP", "Google Play「ブロスタ」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/starr-drops-5.html", "Supercell ヘルプ「スタードロップ」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/drop-chances.html", "同「ドロップ率」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/preventing-and-managing-in-app-purchases.html", "同「アプリ内購入の防止と管理」")}、{a("https://support.supercell.com/brawl-stars/ja/articles/refunds.html", "同「返金」")}、{a("https://support.apple.com/ja-jp/102470", "Apple サポート 102470")}、{a("https://support.google.com/googleplay/answer/1626831?hl=ja", "Google Play ヘルプ 1626831")}、{a("https://support.google.com/families/answer/7039872?hl=ja", "ファミリーリンク ヘルプ 7039872")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から遊ばせるかの判断材料</h2>
          <p className="text-sm text-g700 mb-3">ブロスタには公式の「何歳から」の線引きはありません。当サイトでは、次の3点を家庭で決めてから始めることをおすすめします。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 年齢区分：App Storeは13+、Google Playは16歳以上。小学生が遊ぶ場合は、区分より下の年齢で遊ばせることになると理解したうえで判断する</li>
            <li>2. アカウント：保護者のメールアドレスで子ども用のSupercell IDを作り、フレンドリストを保護者が見られるようにする</li>
            <li>3. 課金：端末側でアプリ内課金を止めるか、承認制にする。ランダム報酬があることを子どもと話しておく</li>
          </ol>
          <p className="text-sm text-g700 mb-3">オンラインゲーム全般の注意点は「オンラインゲームの危険性」、課金してしまったときの対応は「子どもの課金の返金」のページでも説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://supercell.com/en/parents/jp/", "Supercell 保護者向けガイド")}、{a("https://supercell.com/en/terms-of-service/jp/", "Supercell 利用規約（日本語版）")}、{a("https://support.supercell.com/brawl-stars/ja/articles/younger-players.html", "Supercell ヘルプ「若年齢プレイヤー」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金の返金</Link>
              <Link href="/knowledge/fortnite-nenrei-seigen/" className="btn-primary">フォートナイトの年齢制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
