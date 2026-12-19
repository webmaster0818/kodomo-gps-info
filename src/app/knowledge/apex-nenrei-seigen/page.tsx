import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Apexの年齢制限｜CERO D（17才以上）とEAアカウント13歳以上の条件、保護者の設定を公式で確認【2026年12月】",
  description:
    "エーペックスレジェンズはCERO D（17才以上対象・暴力）。CERO Dは購入の目安で販売制限ではないこと、EAアカウントの日本の最低年齢13歳、スマホ版の終了、PS5・Switchのチャットと課金の制限を公式ページで確認しました（2026年12月20日）。",
  keywords: "Apex 年齢制限,エーペックス 年齢制限,Apex 何歳から,Apex CERO",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "Apexは何歳から遊べますか？",
    a: "エーペックスレジェンズはCERO D（17才以上対象）です。CEROはZ以外の区分を「購入のための目安」としており、販売の制限はありません。EAアカウントは日本では13歳以上が対象で、18歳未満は保護者と一緒に規約に同意する必要があります。",
  },
  {
    q: "小学生がApexを遊ぶのはルール違反ですか？",
    a: "CERO D は販売を制限する区分ではありません。ただしEAアカウントは日本では13歳以上が対象です。13歳未満の扱いはEAの利用規約とヘルプで説明が一致していないため、保護者が公式ページを確認したうえで判断してください。",
  },
  {
    q: "Apexのスマホ版はありますか？",
    a: "スマートフォン版の Apex Legends Mobile は2023年5月1日（米国太平洋時間）に全地域でサービスを終了しました。現在は家庭用ゲーム機とPC向けです。",
  },
  {
    q: "Apexを遊ぶのに PS Plus や Nintendo Switch Online は必要ですか？",
    a: "基本プレイ無料のため、PlayStation Plus への加入は不要です（PlayStation 公式）。Nintendo Switch Online も加入不要のソフトとして任天堂が挙げています。",
  },
  {
    q: "ボイスチャットを使えないようにできますか？",
    a: "ゲーム内の設定（ゲームプレイ→アクセシビリティ）の「ボイスチャット無効化」で止められます。PS5 のファミリー管理でコミュニケーションを制限すると、テキストメッセージとボイスチャットができなくなります。",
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

export default function ApexNenreiSeigenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Apexの年齢制限", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Apexの年齢制限" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Apexの年齢制限と保護者の設定</h1>
          <p className="text-g600 text-lg">エーペックスレジェンズ（Apex Legends）の年齢区分、EAアカウントの年齢条件、対応機種、ゲーム機とゲーム内で保護者が使える制限を、CERO・EA・各ストアの公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：CERO D（17才以上対象）。EAアカウントは13歳以上</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・全ストアでCERO D（17才以上対象・暴力）。ただしZ以外は「購入のための目安」で販売制限ではない</li>
              <li>・EAアカウントの日本の最低年齢は13歳。18歳未満は保護者と一緒に規約に同意する</li>
              <li>・スマホ版は2023年に終了。ゲーム機のペアレンタルコントロールでチャット・課金を制限できる</li>
            </ul>
          </div>

          <h2 className="section-title">Apex Legends の年齢区分：CERO D（17才以上対象）</h2>
          <p className="text-sm text-g700 mb-3">エーペックスレジェンズ（Apex Legends）は、CEROの公式検索、EAの日本語サイト、PlayStation Store、マイニンテンドーストア、Xbox のストアのいずれでも、CERO D（17才以上対象）、内容の表示は「暴力」です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ストア・資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">そのほかの表示</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">CERO 公式の検索（PS5版・Switch版）</td>
                  <td className="p-3 text-left text-g700">D</td>
                  <td className="p-3 text-left text-g700">暴力</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PlayStation Store（PS5版）</td>
                  <td className="p-3 text-left text-g700">CERO D</td>
                  <td className="p-3 text-left text-g700">無料・ゲーム内課金あり・オンラインプレイ専用</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">マイニンテンドーストア（Switch 2版）</td>
                  <td className="p-3 text-left text-g700">CERO D</td>
                  <td className="p-3 text-left text-g700">暴力。Switch 向けの版とは別の商品</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Xbox のストア</td>
                  <td className="p-3 text-left text-g700">17 才以上対象</td>
                  <td className="p-3 text-left text-g700">暴力・無料</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Steam</td>
                  <td className="p-3 text-left text-g700">CEROの表示なし</td>
                  <td className="p-3 text-left text-g700">無料。海外の区分は ESRB T・PEGI 16 など</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">CEROは、Z区分以外（B・C・D）は「購入のための目安」であり、対象年齢に達していなくても購入を制限するものではないと説明しています。18才以上のみ対象のZ区分は、CERO の審査結果に基づいてCESAと流通業界が販売の自主規制を行っています。CEROの保護者向けの資料は、課金機能やオンライン交流の有無は年齢区分だけでは判断できないとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cero.biz/search/search.cgi?name=%A5%A8%A1%BC%A5%DA%A5%C3%A5%AF%A5%B9", "CERO 年齢区分の検索")}、{a("https://www.ea.com/ja/games/apex-legends/apex-legends", "EA「エーペックスレジェンズ」")}、{a("https://store.playstation.com/ja-jp/product/UP0006-PPSA04873_00-APEXLEGENDRSPWN1", "PlayStation Store（PS5版）")}、{a("https://store-jp.nintendo.com/item/software/D70010000100329", "マイニンテンドーストア（Switch 2版）")}、{a("https://www.xbox.com/ja-JP/games/store/apex/BV9ML45J2Q5V", "Xbox「エーペックスレジェンズ」")}、{a("https://store.steampowered.com/app/1172470/", "Steam")}、{a("https://www.cero.gr.jp/publics/index/5/", "CERO「よくある質問」Q1・Q3・Q4")}、{a("https://www.cero.gr.jp/relays/download/1/83/100/325/?file=/files/libs/325/202605151504152017.pdf", "CERO 保護者向けガイド")}（{CHECKED}）</p>
          <h2 className="section-title">EAアカウントの年齢：日本の最低年齢は13歳</h2>
          <p className="text-sm text-g700 mb-3">エーペックスレジェンズを遊ぶにはEAアカウントが必要です。EAの利用規約（2026年12月17日更新）は、EAアカウントを作れるのは13歳（または国・地域の最低年齢）以上としています。最低年齢から18歳（成人年齢）までの人は、保護者と一緒に規約を確認して同意する必要があります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                  <th className="p-3 text-left border-b-2 border-blue">EAの公式ページの説明</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13歳未満</td>
                  <td className="p-3 text-left text-g700">EAヘルプの国別の表で日本の最低年齢は13歳。最低年齢未満の人のために作ったアカウントは「子供アカウント」になる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">13歳〜17歳</td>
                  <td className="p-3 text-left text-g700">保護者と一緒に利用規約を確認・同意する。EAアプリの未成年者用アカウントは利用限度額が初期設定で0円で、保護者のファミリーアカウントに追加した場合のみ変更できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18歳以上</td>
                  <td className="p-3 text-left text-g700">一般のアカウント</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">利用規約は「13歳以上のみ作成できる」、ヘルプは「最低年齢未満の人のために作ったアカウントは子供アカウントになる」と書いており、13歳未満の扱いの説明が公式ページの間で一致していません（2026年12月20日時点）。EAアプリの利用限度額の設定はPC向けのEAアプリの機能です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ea.com/ja/legal/user-agreement", "EA ユーザー契約")}、{a("https://help.ea.com/ja/articles/ea-account/upgrade-to-teen-account/", "EAヘルプ「ティーンアカウントへのアップグレード」（日本：13）")}、{a("https://help.ea.com/ja/articles/ea-account/family-and-teen-accounts-ea-app/", "EAヘルプ「ファミリーアカウントとティーンアカウント」")}（{CHECKED}）</p>
          <h2 className="section-title">対応機種とオンラインの条件</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>基本プレイ無料</strong>：各ストアで無料で配信されています。オンライン対戦専用のゲームです。</li>
            <li>・<strong>PlayStation</strong>：PlayStation Plus への加入は必要ありません（PlayStation 公式）。</li>
            <li>・<strong>Nintendo Switch</strong>：Nintendo Switch Online の加入が不要なソフトとして任天堂が名前を挙げています。</li>
            <li>・<strong>スマートフォン</strong>：スマートフォン版の「Apex Legends Mobile」は、2023年5月1日（米国太平洋時間）に全地域でサービスを終了しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.playstation.com/ja-jp/ps-plus/", "PlayStation Plus")}、{a("https://support.nintendo.com/jp/nso/services/onlineplay/index.html", "任天堂サポート「Nintendo Switch Online の加入が不要なソフト」")}、{a("https://web.archive.org/web/20230201/https://www.ea.com/games/apex-legends/apex-legends-mobile/news/apex-legends-mobile-development-update", "EA「Apex Legends Mobile Update 1/31/2023」（Wayback Machine の保存版）")}（{CHECKED}）</p>
          <h2 className="section-title">ゲーム内課金：Apexコイン</h2>
          <p className="text-sm text-g700 mb-3">ゲーム内通貨のApexコインで、ランダムに出るアイテムを含むゲーム内アイテムを購入できます。PlayStation Store の商品ページでは、Apexコインは購入から180日後に使えなくなると案内されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://store.playstation.com/ja-jp/product/UP0006-PPSA04873_00-APEXLEGENDRSPWN1", "PlayStation Store（PS5版）")}、{a("https://store-jp.nintendo.com/item/software/D70010000100329", "マイニンテンドーストア（Switch 2版）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が使える制限（ゲーム機・ゲーム内）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機器・場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢区分での制限</th>
                  <th className="p-3 text-left border-b-2 border-blue">チャット</th>
                  <th className="p-3 text-left border-b-2 border-blue">課金</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">PS5（ファミリー管理）</td>
                  <td className="p-3 text-left text-g700">子どもの年齢以下のレーティングのゲームだけ開始できる（16歳以上・10代前半・お子様の3つのプリセット）</td>
                  <td className="p-3 text-left text-g700">「コミュニケーションとユーザー作成メディア」を制限すると、テキストメッセージとボイスチャットができない（プリセットのメッセージは送れる）</td>
                  <td className="p-3 text-left text-g700">利用限度額（月額）は初期設定で0円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Nintendo Switch（みまもり Switch）</td>
                  <td className="p-3 text-left text-g700">CEROの年齢制限に合わせて遊べるゲームを設定できる</td>
                  <td className="p-3 text-left text-g700">ゲームごとのコミュニケーション制限。Switch 2 のゲームチャットは16歳未満は保護者の許可が必要</td>
                  <td className="p-3 text-left text-g700">購入制限はニンテンドーアカウントの設定で行う</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Xbox（ファミリー設定）</td>
                  <td className="p-3 text-left text-g700">子どもの年齢に合わせてフィルタリング</td>
                  <td className="p-3 text-left text-g700">ファミリー設定で管理</td>
                  <td className="p-3 text-left text-g700">購入の保護者承認・上限額の設定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">エーペックスレジェンズのゲーム内</td>
                  <td className="p-3 text-left text-g700">―</td>
                  <td className="p-3 text-left text-g700">設定→ゲームプレイ→アクセシビリティの「ボイスチャット無効化」</td>
                  <td className="p-3 text-left text-g700">―</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">任天堂の「小学生」の制限レベルは CERO C 以上を、「中学・高校生」は CERO D 以上を制限するため、どちらの設定でも CERO D のエーペックスレジェンズは起動できません（個別に「対象外のソフト」に設定した場合を除く）。EAのヘルプによると、エーペックスレジェンズは「Nintendo Switch Online」アプリ（スマートフォン）のボイスチャットには対応していません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.playstation.com/ja-jp/support/account/ps5-parental-controls-spending-limits/", "PlayStation「PS5のペアレンタルコントロールと利用限度額」")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「Nintendo みまもり Switch」")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/usage/index.html", "任天堂サポート「ゲーム機の使いかたをみまもる」")}、{a("https://www.xbox.com/ja-JP/family-hub", "Xbox ファミリー ハブ")}、{a("https://help.ea.com/ja/articles/apex-legends/voice-chat/", "EAヘルプ「エーペックスレジェンズのボイスチャット」")}（{CHECKED}）</p>
          <h2 className="section-title">17歳未満の子どもに遊ばせるか迷ったときの確認項目</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・CERO D は購入の制限ではなく目安。表現（暴力）の内容を保護者が確認する</li>
            <li>・EAアカウントは13歳以上。13〜17歳は保護者と一緒に規約に同意する</li>
            <li>・オンライン専用のため、知らない人とのボイスチャットを使わせるかを決める（ゲーム内とゲーム機の両方で設定できる）</li>
            <li>・Apexコインの購入をどう管理するか（ゲーム機の利用限度額・購入の承認）</li>
          </ul>
          <p className="text-sm text-g700 mb-3">オンラインゲームの危険（課金・知らない人とのやり取り・長時間利用）は関連ページで整理しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cero.biz/search/search.cgi?name=%A5%A8%A1%BC%A5%DA%A5%C3%A5%AF%A5%B9", "CERO 年齢区分の検索")}、{a("https://www.cero.gr.jp/publics/index/5/", "CERO「よくある質問」")}、{a("https://www.ea.com/ja/legal/user-agreement", "EA ユーザー契約")}、{a("https://help.ea.com/ja/articles/ea-account/upgrade-to-teen-account/", "EAヘルプ（日本：13）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/fortnite-nenrei-seigen/" className="btn-primary">フォートナイトの年齢制限</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-accent">オンラインゲームの危険性</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールの基本</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
