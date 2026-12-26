import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'amue link（アミューリンク）の口コミ・評判は？本体販売終了後の料金・電池持ち・特徴を解説【2026年】',
  description:
    'ソニーネットワークコミュニケーションズのamue link（アミューリンク）をレビューします。本体の販売は終了しています（2026年10月26日 公式確認）。月額748円（税込）で、双方向ボイスメッセージに対応した約23.7gの端末です。既にお使いの方向けに、料金・電池持ち・通話の可否を解説します。',
};

const faqData = [
  { q: 'amue linkの月額料金はいくらですか？', a: '月額748円（税込・クレジットカード払い）です。月額料金のみで、位置確認・ボイスメッセージなどの機能を追加料金なし・回数無制限でご利用いただけます。1カ月単位の契約のため、いつでも解約できます（出典：amue link公式 2026年12月26日確認）。' },
  { q: '本体価格はいくらですか？', a: '本体価格は5,980円（税込・メーカー希望小売価格）です。端末の購入後、アプリから月額748円の支払いを設定すると、サービスをご利用いただけます。端末のみでは見守りサービスを利用できません。' },
  { q: 'バッテリーはどれくらい持ちますか？', a: '通常使用で最大約5日間です（GPS圏内移動・通信/センサー取得間隔2分・1日2時間程度使用の場合）。連続使用では最大約14時間です。ボイスメッセージ対応端末のため、位置確認専用機（1〜2カ月持つタイプ）と比べると電池持ちは短く、こまめな充電が必要です（出典：amue link公式 2026年12月26日確認）。' },
  { q: '通話やメッセージはできますか？', a: '通話はできませんが、端末とアプリの間で双方向のボイスメッセージ（音声）を送り合えます。追加料金なしで利用でき、お迎えの連絡などに活用できます。端末とアプリの間でリアルタイムに会話する音声通話の機能はありません（出典：amue link公式 2026年12月26日確認）。' },
  { q: 'amue linkはセコムのサービスですか？', a: 'いいえ。amue linkを提供しているのはソニーネットワークコミュニケーションズ株式会社です。セコムは別の見守りサービス（ココセコム等）を提供しています。混同されやすいため、ご注意ください。' },
  { q: '何人で見守りできますか？', a: '最大5人（端末は最大5台まで登録）で見守ることができます。両親や祖父母など、複数人で位置情報・ボイスメッセージを共有できます（出典：amue link公式 2026年12月26日確認）。' },
  { q: '防水ですか？学校に持って行けますか？', a: '防水IPX8・防塵IP6Xの防水防塵性能を備えており、雨の日にも使用できます。約23.7gと軽量で目立ちにくい形状のため持ち込みやすい端末ですが、規則は学校ごとに異なるため、事前にご確認ください。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function AmuelinkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "amue link（アミューリンク）の口コミ・評判は？料金・電池持ち・特徴を解説", "datePublished": "2026-06-30", "dateModified": "2026-12-26", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Product", "name": "amue link（アミューリンク）", "brand": {"@type": "Brand", "name": "ソニーネットワークコミュニケーションズ"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'amue link（アミューリンク）' }]} />

      {/* Hero */}
      <section className="bg-orange-light py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">本体販売終了</span>
            <span className="tag-pill bg-blue text-white">約23.7gの軽さ</span>
            <span className="tag-pill bg-green text-white">2026年12月26日 確認</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            amue link（アミューリンク）のレビュー
          </h1>
          <p className="text-g600 text-lg">ソニーネットワークコミュニケーションズ提供 | 本体販売終了 | 月額748円 | 双方向ボイスメッセージ対応</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          {/* 提供元の注意 */}
          <div className="card-hover p-6 mb-8 bg-blue-light/50 border-l-4 border-blue rounded-xl">
            <h2 className="font-extrabold text-g800 mb-2">amue linkは「ソニー」の見守りGPS（セコムとは別）</h2>
            <p className="text-sm text-g700">
              amue link（アミューリンク）を提供しているのは<strong>ソニーネットワークコミュニケーションズ株式会社</strong>です。
              「お話しできるGPS」をコンセプトに、端末とアプリの双方向ボイスメッセージに対応しています。
              約23.7gという世界最小・最軽量クラスの軽さが最大の特徴です。セコムのサービスと混同されることがありますが、別のサービスです。
            </p>
            <p className="text-xs text-g500 mt-2">出典：amue link公式サイト（2026年12月26日確認）</p>
          </div>

          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 mb-6 text-sm text-gray-700">
            <strong>【重要・2026年10月26日 公式確認】</strong>amue linkは<strong>本体の販売を終了</strong>しています（公式サイト上部に「本体販売終了」と表示。月額利用料748円の案内は継続しており、サービス終了の告知はありません）。以下のレビューは参考情報としてご覧いただき、新規購入の際は他機種をご検討ください。
          </div>
          <h2 className="section-title">amue link（アミューリンク）とは</h2>
          <p className="text-g600 mb-6">
            amue linkは、ソニーネットワークコミュニケーションズが提供する子供用GPS端末です。
            約23.7gと非常に軽く、端末とアプリで音声メッセージをやりとりできる「お話しできるGPS」です。
            「歩く・止まる・自転車・車・バス・電車」をAIが判定して活動履歴に表示するなど、多機能な点が特長です。
            一方で、ボイスメッセージに対応しているためバッテリーは最大約5日と短く、こまめな充電が前提となります。
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange mb-3">基本スペック（公式・2026年12月26日確認）</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['提供元', 'ソニーネットワークコミュニケーションズ'],
                    ['月額料金', '748円（税込）'],
                    ['本体価格', '5,980円（税込）'],
                    ['測位方式', 'GPS・みちびき・GLONASS・基地局'],
                    ['バッテリー', '通常使用で最大約5日（連続約14時間）'],
                    ['充電方式', 'USB Type-C'],
                    ['通信回線', 'LTE-M'],
                    ['防水防塵', '防水IPX8／防塵IP6X'],
                    ['サイズ／重量', '約60×26×12.3mm／約23.7g'],
                    ['見守り人数', '最大5人（端末最大5台登録）'],
                    ['スポット通知', '10カ所まで'],
                    ['通信間隔', '1分・2分・6分から選択'],
                    ['ボイスメッセージ', '双方向対応（追加料金なし）'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-g400 mt-2">出典：amue link公式 特徴・仕様ページ（2026年12月26日確認）</p>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange mb-3">料金</h3>
              <div className="space-y-3">
                <div className="bg-orange-light rounded-xl p-4">
                  <p className="font-bold text-orange">月額プラン</p>
                  <p className="text-2xl font-extrabold text-g800">月額 748円<span className="text-sm font-normal text-g500">（税込）</span></p>
                  <p className="text-sm text-g600 mt-1">位置確認・ボイスメッセージなどを無制限で利用できます。いつでも解約できます。</p>
                </div>
                <div className="bg-blue-light rounded-xl p-4">
                  <p className="font-bold text-blue">本体価格</p>
                  <p className="text-2xl font-extrabold text-g800">5,980円<span className="text-sm font-normal text-g500">（税込）</span></p>
                  <p className="text-xs text-g500 mt-1">端末のみでは見守りサービスを利用できません。月額契約が必要です。</p>
                </div>
              </div>
            </div>
          </div>

          {/* 電池の注意 */}
          <div className="card-hover p-5 mb-8 bg-orange-light/50 border-l-4 border-orange rounded-xl">
            <h3 className="font-bold text-g800 mb-2">電池持ちは最大約5日で、位置確認専用機より短い点に注意</h3>
            <p className="text-sm text-g700">
              amue linkはボイスメッセージ対応のため、電池持ちは通常使用で最大約5日（連続使用で最大約14時間）です。
              バッテリーが1〜2カ月持つ位置確認専用機（あんしんウォッチャーやみまもりGPSなど）と比べると短く、週1回以上の充電が前提です。
              「話せること」と「充電の手間の少なさ」のどちらを重視するかで、選び分けることをおすすめします。
            </p>
            <p className="text-xs text-g500 mt-2">出典：amue link公式（2026年12月26日確認）</p>
          </div>

          <div className="card-hover p-5 mb-8">
            <h3 className="font-bold text-g800 text-sm mb-2">2026年12月24日からの海外アクセス制限</h3>
            <p className="text-sm text-g600 leading-relaxed">
              2026年12月24日以降、日本国外からのアプリへのアクセスが制限されています。海外渡航時（海外の通信網・Wi-Fiに接続しているとき）や、海外のサーバーを経由するVPNを利用しているときは、アプリへのログイン、位置情報の確認、ボイスメッセージの送受信ができません。同日付で利用規約に「13. 海外からのアクセスの制限」が追加されています。
            </p>
            <p className="text-xs text-g500 mt-2">出典：<a href="https://amuelink.sonynetwork.co.jp/news/20261211.html" target="_blank" rel="noopener noreferrer" className="underline">amue link公式 お知らせ（2026年12月11日掲載）</a>（2026年12月26日確認）</p>
          </div>

          {/* Features */}
          <h2 className="section-title">主な機能</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '', title: '双方向ボイスメッセージ', desc: '端末とアプリの間で音声メッセージを送り合えます。追加料金はかかりません。' },
              { icon: '', title: 'リアルタイム位置確認', desc: 'GPS・みちびき・GLONASS・基地局のマルチ測位と、スマート位置補正を備えています。' },
              { icon: '', title: '移動手段のAI判別', desc: 'センサー情報をもとにAIが「歩く・止まる・自転車・車・バス・電車」を判定し、活動履歴で確認できます。位置情報・行動履歴はサーバーに1年間分保存されます。' },
              { icon: '', title: '出発・到着通知', desc: '最大10カ所のスポットを設定でき、出入りを自動で通知します。' },
              { icon: '', title: '周辺温度センサー', desc: '周辺温度が35℃以上になると通知します。熱中症対策の目安として活用できます。' },
              { icon: '', title: '約23.7gの軽さ', desc: '世界最小・最軽量クラスです。防水IPX8・防塵IP6Xに対応しています。' },
            ].map((f) => (
              <div key={f.title} className="card-hover p-4">
                <h3 className="font-bold text-g800 text-sm mb-1">{f.title}</h3>
                <p className="text-sm text-g600">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-g400 mb-8">出典：amue link公式 特徴・仕様ページ（2026年12月26日確認）</p>

          {/* Pros & Cons */}
          <h2 className="section-title">メリット・デメリット</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-green-light rounded-xl p-6">
              <h3 className="font-bold text-green-dark mb-3">メリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・双方向ボイスメッセージでお迎えの連絡などができます</li>
                <li>・約23.7gの世界最小・最軽量クラスで、持ち歩く負担が少なくなっています</li>
                <li>・防水IPX8・防塵IP6Xに対応しています</li>
                <li>・移動手段（歩く・自転車・車・バス・電車など）をAIが判定し、活動履歴で確認できます</li>
                <li>・周辺温度センサーで暑さの目安を把握できます</li>
                <li>・1カ月単位の契約で、いつでも解約できます</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・バッテリーが最大約5日と短く、こまめな充電が必要です</li>
                <li>・月額748円で、位置確認専用機と比べるとやや高めです</li>
                <li>・見守り人数は最大5人まで</li>
                <li>・リアルタイム通話はできません（音声はメッセージ式です）</li>
                <li>・エリア通知の誤報を指摘する口コミがあります</li>
              </ul>
            </div>
          </div>

          {/* User Reviews */}
          <h2 className="section-title">口コミ・評判（App Storeの評価と当サイト集計）</h2>
          <p className="text-g600 mb-4 text-sm">
            保護者が使う「amue link」アプリのApp Storeの評価は<strong>1.7（154件の評価）</strong>です（2026年12月26日確認・最新版2.4.7は2026年10月27日公開）。アプリの評価には、端末の位置の精度や通知など、サービス全体への感想が含まれます。
          </p>
          <div className="card-hover p-5 mb-4">
            <h3 className="font-bold text-g800 text-sm mb-2">App Storeの新しいレビュー50件の内訳（2023年5月〜2026年10月投稿・当サイト集計）</h3>
            <ul className="space-y-1 text-sm text-g700">
              <li>・星の内訳：★1 36件・★2 9件・★3 2件・★4 3件・★5 0件</li>
              <li>・位置・精度（「位置」「精度」「GPS」「ずれ」を含む）：24件（★2以下 21件／★4以上 2件）</li>
              <li>・ボイスメッセージ（「ボイス」「メッセージ」「声」を含む）：10件（★2以下 8件／★4以上 2件）</li>
              <li>・通知（「通知」を含む）：8件（★2以下 5件／★4以上 2件）</li>
              <li>・電池（「電池」「バッテリ」「充電」を含む）：6件（★2以下 4件／★4以上 1件）</li>
              <li>・接続・ログイン：4件（すべて★2以下）</li>
            </ul>
            <p className="text-xs text-g500 mt-2">本文と見出しに各語を含むレビューを数えたもので、1件が複数の話題に重複して数えられています。</p>
          </div>
          <p className="text-sm text-g700 mb-2">新しいレビューは低評価が中心で、位置の精度への不満が最も多く見られました。本体の販売は終了しているため、これから選ぶ場合は販売中のほかの機種と比べることをおすすめします。</p>
          <p className="text-xs text-g400 mb-8">
            ※口コミは投稿者個人の感想です。当サイトは件数の集計のみを行い、個別の内容の真偽は確認していません。出典: <a href="https://apps.apple.com/jp/app/amue-link/id1533416797" className="underline" target="_blank" rel="noopener noreferrer">amue link（App Store）</a>（2026年12月4日確認）
          </p>

          {/* 向く人・向かない人 */}
          <h2 className="section-title">向いている方・向かない方</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-2">向いている方</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・お子さまと音声メッセージで連絡を取りたいご家庭</li>
                <li>・できるだけ軽い端末を持たせたい方</li>
                <li>・移動手段の履歴をわかりやすく把握したい方</li>
                <li>・毎日〜数日おきの充電が負担にならない方</li>
              </ul>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-orange mb-2">向かない方</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・充電の手間を最小限にしたい方（電池持ち重視）</li>
                <li>・月額料金をできるだけ抑えたい方</li>
                <li>・リアルタイムで通話したい方</li>
              </ul>
            </div>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          {/* 関連リンク */}
          <h2 className="section-title mt-10">関連ページ</h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-8">
            <Link href="/compare/battery-life/" className="card-hover p-4 block no-underline"><span className="font-bold text-orange">電池持ちで比較</span><p className="text-sm text-g600 mt-1">充電の手間が少ない機種を一覧で比較しています</p></Link>
            <Link href="/compare/cost/" className="card-hover p-4 block no-underline"><span className="font-bold text-orange">料金で比較</span><p className="text-sm text-g600 mt-1">月額・本体・年間コストを機種ごとに比較しています</p></Link>
            <Link href="/review/mitene/" className="card-hover p-4 block no-underline"><span className="font-bold text-orange">みてねみまもりGPSのレビュー</span><p className="text-sm text-g600 mt-1">トーク機能を備えた人気機種と比較できます</p></Link>
            <Link href="/review/dokokana-gps/" className="card-hover p-4 block no-underline"><span className="font-bold text-orange">みまもりGPS（旧どこかなGPS）</span><p className="text-sm text-g600 mt-1">電池が長持ちする位置確認専用機と比較できます</p></Link>
          </div>

          {/* CTA */}
          <div className="mt-6 text-center bg-orange-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">amue linkが気になる方へ</h2>
            <p className="text-g600 mb-6 text-sm">会話ができて軽量な、ソニー製のGPS端末です。充電の手間が気になる場合は、電池が長持ちする機種との比較をおすすめします。</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">他の機種と比較する</Link>
              <Link href="/review/anshin-watcher/" className="btn-accent">次: あんしんウォッチャー</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
