import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "不適切動画とは？投稿した子どもが問われる責任｜業務妨害・損害賠償の条文、14歳未満の扱い、投稿後の対応を法令と総務省資料で確認【2026年12月】",
  description:
    "不適切動画の投稿は、業務妨害罪や損害賠償の対象になることがあります。刑法・民法・少年法の条文で14歳未満と14歳以上の扱いの違いを整理し、企業の対応の例、子どもが投稿してしまったときの手順、見つけたときの注意をまとめました。",
  keywords: ["不適切動画", "不適切動画 投稿", "バイトテロ 責任", "不適切動画 未成年"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "不適切動画を投稿すると必ず逮捕されますか？",
    a: "必ず逮捕されるわけではありません。どの罪にあたるか、どの手続きになるかは、行為の内容によって警察や裁判所が判断します。14歳以上20歳未満の事件は、家庭裁判所の審判の対象になります。",
  },
  {
    q: "すぐに削除すれば問題になりませんか？",
    a: "削除しても、保存した人が再投稿することがあります。総務省は、一度ネット上に広まってしまったことは完全に消えることはないと説明しています。削除したうえで、相手への連絡と謝罪が必要です。",
  },
  {
    q: "親も損害賠償の責任を負いますか？",
    a: "子どもに責任を理解する能力がなかった場合は、監督する義務のある人が原則として責任を負います（民法714条）。能力があった場合の扱いは事案によって異なるため、弁護士に確認してください。",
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

export default function FutekisetsuDougaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "不適切動画とは", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "不適切動画とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">中高生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">不適切動画とは？子どもが投稿したときの責任と対応</h1>
          <p className="text-g600 text-lg">不適切動画の投稿で問われる責任と、投稿してしまったときの対応を、法令と総務省の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">「悪ふざけ」の動画でも、罪に問われたり損害賠償を請求されたりすることがあります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・店の業務を妨害すると、3年以下の拘禁刑または50万円以下の罰金が定められています（刑法233条・234条）。</li>
              <li>・14歳未満は刑罰の対象外ですが、児童相談所などを経て家庭裁判所の審判を受けることがあります。</li>
              <li>・非公開の投稿も削除し、見つけた人は拡散しないことを総務省が呼びかけています。</li>
            </ul>
          </div>

          <h2 className="section-title">不適切動画とは</h2>
          <p className="text-sm text-g700 mb-3">「不適切動画」は、店の商品や設備を不衛生に扱う、立ち入ってはいけない場所に入るなど、してはいけない行為を撮影して投稿した動画を指す言葉として使われています。法律上の用語ではありません。総務省は「悪ふざけなどの不適切な投稿」という題で、子ども向けの事例集に取り上げています。</p>
          <p className="text-sm text-g700 mb-3">総務省の事例は、生徒が踏切の中で撮った写真を投稿したところ、数時間後に学校名や個人名が特定され、警察署で事情を聞かれるという流れです。アルバイト先で不衛生な動画を投稿する行為から「バイトテロ」という言葉が生まれたことにも触れています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "総務省「インターネットトラブル事例集 18 悪ふざけなどの不適切な投稿」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/pdf/case18.pdf", "総務省「インターネットトラブル事例集 18」2026年版（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">「仲間だけに見せるつもり」でも広まる理由</h2>
          <p className="text-sm text-g700 mb-3">総務省は、不適切な投稿を探し出し、拡散させて楽しむ人がいると説明しています。広まればあっという間に個人が特定され、罪に問われたり、損害賠償を請求されたりすることもあるとしています。</p>
          <p className="text-sm text-g700 mb-3">公開範囲を限定した投稿でも、見た人が画面を保存すれば外に出ます。総務省も「公開でも非公開でもその投稿を削除させましょう」と呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "総務省「インターネットトラブル事例集 18 悪ふざけなどの不適切な投稿」")}（{CHECKED}）</p>
          <h2 className="section-title">問われる可能性がある法的な責任</h2>
          <p className="text-sm text-g700 mb-3">どの罪にあたるかは、行為の内容によって警察や裁判所が判断します。店や施設での行為に関係しやすい条文を、e-Govの現行法令で確認しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">条文</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">定められた刑</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法233条（業務妨害）</td>
                  <td className="p-3 text-left text-g700">偽計を用いて人の業務を妨害する</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑または50万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法234条（威力業務妨害）</td>
                  <td className="p-3 text-left text-g700">威力を用いて人の業務を妨害する</td>
                  <td className="p-3 text-left text-g700">同上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法261条（器物損壊等）</td>
                  <td className="p-3 text-left text-g700">他人の物を損壊する</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑または30万円以下の罰金もしくは科料</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法130条（住居侵入等）</td>
                  <td className="p-3 text-left text-g700">正当な理由なく、人が看守する建造物などに侵入する</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑または10万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">民法709条（不法行為）</td>
                  <td className="p-3 text-left text-g700">故意または過失で他人の権利や利益を侵害する</td>
                  <td className="p-3 text-left text-g700">生じた損害の賠償</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索 刑法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "同 民法")}（{CHECKED}）</p>
          <h2 className="section-title">未成年でも責任はなくなりません</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場合</th>
                  <th className="p-3 text-left border-b-2 border-blue">法律の定め</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">14歳未満</td>
                  <td className="p-3 text-left text-g700">刑罰は科されない（刑法41条）。刑罰法令に触れる行為をした場合、都道府県知事または児童相談所長から送致を受けたときに、家庭裁判所の審判の対象になる（少年法3条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">14歳以上20歳未満</td>
                  <td className="p-3 text-left text-g700">罪を犯した少年は家庭裁判所の審判に付される（少年法3条）。保護観察や少年院送致などの保護処分がある（同24条）。刑事処分が相当と判断されると、検察官に送致される（同20条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">損害賠償</td>
                  <td className="p-3 text-left text-g700">責任を理解する能力がなかった未成年者は賠償責任を負わない（民法712条）。その場合は、監督する義務のある人が原則として責任を負う（同714条）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">中高生の行為では、本人が賠償を求められることがあります。個別の見通しは、弁護士などの専門家に相談してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索 刑法")}、{a("https://laws.e-gov.go.jp/law/323AC0000000168", "同 少年法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "同 民法")}（{CHECKED}）</p>
          <h2 className="section-title">企業の対応の例：公表の翌日に被害届</h2>
          <p className="text-sm text-g700 mb-3">あきんどスシローは2023年、店舗での迷惑行為の動画が拡散した際の対応を公表しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">日付</th>
                  <th className="p-3 text-left border-b-2 border-blue">会社の対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1月30日</td>
                  <td className="p-3 text-left text-g700">対象店舗の開店前に、すべての湯呑の洗浄と、しょうゆボトルの入れ替えを実施</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1月31日</td>
                  <td className="p-3 text-left text-g700">被害届を警察に提出</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2月1日</td>
                  <td className="p-3 text-left text-g700">当事者と保護者から謝罪を受けたが、刑事・民事の両面から厳正に対処すると発表</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その後の予定</td>
                  <td className="p-3 text-left text-g700">対象店舗と近隣店舗で食器類の置き場を店内に設ける。アクリル板は全国の郊外型店舗へ順次設置</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">一つの動画が、店舗の清掃だけでなく、全国の店の設備の変更につながったことが分かります。謝罪をしても手続きが止まるとは限りません。その後の民事手続きの結末は、会社の公式発表を確認できなかったため、このページでは扱いません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www3.akindo-sushiro.co.jp/pdf/news/230201_news/230201_news.pdf", "株式会社あきんどスシロー「SNSで拡散されたスシロー店舗での迷惑行為に関するお知らせ」（2023年2月1日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが投稿してしまったときの対応（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 投稿の画面・URL・日時を保存する（事実を説明するため）</li>
            <li>2. 投稿を削除し、共有した相手にも消すよう頼む</li>
            <li>3. 保護者が事情を聞き、学校（アルバイト先なら店の責任者）に連絡する</li>
            <li>4. 相手の店や施設に、保護者と一緒に謝罪する</li>
            <li>5. 被害届や賠償の話が出たら、弁護士に相談する</li>
          </ol>
          <p className="text-sm text-g700 mb-3">順番は当サイトの整理です。削除は総務省の呼びかけに沿っています。名前や学校名が広まった場合の削除申請は、「デジタルタトゥーとは」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "総務省「インターネットトラブル事例集 18 悪ふざけなどの不適切な投稿」")}（{CHECKED}）</p>
          <h2 className="section-title">動画を見つけたとき・誘われたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・見つけた動画は拡散しない。「注意するため」の再投稿も広める結果になる</li>
            <li>・友達が撮ろうとしていたら、撮影を断って止める</li>
            <li>・なりすましやうその書き込みも、不適切な投稿に含まれると教える</li>
          </ul>
          <p className="text-sm text-g700 mb-3">総務省は「友達どうしでも、ダメなものはダメ」「まずは自分が拡散しないこと」と説明しています。再投稿についての一文は、この説明をもとに当サイトが補ったものです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "総務省「インターネットトラブル事例集 18 悪ふざけなどの不適切な投稿」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索 刑法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "同 民法")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/pdf/case18.pdf", "総務省「インターネットトラブル事例集 18」2026年版（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
              <Link href="/knowledge/netiquette/" className="btn-accent">ネチケットとは</Link>
              <Link href="/knowledge/net-ijime/" className="btn-primary">ネットいじめ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
