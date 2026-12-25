import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "デマの拡散｜災害時に広がった例と、見かけた人の25.5％が拡散した調査、リポストでも賠償を命じられた裁判例【2026年12月】",
  description:
    "デマは災害の直後に特に広がりやすく、能登半島地震では不確かな投稿を見かけた人の25.5％が拡散していました。うその投稿で逮捕された例、広めた人に問われうる刑事・民事の責任、リポストで賠償を命じられた裁判例、子どもが広めたときの対応を整理しました。",
  keywords: ["デマ 拡散", "デマ 拡散 罪", "災害 デマ", "リポスト 責任"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "デマと知らずに拡散した場合も罪になりますか？",
    a: "刑法の罪の多くは、故意があることが前提です。ただし、民事の賠償責任は過失でも生じることがあり（民法709条）、リツイートだけで賠償を命じた裁判例もあります。個別の事情によるため、心配な場合は弁護士などに相談してください。",
  },
  {
    q: "拡散してしまったら、どうすればよいですか？",
    a: "投稿やリポストを取り消し、間違いだったと伝えます。誰かに迷惑をかけた可能性がある場合や、相手から連絡が来た場合は、警察相談専用電話（#9110）や弁護士に相談してください。",
  },
  {
    q: "子どもには、何から話せばよいですか？",
    a: "「すぐに広めない」「家族に見せて相談する」の2つから始める方法があります。実際の災害時の例を一緒に見ると、理解しやすくなります。",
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

export default function DemaKakusanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "デマの拡散", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "デマの拡散" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">トラブル</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">デマの拡散：災害時の例と、広めた人に問われる責任</h1>
          <p className="text-g600 text-lg">デマが広がった例と調査の数字、広めた人に問われうる責任を、総務省・警察庁・裁判所の資料と法令で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">善意で広めたデマでも、法的な責任を問われる可能性があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・能登半島地震では、不確かな投稿を見かけた人の25.5％が、知人への共有や拡散をしていました。</li>
              <li>・うその救助要請を投稿した人が、偽計業務妨害罪で逮捕されています。</li>
              <li>・コメントなしのリツイートでも、賠償を命じられた裁判例があります。</li>
            </ul>
          </div>

          <h2 className="section-title">災害のときに広がったデマの例</h2>
          <p className="text-sm text-g700 mb-3">大きな災害の直後は、デマが特に広がりやすくなります。国や警察の資料には、次のような例が載っています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">災害</th>
                  <th className="p-3 text-left border-b-2 border-blue">デマの内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">その後</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">熊本地震（2016年）</td>
                  <td className="p-3 text-left text-g700">「動物園からライオンが逃げた」という投稿。画像は海外で撮影された無関係のもの</td>
                  <td className="p-3 text-left text-g700">投稿者が偽計業務妨害の疑いで逮捕（不起訴）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">能登半島地震（2024年）</td>
                  <td className="p-3 text-left text-g700">被災者を装い、救助が必要だとうそを投稿。警察官が不要な捜索を行った</td>
                  <td className="p-3 text-left text-g700">2024年7月、投稿者を偽計業務妨害罪で逮捕</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">能登半島地震（2024年）</td>
                  <td className="p-3 text-left text-g700">「人工地震」「窃盗団」、うその寄付の呼びかけなど</td>
                  <td className="p-3 text-left text-g700">Xの報告では「人工地震」の投稿が約10万件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">能登半島地震の直後24時間に救助を求めた投稿は1,091件で、熊本地震の573件から倍増しました。このうち104件はデマと推定されています（推定には誤りが含まれる可能性があると説明されています）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/main_content/000945918.pdf", "総務省 WG資料「偽・誤情報の流通・拡散に適用され得る既存の法制度（例）」（2024年5月10日・PDF）")}、{a("https://www.npa.go.jp/hakusyo/r07/honbun/html/bbf111000.html", "警察庁「令和7年版 警察白書」")}、{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/pdf/n122000c.pdf", "同 コラム（30〜31頁・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">見かけた人の4人に1人が、誰かに伝えていました</h2>
          <p className="text-sm text-g700 mb-3">総務省が2024年3月に行った全国調査では、能登半島地震について真偽の不確かな投稿をSNSで見かけた人は42.7％でした。見かけた人のうち25.5％が、知人に共有するか、不特定多数に拡散したことがあると答えています。</p>
          <p className="text-sm text-g700 mb-3">拡散した理由で多かったのは、「他の人にとって役に立つ情報だと思った」でした。悪意がなくても、善意で広めてしまう人が多いことが分かります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">総務省の調査</th>
                  <th className="p-3 text-left border-b-2 border-blue">被災地（n=773）</th>
                  <th className="p-3 text-left border-b-2 border-blue">全国（n=1,855）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">SNS上で見かけた人</td>
                  <td className="p-3 text-left text-g700">51.9％</td>
                  <td className="p-3 text-left text-g700">42.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">SNSで拡散した人</td>
                  <td className="p-3 text-left text-g700">9.2％</td>
                  <td className="p-3 text-left text-g700">10.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">上の表は2025年版の白書の値で、SNSを使っている人全体に対する割合です。25.5％（見かけた人に対する割合）とは母数が違うため、単純には比べられません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r06/html/nd121330.html", "総務省「令和6年版 情報通信白書」能登半島地震における偽・誤情報")}、{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r07/html/nd21bc00.html", "総務省「令和7年版 情報通信白書」被災地での調査")}（{CHECKED}）</p>
          <h2 className="section-title">デマを広めた人に問われる可能性がある責任</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">責任の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">根拠</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">偽計業務妨害・信用毀損</td>
                  <td className="p-3 text-left text-g700">刑法233条</td>
                  <td className="p-3 text-left text-g700">うその情報を広めて業務を妨害すると、3年以下の拘禁刑または50万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">名誉毀損</td>
                  <td className="p-3 text-left text-g700">刑法230条</td>
                  <td className="p-3 text-left text-g700">人の名誉を傷つけると、3年以下の拘禁刑または50万円以下の罰金</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">損害賠償</td>
                  <td className="p-3 text-left text-g700">民法709条</td>
                  <td className="p-3 text-left text-g700">他人の権利を傷つけて生じた損害を賠償する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省の資料は、もとの投稿をした人だけでなく、それを伝えた人も、共同正犯または幇助犯として処罰される可能性があると説明しています。民事では、あおり運転の事件に無関係の会社を結びつけた投稿で、会社とその代表者にそれぞれ22万円の賠償を命じた例が紹介されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 刑法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "e-Gov 民法")}、{a("https://www.soumu.go.jp/main_content/000945918.pdf", "総務省 WG資料「偽・誤情報の流通・拡散に適用され得る既存の法制度（例）」（2024年5月10日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">リポストだけでも賠償を命じられた裁判例</h2>
          <p className="text-sm text-g700 mb-3">東京地方裁判所は2021年11月30日の判決で、コメントを付けないリツイートは、特段の事情がない限り、元の投稿の内容に賛同する意思を示す表現行為とみるのが相当だと判断しました。リツイートした2人に、それぞれ11万円の支払いが命じられています。東京高等裁判所も2022年11月10日、この判断を維持しました。</p>
          <p className="text-sm text-g700 mb-3">この裁判は災害のデマではなく、人の名誉に関わる投稿についてのものです。それでも、「自分は書いていない、リポストしただけ」でも責任を問われうることを示しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.courts.go.jp/hanrei/90910/detail4/index.html", "裁判所 東京地裁 令和3年11月30日判決")}、{a("https://www.courts.go.jp/hanrei/91675/detail4/index.html", "裁判所 東京高裁 令和4年11月10日判決")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが広めてしまった場合</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・14歳未満の行為は刑罰の対象になりません（刑法41条）。ただし、少年法により家庭裁判所の審判の対象になることがあります。</li>
            <li>・民事では、子どもに責任を判断する力がないとされると、監督する義務のある保護者が賠償の責任を負うことがあります（民法712条・714条）。</li>
            <li>・間違いに気づいたら、投稿を消し、「間違いでした」と伝えることが大切です。総務省も、偽・誤情報だと分かった後の削除や打ち消しの必要性を周知するとしています。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 刑法")}、{a("https://laws.e-gov.go.jp/law/323AC0000000168", "e-Gov 少年法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "e-Gov 民法")}、{a("https://www.soumu.go.jp/main_content/001081064.pdf", "総務省 検討会資料（2026年7月・PDF）")}。3つ目の前半は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">災害のとき、家庭で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 災害の情報は、自治体・気象庁・警察などの公式の発表で確かめる。</li>
            <li>2. 「拡散希望」と書かれた投稿ほど、すぐに広めない。</li>
            <li>3. 救助を求める投稿は、自分では判断せず、本人に110番や119番を勧める。</li>
            <li>4. 不安な情報を見たら、広める前に家族に見せて相談する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">熊本県南関町は、2026年の地震の際に「不確かな情報を安易に信用し、拡散しないようにしましょう。迅速な救助や復旧・復興の妨げになる可能性があります」と呼びかけています。うその情報かどうかを見分ける方法は「フェイクニュースの見分け方」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.town.nankan.lg.jp/kurashi/kurashisodan/shohisodan/5155.html", "熊本県南関町「災害時の偽情報に注意」")}。1〜4は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://laws.e-gov.go.jp/law/140AC0000000045", "e-Gov 刑法")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "e-Gov 民法")}、{a("https://www.courts.go.jp/hanrei/90910/detail4/index.html", "裁判所 東京地裁 令和3年11月30日判決")}。2つ目・3つ目の回答は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/fake-news-miwakekata/" className="btn-primary">フェイクニュースの見分け方</Link>
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-accent">SNSの誹謗中傷</Link>
              <Link href="/knowledge/saigai-dengon-dial-171/" className="btn-primary">災害用伝言ダイヤル</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
