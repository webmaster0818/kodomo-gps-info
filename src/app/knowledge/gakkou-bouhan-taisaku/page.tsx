import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "学校の防犯対策｜文部科学省の「3段階のチェック体制」と小学校の記載率63.4％、不審者が来たときの動き、保護者ができること【2026年12月】",
  description:
    "学校の防犯対策の基本は、校門・校舎の入口まで・校舎の入口の3段階で確認する体制です。マニュアルに3段階まで記載している小学校は63.4％、警察と防犯訓練を行う小学校は72.9％でした。不審者が来たときの動きと、保護者ができることを整理しました。",
  keywords: ["学校 防犯対策", "学校 不審者対策", "小学校 防犯対策", "3段階のチェック体制"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "学校の危機管理マニュアルは、必ず作るものですか？",
    a: "はい。学校保健安全法第29条により、各学校での作成が義務付けられています。2023年の点検では、全国の学校の98.7％が作成していました。",
  },
  {
    q: "マニュアルの内容を保護者は見られますか？",
    a: "全文を公開するかどうかは学校によって異なります。侵入への対応を詳しく公開すると、防犯上の問題が生じることも考えられます。まずは、来校時のルール、緊急時の連絡方法、引き渡しの手順を学校に確認してください。",
  },
  {
    q: "訓練を怖がる子どもには、どう話せばよいですか？",
    a: "「先生の話を聞いて動く練習だよ」と、することを短く伝える方法があります。怖がる様子が続くときは、担任や養護教諭に相談してください。",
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

export default function GakkouBouhanTaisakuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "学校の防犯対策", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "学校の防犯対策" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">学校</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">学校の防犯対策：3段階のチェック体制と保護者ができること</h1>
          <p className="text-g600 text-lg">学校が行う不審者対策の基本と調査の結果、保護者ができることを、文部科学省の手引と調査をもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">校門・校舎の入口まで・校舎の入口の3段階で、不審者を確認します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・3段階のチェック体制までマニュアルに書いている小学校は、63.4％でした（2023年7月時点）。</li>
              <li>・小学校の72.9％は、警察と一緒に不審者を想定した防犯訓練などを行っています。</li>
              <li>・保護者は、来校時の名札・受付・門を閉めることを守り、不審な人は教職員に知らせます。</li>
            </ul>
          </div>

          <h2 className="section-title">学校の防犯対策の基本は「3段階のチェック体制」</h2>
          <p className="text-sm text-g700 mb-3">文部科学省は、不審者を校舎に入れないために、次の3つの段階で確認するよう学校に示しています。1か所を破られても、次の段階で気づけるようにする考え方です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">段階</th>
                  <th className="p-3 text-left border-b-2 border-blue">対策の例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校門</td>
                  <td className="p-3 text-left text-g700">門の施錠、利用する門と時間の指定、防犯カメラ、来訪者向けの案内</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校門から校舎の入口まで</td>
                  <td className="p-3 text-left text-g700">受付への案内や誘導、通ってよい場所の指定、死角をなくす</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校舎の入口</td>
                  <td className="p-3 text-left text-g700">入口と受付の指定、来訪者の確認、名札の着用</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">門扉がないなど、設備の条件で対応できない学校もあります。その場合は、地域の実情に合わせた別の対策をとり、マニュアルに書くこととされています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20230728_mxt_kyousei01_000031200_01.pdf", "同 別紙1〜3（PDF）")}。考え方の説明は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">3段階まで記載している小学校は63.4％</h2>
          <p className="text-sm text-g700 mb-3">2023年3月に埼玉県戸田市の中学校へ刃物を持った人が侵入した事件を受けて、文部科学省は全国の学校の危機管理マニュアルを点検しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">マニュアルを作成</th>
                  <th className="p-3 text-left border-b-2 border-blue">不審者侵入の対策を記載</th>
                  <th className="p-3 text-left border-b-2 border-blue">3段階のチェック体制を記載</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">幼稚園</td>
                  <td className="p-3 text-left text-g700">96.1％</td>
                  <td className="p-3 text-left text-g700">92.3％</td>
                  <td className="p-3 text-left text-g700">57.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学校</td>
                  <td className="p-3 text-left text-g700">99.8％</td>
                  <td className="p-3 text-left text-g700">97.9％</td>
                  <td className="p-3 text-left text-g700">63.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学校</td>
                  <td className="p-3 text-left text-g700">99.5％</td>
                  <td className="p-3 text-left text-g700">96.5％</td>
                  <td className="p-3 text-left text-g700">61.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高等学校</td>
                  <td className="p-3 text-left text-g700">98.8％</td>
                  <td className="p-3 text-left text-g700">92.7％</td>
                  <td className="p-3 text-left text-g700">52.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特別支援学校</td>
                  <td className="p-3 text-left text-g700">99.7％</td>
                  <td className="p-3 text-left text-g700">98.0％</td>
                  <td className="p-3 text-left text-g700">53.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体</td>
                  <td className="p-3 text-left text-g700">98.7％</td>
                  <td className="p-3 text-left text-g700">95.9％</td>
                  <td className="p-3 text-left text-g700">59.6％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">マニュアルはほとんどの学校にありますが、3段階まで書いている学校は約6割でした。文部科学省は、記載がない学校に2023年度中の修正を求めました。この割合は2023年7月時点のもので、現在の状況とは異なる可能性があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/1417343_00016.htm", "文部科学省「危機管理マニュアルの点検結果について」")}、{a("https://www.mext.go.jp/content/20230728_mxt_kyousei01_000031200_01.pdf", "同 別紙1〜3（PDF）")}。「対策を記載」はマニュアルを作成している学校、「3段階」は対策を記載している学校に対する割合（{CHECKED}）</p>
          <h2 className="section-title">不審者の侵入を想定した訓練：小学校の72.9％が警察と実施</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">防犯訓練などの相手（複数回答）</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">高等学校</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察</td>
                  <td className="p-3 text-left text-g700">72.9％</td>
                  <td className="p-3 text-left text-g700">40.7％</td>
                  <td className="p-3 text-left text-g700">19.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者</td>
                  <td className="p-3 text-left text-g700">4.2％</td>
                  <td className="p-3 text-left text-g700">2.7％</td>
                  <td className="p-3 text-left text-g700">1.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">地域住民・ボランティア</td>
                  <td className="p-3 text-left text-g700">6.9％</td>
                  <td className="p-3 text-left text-g700">3.1％</td>
                  <td className="p-3 text-left text-g700">1.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警備会社など</td>
                  <td className="p-3 text-left text-g700">7.6％</td>
                  <td className="p-3 text-left text-g700">4.7％</td>
                  <td className="p-3 text-left text-g700">4.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学校のみで実施</td>
                  <td className="p-3 text-left text-g700">17.3％</td>
                  <td className="p-3 text-left text-g700">29.3％</td>
                  <td className="p-3 text-left text-g700">21.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">訓練を実施していない</td>
                  <td className="p-3 text-left text-g700">5.7％</td>
                  <td className="p-3 text-left text-g700">27.4％</td>
                  <td className="p-3 text-left text-g700">56.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">小学校の多くは警察と一緒に訓練しています。一方、保護者が加わる学校は4.2％にとどまります。中学校、高等学校の順に、訓練をしていない学校の割合が高くなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">不審者が来たとき、学校はどう動くか</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 名札の有無や、いる場所、言動を見て、不自然な点がないかを確かめます。</li>
            <li>2. 声を掛けて用件を聞きます。正当な理由があっても、名札がなければ受付へ案内します。</li>
            <li>3. 正当な理由がなければ、距離を保ちながら、丁寧に退去を求めます。</li>
            <li>4. 退去に応じなければ、校内に応援を求め、110番通報をします。</li>
            <li>5. 子どもを避難させるか、教室に留まらせるか、安全な方を選びます。</li>
            <li>6. 警察が到着するまで時間をかせぎ、子どもの安全を守ります。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">手引では、避難を指示する放送の文言をあらかじめ決めておくとしています。例として「これから緊急集会を開きますので、全員○○に集合してください」という文が載っています。子どもには「いつもと違う放送があったら、先生の指示をよく聞く」と伝えておくとよいでしょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/mextshiryou/data/aratanakikijisyou_all.pdf", "文部科学省「学校の危機管理マニュアル作成の手引」（PDF）")}。手順は24〜29ページの要約、子どもへの伝え方は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">保護者ができること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・来校するときは名札を着け、決められた門と受付を使います。</li>
            <li>・名札のない人がいても、自分で問いただしたり追いかけたりせず、教職員に知らせます。</li>
            <li>・門を通ったら閉めます。後ろの人のために開けたままにしません。</li>
            <li>・引き渡しの方法と、緊急時に学校から届く連絡の手段を確認します。</li>
            <li>・保護者会などで、3段階のチェック体制と、不審者を想定した訓練の時期を聞きます。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">名札は、顔を知っている保護者にも必要です。全員が着けていれば、着けていない人に気づきやすくなります。文部科学省の手引も、対応した教職員だけが来校者を知っていても意味がないと説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/mextshiryou/data/aratanakikijisyou_all.pdf", "文部科学省「学校の危機管理マニュアル作成の手引」（PDF）")}。一覧は手引をもとに当サイトがまとめた提案です（{CHECKED}）</p>
          <h2 className="section-title">最近の動き：2025年6月に改めて点検を依頼</h2>
          <p className="text-sm text-g700 mb-3">2025年5月に子どもに関わる事件・事故が相次いだことを受け、文部科学省とこども家庭庁は同年6月23日に通知を出しました。3段階のチェック体制を含むマニュアルの点検と、警察と連携した実践的な訓練が有効であることを、改めて示しています。</p>
          <p className="text-sm text-g700 mb-3">防犯カメラ・オートロック・非常通報装置の整備には、国の補助があります。カメラやさすまたなど、設備ごとの設置率は「学校の防犯カメラの設置率」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.osaka.lg.jp/documents/105336/202506231.pdf", "文部科学省・こども家庭庁の通知（2025年6月23日・大阪府が掲載・PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/1417343_00016.htm", "文部科学省「危機管理マニュアルの点検結果について」")}。2つ目・3つ目の回答は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/gakkou-bouhan-camera/" className="btn-primary">学校の防犯カメラの設置率</Link>
              <Link href="/knowledge/hikiwatashi-kunren/" className="btn-accent">引き渡し訓練</Link>
              <Link href="/knowledge/tougekou-bouhan-plan/" className="btn-primary">登下校防犯プラン</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
