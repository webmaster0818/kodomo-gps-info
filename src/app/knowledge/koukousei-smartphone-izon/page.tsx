import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "高校生のスマホ依存｜病的使用は16.0％（全国調査）・4人に1人が睡眠や勉強に影響、自分で試せるテストと相談先【2026年12月】",
  description:
    "高校生のスマホ・ネットの病的使用は2017年の全国調査で16.0％でした。診断名かどうか、最新の10代の調査、こども家庭庁の調査での利用時間とのめりこみの経験、睡眠への影響、久里浜医療センターのテストと相談先を一次資料で整理しました。",
  keywords: ["高校生 スマホ 依存", "高校生 スマホ依存", "高校生 ネット依存", "スマホ依存 高校生 割合"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "高校生のスマホ依存の割合は？",
    a: "厚生労働科学研究の2017年の全国調査では、ネットの病的使用（8項目中5項目以上）にあてはまる高校生は16.0％（男子13.2％・女子18.9％）でした。2012年は9.4％です。",
  },
  {
    q: "スマホ依存は病気ですか？",
    a: "久里浜医療センターは「スマホ依存という医学用語は存在しません」としています。WHOのICD-11で独立した診断名があるのは、ゲーム障害とギャンブル障害です。",
  },
  {
    q: "高校生は1日どのくらいスマホを使っていますか？",
    a: "こども家庭庁の令和7年度調査では、スマートフォンでネットを使う高校生の平日1日の平均は242.8分（約4時間3分）です。",
  },
  {
    q: "どこに相談すればいいですか？",
    a: "各都道府県・政令指定都市の精神保健福祉センターや保健所に相談できます。専門の医療機関は久里浜医療センターが全国のリストを公開しています。",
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

export default function KoukouseiSmartphoneIzonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "高校生のスマホ依存", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "高校生のスマホ依存" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">高校生</span>
            <span className="tag-pill bg-orange text-white">依存</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">高校生のスマホ依存：割合・睡眠への影響・テストと相談先</h1>
          <p className="text-g600 text-lg">高校生のスマホ・ネットの使いすぎについて、全国調査の割合、利用時間、睡眠への影響、自分で試せるテストと相談先を公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">高校生の約6人に1人にネットの病的使用が見られます（2017年の全国調査）</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・「スマホ依存」は医学用語ではありませんが、高校生の病的使用は2012年の9.4％から2017年は16.0％に増えました。</li>
              <li>・令和7年度の調査では、高校生の26.2％が「ネットにのめりこんで勉強に集中できなかったり睡眠不足になったりした」と答えています。</li>
              <li>・久里浜医療センターのテストで目安を確かめ、生活に支障があれば精神保健福祉センターに相談できます。</li>
            </ul>
          </div>

          <h2 className="section-title">「スマホ依存」は医学的な診断名ではありません</h2>
          <p className="text-sm text-g700 mb-3">久里浜医療センターは、スクリーニングテストのページで「スマホ依存という医学用語は存在しません」と説明しています。WHOの国際疾病分類（ICD-11）で行動の嗜癖として独立した診断名があるのは、ギャンブル障害とゲーム障害（ゲーム行動症）です。ゲーム障害は、通常12か月以上続き、生活に重大な支障が出ている場合に診断されます。</p>
          <p className="text-sm text-g700 mb-3">米国精神医学会のDSM-5-TRは、インターネットゲーム障害を「今後の研究が必要な状態」として載せており、インターネット全般・SNS・スマートフォンの利用の問題は含まないと明記しています。このページでは「スマホ依存」を、スマホやネットを使いすぎて生活に支障が出ている状態を指す一般的な言葉として使います。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kurihama.hosp.go.jp/hospital/screening/", "久里浜医療センター「スクリーニングテスト」")}、{a("https://www.who.int/news-room/questions-and-answers/item/addictive-behaviours-gaming-disorder", "WHO「Addictive behaviours: Gaming disorder」Q&A")}、{a("https://www.psychiatry.org/patients-families/internet-gaming", "米国精神医学会「Internet Gaming」")}（{CHECKED}）</p>
          <h2 className="section-title">高校生の「ネットの病的使用」は2017年に16.0％</h2>
          <p className="text-sm text-g700 mb-3">厚生労働科学研究の全国調査（中学48校・高校55校、64,329人を分析・2017年12月〜2018年2月）では、8項目の質問（ヤングの診断質問票）で5項目以上にあてはまる生徒を「病的使用者」としています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">2012年</th>
                  <th className="p-3 text-left border-b-2 border-blue">2017年</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]"><strong>高校生（計）</strong></td>
                  <td className="p-3 text-left text-g700">9.4％</td>
                  <td className="p-3 text-left text-g700"><strong>16.0％</strong></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生 男子</td>
                  <td className="p-3 text-left text-g700">7.6％</td>
                  <td className="p-3 text-left text-g700">13.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生 女子</td>
                  <td className="p-3 text-left text-g700">11.2％</td>
                  <td className="p-3 text-left text-g700">18.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学生（計）</td>
                  <td className="p-3 text-left text-g700">6.0％</td>
                  <td className="p-3 text-left text-g700">12.4％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">高校生では、5項目には届かないものの3〜4項目にあてはまる「不適応使用者」も、2012年の18.5％から2017年は27.1％に増えました。学年別の病的使用は、2017年に高1が16.1％、高2が15.6％、高3が15.3％で、学年による差は小さい結果です。</p>
          <p className="text-sm text-g700 mb-3">中高生を合わせた病的使用の推計は、2012年の約52万人から2017年の約93万人に増えたと厚生労働省の会議資料で示されています（高校生だけの推計人数は見つかりませんでした）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://mhlw-grants.niph.go.jp/system/files/download_pdf/2017/201709021A.pdf", "厚生労働科学研究 平成29年度 研究報告書（研究代表者 尾崎米厚・PDF）")}、{a("https://mhlw-grants.niph.go.jp/system/files/2015/153091/201516019B_upload/201516019B0005.pdf", "厚生労働科学研究「インターネット依存の実態解明と治療法開発に関する研究」平成25〜27年度 総合分担研究報告書（PDF）")}、{a("https://www.mhlw.go.jp/content/12205250/000759309.pdf", "厚生労働省 ゲーム依存症対策関係者連絡会議 資料2「ゲーム障害について」（PDF・5頁）")}。2017年の値は報告書 15頁・48頁（表62）。2012年の値は2012年の学年別生徒数で調整した値（{CHECKED}）</p>
          <h2 className="section-title">最新の調査：10代の16〜18％に病的使用の疑い</h2>
          <p className="text-sm text-g700 mb-3">久里浜医療センターが厚生労働省の補助事業として行った令和6年度の全国調査（10〜80歳・有効回答4,650人）では、同じ8項目の質問で5項目以上の「病的使用の疑い」が、10代の男性で15.6％、女性で17.9％でした。全年代では6.2％です。10代は10〜19歳で、高校生だけの値ではありません。</p>
          <p className="text-sm text-g700 mb-3">同じ報告書は、10〜29歳の病的使用の疑いが2018年調査の6.2％から14.5％に増えたとしています。また「ネット依存」「SNS依存」は正式な診断名ではないと注記しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ncasa-japan.jp/pdf/document114.pdf", "久里浜医療センター「令和6年度 ネット・ゲーム使用と生活習慣に関する実態調査」報告書（PDF）")}。報告書 研究要旨・21頁（表26）。2026年3月10日の修正後の版（{CHECKED}）</p>
          <h2 className="section-title">高校生のスマホ利用時間と「のめりこみ」の経験</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、スマートフォンでインターネットを使う高校生の平日1日の平均は242.8分（約4時間3分）で、5時間以上の高校生が32.3％でした。スマホ以外の機器も合わせると平均404.0分です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">「ネットにのめりこんで勉強に集中できなかったり、睡眠不足になったりしたことがある」</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合（令和7年度）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]"><strong>高校生（計）</strong></td>
                  <td className="p-3 text-left text-g700"><strong>26.2％</strong>（972人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生 男子</td>
                  <td className="p-3 text-left text-g700">25.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生 女子</td>
                  <td className="p-3 text-left text-g700">27.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学生</td>
                  <td className="p-3 text-left text-g700">24.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学生（10歳以上）</td>
                  <td className="p-3 text-left text-g700">14.5％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">高校生の約4人に1人が、ネットの使いすぎで勉強や睡眠に影響が出た経験があると答えています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。報告書 52頁（図表2-1-1-5-6）・45頁・65頁（図表2-1-1-7-2）（{CHECKED}）</p>
          <h2 className="section-title">睡眠への影響</h2>
          <p className="text-sm text-g700 mb-3">厚生労働省の「健康づくりのための睡眠ガイド2023」は、中学・高校生は8〜10時間を参考に睡眠時間を確保すること、スクリーンタイムは2時間以下にすること、寝室にデジタル機器を持ち込まないことを勧めています。</p>
          <p className="text-sm text-g700 mb-3">文部科学省の平成26年度の調査（小5〜高3・23,139人）では、寝る直前まで携帯電話などを使うことがよくある高校生（6,776人）のうち、朝なかなか起きられないことがよくある生徒が56.9％、午前中の授業中に眠くなることがよくある生徒が42.4％でした。古い調査のため、今の高校生にそのまま当てはまるとは限りません。</p>
          <p className="text-sm text-g700 mb-3">寝る前のスマホの影響と対策は「寝る前のスマホ」で詳しく解説しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF・こども版）")}、{a("https://www.mext.go.jp/a_menu/shougai/katei/__icsFiles/afieldfile/2015/04/30/1357460_02_1_1.pdf", "文部科学省「睡眠を中心とした生活習慣と子供の自立等との関係性に関する調査」報告書（平成26年度・PDF）")}。睡眠ガイド こども版、文部科学省 報告書 97頁（図表6-5-3）（{CHECKED}）</p>
          <h2 className="section-title">自分で確かめられるテスト</h2>
          <p className="text-sm text-g700 mb-3">久里浜医療センターは、スマホ・ネット・SNSの使い方を自分で確かめるテストを公開しています。結果は目安で、診断ではありません。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">テスト</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">判定の目安</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">SAS-SV（スマホ）</td>
                  <td className="p-3 text-left text-g700">10問・各1〜6点</td>
                  <td className="p-3 text-left text-g700">男子31点以上、女子33点以上で「スマホ依存の疑い」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">DQ（ネット）</td>
                  <td className="p-3 text-left text-g700">8問・はい／いいえ</td>
                  <td className="p-3 text-left text-g700">5問以上「はい」で「インターネット依存の疑い」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">IAT（ネット）</td>
                  <td className="p-3 text-left text-g700">20問・各1〜5点</td>
                  <td className="p-3 text-left text-g700">40〜69点「問題あり」、70点以上「重大な問題」</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">SMDS（SNS）</td>
                  <td className="p-3 text-left text-g700">9問</td>
                  <td className="p-3 text-left text-g700">5点以上でSNS依存の疑い</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ゲームのテスト（GAMESテストなど）は「ゲーム依存症のチェック方法」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://kurihama.hosp.go.jp/hospital/screening/", "久里浜医療センター「スクリーニングテスト」")}（{CHECKED}）</p>
          <h2 className="section-title">相談できるところ</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>精神保健福祉センター</strong>：各都道府県・政令指定都市にあり、依存症の相談を受け付けています（東京都は3か所）。</li>
            <li>・<strong>保健所</strong>：地域の窓口として相談できます。</li>
            <li>・<strong>専門の医療機関</strong>：久里浜医療センターは、ゲーム障害・ネット依存・スマホ依存を診る全国の医療機関のリスト（2025年11月改訂・116施設）を公開しています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">久里浜医療センターのネット依存治療部門は完全予約制で、新患の予約受付は月1回の指定日に電話で行っています。家族だけの相談やオンライン相談は自由診療です（2026年12月27日時点の案内）。受診を考えるときは、地域の精神保健福祉センターに先に相談すると、近くの医療機関を教えてもらえます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000070789.html", "厚生労働省「依存症対策」")}、{a("https://www.zmhwc.jp/centerlist.html", "全国精神保健福祉センター長会「全国精神保健福祉センター一覧」")}、{a("https://kurihama.hosp.go.jp/hospital/net_list.html", "久里浜医療センター「ゲーム障害・ネット依存・スマホ依存の治療施設リスト」")}、{a("https://kurihama.hosp.go.jp/hospital/section/internet_info.html", "久里浜医療センター「ネット依存治療部門（TIAR）」")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でできること（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. まず、睡眠時間・遅刻・成績など生活への影響を親子で確認する（利用時間だけで判断しない）。</li>
            <li>2. 高校生は自分で管理できる年齢でもあるため、制限を一方的に決めるより、寝る時刻と充電場所など守りやすい点から本人と決める。</li>
            <li>3. 上のテストを本人が試し、結果を話題にする。</li>
            <li>4. 学校に行けない・昼夜逆転が続くなど生活が崩れているときは、精神保健福祉センターや専門の医療機関に相談する。</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://mhlw-grants.niph.go.jp/system/files/download_pdf/2017/201709021A.pdf", "厚生労働科学研究 平成29年度 研究報告書（研究代表者 尾崎米厚・PDF）")}、{a("https://kurihama.hosp.go.jp/hospital/screening/", "久里浜医療センター「スクリーニングテスト」")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}、{a("https://www.zmhwc.jp/centerlist.html", "全国精神保健福祉センター長会「全国精神保健福祉センター一覧」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-neru-mae/" className="btn-primary">寝る前のスマホ</Link>
              <Link href="/knowledge/game-izonsho-check/" className="btn-accent">ゲーム依存症のチェック方法</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-primary">スマホ依存対策アプリ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
