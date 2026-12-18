import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ディープフェイクとは｜子どもの性的ディープフェイクは令和7年に114件・加害者の約6割は同級生、法律と相談先を警察庁と総務省の資料で確認【2026年12月】",
  description:
    "ディープフェイクとは何かを総務省の白書で確認し、子どもの写真を生成AIで性的に加工した事案（警察庁 令和7年114件）の内訳、関係する法律と鳥取県の条例、家庭での予防と相談先をまとめました。",
  keywords: ["ディープフェイク", "ディープフェイク とは", "性的ディープフェイク 子供", "ディープフェイク 法律"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "ディープフェイクとは簡単に言うと何ですか？",
    a: "AI で合成した、本物そっくりの偽の画像・動画・音声のことです。総務省の情報通信白書は、「ディープラーニング（深層学習）」と「フェイク（偽物）」を組み合わせた造語と説明しています。",
  },
  {
    q: "子どもの写真がディープフェイクに使われたらどうすればよいですか？",
    a: "画面の撮影などで証拠を残し、拡散している SNS に削除を依頼したうえで、警察（#9110）に相談してください。脅されてもお金は払わないでください。こどもの人権110番（0120-007-110）でも相談できます。",
  },
  {
    q: "子どもが同級生の写真を加工してしまったら？",
    a: "名誉毀損などの罪になる可能性があり、総務省は重大な人権侵害だと注意しています。14歳未満は刑法上罰せられませんが、学校での指導などの対象になります。画像を消して広げないことと、学校への相談を急いでください。",
  },
  {
    q: "ディープフェイクは見分けられますか？",
    a: "総務省の教材は、技術の進歩で合成画像を見分けるのは非常に難しいとしています。見た目で判断せず、誰がいつ出した情報かを確認し、確かでないものは広めないことが大切です。",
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

export default function DeepfakePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ディープフェイクとは", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ディープフェイクとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ネットの危険</span>
            <span className="tag-pill bg-orange text-white">AI</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ディープフェイクとは｜子どもの被害の件数・法律・相談先</h1>
          <p className="text-g600 text-lg">ディープフェイクの意味と、子どもが被害者にも加害者にもなる性的ディープフェイクの実態を、警察庁と総務省の資料で確認しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：AIで作った本物そっくりの偽画像・動画です。子どもの性的ディープフェイクは令和7年に114件で、加害者の約6割は同級生・同じ学校の人です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>意味</strong>：「ディープラーニング」と「フェイク」の造語。AIで合成した偽の音声・画像・動画（総務省）。</li>
              <li>・<strong>被害</strong>：令和7年114件。被害児童は中学生66件・高校生32件・小学生6件（警察庁）。</li>
              <li>・<strong>法律</strong>：名誉毀損・わいせつ物頒布などで検挙例あり。鳥取県は条例で作成・提供を禁止。</li>
              <li>・<strong>相談</strong>：証拠を残し、削除依頼と #9110 へ。脅されても払わない。</li>
            </ul>
          </div>

          <h2 className="section-title">ディープフェイクとは</h2>
          <p className="text-sm text-g700 mb-3">総務省の情報通信白書（令和6年版）は、ディープフェイクを「ディープラーニング（深層学習）」と「フェイク（偽物）」を組み合わせた造語とし、AI 技術で合成した音声・画像・動画で、本人が言っていないことや、していないことを本物のように描いたものと説明しています。</p>
          <p className="text-sm text-g700 mb-3">同じ白書は、SNS などで共有された普通の写真を AI で不適切な内容に変えて脅す手口を紹介し、米国連邦捜査局（FBI）が「被害者には未成年の子供も含まれる」と警告していると記載しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141210.html", "総務省 令和6年版 情報通信白書 第Ⅰ部 特集② 第1節")}（{CHECKED}）</p>
          <h2 className="section-title">データ：子どもの性的ディープフェイクは令和7年に114件</h2>
          <p className="text-sm text-g700 mb-3">警察庁は、生成 AI などで児童（18歳未満）の性的な画像を作った事案を集計しています。令和7年の事案数は<strong>114件</strong>で、令和6年の110件から微増でした。被害者は中学生が最も多く、加害者の約6割は同級生や同じ学校の人です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">内訳（令和7年・114件）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">作成手段</td>
                  <td className="p-3 text-left text-g700">生成AI使用 24件／画像加工アプリ 2件／不明 88件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">被害児童</td>
                  <td className="p-3 text-left text-g700">中学生 66件／高校生 32件／小学生 6件／その他 10件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">行為者</td>
                  <td className="p-3 text-left text-g700">同級生・同じ学校 65件／SNS等で知り合った者 10件／面識のある大人 7件／その他 4件／不明 28件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「不明」は、生成 AI などを使ったとみられるものの、特定できなかったものです。警察庁は、名誉毀損やわいせつ物頒布などの罪での検挙や、指導・警告を行っているとしています。事例として、女子生徒の SNS の写真を中学生が生成 AI で裸の画像に加工し、ほかの生徒に販売したもの、加工した画像を「拡散する」と脅して電子マネーを要求したものが挙げられています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況について」（令和8年2月26日）12〜13頁")}。割合は表の件数から当サイトが計算しています（{CHECKED}）</p>
          <h2 className="section-title">子どもが加害者になることもあります</h2>
          <p className="text-sm text-g700 mb-3">上の表のとおり、行為者で最も多いのは同級生・同じ学校の人です。総務省の「インターネットトラブル事例集」は、軽い気持ちで同級生の写真を加工したり、見せびらかしたりすることは「重大な人権侵害であり、罰せられる可能性」があると注意しています。</p>
          <p className="text-sm text-g700 mb-3">文部科学省は令和8年3月12日の事務連絡で、各教育委員会などに警察庁と連携した啓発資料の活用を依頼し、事案が起きたときは速やかに警察と連携することや、被害を受けた子どもの心のケアと、加害した子どもへの指導を求めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference09.html", "総務省「インターネットトラブル事例集」生成AIによる画像被害")}、{a("https://www.mext.go.jp/content/20260409-mxt_kyousei01-000047289_4.pdf", "文部科学省 事務連絡「性的ディープフェイクによる児童生徒の被害・加害防止のための広報啓発資料の活用等について（依頼）」（令和8年3月12日）")}（{CHECKED}）</p>
          <h2 className="section-title">関係する法律と条例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">法令</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法230条（名誉毀損）</td>
                  <td className="p-3 text-left text-g700">公然と事実を示して人の名誉を傷つけると、3年以下の拘禁刑または50万円以下の罰金。告訴が必要（232条）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法175条（わいせつ物頒布等）</td>
                  <td className="p-3 text-left text-g700">2年以下の拘禁刑もしくは250万円以下の罰金・科料、または併科</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑法41条</td>
                  <td className="p-3 text-left text-g700">14歳未満の行為は罰しない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">鳥取県青少年健全育成条例</td>
                  <td className="p-3 text-left text-g700">生成AIなどで青少年の顔の画像を加工した性的な画像を「児童ポルノ等」に含め、作成・提供を禁止（令和7年4月1日施行）。削除命令に従わない場合などは5万円以下の過料（令和7年8月4日施行）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">児童ポルノ禁止法や、いわゆるリベンジポルノ防止法が AI で作った画像にどこまで当てはまるかについて、国の明確な解釈は確認できませんでした（2026年12月18日時点）。鳥取県は条例の改正と合わせて、削除に必要な弁護士費用の助成も行っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索 刑法")}、{a("https://www.pref.tottori.lg.jp/320988.htm", "鳥取県「鳥取県青少年健全育成条例の改正」")}。表は当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">家庭でできる予防と、被害にあったときの手順</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・SNS やネットに、自分や友人の顔写真を安易に載せない。DM でも、信頼できない相手には顔写真を送らない。</li>
            <li>・「本物の画像か」を見た目だけで判断しない。総務省は、合成画像を見分けるのは非常に難しいため、まず公式の情報を確認するよう勧めています。</li>
            <li>・生成 AI の使い方について、家庭でルールを話し合う。</li>
          </ul>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもから相談を受けたら、まず話をよく聞き、否定せずに味方になります。</li>
            <li>2. 画面の撮影などで証拠を残します。</li>
            <li>3. 「消してほしければ送金しろ」と脅されても、お金は払わずに相談します。</li>
            <li>4. 拡散している SNS に削除を依頼し、警察（#9110、緊急時は110番）に相談します。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference09.html", "総務省「インターネットトラブル事例集」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/special/generativeai/data/file01.pdf", "総務省「生成AIはじめの一歩」")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/pdf/reference_deepfake.pdf", "総務省ほか「ディープフェイクに騙されないで！」")}（{CHECKED}）</p>
          <h2 className="section-title">相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">連絡先</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察相談専用電話</td>
                  <td className="p-3 text-left text-g700">#9110</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">性犯罪被害相談電話</td>
                  <td className="p-3 text-left text-g700">#8103</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">こどもの人権110番（法務省）</td>
                  <td className="p-3 text-left text-g700">0120-007-110（平日8:30〜17:15）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">24時間子供SOSダイヤル</td>
                  <td className="p-3 text-left text-g700">0120-0-78310</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">違法・有害情報相談センター（総務省の支援事業）</td>
                  <td className="p-3 text-left text-g700">Web の相談フォーム</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/soumu/soudan/soudanmadoguti.pdf", "警察庁 相談窓口")}、{a("https://www.npa.go.jp/higaisya/seihanzai/seihanzai.html", "警察庁 性犯罪被害相談")}、{a("https://www.moj.go.jp/JINKEN/jinken112.html", "法務省 こどもの人権110番")}、{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/1358681.htm", "文部科学省 24時間子供SOSダイヤル")}、{a("https://www.ihaho.jp/", "違法・有害情報相談センター")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd141210.html", "総務省 令和6年版 情報通信白書")}、{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁 令和7年 少年非行及び子供の性被害の状況")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/reference/reference09.html", "総務省 インターネットトラブル事例集")}、{a("https://www.moj.go.jp/JINKEN/jinken112.html", "法務省 こどもの人権110番")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/fake-news-miwakekata/" className="btn-primary">フェイクニュースの見分け方</Link>
              <Link href="/knowledge/jigadori-higai/" className="btn-accent">自画撮り被害とは</Link>
              <Link href="/knowledge/revenge-porn/" className="btn-primary">リベンジポルノとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
