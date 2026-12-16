import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SNSの誹謗中傷｜子どもが書き込んだ場合の責任（14歳・保護者の賠償）と被害を受けたときの手順、検挙555件の推移を法律と警察庁の資料で確認【2026年12月】",
  description:
    "SNSの誹謗中傷について、名誉毀損罪と侮辱罪の違い、子どもが書き込んだ場合の刑事・民事の責任、被害を受けたときの記録・削除・相談の手順を整理しています。検挙件数の5年間の推移も掲載しています。",
  keywords: ["SNS 誹謗中傷", "SNS 誹謗中傷 子供", "SNS 誹謗中傷 罪", "SNS 誹謗中傷 相談"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "中学生がSNSに悪口を書いたら罪になりますか？",
    a: "14歳以上であれば、内容によって名誉毀損罪や侮辱罪に問われる可能性があります。14歳未満の行為は刑法41条により罰せられませんが、保護者が民事上の賠償を求められる場合があります。",
  },
  {
    q: "本当のことを書いても名誉毀損になりますか？",
    a: "刑法230条は「その事実の有無にかかわらず」と定めているため、本当のことでも成立し得ます。公共の利害に関する事実で、公益を図る目的があり、真実と証明された場合は罰せられません。",
  },
  {
    q: "リポストしただけでも責任を問われますか？",
    a: "問われる可能性があります。総務省の事例集は、単に再投稿しただけであっても、民事上・刑事上の責任を問われる可能性があると説明しています。",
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

export default function SnsHibouChushouPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SNSの誹謗中傷と子どもの責任", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SNSの誹謗中傷と子どもの責任" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">法律</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SNSの誹謗中傷｜子どもが加害者・被害者になったときの責任と対応</h1>
          <p className="text-g600 text-lg">SNSの誹謗中傷で問われる責任と、被害を受けたときの手順を、法律と警察庁・法務省などの資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">匿名の書き込みでも投稿者は特定でき、再投稿だけでも責任を問われる可能性があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>刑事</strong>：名誉毀損罪や侮辱罪に当たる場合があります。14歳未満の行為は、刑法では罰せられません。</li>
              <li>・<strong>民事</strong>：損害賠償の責任が生じる場合があります。子どもに責任能力がないときは、原則として保護者が賠償の責任を負います。</li>
              <li>・<strong>被害を受けたとき</strong>：言い返さず、画面・URL・日時を記録してから、削除の依頼と相談に進みます。</li>
            </ul>
          </div>

          <h2 className="section-title">誹謗中傷で問われる罪</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">罪名</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">法定刑</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">名誉毀損罪（刑法230条）</td>
                  <td className="p-3 text-left text-g700">具体的な事実を示して、公然と人の名誉を傷つける。内容が本当かどうかにかかわらず成立し得る</td>
                  <td className="p-3 text-left text-g700">3年以下の拘禁刑または50万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">侮辱罪（刑法231条）</td>
                  <td className="p-3 text-left text-g700">具体的な事実を示さなくても、公然と人を侮辱する</td>
                  <td className="p-3 text-left text-g700">1年以下の拘禁刑、30万円以下の罰金、拘留、科料のいずれか</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">どちらも、被害者などの告訴がなければ起訴できない親告罪です（刑法232条）。名誉毀損罪には、公共の利害に関する事実で、公益を図る目的があり、真実と証明された場合は罰しないという例外があります（刑法230条の2）。</p>
          <p className="text-sm text-g700 mb-3">総務省の事例集は、相手を傷つける言葉や言い回しは批判ではなく誹謗中傷だと説明しています。「本当のことだから」「正義感から書いた」という理由で、責任がなくなるとは限りません。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov法令検索 {a("https://laws.e-gov.go.jp/law/140AC0000000045", "刑法")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case20.html", "総務省 インターネットトラブル事例集（2026年版）事例20")}（{CHECKED}）</p>
          <h2 className="section-title">ネット上の名誉毀損・侮辱の検挙件数</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">名誉毀損</th>
                  <th className="p-3 text-left border-b-2 border-blue">侮辱</th>
                  <th className="p-3 text-left border-b-2 border-blue">合計</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和3年</td>
                  <td className="p-3 text-left text-g700">315件</td>
                  <td className="p-3 text-left text-g700">38件</td>
                  <td className="p-3 text-left text-g700">353件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和4年</td>
                  <td className="p-3 text-left text-g700">286件</td>
                  <td className="p-3 text-left text-g700">52件</td>
                  <td className="p-3 text-left text-g700">338件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和5年</td>
                  <td className="p-3 text-left text-g700">361件</td>
                  <td className="p-3 text-left text-g700">75件</td>
                  <td className="p-3 text-left text-g700">436件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和6年</td>
                  <td className="p-3 text-left text-g700">387件</td>
                  <td className="p-3 text-left text-g700">100件</td>
                  <td className="p-3 text-left text-g700">487件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">令和7年</td>
                  <td className="p-3 text-left text-g700">451件</td>
                  <td className="p-3 text-left text-g700">104件</td>
                  <td className="p-3 text-left text-g700">555件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和7年の合計は555件で、令和3年の約1.6倍です。侮辱罪は令和4年7月に法定刑が引き上げられ、検挙件数は38件から104件に増えました。いずれも全年齢の件数で、子どもだけの内訳は示されていません。</p>
          <p className="text-sm text-g700 mb-3">警察庁が法務省の検討会に示した調査では、法定刑の引き上げ後から令和7年6月までに検挙したネット利用の侮辱事件295件のうち、SNSなどのコミュニティサイトが159件（54％）、電子掲示板が89件（30％）でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.police.pref.nara.jp/cmsfiles/contents/0000003/3629/R07_cyber_jousei.pdf", "警察庁「令和7年におけるサイバー空間をめぐる脅威の情勢等について」（奈良県警察掲載）")}148頁、{a("https://www.moj.go.jp/content/001446566.pdf", "法務省 侮辱罪の施行状況に関する刑事検討会 警察庁資料")}。倍率は当サイトの計算です。「SNSなどの」は当サイトの補足です（{CHECKED}）</p>
          <h2 className="section-title">子どもが書き込んだ場合の責任</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">法律の定め</th>
                  <th className="p-3 text-left border-b-2 border-blue">家庭への影響</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">刑事責任</td>
                  <td className="p-3 text-left text-g700">14歳に満たない者の行為は罰しない（刑法41条）</td>
                  <td className="p-3 text-left text-g700">14歳以上は、中学生でも罪に問われる可能性があります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">子ども本人の賠償</td>
                  <td className="p-3 text-left text-g700">自分の行為の責任を判断できる知能を備えていない未成年者は、賠償の責任を負わない（民法712条）</td>
                  <td className="p-3 text-left text-g700">年齢の線引きは条文になく、個別に判断されます</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者の賠償</td>
                  <td className="p-3 text-left text-g700">子どもが責任を負わない場合は、監督する法定の義務を負う者が賠償する。監督を怠らなかったときなどは除く（民法714条）</td>
                  <td className="p-3 text-left text-g700">保護者が直接、賠償を求められる場合があります</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">被害を受けた人は、一定の条件を満たせば、SNSの運営会社や通信会社に投稿者の情報の開示を請求できます。請求を受けた事業者は、原則として投稿者の意見を聴くことになっています。回線の契約者が保護者の場合は、この照会が保護者に届くことも考えられます。書面が届いたときは放置せず、期限を確かめて弁護士などに相談してください。</p>
          <p className="text-sm text-g700 mb-3">政府広報オンラインは、自分で書いていなくても、再投稿などで拡散した場合も同じだと注意を促しています。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov法令検索 {a("https://laws.e-gov.go.jp/law/140AC0000000045", "刑法")}・{a("https://laws.e-gov.go.jp/law/129AC0000000089", "民法")}・{a("https://laws.e-gov.go.jp/law/413AC0000000137", "情報流通プラットフォーム対処法")}5条・6条、{a("https://www.gov-online.go.jp/useful/article/202011/2.html", "政府広報オンライン")}。照会の届き先と書面への対応は当サイトの見解です。個別の事案の判断は弁護士にご確認ください（{CHECKED}）</p>
          <h2 className="section-title">被害を受けたときの手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>言い返さない</strong>：言い争うと悪化する可能性があります。ミュートやブロックで、まず見えなくします。</li>
            <li>2. <strong>記録する</strong>：投稿の画面、URL、投稿日時、投稿者の名前を残します。削除されると投稿者を特定する情報も消える場合があるため、削除の依頼より先に行います。</li>
            <li>3. <strong>削除を依頼する</strong>：SNSの通報や問い合わせの窓口から依頼します。SNS別の申請先は「<Link href="/knowledge/digital-tattoo/" className="text-blue underline">デジタルタトゥーとは</Link>」にまとめています。</li>
            <li>4. <strong>相談する</strong>：同じ学校の相手であれば学校にも伝えます。処罰を望む場合や危害を加えると書かれた場合は、記録を持って警察署に相談します。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/useful/article/202011/2.html", "政府広報オンライン")}、{a("https://www.npa.go.jp/bureau/cyber/countermeasures/defamation.html", "警察庁 インターネット上の誹謗中傷等への対応")}、{a("https://www.saferinternet.or.jp/bullying/", "誹謗中傷ホットライン")}（{CHECKED}）</p>
          <h2 className="section-title">相談先の使い分け</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">違法・有害情報相談センター（総務省の委託事業）</td>
                  <td className="p-3 text-left text-g700">自分で削除を依頼する方法などの助言</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">法務局の人権相談（法務省）</td>
                  <td className="p-3 text-left text-g700">削除依頼の助言のほか、事案に応じて法務局が事業者に削除を依頼。こどもの人権110番は0120-007-110</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">誹謗中傷ホットライン（セーファーインターネット協会）</td>
                  <td className="p-3 text-left text-g700">国内外の事業者に削除などの対応を促す通知。児童の場合は保護者や学校関係者からも受け付け。相談は行っていない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察署・都道府県警察のサイバー犯罪相談窓口</td>
                  <td className="p-3 text-left text-g700">相手の処罰を望む場合の相談。緊急でない相談は警察相談専用電話 #9110</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/bureau/cyber/countermeasures/defamation.html", "警察庁 インターネット上の誹謗中傷等への対応")}、{a("https://www.saferinternet.or.jp/bullying/", "誹謗中傷ホットライン")}、{a("https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/", "厚生労働省 電話相談窓口")}（{CHECKED}）</p>
          <h2 className="section-title">投稿の前に家庭で確認したいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・相手の目の前で、自分の名前を出して言える内容かを考えます。</li>
            <li>・腹が立ったときは、すぐに送らず時間を置いて読み直します。</li>
            <li>・悪口の投稿に「いいね」や再投稿で加わらないことを、あわせて約束します。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">学校でのネットいじめの件数と法律上の扱いは「<Link href="/knowledge/net-ijime/" className="text-blue underline">ネットいじめの現状</Link>」、返信や悪口への不安で疲れている場合は「<Link href="/knowledge/sns-tsukare/" className="text-blue underline">SNS疲れとは</Link>」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/useful/article/202011/2.html", "政府広報オンライン")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case20.html", "総務省 事例集 事例20")}をもとに当サイトが作成（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：e-Gov法令検索 {a("https://laws.e-gov.go.jp/law/140AC0000000045", "刑法")}・{a("https://laws.e-gov.go.jp/law/129AC0000000089", "民法")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case20.html", "総務省 事例集 事例20")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/net-ijime/" className="btn-primary">ネットいじめの現状</Link>
              <Link href="/knowledge/sns-tsukare/" className="btn-accent">SNS疲れとは</Link>
              <Link href="/knowledge/digital-tattoo/" className="btn-primary">デジタルタトゥーとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
