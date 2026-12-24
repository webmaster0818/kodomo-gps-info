import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ゼロクリック詐欺とは？押していないのに「登録完了」と出る仕組みと対処｜ワンクリック詐欺・ゼロクリック攻撃との違い【2026年12月】",
  description:
    "ゼロクリック詐欺は、サイトを開いただけで「登録完了」や請求の画面が出る手口です。画面を閉じ、連絡や支払いはしません。自動で画面が変わる仕組み、ワンクリック詐欺やスパイウェアのゼロクリック攻撃との違い、子どものスマホに出たときの手順を整理しました。",
  keywords: ["ゼロクリック詐欺", "ゼロクリック詐欺 とは", "ゼロクリック攻撃 違い", "押してないのに登録完了"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "ゼロクリック詐欺で、スマホがウイルスに感染しますか？",
    a: "請求画面が出ただけで感染したとはいえません。ただし、国民生活センターには、サイトを開いたところ自動でアプリをインストールされたという相談もあります。見覚えのないアプリがないかを確認し、あれば削除してください。",
  },
  {
    q: "契約は成立していますか？",
    a: "契約する意思がないのに一方的に「登録完了」と表示されても、支払う必要はありません。警視庁は、事前に料金の説明がない請求や、押すことが契約になるという説明がない場合は、契約の無効を主張できると案内しています。相手に無効を伝えるための連絡も、自分からはしないでください。",
  },
  {
    q: "子どもがアダルトサイトを見ていたようです。叱るべきですか？",
    a: "叱られると思うと、子どもは請求を隠して1人で対応しようとします。まず請求への対応を一緒に済ませ、その後でフィルタリングの設定や使い方を話し合うことをお勧めします。",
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

export default function ZeroClickSagiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゼロクリック詐欺", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ゼロクリック詐欺" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">詐欺対策</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ゼロクリック詐欺とは：何も押していないのに「登録完了」と出たとき</h1>
          <p className="text-g600 text-lg">ゼロクリック詐欺の仕組みと、似た名前の手口との違い、対処の手順を、IPAや国民生活センターの資料などで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">サイトを開いただけで請求画面が出る手口です。閉じて、連絡も支払いもしません</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・画面が自動で切り替わるように作られた手口です。表示されただけで契約したことにはなりません。</li>
              <li>・IPアドレスや機種名が表示されても、名前や住所は特定されていません。</li>
              <li>・スマホに侵入する「ゼロクリック攻撃」とは別のものです。</li>
            </ul>
          </div>

          <h2 className="section-title">ゼロクリック詐欺の仕組み</h2>
          <p className="text-sm text-g700 mb-3">ゼロクリック詐欺は、サイトの中のボタンや動画を押さなくても、「登録完了」や請求の画面が出る手口です。セキュリティ会社のシマンテックが、2016年1月にこの名前で紹介しました。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. アダルト動画などをうたうサイトを開きます。</li>
            <li>2. ページが自動で切り替わるように作られていて、何も押さなくても「登録完了」の画面に変わります。</li>
            <li>3. 料金を求める表示と、解除のためだという電話番号が出ます。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">当時の事例で使われていたのは、ページを自動で更新する、ウェブサイトの一般的な仕組みでした。スマホが乗っ取られたために画面が変わったわけではありません。シマンテックは、登録完了の表示はでたらめなので無視するよう呼びかけていました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://scan.netsecurity.ne.jp/article/2016/01/28/38020.html", "ScanNetSecurity「ゼロクリック詐欺」（シマンテックの発表・2016年1月28日）")}（{CHECKED}）</p>
          <h2 className="section-title">名前が似ている手口との違い</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">名前</th>
                  <th className="p-3 text-left border-b-2 border-blue">起きること</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どものスマホでの対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ゼロクリック詐欺</td>
                  <td className="p-3 text-left text-g700">サイトを開いただけで、登録完了や請求の画面が出る</td>
                  <td className="p-3 text-left text-g700">タブを閉じる。連絡しない、支払わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ワンクリック詐欺</td>
                  <td className="p-3 text-left text-g700">画像や年齢確認のボタンを押すと、登録完了や請求の画面が出る</td>
                  <td className="p-3 text-left text-g700">同じ。タブを閉じる。連絡しない、支払わない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ゼロクリック攻撃</td>
                  <td className="p-3 text-left text-g700">操作をしなくても、端末のソフトの弱点からスパイウェアに侵入される</td>
                  <td className="p-3 text-left text-g700">OSを最新の状態に更新する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「ゼロクリック」という言葉を調べると、スパイウェアの話が出てくることがあります。これは請求画面の詐欺とは別のものです。Appleは、こうした高度なスパイウェアの標的になるのは立場や活動内容によって狙われるごく一部の人で、大多数の利用者が標的になることはないと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://scan.netsecurity.ne.jp/article/2016/01/28/38020.html", "ScanNetSecurity「ゼロクリック詐欺」（シマンテックの発表・2016年1月28日）")}、{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}、{a("https://support.apple.com/ja-jp/105120", "Apple「ロックダウンモードについて」")}、{a("https://support.apple.com/ja-jp/102174", "Apple「脅威の通知と金銭目当てのスパイウェアへの対策」")}。表は各資料をもとに当サイトが整理しました（{CHECKED}）</p>
          <h2 className="section-title">請求画面が出ても、個人は特定されていない</h2>
          <p className="text-sm text-g700 mb-3">画面にIPアドレスやスマホの機種、契約する通信会社の名前が出ることがあります。IPAは、これらは通信に必要な情報として伝わっているだけで、個人を特定することはできないと説明しています。</p>
          <p className="text-sm text-g700 mb-3">相手の目的は、不安になった人に連絡をさせることです。「退会はこちら」「誤作動の人はこちら」に電話やメールをすると、電話番号などを自分から教えることになります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}（{CHECKED}）</p>
          <h2 className="section-title">子どものスマホに出たときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「押していないなら大丈夫」「押していても払わなくてよい」と、先に子どもを安心させます。</li>
            <li>2. 画面の番号やメールアドレスには連絡しません。</li>
            <li>3. ブラウザのタブを閉じます。開き直したときに「復元」を勧められても選びません。</li>
            <li>4. また同じ画面が出るときは、閲覧の履歴からそのサイトを開いていないかを確かめます。</li>
            <li>5. 不安が残るときや、すでに連絡や支払いをしたときは、消費者ホットライン188に相談します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">警視庁も、子どもがスマホを触っていて急に請求画面になったという相談に対し、「無視しましょう」と案内しています。機種ごとの画面の閉じ方と、電話や支払いをした後の対応は「ワンクリック詐欺の対処法」で詳しく説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}、{a("https://www.keishicho.metro.tokyo.lg.jp/sodan/nettrouble/jirei/one_click_scam.html", "警視庁「インターネット閲覧中に突然料金請求画面が表示された」")}。1・4は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">相談は減っているが、なくなってはいない</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">アダルト情報サイトの相談件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2023年度</td>
                  <td className="p-3 text-left text-g700">6,450件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2024年度</td>
                  <td className="p-3 text-left text-g700">4,583件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2025年度</td>
                  <td className="p-3 text-left text-g700">3,447件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">全国の消費生活センターなどに寄せられた、全年齢の件数です。ゼロクリック詐欺だけを数えた件数は、当サイトが確認した公的資料では見当たりませんでした。</p>
          <p className="text-sm text-g700 mb-3">最近の事例には、「スマートフォンを操作中に突然『アダルトサイトに登録完了。取り消しの場合は電話を』と表示された」という相談もあります。この人は電話をかけ、指示されるまま電子マネーで支払ってしまいました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/soudan_topics/data/adultsite.html", "国民生活センター アダルト情報サイト")}。件数は2026年5月31日時点の登録分（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.kokusen.go.jp/soudan_topics/data/adultsite.html", "国民生活センター アダルト情報サイト")}、{a("https://www.keishicho.metro.tokyo.lg.jp/sodan/nettrouble/jirei/one_click_scam.html", "警視庁「インターネット閲覧中に突然料金請求画面が表示された」")}、{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}。3つ目の回答は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/one-click-sagi/" className="btn-primary">ワンクリック詐欺の対処法</Link>
              <Link href="/knowledge/smartphone-virus-kakunin/" className="btn-accent">スマホのウイルスの確認方法</Link>
              <Link href="/knowledge/phishing-miwakekata/" className="btn-primary">フィッシング詐欺の見分け方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
