import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '日本版DBS（こども性暴力防止法）とは｜12月25日施行・対象となる事業者・性犯罪歴の確認期間・システム延期後の手続きをこども家庭庁資料で確認【2026年12月】',
  description:
    '日本版DBS（こども性暴力防止法）をこども家庭庁の資料と条文で整理しています。施行日、義務の対象と認定制度、確認の対象となる性犯罪と期間、事業者の措置、こまもろうマーク、システム運用の延期による手続きの変更をまとめています。',
  keywords: ['日本版DBS', 'こども性暴力防止法', '日本版DBS いつから', '日本版DBS 対象', 'こまもろうマーク'],
};

const CHECKED = '2026年12月8日確認';
const MAIN = 'https://www.cfa.go.jp/policies/child-safety/efforts/koseibouhou';
const SYS = 'https://www.cfa.go.jp/policies/child-safety/efforts/koseibouhou/system';
const SYS01 = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/4f4713c0-6de4-417c-a2aa-59a33ff8bdf6/c7c12b82/20261119_policies_child-safety_efforts_koseibouhou_system_01.pdf';
const SYS03 = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/4f4713c0-6de4-417c-a2aa-59a33ff8bdf6/b221165a/20261201_policies_child-safety_efforts_koseibouhou_system_03.pdf';
const GAIYO = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/80127231-8582-476e-a6e7-9347e725ed96/f34d11b1/20260317_policies_child-safety_efforts_koseibouhou_46.pdf';
const QA = 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/80127231-8582-476e-a6e7-9347e725ed96/45ddedaf/20261201_policies_child-safety_efforts_koseibouhou_123.pdf';
const EGOV = 'https://laws.e-gov.go.jp/law/506AC0000000069';
const FAMILY = 'https://comamorou-kouhou.cfa.go.jp/family/';

const targets: [string, string, string][] = [
  ['義務の対象（学校設置者等）', '学校（幼稚園・小中学校・高校等）、認定こども園、児童相談所、認可保育所・児童養護施設などの児童福祉施設 など', '法律で措置が義務づけられます。'],
  ['認定の対象（民間教育保育等事業者）', '学習塾、スポーツクラブ、放課後児童クラブ、認可外保育施設 など', 'こども家庭庁に申請し、認定を受けた場合に義務の対象と同じ措置を行います。申請は任意です。'],
];

const periods: [string, string][] = [
  ['拘禁刑（実刑）', '刑の執行が終わってから20年'],
  ['拘禁刑の執行猶予', '判決が確定してから10年'],
  ['罰金刑', '刑の執行が終わってから10年'],
];

const changes: [string, string, string][] = [
  ['新たに働く人（義務対象の事業者）', '働き始めるまでに確認するのが原則', '「いとま特例」を適用。例として、1月採用者の確認期限は令和9年7月。その間は研修の受講、管理職による定期的な巡回・声掛けなどの安全配慮を行う'],
  ['施行前から働いている人', '施行日から3年以内に確認', '基本的に新しいシステムの運用開始後に分散して申請。それまでの間も、こども家庭庁が対象者をランダムに選んで確認を行う'],
  ['学習塾などの認定', '施行日から申請を受け付ける予定だった', 'システム運用開始前は、特別な事情がある場合に限り個別相談。運用開始後に認定申請の受付を開始'],
];

