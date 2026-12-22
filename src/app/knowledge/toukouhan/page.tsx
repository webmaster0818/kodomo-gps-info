import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "登校班とは｜小学校の64.4％が集団登下校を実施・班長と副班長の役割、決まりの例、入学前に確認したいこと【2026年12月】",
  description:
    "登校班（通学班）は、近所の児童が集合場所からまとまって登校する仕組みです。文部科学省の調査では小学校の64.4％が集団登下校を行っています。班長・副班長の役割、決まりの例、学校ごとの違い、安全面の注意をまとめました。",
  keywords: ["登校班", "集団登校", "登校班 班長", "通学班 きまり"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "登校班には必ず入らなければいけませんか？",
    a: "学校によって異なります。全国の小学校の35.6％は、集団登下校を安全確保の手段に挙げていません。入らない場合の登校方法や連絡先は、学校に確認してください。",
  },
  {
    q: "登校班の集合に遅れたらどうすればよいですか？",
    a: "班長か同じ班の人に連絡し、時間になったら先に出発してもらう決まりの例があります。一人で追いかけると急いで飛び出すおそれがあるため、保護者が付き添うなどの方法を決めておくと安心です。",
  },
  {
    q: "登校班はPTAの活動ですか？",
    a: "学校によって異なります。さいたま市立春岡小学校の資料では、保護者が班を編成し、学校が名簿の確認と調整を行うと説明しています。",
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

export default function ToukouhanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "登校班とは", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "登校班とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">通学</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">登校班とは：集団登校の割合、班長の役割と決まりの例</h1>
          <p className="text-g600 text-lg">登校班について、全国の実施割合と、小学校が公開している決まりや役割をまとめました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">小学校の64.4％が集団登下校を実施。運用は学校ごとに異なります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・集団登下校を行う小学校は、令和3年度の60.4％から令和5年度は64.4％になりました。</li>
              <li>・班長が先頭、副班長が最後尾を歩き、横断の前に集まってから渡る決まりの例があります。</li>
              <li>・毎日行う学校もあれば、年度初めの5日間だけの学校もあります。</li>
            </ul>
          </div>

          <h2 className="section-title">登校班とは：小学校の64.4％が集団登下校を実施</h2>
          <p className="text-sm text-g700 mb-3">登校班（通学班）は、近所に住む児童が班を作り、集合場所からまとまって登校する仕組みです。文部科学省の調査（令和5年度実績）では、登下校中の安全確保の手段として「集団登下校」を挙げた小学校は、17,981校のうち11,585校で、64.4％でした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">登下校中の安全確保の手段（小学校・複数回答）</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和5年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">令和3年度</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童への安全指導</td>
                  <td className="p-3 text-left text-g700">98.6％</td>
                  <td className="p-3 text-left text-g700">98.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者や地域の人の同伴・見守り</td>
                  <td className="p-3 text-left text-g700">92.7％</td>
                  <td className="p-3 text-left text-g700">92.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">集団登下校</td>
                  <td className="p-3 text-left text-g700">64.4％</td>
                  <td className="p-3 text-left text-g700">60.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スクールバスなどによる送迎</td>
                  <td className="p-3 text-left text-g700">17.6％</td>
                  <td className="p-3 text-left text-g700">17.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ICタグなどICTによる登下校の管理</td>
                  <td className="p-3 text-left text-g700">9.7％</td>
                  <td className="p-3 text-left text-g700">9.7％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この調査の「集団登下校」には、毎日の登校班だけでなく、一時期だけ行う学校や集団下校も含まれる可能性があります。登校班を毎日行っている学校の割合は、この数字からは分かりません。</p>
          <p className="text-sm text-g700 mb-3">設置者別では、公立小学校の64.8％に対し、国立は26.7％、私立は38.9％でした。校区が広く、近所に同じ学校の児童が少ない場合は、班を作りにくいことが考えられます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}、{a("https://www.mext.go.jp/a_menu/kenko/anzen/20230911-ope_dev03-3.pdf", "同〔令和3年度実績〕（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">運用は学校ごとに違う：3つの例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                  <th className="p-3 text-left border-b-2 border-blue">登校班の内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">さいたま市立春岡小学校</td>
                  <td className="p-3 text-left text-g700">集団登校（通学班）と集団下校（下校班）を実施。班の編成は保護者が行い、新1年生の保護者が近所の班長の家に依頼カードを届ける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">横浜市立小雀小学校</td>
                  <td className="p-3 text-left text-g700">集団登校は年度の初めに5日間行う。集合場所とコースを地図で示している</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">熊本市南区の案内</td>
                  <td className="p-3 text-left text-g700">学校によって異なるが、多くは5〜6年生の班長を先頭にまとまって登校すると説明している</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">入学する学校で登校班があるか、期間はいつまでかは、入学説明会や学校だよりで確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://haruoka-e.saitama-city.ed.jp/files/52412/1722657168.pdf", "さいたま市立春岡小学校「交通安全について（通学班・下校班）」（PDF）")}、{a("https://www.edu.city.yokohama.lg.jp/school/es/kosuzume/index.cfm/1,3315,c,html/3315/20260610-161546.pdf", "横浜市立小雀小学校 登校班マップ（PDF）")}、{a("https://www.city.kumamoto.jp/minami/kiji00311204/index.html", "熊本市南区「新一年生へ」")}（{CHECKED}）</p>
          <h2 className="section-title">登校班の決まりの例</h2>
          <p className="text-sm text-g700 mb-3">小学校が公開している「通学班のきまり」や約束から、共通する内容を整理しました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">決まりの例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">集合</td>
                  <td className="p-3 text-left text-g700">集合場所と時間を守る。整列して人数を確認し、時間になったら出発する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">欠席・遅刻</td>
                  <td className="p-3 text-left text-g700">班長か同じ班の人に必ず連絡する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">歩き方</td>
                  <td className="p-3 text-left text-g700">決められた通学路を一列で歩く。前の人と間を空けすぎない。忘れ物に気づいても戻らない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">横断</td>
                  <td className="p-3 text-left text-g700">手前で止まって班員を集める。一人ひとりが左右を確かめ、まとまって渡る。信号が点滅していたら次の青まで待つ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">体調不良・けが</td>
                  <td className="p-3 text-left text-g700">班長がその場に残り、副班長がほかの班員を連れて登校し、先生に知らせる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">到着</td>
                  <td className="p-3 text-left text-g700">校門を入ってから人数を確認し、解散する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://sin-ei-e.edumap.jp/files/download/518", "小学校の「通学班のきまり」（PDF）")}、{a("https://haruoka-e.saitama-city.ed.jp/files/52412/1722657168.pdf", "さいたま市立春岡小学校「交通安全について（通学班・下校班）」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">班長と副班長の役割</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">役割</th>
                  <th className="p-3 text-left border-b-2 border-blue">班長</th>
                  <th className="p-3 text-left border-b-2 border-blue">副班長</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">歩く位置</td>
                  <td className="p-3 text-left text-g700">先頭</td>
                  <td className="p-3 text-left text-g700">最後尾</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">主な仕事</td>
                  <td className="p-3 text-left text-g700">小さい子の速さに合わせて歩く。横断の前に班員を集める。人数を確認する</td>
                  <td className="p-3 text-left text-g700">列の乱れや間隔を後ろから見る。車などの危険を知らせる。班長が休みの日は代わりをする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">班長になる高学年の子どもには、下級生の安全をすべて背負わせないことも大切です。けが人が出たときや、言うことを聞いてもらえないときに、誰に知らせるかを家庭でも決めておきましょう。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://sin-ei-e.edumap.jp/files/download/518", "小学校の「通学班のきまり」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">登校班でも事故は起きる：安全面の注意</h2>
          <p className="text-sm text-g700 mb-3">まとまって歩いていれば安全とは言い切れません。2021年6月には千葉県八街市で、下校中の児童の列にトラックが衝突し、5人が死傷する事故がありました。これを受けた通学路の合同点検では、全国で76,404か所が対策の必要な場所とされ、2026年3月末までに74,578か所で対策が講じられました。</p>
          <p className="text-sm text-g700 mb-3">家庭では、次の点を確認しておくと安心です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・集合場所が車道から離れ、待っている間に広がらずに並べる場所か</li>
            <li>・班の後ろのほうを歩く子どもも、自分で左右を確かめて渡っているか</li>
            <li>・集合に遅れたとき、走って追いかけずに済む方法を決めているか</li>
            <li>・下校は一人になる区間がないか</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20260626-mxt_kyousei01-000050701-01.pdf", "文部科学省 事務連絡（令和8年6月26日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">登校中にけがをした場合</h2>
          <p className="text-sm text-g700 mb-3">学校の管理下でのけがなどに給付を行う「災害共済給付制度」では、通常の経路と方法による登下校中も対象に含まれます。登校班の集合場所へ向かう途中など、個別の場面が対象になるかは、学校に確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.funabashi.lg.jp/kurashi/bousai/002/04/p004481.html", "船橋市「災害共済給付制度」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/a_menu/kenko/anzen/20241218-ope_dev03-3.pdf", "文部科学省 学校安全の推進に関する計画に係る取組状況調査〔令和5年度実績〕（PDF）")}、{a("https://haruoka-e.saitama-city.ed.jp/files/52412/1722657168.pdf", "さいたま市立春岡小学校「交通安全について（通学班・下校班）」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/commute-safety/" className="btn-primary">通学路の安全対策</Link>
              <Link href="/knowledge/kodomo-tobidashi/" className="btn-accent">子どもの飛び出し事故</Link>
              <Link href="/knowledge/walking-alone/" className="btn-primary">一人歩きの見守り</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
