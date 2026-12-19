import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スプラトゥーンは何歳から？｜CERO A・オンライン対戦の費用・ボイスチャットの年齢制限を任天堂公式で確認【2026年12月】",
  description:
    "スプラトゥーン3・レイダースはCERO A（全年齢対象）。オンライン対戦に必要な Nintendo Switch Online の料金、13歳未満は使えないボイスチャット、広場の投稿を制限する設定を任天堂公式で確認しました（2026年12月20日）。",
  keywords: "スプラトゥーン 何歳から,スプラトゥーン3 年齢,スプラトゥーン CERO,スプラトゥーン 子供",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "スプラトゥーンは何歳から遊べますか？",
    a: "スプラトゥーン3、スプラトゥーン レイダースともCERO A（全年齢対象）で、年齢による購入の制限はありません。任天堂は推奨年齢を示していないため、ひとりで操作できるか、知らない人とのオンライン対戦をさせるかを目安に家庭で決めることをおすすめします。",
  },
  {
    q: "オンライン対戦にはお金がかかりますか？",
    a: "Nintendo Switch Online への加入が必要です。個人プランは1か月400円、12か月3,000円、ファミリープランは12か月5,800円（いずれも税込）です。18歳未満のアカウントは自動継続購入を使えません。",
  },
  {
    q: "子どもが知らない人とボイスチャットをすることはありますか？",
    a: "スマートフォンアプリのボイスチャットは同じチームのメンバーとだけ話せる機能で、13歳未満のニンテンドーアカウントでは使えません。Switch 2 のゲームチャットは、16歳未満の子どもは保護者が許可した相手とだけ使えます。",
  },
  {
    q: "きょうだいで1台を使って一緒に遊べますか？",
    a: "スプラトゥーン3には、画面を分けたりJoy-Conを分けたりして一緒に遊ぶモードはありません。一緒に遊ぶには人数分の本体とソフトが必要です。",
  },
  {
    q: "広場の投稿を子どもに見せない設定はありますか？",
    a: "みまもり Switch で「ほかの人との自由なコミュニケーション」を制限すると、広場のイラストの閲覧・公開が制限されます。",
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

export default function SplatoonNansaiKaraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スプラトゥーンは何歳から", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スプラトゥーンは何歳から" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">年齢</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スプラトゥーンは何歳から？年齢区分とオンラインの設定</h1>
          <p className="text-g600 text-lg">スプラトゥーン3とスプラトゥーン レイダースの年齢区分、オンライン対戦に必要なもの、知らない人とのやり取りを保護者が制限する方法を、任天堂の公式ページで確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：年齢区分はCERO A。決め手は「オンラインで誰と遊ぶか」</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2作品ともCERO A（全年齢対象）で、年齢による購入制限はない（任天堂は推奨年齢を示していない）</li>
              <li>・オンライン対戦には Nintendo Switch Online（12か月3,000円〜）が必要。18歳未満は自動継続なし</li>
              <li>・スマートフォンアプリのボイスチャットは13歳未満は使えない。広場の投稿はみまもり Switch で制限できる</li>
            </ul>
          </div>

          <h2 className="section-title">年齢区分：スプラトゥーン3もスプラトゥーン レイダースもCERO A（全年齢対象）</h2>
          <p className="text-sm text-g700 mb-3">任天堂の公式サイトでは、現在販売されている2作品とも、CEROの年齢区分は「A（全年齢対象）」と表示されています。CERO Aは「年齢区分の対象となる表現・内容は含まれておらず、全年齢対象であることを表示」する区分です。年齢区分は表現の内容を審査したもので、「何歳なら上手に遊べるか」を示すものではありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">スプラトゥーン3</th>
                  <th className="p-3 text-left border-b-2 border-blue">スプラトゥーン レイダース</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">対応機種</td>
                  <td className="p-3 text-left text-g700">Nintendo Switch（Switch 2 でも遊べる。2025年6月12日から無料の更新データで画面表示などを改善）</td>
                  <td className="p-3 text-left text-g700">Nintendo Switch 2 専用</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">発売日</td>
                  <td className="p-3 text-left text-g700">2022年9月9日</td>
                  <td className="p-3 text-left text-g700">2026年7月23日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">CERO</td>
                  <td className="p-3 text-left text-g700">A（全年齢対象）</td>
                  <td className="p-3 text-left text-g700">A（全年齢対象）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">希望小売価格（税込）</td>
                  <td className="p-3 text-left text-g700">パッケージ版 6,578円／ダウンロード版 6,500円</td>
                  <td className="p-3 text-left text-g700">パッケージ版 7,480円／ダウンロード版 6,480円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1台で遊べる人数</td>
                  <td className="p-3 text-left text-g700">1人（画面を分けて遊ぶモードはない）</td>
                  <td className="p-3 text-left text-g700">1人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">インターネットで遊ぶ人数</td>
                  <td className="p-3 text-left text-g700">最大8人（プライベートマッチ）、最大4人（サーモンラン）</td>
                  <td className="p-3 text-left text-g700">2〜4人（救援依頼では、知らない人が一時的に最大3人参加）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">オンラインに必要なもの</td>
                  <td className="p-3 text-left text-g700">Nintendo Switch Online（有料）</td>
                  <td className="p-3 text-left text-g700">Nintendo Switch Online（有料）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">スプラトゥーン3は2026年11月27日にも更新データ（Ver.12.0.1）が配信されており、現在も更新が続いています。レイダースは任天堂のストアで「シリーズ初のスピンオフタイトル」と紹介されており、体験版も配信されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/switch/av5ja/products/soft.html", "任天堂「スプラトゥーン3 商品情報」")}、{a("https://store-jp.nintendo.com/item/software/D70010000046394", "マイニンテンドーストア「スプラトゥーン3」")}、{a("https://www.nintendo.com/jp/games/switch2/aadla/products/soft.html", "任天堂「スプラトゥーン レイダース 商品情報」")}、{a("https://store-jp.nintendo.com/item/software/D70010000122823", "マイニンテンドーストア「スプラトゥーン レイダース」")}、{a("https://www.nintendo.com/jp/games/feature/splatoon/index.html", "任天堂「スプラトゥーン 特集」")}、{a("https://www.cero.gr.jp/publics/index/17/", "CERO「年齢区分マーク」")}（{CHECKED}）</p>
          <h2 className="section-title">何歳から遊ばせるかを考えるときの3つの目安</h2>
          <p className="text-sm text-g700 mb-3">任天堂は推奨年齢を示していないため、当サイトでは公式の仕様から次の3点を確認することをおすすめしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">目安</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式の仕様</th>
                  <th className="p-3 text-left border-b-2 border-blue">家庭で確認したいこと</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ひとりで遊べるか</td>
                  <td className="p-3 text-left text-g700">ヒーローモードは1人専用で、インターネットに接続しなくても遊べる</td>
                  <td className="p-3 text-left text-g700">まずはオフラインのモードで操作に慣れるか</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">知らない人と遊んでよいか</td>
                  <td className="p-3 text-left text-g700">スプラトゥーン3のナワバリバトルなどのインターネット対戦は、Nintendo Switch Online への加入が必要</td>
                  <td className="p-3 text-left text-g700">誰と遊ぶか（フレンドだけか、知らない人ともか）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">きょうだいで遊ぶか</td>
                  <td className="p-3 text-left text-g700">1台・1本で一緒に遊ぶモードはなく、人数分の本体とソフトが必要</td>
                  <td className="p-3 text-left text-g700">1台を交代で使うか、台数をそろえるか</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/games/feature/splatoonqa/index.html", "任天堂「スプラトゥーン Q&A」")}、{a("https://www.nintendo.com/jp/games/feature/splatoon/index.html", "任天堂「スプラトゥーン 特集」")}、{a("https://www.nintendo.com/jp/switch/av5ja/products/soft.html", "任天堂「スプラトゥーン3 商品情報」")}（{CHECKED}）</p>
          <h2 className="section-title">オンライン対戦の費用：Nintendo Switch Online</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">プラン</th>
                  <th className="p-3 text-left border-b-2 border-blue">期間</th>
                  <th className="p-3 text-left border-b-2 border-blue">価格（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人プラン</td>
                  <td className="p-3 text-left text-g700">1か月（30日間）</td>
                  <td className="p-3 text-left text-g700">400円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人プラン</td>
                  <td className="p-3 text-left text-g700">3か月（90日間）</td>
                  <td className="p-3 text-left text-g700">1,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">個人プラン</td>
                  <td className="p-3 text-left text-g700">12か月（365日間）</td>
                  <td className="p-3 text-left text-g700">3,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ファミリープラン（最大8アカウント）</td>
                  <td className="p-3 text-left text-g700">12か月（365日間）</td>
                  <td className="p-3 text-left text-g700">5,800円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">18歳未満のニンテンドーアカウントでは、Nintendo Switch Online の自動継続購入は使えません。期限が切れるたびに保護者が購入するかどうかを決める形になります。個人プランには7日間の無料体験があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/nintendo-switch-online/plan/index.html", "任天堂「Nintendo Switch Online 加入プラン」")}（{CHECKED}）</p>
          <h2 className="section-title">知らない人とのやり取り：広場の投稿とボイスチャット</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式の説明</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者が使える制限</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">広場のイラスト（手書き投稿）</td>
                  <td className="p-3 text-left text-g700">スプラトゥーン3では手書きの投稿ができる</td>
                  <td className="p-3 text-left text-g700">みまもり Switch の「ほかの人との自由なコミュニケーション」を制限すると、広場のイラストの閲覧・公開が制限される（ソフトごとの設定も可能）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ボイスチャット（スマートフォンアプリ）</td>
                  <td className="p-3 text-left text-g700">対戦が始まると、同じチームのメンバーとだけボイスチャットができる</td>
                  <td className="p-3 text-left text-g700">13歳未満のニンテンドーアカウントでは使えない。みまもり Switch ではスマートフォンアプリの操作は制限できないため、スマートフォン側の設定で管理する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ゲームチャット（Switch 2）</td>
                  <td className="p-3 text-left text-g700">Switch 2 の本体機能</td>
                  <td className="p-3 text-left text-g700">16歳未満またはみまもり対象の子どもは、保護者がみまもり Switch で許可した相手とだけ利用できる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">みまもり Switch の制限レベルのおすすめ設定（幼児・小学生・中学・高校生）は、いずれも「ほかの人との自由なコミュニケーション」が「制限する」になっています。CERO A のソフトはどの制限レベルでも遊べます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/setting_change.html", "任天堂サポート「Nintendo みまもり Switch の設定変更」")}、{a("https://support.nintendo.com/jp/switch2/parentalcontrols/app/usage/index.html", "任天堂サポート「ゲーム機の使いかたをみまもる」")}、{a("https://support.nintendo.com/jp/nso/services/mobile-app/index.html", "任天堂サポート「Nintendo Switch App」")}、{a("https://www.nintendo.com/jp/nintendo-switch-app/index.html", "任天堂「Nintendo Switch App」")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「保護者の方へ Nintendo みまもり Switch」")}（{CHECKED}）</p>
          <h2 className="section-title">追加の支払いがかかるもの</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>エキスパンション・パス</strong>（ハイカラシティ／サイド・オーダー）：3,000円（税込）。ソフト本編を持っている人が遊べる追加コンテンツです。</li>
            <li>・<strong>Nintendo Switch Online</strong>：オンライン対戦に必要です（上の表）。</li>
            <li>・<strong>イカリング3</strong>：スマートフォンアプリから使える機能で、Nintendo Switch Online への加入が必要です。対戦の記録の確認や、ゲーム内のお金（おカネ）でのギアの注文ができます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">ニンテンドーeショップでの購入の制限は、みまもり Switch ではなくニンテンドーアカウントの設定から行います。ゲーム内で現金を使う課金やランダムに中身が決まる有料アイテムの有無について、公式ページに記載は見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nintendo.com/jp/switch/av5ja/products/dlc.html", "任天堂「スプラトゥーン3 追加コンテンツ」")}、{a("https://www.nintendo.com/jp/switch/av5ja/online/index.html", "任天堂「スプラトゥーン3 オンライン」")}、{a("https://www.nintendo.com/jp/for-parents/app/index.html", "任天堂「保護者の方へ」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.nintendo.com/jp/switch/av5ja/products/soft.html", "任天堂「スプラトゥーン3 商品情報」")}、{a("https://www.nintendo.com/jp/nintendo-switch-online/plan/index.html", "任天堂「Nintendo Switch Online 加入プラン」")}、{a("https://support.nintendo.com/jp/nso/services/mobile-app/index.html", "任天堂サポート「Nintendo Switch App」")}、{a("https://support.nintendo.com/jp/switch/parentalcontrols/app/setting_change.html", "任天堂サポート「みまもり Switch の設定変更」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/atsumori-online/" className="btn-primary">あつ森のオンラインと安全設定</Link>
              <Link href="/knowledge/minecraft-nansai-kara/" className="btn-accent">マインクラフトは何歳から</Link>
              <Link href="/knowledge/parental-control/" className="btn-primary">ペアレンタルコントロールの基本</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
