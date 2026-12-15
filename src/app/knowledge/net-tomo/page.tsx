import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ネッ友とは｜高校生の21.7％がネットで知り合った人とやりとり・実際に会った割合・会いたいと言われたときの対応を公的調査で確認【2026年12月】",
  description:
    "ネッ友の意味と、子どもがネットで知り合った人とやりとりした割合、実際に会った割合を、こども家庭庁や大阪府などの調査で整理しています。「会いたい」と言われたときの対応、家庭で決めておきたい約束、警察などの相談先も掲載しています。",
  keywords: ["ネッ友", "ネッ友 とは", "ネッ友 会う", "ネッ友 中学生", "ネッ友 危険"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "ネッ友とは何ですか？",
    a: "「ネット友達」を短くした言葉で、SNSやオンラインゲームなどを通じて知り合った友だちを指します。",
  },
  {
    q: "ネッ友と実際に会っている子どもはどのくらいいますか？",
    a: "こども家庭庁の令和7年度調査では、ネットで知り合った同性と会ったことがある高校生は7.0％、異性は2.8％でした。中学生は2.1％と0.6％です。調査の方法によって割合は変わります。",
  },
  {
    q: "親が一緒なら、ネッ友と会ってもよいですか？",
    a: "総務省や警察庁の資料は、ネットで知り合った人に会わないよう呼びかけており、保護者の同伴を条件に会ってよいとする案内は、当サイトが確認した範囲では見当たりませんでした。判断に迷う場合は、警察相談専用電話 #9110 などに相談できます。",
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

export default function NetTomoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ネッ友とは", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ネッ友とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">ゲーム</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ネッ友とは？子どもの何割にいるか、会いたいと言われたときの対応</h1>
          <p className="text-g600 text-lg">ネットで知り合った友だち「ネッ友」について、子どもの何割がやりとりをし、実際に会っているのかと、家庭での対応を公的な調査と資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">ネットで知り合った人とやりとりした高校生は21.7％です。国の資料は、優しい相手でも会わず、大人に相談するよう案内しています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>割合</strong>：10〜17歳の14.7％がネットで知り合った人とやりとりをし、会ったことがある高校生は同性7.0％、異性2.8％です。</li>
              <li>・<strong>対応</strong>：「会いたい」と言われたら、会う前に必ず家族に相談する約束にします。</li>
              <li>・<strong>話し方</strong>：頭ごなしに否定せず、どこで知り合い、何を話しているかを普段から聞いておきます（当サイトの提案）。</li>
            </ul>
          </div>

          <h2 className="section-title">ネッ友の意味</h2>
          <p className="text-sm text-g700 mb-3">ネッ友は「ネット友達」を短くした言葉で、SNSやオンラインゲーム、動画配信などを通じて知り合った友だちを指します。千葉県の保護者向け資料は「ネッ友（ネット友達）」と表記し、本当の姿は分からないとしたうえで、子どもの価値観を尊重しながら付き合い方を話し合うことが重要と説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.chiba.lg.jp/kkbunka/kenzenikusei/documents/r6dai5gou.pdf", "千葉県「大人のための情報モラル通信」令和6年度第5号")}（{CHECKED}）</p>
          <h2 className="section-title">ネットで知り合った人とやりとりした・会った割合（全国）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-right border-b-2 border-blue">やりとりをした</th>
                  <th className="p-3 text-right border-b-2 border-blue">同性と会った</th>
                  <th className="p-3 text-right border-b-2 border-blue">異性と会った</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体（10〜17歳）</td>
                  <td className="p-3 text-right text-g700">14.7％</td>
                  <td className="p-3 text-right text-g700">3.1％</td>
                  <td className="p-3 text-right text-g700">1.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学生</td>
                  <td className="p-3 text-right text-g700">6.7％</td>
                  <td className="p-3 text-right text-g700">回答なし</td>
                  <td className="p-3 text-right text-g700">回答なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学生</td>
                  <td className="p-3 text-right text-g700">14.6％</td>
                  <td className="p-3 text-right text-g700">2.1％</td>
                  <td className="p-3 text-right text-g700">0.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生</td>
                  <td className="p-3 text-right text-g700">21.7％</td>
                  <td className="p-3 text-right text-g700">7.0％</td>
                  <td className="p-3 text-right text-g700">2.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生の男子</td>
                  <td className="p-3 text-right text-g700">16.4％</td>
                  <td className="p-3 text-right text-g700">3.8％</td>
                  <td className="p-3 text-right text-g700">2.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高校生の女子</td>
                  <td className="p-3 text-right text-g700">27.3％</td>
                  <td className="p-3 text-right text-g700">10.4％</td>
                  <td className="p-3 text-right text-g700">3.6％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">全国調査では、高校生の約5人に1人がネットで知り合った人とやりとりをしています。会ったことがある割合は高校生の女子で最も高く、同性の相手では約10人に1人です。前年度の全体はやりとり18.1％、同性と会った3.4％、異性と会った1.4％で、いずれも下がりました。複数回答のため、同性と異性の割合は足し合わせられません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書")}（70頁・ネット利用者3,030人・2025年11〜12月）（{CHECKED}）</p>
          <h2 className="section-title">調査によって割合は変わります</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">調査</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">結果</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大阪府 スマホアンケート2026</td>
                  <td className="p-3 text-left text-g700">小学生27,821人・中学生26,279人・高校生29,931人</td>
                  <td className="p-3 text-left text-g700">実際に会ったことがある：小4.6％、中6.5％、高13.7％（「一度もない」以外の合計・当サイト計算）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">国立青少年教育振興機構（2023年度）</td>
                  <td className="p-3 text-left text-g700">日本の高校生4,356人</td>
                  <td className="p-3 text-left text-g700">SNSで知り合った人がいる：49.2％。そのうち会ったことがある：43.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ニフティキッズ（2025年）</td>
                  <td className="p-3 text-left text-g700">サイトを訪れた小中学生など1,664人の任意回答</td>
                  <td className="p-3 text-left text-g700">今ネッ友がいる：74.8％。そのうち会ったことがある：11.0％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">聞き方と対象が異なるため、数値の大小は比べられません。ニフティキッズの調査は子ども向けサイトの利用者が自分から答えたもので、全国の子どもの割合を示すものではありません。会った目的や、会う前に親へ話したかを調べた公的な統計は見当たりませんでした。</p>
          <p className="text-sm text-g700 mb-3">親に伝わっていない可能性を示す結果もあります。ニフティキッズの2023年の調査で、ネッ友がいることを家の人に「言っている」と答えた子どもは27％でした。東京都の令和7年度の調査では、子どもがネットで知らない人とやりとりしたことがあるかを「わからない」と答えた高校生の保護者が40.0％でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.osaka.lg.jp/documents/139248/00_hikakur8.pdf", "大阪府 OSAKAスマホアンケート2026")}・{a("https://www.niye.go.jp/wp-content/uploads/2024/07/zentai-1.pdf", "国立青少年教育振興機構 高校生のSNSに関する調査")}（20頁）・{a("https://kids.nifty.com/parent/research/nettomo_20251102/", "ニフティキッズ 2025年")}・{a("https://kids.nifty.com/parent/research/nettomo_20230801/", "同 2023年")}・{a("https://www.tomin-anzen.metro.tokyo.lg.jp/documents/d/tomin-anzen/r7zenbun", "東京都 令和7年度 家庭における青少年のスマートフォン等の利用等に関する調査")}（34頁）（{CHECKED}）</p>
          <h2 className="section-title">「会いたい」と言われたときの対応</h2>
          <p className="text-sm text-g700 mb-3">国の資料は、ネットで知り合った人と子どもが会うことを危険としており、保護者が同伴すれば会ってよいという案内も見当たりませんでした。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>総務省の事例集</strong>：ネットのやり取りだけで親しくなった人と一人で会うのはとても危険とし、優しい人でも実際に会わないよう呼びかけています。</li>
            <li>・<strong>警察庁の小学生向け教材</strong>：知り合った人には会わず、「会いたい」と言われたら、必ず信頼できる大人に相談するよう伝えています。</li>
            <li>・<strong>警察庁・文部科学省の資料（小学生向け）</strong>：会ったことのない人と子どもだけで会うこと、出来事を親に内緒にすることをしないよう示しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case03.html", "総務省 インターネットトラブル事例集2026年版 事例3")}・{a("https://www.npa.go.jp/policy_area/no_cp/uploads/2019_internet_case_book.pdf", "警察庁「インターネットじけんぼ」")}・{a("https://www.npa.go.jp/policy_area/no_cp/uploads/r4_s.pdf", "警察庁・文部科学省 小学生向け資料")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたい約束</h2>
          <p className="text-sm text-g700 mb-3">警察庁・文部科学省・こども家庭庁の資料は、家族に相談せずに、ゲーム内で知り合った人と連絡先を交換したり、実際に会ったりしないことを、家族で決めるルールの例に挙げています。これを参考に、当サイトで確認項目を整理しました。</p>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. ネッ友ができたら、知り合った場所（ゲームやアプリの名前）を家族に話す</li>
            <li>2. 本名、学校名、住所、顔写真、連絡先を送らない</li>
            <li>3. 別のアプリでのやりとりに誘われたら、返事の前に家族に相談する</li>
            <li>4. 「会いたい」「親には内緒にして」と言われたら、その日のうちに家族に伝える</li>
            <li>5. 相談したことを理由に、すぐにスマホを取り上げない（保護者の約束）</li>
          </ol>
          <p className="text-sm text-g700 mb-3">大阪府の調査で「ネットで知り合った人と会わない」というルールがあると答えた割合は、小学生71.2％、中学生63.0％、高校生38.9％でした。実際に会った割合が高い高校生ほど、ルールのある家庭が少なくなっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.npa.go.jp/policy_area/no_cp/uploads/20250707_selfy_2.pdf", "警察庁・文部科学省・こども家庭庁 オンラインゲームに関する資料")}（2頁）・{a("https://www.pref.osaka.lg.jp/documents/139248/00_hikakur8.pdf", "大阪府 OSAKAスマホアンケート2026")}（{CHECKED}）</p>
          <h2 className="section-title">困ったときの相談先</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>警察相談専用電話 #9110</strong>：平日8:30〜17:15（都道府県警察で異なります）。すでに会う約束をした、脅されているなど危険が迫っている場合は110番へ。</li>
            <li>・<strong>警視庁 ヤング・テレホン・コーナー 03-3580-4970</strong>：平日8:30〜20:00、土日9:00〜17:00（祝日・年末年始は休止）。家族からの相談も受け付けています。</li>
            <li>・<strong>24時間子供SOSダイヤル 0120-0-78310</strong>：夜間・休日も対応しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gov-online.go.jp/useful/article/201309/3.html", "政府広報オンライン #9110")}・{a("https://www.keishicho.metro.tokyo.lg.jp/sodan/shonen/young.html", "警視庁 ヤング・テレホン・コーナー")}・{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/1306988.htm", "文部科学省 24時間子供SOSダイヤル")}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">大人が子どもを信頼させて近づく手口と法律は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミング</Link>」、ゲームで知り合った相手との被害は「<Link href="/knowledge/online-game-kiken/" className="text-blue underline">オンラインゲームの危険性</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.pref.chiba.lg.jp/kkbunka/kenzenikusei/documents/r6dai5gou.pdf", "千葉県")}・{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁")}・{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case03.html", "総務省")}・{a("https://www.npa.go.jp/policy_area/no_cp/uploads/2019_internet_case_book.pdf", "警察庁")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミング</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-accent">オンラインゲームの危険性</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
