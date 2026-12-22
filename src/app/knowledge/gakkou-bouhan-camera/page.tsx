import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "学校の防犯カメラの設置率は64.6％｜小学校・中学校の割合、映像の保存期間、保護者は見られるのかを公的資料で確認【2026年12月】",
  description:
    "学校の防犯カメラの設置率は全国で64.6％、小学校は64.3％、公立小学校は63.9％です（文部科学省・令和5年度）。設置場所、映像の保存期間、警察への提供の条件を、板橋区・松山市・町田市の資料で比べました。",
  keywords: ["学校 防犯カメラ", "小学校 防犯カメラ 設置率", "学校 防犯カメラ 保存期間", "防犯カメラ 学校 プライバシー"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "学校に防犯カメラの設置義務はありますか？",
    a: "当サイトで確認した資料では、すべての学校に防犯カメラの設置を義務づける規定は見当たりませんでした。文部科学省の調査でも、全国の35.4％の学校は対策として挙げていません。",
  },
  {
    q: "保護者は防犯カメラの映像を見せてもらえますか？",
    a: "自治体の要綱によって異なります。板橋区では、本人から映像の開示を求められた場合、管理責任者が教育総務課長に報告し、協議すると定めています。まず学校に相談してください。",
  },
  {
    q: "教室にも防犯カメラはありますか？",
    a: "文部科学省の調査は設置場所を尋ねていないため、全国の割合は分かりません。板橋区の要綱の標準設置場所は、正面玄関、校門、通用門、給食室の付近です。",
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

export default function GakkouBouhanCameraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "学校の防犯カメラ", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "学校の防犯カメラ" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">学校</span>
            <span className="tag-pill bg-orange text-white">防犯</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">学校の防犯カメラ：設置率・設置場所・映像の保存期間</h1>
          <p className="text-g600 text-lg">学校の防犯カメラについて、全国の設置率と、自治体が公開している運用ルールをまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">全国の学校の64.6％が設置。映像の保存は1〜2週間の例があります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・小学校の設置率は64.3％で、公立は63.9％、国立は98.3％、私立は89.4％です。</li>
              <li>・映像の保存期間は板橋区が1週間、松山市が2週間と、自治体によって異なります。</li>
              <li>・映像の外部への提供は、法令に基づく場合などに限られています。</li>
            </ul>
          </div>

          <h2 className="section-title">防犯カメラを設置している学校の割合</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の調査（令和5年度実績）では、不審者の侵入を防ぐ対策として防犯カメラを挙げた学校は、全国の38,171校・園のうち24,644校・園で、64.6％でした。学校の種類ごとの割合を、前回の令和3年度と並べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和5年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和3年度</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">幼稚園</td>
                  <td className="p-3 text-left text-g700">69.2％</td>
                  <td className="p-3 text-left text-g700">69.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">小学校</td>
                  <td className="p-3 text-left text-g700">64.3％</td>
                  <td className="p-3 text-left text-g700">61.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">中学校</td>
                  <td className="p-3 text-left text-g700">64.1％</td>
                  <td className="p-3 text-left text-g700">62.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">義務教育学校</td>
                  <td className="p-3 text-left text-g700">67.8％</td>
                  <td className="p-3 text-left text-g700">71.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">高等学校</td>
                  <td className="p-3 text-left text-g700">59.0％</td>
                  <td className="p-3 text-left text-g700">56.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特別支援学校</td>
                  <td className="p-3 text-left text-g700">66.1％</td>
                  <td className="p-3 text-left text-g700">64.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">全体</td>
                  <td className="p-3 text-left text-g700">64.6％</td>
                  <td className="p-3 text-left text-g700">64.3％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">令和3年度の全体には、令和5年度の表にない幼保連携型認定こども園が含まれるため、全体の数字はそのまま比べられません。割合は設置の有無を示すもので、台数や撮影している場所は分かりません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}、{a("https://www.mext.go.jp/a_menu/kenko/anzen/20230911-ope_dev03-3.pdf", "同〔令和3年度実績〕（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">小学校は公立と国立・私立で差がある</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">設置者</th>
                  <th className="p-3 text-left border-b-2 border-blue">調査対象の小学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">防犯カメラあり</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">公立</td>
                  <td className="p-3 text-left text-g700">17,741校</td>
                  <td className="p-3 text-left text-g700">11,337校</td>
                  <td className="p-3 text-left text-g700">63.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">国立</td>
                  <td className="p-3 text-left text-g700">60校</td>
                  <td className="p-3 text-left text-g700">59校</td>
                  <td className="p-3 text-left text-g700">98.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">私立</td>
                  <td className="p-3 text-left text-g700">180校</td>
                  <td className="p-3 text-left text-g700">161校</td>
                  <td className="p-3 text-left text-g700">89.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">公立小学校では、およそ3校に1校が防犯カメラを対策に挙げていません。公立と私立の割合は、当サイトで校数から計算しました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">防犯カメラ以外の侵入対策</h2>
          <p className="text-sm text-g700 mb-3">防犯カメラは対策の一つです。小学校では、次の対策も取られています（令和5年度・複数回答）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対策</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学校での割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">さすまた</td>
                  <td className="p-3 text-left text-g700">97.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">玄関のインターフォン</td>
                  <td className="p-3 text-left text-g700">64.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校内の緊急通話システム</td>
                  <td className="p-3 text-left text-g700">64.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">防犯カメラ</td>
                  <td className="p-3 text-left text-g700">64.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警備会社との連絡システム</td>
                  <td className="p-3 text-left text-g700">61.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3段階のチェック体制を危機管理マニュアルに記載</td>
                  <td className="p-3 text-left text-g700">60.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警察との連絡システム</td>
                  <td className="p-3 text-left text-g700">29.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">警備員の配置</td>
                  <td className="p-3 text-left text-g700">7.2％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">カメラがない学校でも、受付での確認や門の施錠など、別の方法で対策している場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">カメラはどこに設置されるか</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の資料では、防犯カメラの設置場所の例として、門、校庭、外周、校舎の入口などが挙げられています。教職員の目が届きにくい死角への設置も検討事項とされています。</p>
          <p className="text-sm text-g700 mb-3">板橋区の要綱では、受付の出入口、通用口、校庭、校舎裏など、敷地内の場所に設置すると定めています。受付の出入口では、顔が識別できる程度の画像を標準とし、学校の敷地の外を通る人のプライバシーに配慮するとしています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/shisetu/shuppan/04091401/018.htm", "文部科学省 学校施設の防犯設備の設置目的・場所")}、{a("https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/015/714/s180822kuritugakkobohankame.pdf", "板橋区立学校等防犯カメラ設置要綱（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">映像の保存期間と扱い：3つの自治体の例</h2>
          <p className="text-sm text-g700 mb-3">映像の保存期間や提供の条件は、自治体ごとの要綱で決まっています。公開されている資料から3つの例を比べました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">板橋区</th>
                  <th className="p-3 text-left border-b-2 border-blue">松山市</th>
                  <th className="p-3 text-left border-b-2 border-blue">町田市</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">管理する人</td>
                  <td className="p-3 text-left text-g700">校長（副校長が補佐）</td>
                  <td className="p-3 text-left text-g700">校長など（教頭・主幹教諭などが取扱者）</td>
                  <td className="p-3 text-left text-g700">学校長</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保存期間</td>
                  <td className="p-3 text-left text-g700">1週間（自動で上書き）</td>
                  <td className="p-3 text-left text-g700">2週間（自動で消去）</td>
                  <td className="p-3 text-left text-g700">確認した資料に記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">設置の表示</td>
                  <td className="p-3 text-left text-g700">見やすい場所に表示する</td>
                  <td className="p-3 text-left text-g700">校門などに表示する</td>
                  <td className="p-3 text-left text-g700">確認した資料に記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">外部への提供</td>
                  <td className="p-3 text-left text-g700">本人の同意や法令の規定がある場合に、教育総務課長と協議のうえ提供できる</td>
                  <td className="p-3 text-left text-g700">法令の定めがある場合や、緊急でやむを得ない場合を除き禁止。事前に教育委員会と協議する</td>
                  <td className="p-3 text-left text-g700">警察からの文書による照会に応じて提供</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用状況の公表</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                  <td className="p-3 text-left text-g700">毎年1回、市のホームページで公表</td>
                  <td className="p-3 text-left text-g700">毎年度、教育委員会に報告</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">保存期間が1〜2週間の自治体では、日がたつと映像が消えます。登下校のトラブルや持ち物の紛失などで映像の確認が必要になりそうなときは、早めに学校へ相談してください。保護者が映像を直接見られるとは限りません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/015/714/s180822kuritugakkobohankame.pdf", "板橋区立学校等防犯カメラ設置要綱（PDF）")}、{a("https://www.city.matsuyama.ehime.jp/kurashi/kosodate/kanri/youkougaiyou.files/youkougaiyou.pdf", "松山市 要綱の概要（PDF）")}、{a("https://www.city.machida.tokyo.jp/kodomo/kyoiku/kaigitou/kaigi/teireikairinjikai/kyoukai/2026kaigiroku/kaigiroku3.files/09.pdf", "町田市教育委員会 学校施設の防犯カメラの管理状況（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">実際に映像が確認された件数：町田市の例</h2>
          <p className="text-sm text-g700 mb-3">町田市は、市立小学校に170台、中学校に90台、合計260台の防犯カメラを設置しています。2025年度に映像が確認されたのは延べ19件（16校）でした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した理由</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校門付近の不審者の確認</td>
                  <td className="p-3 text-left text-g700">2件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">校地への侵入者の確認</td>
                  <td className="p-3 text-left text-g700">2件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">いたずらなど生活指導上の確認</td>
                  <td className="p-3 text-left text-g700">2件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">そのほか（行方不明の生徒の捜索、校地の外の事件の捜査）</td>
                  <td className="p-3 text-left text-g700">13件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">警察への映像の提供は、閲覧だけが7件、USBメモリなどでの提供が9件でした。町田市は、これとは別に、小学校の通学路に210台のカメラを設置しており、2025年度は72件の提供がありました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.machida.tokyo.jp/kodomo/kyoiku/kaigitou/kaigi/teireikairinjikai/kyoukai/2026kaigiroku/kaigiroku3.files/09.pdf", "町田市教育委員会 学校施設の防犯カメラの管理状況（PDF）")}、{a("https://www.city.machida.tokyo.jp/kodomo/kyoiku/kaigitou/kaigi/teireikairinjikai/kyoukai/2026kaigiroku/kaigiroku3.files/11_.pdf", "同 通学路の防犯カメラの管理状況（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が学校に確認できること</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・防犯カメラがあるか、どの門や場所を撮影しているか</li>
            <li>・映像の保存期間と、確認を依頼するときの窓口</li>
            <li>・映像を見られる人の範囲と、警察などへ提供する条件</li>
            <li>・来校者の受付方法と、不審者が入ったときの連絡手順</li>
          </ul>
          <p className="text-sm text-g700 mb-3">防犯カメラは、学校の敷地や決められた場所を記録するものです。登下校の途中にいる子どもの居場所を保護者が知る手段ではないため、通学中の見守りは別に考える必要があります。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}、{a("https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/015/714/s180822kuritugakkobohankame.pdf", "板橋区立学校等防犯カメラ設置要綱（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/ikanoosushi/" className="btn-primary">いかのおすしの意味と教え方</Link>
              <Link href="/knowledge/hikiwatashi-kunren/" className="btn-accent">引き渡し訓練</Link>
              <Link href="/knowledge/chiiki-anzen-map/" className="btn-primary">地域安全マップの作り方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
