import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "セクストーションとは｜性的な画像で脅す手口・脅されたときの5つの対応・削除と相談の窓口をIPA・警察庁・NCMECの資料で確認【2026年12月】",
  description:
    "セクストーション（性的脅迫）の手口、日本と米国の被害の規模、脅されたときの対応、関係する法律、Take It Downなどの削除・相談窓口を、IPA・警察庁・NCMECの資料で整理しました。",
  keywords: "セクストーション,セクストーション 対処,性的脅迫,セクストーション 子供",
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "セクストーションとは何ですか？",
    a: "「sex（性的な）」と「extortion（脅迫）」を組み合わせた造語で、性的な画像や動画を手に入れ、ばらまくと脅して金銭などを要求する手口です（IPA・新潟県警察）。",
  },
  {
    q: "お金を払えば画像は消してもらえますか？",
    a: "NCMECは、お金を払ったり要求に従ったりしても脅しが止まることはまれだとしています。払う前に警察に相談してください。",
  },
  {
    q: "脅されたらメッセージを消した方がよいですか？",
    a: "消さずに保存してください。警察庁は着信履歴やメッセージを必ず保存するよう呼びかけています。相手をブロックする場合も、自分のアカウントややり取りは削除しないでください。",
  },
  {
    q: "子どもの画像がネットに出てしまったら？",
    a: "警察に相談するとともに、18歳未満のときの画像であればNCMECの「Take It Down」で加盟プラットフォームへの削除を依頼できます。違法・有害情報相談センターでも削除方法の助言を受けられます。",
  },
  {
    q: "自画撮り被害とは違うのですか？",
    a: "自画撮り被害は、だまされたり脅されたりして自分の裸を撮って送らされる被害です。セクストーションは、そうして手に入れた画像を使って金銭などを脅し取る手口を指し、自画撮り被害の後に起きることがあります。",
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

export default function SextortionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "セクストーション", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "セクストーション" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">法律・統計</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">セクストーションとは｜性的な画像を使った脅迫の手口と対応</h1>
          <p className="text-g600 text-lg">セクストーションは、性的な画像や動画を手に入れて「ばらまく」と脅し、金銭などを要求する手口です。手口・被害の規模・脅されたときの対応と相談先を、IPA・警察庁・NCMECの資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：脅されたら要求に応じる前に警察へ相談し、やり取りは消さずに保存します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・IPAは「sex」と「extortion」を合わせた造語で、画像をばらまくと脅して金銭などを要求する手口と説明しています</li>
              <li>・日本では脅されたりだまされたりして自分の裸を送らされた児童が2025年に515人でした</li>
              <li>・米国NCMECには金銭目的の報告が1日平均137件寄せられています（2025年）</li>
              <li>・18歳未満のときの画像はTake It Downで削除を依頼できます</li>
            </ul>
          </div>

          <h2 className="section-title">セクストーションの手口</h2>
          <p className="text-sm text-g700 mb-3">IPA（情報処理推進機構）は、セクストーションを「sex（性的な）」と「extortion（脅迫）」を組み合わせた造語で、被害者のプライベートな動画や写真を入手し、それをばらまくなどと脅して金銭などを要求する手口と説明しています。新潟県警察も「性的脅迫」として注意を呼びかけています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">公的機関が示している手口の例</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">近づく</td>
                  <td className="p-3 text-left text-g700">SNSやマッチングアプリで知り合った相手から、DMで親しくなる。犯人は外国人を名乗る場合も日本人を名乗る場合もある</td>
                  <td className="p-3 text-left text-g700">新潟県警察</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画像を手に入れる</td>
                  <td className="p-3 text-left text-g700">「ビデオ通話で見せ合おう」「私も送ったからあなたも送って」と性的な画像・動画を求める。ビデオ通話を録画されている場合もある</td>
                  <td className="p-3 text-left text-g700">新潟県警察・IPA 2019年</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">連絡先を抜き取る</td>
                  <td className="p-3 text-left text-g700">「動画を見られるアプリ」と偽って不正なアプリを入れさせ、電話帳の情報を盗む</td>
                  <td className="p-3 text-left text-g700">IPA 2017年・2019年</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">脅す</td>
                  <td className="p-3 text-left text-g700">「フォロワーに送る」「拡散されたくなければ電子マネーで払え」と金銭や追加の画像を要求する</td>
                  <td className="p-3 text-left text-g700">新潟県警察・IPA</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">IPAへのセクストーションの相談は、2014年7月から2019年12月23日までに累計86件でした。IPAは2017年の注意喚起で、主に中高生を対象とした被害に注意を呼びかけています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2019/mgdayori20191224.html", "IPA「App Store以外の配信アプリによるセクストーション被害を確認」2019年12月24日")}、{a("https://www.ipa.go.jp/security/anshin/attention/2017/mgdayori20170810.html", "IPA「主に中高生を対象としたセクストーション被害に関する注意喚起」2017年8月10日")}、{a("https://www.pref.niigata.lg.jp/site/kenkei/cyber-sextortion.html", "新潟県警察「セクストーションって何？」2026年2月24日更新")}（{CHECKED}）</p>
          <h2 className="section-title">日本と海外の被害の規模</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">統計</th>
                  <th className="p-3 text-left border-b-2 border-blue">数値</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">日本：だまされたり脅されたりして自分の裸を撮って送らされた児童（自画撮り被害）</td>
                  <td className="p-3 text-left text-g700">2025年に515人（児童ポルノ事犯の被害児童の40.5％）</td>
                  <td className="p-3 text-left text-g700">警察庁 令和7年 少年非行・子供の性被害 本文19頁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">米国：NCMECに寄せられた金銭目的のセクストーションの報告</td>
                  <td className="p-3 text-left text-g700">2025年は1日平均137件（前年より37％増）</td>
                  <td className="p-3 text-left text-g700">NCMEC CyberTipline Data</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">米国：FBIのIC3に寄せられたセクストーションの申告</td>
                  <td className="p-3 text-left text-g700">2025年は75,000件超。うち20歳未満が11,316件</td>
                  <td className="p-3 text-left text-g700">FBI IC3 2025年報告書 11頁</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">日本の警察庁の統計には「セクストーション」という区分はありません。脅して画像を送らせる被害は「自画撮り被害」に含まれており、金銭を要求された件数は公表されていません。NCMECは、最近の金銭目的の事案では10代の男子が最も多く狙われていると説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenhikoujyokyo.pdf", "警察庁「令和7年における少年非行及び子供の性被害の状況」")}、{a("https://www.missingkids.org/gethelpnow/cybertipline/cybertiplinedata", "NCMEC CyberTipline Data")}、{a("https://www.missingkids.org/theissues/sextortion", "NCMEC「Sextortion」")}、{a("https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf", "FBI IC3「2025 Internet Crime Report」")}（{CHECKED}）</p>
          <h2 className="section-title">脅されたときの対応</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>すぐに警察へ相談する</strong>：警察庁は、画像がまだ公表されていなくても、不安にさせる言動があればすぐに警察等に相談するよう呼びかけています。</li>
            <li>2. <strong>やり取りを消さない</strong>：相手からの着信履歴やメッセージは必ず保存します（警察庁）。NCMECも、相手をブロックしても自分のプロフィールやメッセージは削除しないよう案内しています。</li>
            <li>3. <strong>要求に応じる前に相談する</strong>：NCMECは、お金を払ったり要求に従ったりしても脅しが止まることはまれだとして、払う前に助けを求めるよう案内しています。</li>
            <li>4. <strong>アカウントを通報する</strong>：SNSの通報機能で相手のアカウントを報告します（NCMEC）。</li>
            <li>5. <strong>画像が掲載されたら削除を依頼する</strong>：警察庁は、掲載されたらできる限り早く、サイトの運営者などに削除を依頼するよう案内しています。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/safetylife/seianki/shiseigazouboushi/index.html", "警察庁「リベンジポルノ等の被害を防止するために」")}、{a("https://www.missingkids.org/theissues/sextortion", "NCMEC「Sextortion」")}（{CHECKED}）</p>
          <h2 className="section-title">関係する法律と削除・相談の窓口</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">行為</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な法律（e-Gov で確認）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画像をばらまくと脅して金銭を要求する</td>
                  <td className="p-3 text-left text-g700">刑法249条（恐喝）：10年以下の拘禁刑</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">脅して画像を送らせる・義務のないことをさせる</td>
                  <td className="p-3 text-left text-g700">刑法223条（強要）：3年以下の拘禁刑</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">16歳未満に性的な画像・映像を送るよう求める</td>
                  <td className="p-3 text-left text-g700">刑法182条3項（映像送信要求）：1年以下の拘禁刑または50万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">18歳未満の性的な画像を持つ・提供する</td>
                  <td className="p-3 text-left text-g700">児童ポルノ禁止法7条</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画像を公表する</td>
                  <td className="p-3 text-left text-g700">私事性的画像記録の提供等による被害の防止に関する法律3条</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察（#9110・緊急時は110番）</td>
                  <td className="p-3 text-left text-g700">脅迫の相談。性犯罪被害の相談は#8103</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Take It Down（NCMEC・日本語あり）</td>
                  <td className="p-3 text-left text-g700">18歳未満のときに撮影された性的な画像・動画の削除を依頼する無料サービス。画像は送らず、ハッシュ値で加盟プラットフォームに検出を依頼する。匿名で利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">違法・有害情報相談センター（総務省の委託事業）</td>
                  <td className="p-3 text-left text-g700">ネット上の書き込み・画像の削除方法の助言</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">こどもの人権110番（法務省）</td>
                  <td className="p-3 text-left text-g700">0120-007-110（平日8時30分〜17時15分）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 法令検索 刑法")}、{a("https://takeitdown.ncmec.org/ja/", "NCMEC「Take It Down」日本語ページ")}、{a("https://www.ihaho.jp/", "違法・有害情報相談センター")}、{a("https://www.moj.go.jp/JINKEN/jinken112.html", "法務省「こどもの人権110番」")}、{a("https://www.gender.go.jp/policy/no_violence/avjk/consultation.html", "内閣府 男女共同参画局 相談窓口")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2019/mgdayori20191224.html", "IPA 2019年12月24日")}、{a("https://www.npa.go.jp/safetylife/seianki/shiseigazouboushi/index.html", "警察庁")}、{a("https://www.missingkids.org/theissues/sextortion", "NCMEC")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/jigadori-higai/" className="btn-primary">自画撮り被害とは</Link>
              <Link href="/knowledge/revenge-porn/" className="btn-accent">リベンジポルノとは</Link>
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