const faqData = [
  {
    q: '日本版DBSはいつから始まりますか？',
    a: 'こども性暴力防止法は令和8年（2026年）12月25日に施行されます。ただし、こども家庭庁は11月18日に「こまもろうシステム」での運用を当面行わないことを公表し、12月1日に示した対応案では、新しいシステムは令和10年度初めの稼働を目指し、それまでは紙等による運用を念頭に手続きを検討するとしています（2026年12月8日確認）。',
  },
  {
    q: '学習塾や習い事の教室も対象ですか？',
    a: '学習塾・スポーツクラブ・放課後児童クラブなどは、こども家庭庁に申請して認定を受けた場合に対象となります。民間教育事業の場合は、6か月以上の期間中に2回以上同じこどもが参加できる、対面で接する、こどもの自宅以外で教えることがある、教える人が3人以上、といった要件があります。',
  },
  {
    q: '通わせている塾が認定を受けているかは、どこで確認できますか？',
    a: 'こども家庭庁は、認定事業者の一覧をウェブサイトに掲載し、こどもや保護者が認定の有無を確認できるようにするとしています。認定事業者は「こまもろうマーク」（水色）を表示できます。ただし、12月1日の対応案では認定申請の受付は新しいシステムの運用開始後とされており、2026年12月8日時点で一覧は掲載されていません。',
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

export default function NihonbanDbsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: '日本版DBS（こども性暴力防止法）とは', datePublished: '2026-12-08', dateModified: '2026-12-08', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: '日本版DBS（こども性暴力防止法）とは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">防犯</span>
            <span className="tag-pill bg-orange text-white">制度</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">日本版DBS（こども性暴力防止法）とは？対象・確認期間・施行後の手続き</h1>
          <p className="text-g600 text-lg">学校や保育所、学習塾などで働く人の性犯罪歴を確認する「日本版DBS」について、こども家庭庁の資料と条文で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：2026年12月25日に施行。ただしシステム運用の延期で確認の時期は後ろにずれます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>制度</strong>：正式名称は「学校設置者等及び民間教育保育等事業者による児童対象性暴力等の防止等のための措置に関する法律」（令和6年法律第69号）。こども家庭庁の資料では「ニュースなどでは『日本版DBS』と呼ばれることもあります」と説明されています。</li>
              <li>・<strong>対象</strong>：学校・認可保育所などは義務、学習塾・スポーツクラブ・放課後児童クラブなどは認定を受けた場合に対象です。</li>
              <li>・<strong>変更点</strong>：11月18日にシステムでの運用を当面行わないことが公表されました。新しいシステムは令和10年度初めの稼働を目指しており、新たに働く人の確認には猶予（いとま特例）が適用される予定です。</li>
            </ul>
          </div>

          <h2 className="section-title">法律の基本情報</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>略称</strong>：こども性暴力防止法</li>
            <li>・<strong>成立・公布</strong>：令和6年6月19日に成立、同月26日に公布</li>
            <li>・<strong>施行日</strong>：令和8年12月25日</li>
            <li>・<strong>問い合わせ先</strong>：こども家庭庁の特設ページ「こども性暴力防止法」に資料・Q&amp;A・ガイドラインがまとめられています</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(MAIN, 'こども家庭庁「こども性暴力防止法（学校設置者等及び民間教育保育等事業者による児童対象性暴力等の防止等のための措置に関する法律）」')}・{a(GAIYO, 'こども家庭庁「こども性暴力防止法の概要」')}・e-Gov 法令検索 {a(EGOV, '令和6年法律第69号')}（{CHECKED}）</p>

          <h2 className="section-title">対象となる事業者</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な事業者</th>
                  <th className="p-3 text-left border-b-2 border-blue">扱い</th>
                </tr>
              </thead>
              <tbody>
                {targets.map(([k, v, n]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}</td>
                    <td className="p-3 text-g700">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">民間教育事業が認定を受けるには、①6か月以上の期間中に2回以上同じこどもが参加できる（修業期間）、②こどもと対面で接する、③こどもの自宅以外（オフィス・カフェ等）で教えることがある、④こどもに何かを教える者が3人以上、の要件があります。認定の手数料は3万円で、申請から認定までは約1〜2か月かかる見込みとされています。</p>
          <p className="text-sm text-g700 mb-3">確認の対象となる従事者は、雇用形態の違いや雇用契約の有無にかかわらず、短期間の労働者やボランティアなども含みます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(GAIYO, 'こども家庭庁「こども性暴力防止法の概要」')}（{CHECKED}）</p>

          <h2 className="section-title">確認の対象となる性犯罪と期間</h2>
          <p className="text-sm text-g700 mb-3">確認の対象は「特定性犯罪」の前科です。こども家庭庁の資料では、不同意性交・不同意わいせつ・盗撮・児童買春・児童ポルノ所持・痴漢・未成年淫行などが例に挙げられ、成人に対する性犯罪も含むとされています。条例違反（痴漢・盗撮など）も政令で定めるものが含まれます。照会の対象となる期間は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">刑の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">確認の対象となる期間</th>
                </tr>
              </thead>
              <tbody>
                {periods.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{v}が経過していないもの</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">確認にかかる期間は、日本国籍の場合で2週間〜1か月程度、外国籍の場合で1か月〜2か月程度が目安とされています。確認は5年ごとに改めて行います。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov 法令検索 {a(EGOV, '令和6年法律第69号')}（2条・4条）・{a(GAIYO, 'こども家庭庁「こども性暴力防止法の概要」')}（{CHECKED}）。条文の要約は当サイトによるものです。</p>

          <h2 className="section-title">事業者が行うこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>早期把握</strong>：性暴力等のおそれを早く把握するための、こどもとの面談やアンケート</li>
            <li>・<strong>相談体制</strong>：こどもが性暴力について相談しやすい仕組みを整える</li>
            <li>・<strong>研修</strong>：こどもと接する仕事に就く人は、性暴力を防ぐための研修を受ける</li>
            <li>・<strong>犯罪事実確認と防止措置</strong>：性犯罪歴が確認された場合などに、こどもと接する業務に就かせないなどの措置をとる</li>
            <li>・<strong>情報の管理</strong>：確認した犯罪歴の情報は適正に管理し、目的外の利用や第三者への提供は禁止</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a(GAIYO, 'こども家庭庁「こども性暴力防止法の概要」')}（5条〜8条等の説明）（{CHECKED}）</p>

          <h2 className="section-title">システム運用の延期で変わった手続き（2026年12月1日の対応案）</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁は、犯罪事実確認をオンラインで行う「こまもろうシステム」の脆弱性診断で深刻な脆弱性が多数見つかったため、11月18日にシステムでの運用を当面行わないことを公表しました。12月1日に示された対応案の要点は次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">法律の原則</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応案（当面）</th>
                </tr>
              </thead>
              <tbody>
                {changes.map(([k, b, c]) => (
                  <tr key={k} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800">{k}</td>
                    <td className="p-3 text-g700">{b}</td>
                    <td className="p-3 text-g700">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">新しいシステムは令和10年度初めの稼働を目指し、それまでは紙等による運用を念頭に手続きを検討するとされています。12月10日の施行準備検討会や12月下旬の説明会で、より具体的な内容が示される予定です。こども家庭庁の Q&amp;A（12月1日改訂）や概要資料には、延期前の日程（認定申請は12月25日から等）が残っている箇所があるため、当サイトでは12月1日の対応案を優先して記載しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a(SYS, 'こども家庭庁「こまもろうシステムについて」')}・{a(SYS01, '大臣発言について（令和8年11月18日）')}・{a(SYS03, '今後の対応案（令和8年12月1日）')}（{CHECKED}）。12月10日以降の決定で内容が変わる可能性があります。</p>

          <h2 className="section-title">保護者が確認できること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>こまもろうマーク</strong>：認定事業者マーク（水色）は認定を受けた後から、学校・認可保育所などの法定事業者マーク（ピンク色）は施行日の12月25日から表示できます。認定事業者以外がマークを使うことは法律で禁止されています。</li>
            <li>・<strong>認定事業者の一覧</strong>：こども家庭庁のウェブサイトに掲載され、認定の有無を確認できるようになる予定です（12月8日時点では未掲載）。</li>
            <li>・<strong>こどもの変化に気づいたとき</strong>：こども家庭庁の保護者向けページは、児童相談所（189・24時間）、性犯罪・性暴力被害者のためのワンストップ支援センター（#8891）、警察の性被害相談電話（#8103）を相談先として案内しています。</li>
          </ul>
          <p className="text-xs text-g400 mb-3">出典：{a(QA, 'こども家庭庁「こども性暴力防止法 Q&A」（12月1日改訂）')}・{a(GAIYO, '概要')}・{a(FAMILY, 'こまもろうナビ「保護者の方へ」')}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-8">子どもが被害にあわないための家庭での教え方は「<Link href="/knowledge/ikanoosushi/" className="text-blue underline">いかのおすしとは</Link>」、SNS を通じて大人が子どもに近づく手口は「<Link href="/knowledge/online-grooming/" className="text-blue underline">オンライングルーミングとは</Link>」で紹介しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a(MAIN, 'こども家庭庁')}・{a(SYS03, '今後の対応案')}・{a(GAIYO, '概要')}・{a(QA, 'Q&A')}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-grooming/" className="btn-primary">オンライングルーミングとは</Link>
              <Link href="/knowledge/jigadori-higai/" className="btn-accent">自画撮り被害とは</Link>
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすしとは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
