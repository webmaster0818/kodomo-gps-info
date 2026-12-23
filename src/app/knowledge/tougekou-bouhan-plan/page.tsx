import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "登下校防犯プランとは？5つの柱と実施状況｜「1人区間」の意味・合同点検96.2％・保護者の役割を文部科学省の資料で確認【2026年12月】",
  description:
    "登下校防犯プランは、2018年6月に政府がまとめた登下校の安全対策です。5つの柱と担当省庁、「見守りの空白地帯」の意味、合同点検96.2％などの実施状況、2025年の事務連絡、保護者に求められる3つの役割を文部科学省の資料で整理しました。",
  keywords: ["登下校防犯プラン", "登下校防犯プラン とは", "見守りの空白地帯", "1人区間"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "登下校防犯プランは法律ですか？",
    a: "法律ではありません。2018年6月22日に、登下校時の子供の安全確保に関する関係閣僚会議がまとめた政府の対策です。",
  },
  {
    q: "「ながら見守り」とは何ですか？",
    a: "ウォーキングや買い物、犬の散歩、花の水やりなど、日常の活動をしながら防犯の視点を持って子どもを見守ることです。プランの4つ目の柱に入っています。",
  },
  {
    q: "自分の地域の取り組みはどこで確認できますか？",
    a: "市区町村の教育委員会や学校に確認してください。通学路の点検結果や対策の一覧を、ホームページで公開している自治体もあります。",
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

export default function TougekouBouhanPlanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "登下校防犯プランとは", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "登下校防犯プランとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">登下校</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">登下校防犯プランとは？5つの柱と保護者の役割</h1>
          <p className="text-g600 text-lg">登下校防犯プランの内容と実施状況、家庭で確認したいことを、文部科学省と警察庁の資料で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">2018年に政府がまとめた、登下校の子どもを守るための5つの柱です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・柱は、地域の連携・通学路の点検・不審者情報の共有・見守りの担い手・子どもの危険回避の5つです。</li>
              <li>・合同点検は、2019年7月時点で96.2％の学校が対応済みでした。</li>
              <li>・保護者には「1人区間」と「子供110番の家」を子どもと確認することが求められています。</li>
            </ul>
          </div>

          <h2 className="section-title">登下校防犯プランとは：2018年に政府がまとめた5つの柱</h2>
          <p className="text-sm text-g700 mb-3">登下校防犯プランは、2018年6月22日に「登下校時の子供の安全確保に関する関係閣僚会議」がまとめた対策です。同年5月に新潟市で下校途中の7歳の児童が殺害された事件を受けて作られました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">柱</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">取りまとめ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1. 地域における連携の強化</td>
                  <td className="p-3 text-left text-g700">警察・学校・自治体・保護者などが集まる「地域の連携の場」を作る</td>
                  <td className="p-3 text-left text-g700">警察庁・文部科学省</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2. 通学路の合同点検と環境の改善</td>
                  <td className="p-3 text-left text-g700">危険箇所を点検し、重点的な見守りや防犯カメラの設置につなげる</td>
                  <td className="p-3 text-left text-g700">文部科学省</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3. 不審者情報の共有と迅速な対応</td>
                  <td className="p-3 text-left text-g700">警察署と学校が担当者を決め、直接情報を共有する</td>
                  <td className="p-3 text-left text-g700">警察庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4. 多様な担い手による見守り</td>
                  <td className="p-3 text-left text-g700">「ながら見守り」の推進、スクールガードの養成、「子供110番の家・車」の支援</td>
                  <td className="p-3 text-left text-g700">警察庁</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5. 子供の危険回避の対策</td>
                  <td className="p-3 text-left text-g700">防犯教育の充実、集団登下校やICタグ、スクールバスの活用</td>
                  <td className="p-3 text-left text-g700">文部科学省</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/index.html", "文部科学省×学校安全「登下校防犯プラン」")}（{CHECKED}）</p>
          <h2 className="section-title">プランが注目した「見守りの空白地帯」</h2>
          <p className="text-sm text-g700 mb-3">プランは、子どもの被害が登下校時、特に15時から18時の下校時間帯に集中する傾向があるとしています。そのうえで、学校から離れた自宅周辺で子どもが1人で歩く「1人区間」などに、見守りの目が届かない「見守りの空白地帯」が生じていると指摘しました。</p>
          <p className="text-sm text-g700 mb-3">背景として挙げているのは、防犯ボランティアの高齢化と担い手不足、共働き家庭の増加、放課後児童クラブの利用などによる下校の多様化です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/index.html", "文部科学省×学校安全「登下校防犯プラン」")}（{CHECKED}）</p>
          <h2 className="section-title">実施状況：合同点検は96.2％の学校で対応済み</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">2018年12月10日時点</th>
                  <th className="p-3 text-left border-b-2 border-blue">2019年7月1日時点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">合同点検を実施済み</td>
                  <td className="p-3 text-left text-g700">12,024校</td>
                  <td className="p-3 text-left text-g700">13,532校</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学校や教育委員会で対策・対応</td>
                  <td className="p-3 text-left text-g700">5,679校</td>
                  <td className="p-3 text-left text-g700">5,994校</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">今後実施する予定</td>
                  <td className="p-3 text-left text-g700">2,124校</td>
                  <td className="p-3 text-left text-g700">768校</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「地域の連携の場」を設置済み</td>
                  <td className="p-3 text-left text-g700">852市町村</td>
                  <td className="p-3 text-left text-g700">1,160市町村</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同 今後設置する予定</td>
                  <td className="p-3 text-left text-g700">323市町村</td>
                  <td className="p-3 text-left text-g700">252市町村</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同 検討中</td>
                  <td className="p-3 text-left text-g700">544市町村</td>
                  <td className="p-3 text-left text-g700">327市町村</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2019年7月時点で、対象の20,294校のうち、実施済みと学校などで対応した学校を合わせて96.2％です。「地域の連携の場」は、設置済みと設置予定を合わせて81.2％の市町村でした。検討中の市町村も327あり、取り組みには地域差がありました。</p>
          <p className="text-sm text-g700 mb-3">警察署と小学校の間では、2018年12月の資料で1,116警察署（96.8％）が管内の全小学校と情報を直接共有する体制を整えたとされています。これより新しい全国の集計は、文部科学省の専用ページには掲載されていませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/data/tg_tsuugakureport.pdf", "文部科学省 事務連絡「通学路の緊急合同点検等の結果について」（令和2年2月10日・PDF）")}、{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/data/tg_joukyou.pdf", "同「登下校防犯プラン」に基づく取組状況（平成30年12月・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">最近の動き：2025年に情報共有の徹底を改めて依頼</h2>
          <p className="text-sm text-g700 mb-3">文部科学省は2025年8月29日、警察と学校の不審者情報の共有体制を徹底するよう、教育委員会などに事務連絡を出しました。プランの「警察署と学校の間で連絡担当者を決めて直接共有する」という部分を引用し、学校の公用携帯電話の整備や、緊急時の役割分担の整理などを求めています。</p>
          <p className="text-sm text-g700 mb-3">令和8年版の警察白書も、同プランなどに基づいて通学路の点検や重点的なパトロールを行っていると説明しています。プランは現在も対策の土台として使われています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/1416724_00002.htm", "文部科学省 事務連絡「警察との連携による不審者情報等の共有体制の整備の徹底について」（令和7年8月29日）")}、{a("https://www.npa.go.jp/hakusyo/r08/pdf/05_dai2sho.pdf", "警察庁「令和8年版 警察白書」第2章（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者に求められていること</h2>
          <p className="text-sm text-g700 mb-3">プランは、直接の見守り活動に参加するのが難しい保護者でも、家庭でこそ効果的に果たせる役割があるとして、次の3つを挙げています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・自宅周辺の「1人区間」の状況を、子どもと確認する</li>
            <li>・「子供110番の家」の場所を、子どもと確認する</li>
            <li>・子どもが見聞きした不審者の情報を聞き出す</li>
          </ul>
          <p className="text-sm text-g700 mb-3">買い物や犬の散歩、花の水やりを下校時間帯に合わせる「ながら見守り」も、個人の負担が小さい方法として勧められています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/index.html", "文部科学省×学校安全「登下校防犯プラン」")}（{CHECKED}）</p>
          <h2 className="section-title">「1人区間」を確認する手順（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 下校ルートを一緒に歩き、友達と別れる地点を確かめる</li>
            <li>2. そこから自宅までの時間と、人通り・見通しを確かめる</li>
            <li>3. 途中で駆け込める家や店を決める</li>
            <li>4. 1人になる時間帯に、帰宅の連絡や到着通知を受け取る方法を決める</li>
            <li>5. 学年や季節が変わったら、もう一度歩く</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この手順は、プランの内容をもとに当サイトが作成しました。プランはICタグなどを使った登下校の管理にも触れていますが、個別の製品やGPS端末を指定しているわけではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/index.html", "文部科学省×学校安全「登下校防犯プラン」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/index.html", "文部科学省×学校安全「登下校防犯プラン」")}、{a("https://anzenkyouiku.mext.go.jp/tougekoubouhan/data/tg_tsuugakureport.pdf", "文部科学省 事務連絡「通学路の緊急合同点検等の結果について」（令和2年2月10日・PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/schoolguard/" className="btn-primary">スクールガードとは</Link>
              <Link href="/knowledge/kodomo-110ban-no-ie/" className="btn-accent">こども110番の家とは</Link>
              <Link href="/knowledge/chiiki-anzen-map/" className="btn-primary">地域安全マップとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
