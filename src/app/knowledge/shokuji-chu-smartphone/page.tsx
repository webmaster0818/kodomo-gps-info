import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "食事中のスマホ｜高校生の56.0％・親の62.3％が使用（2018年調査）、家庭のルールで最も多い「食事中は禁止」と小児科医会の提言【2026年12月】",
  description:
    "食事中にスマホを使う子どもは高校生で56.0％、親は62.3％でした（NTTドコモ 2018年調査）。家庭のルールの割合、小児科の団体の提言、食事中の画面と食習慣の研究、共食の回数の推移、ルールの決め方を整理しました。",
  keywords: ["食事中 スマホ", "食事中 スマホ 子供", "食事中 スマホ マナー", "食事中 スマホ ルール"],
};

const CHECKED = '2026年12月27日確認';

const faqData = [
  {
    q: "食事中にスマホを使う子どもはどのくらいいますか？",
    a: "NTTドコモの2018年の調査では、小学生（10歳以上）35.0％、中学生42.0％、高校生56.0％でした。親は62.3％です。全国規模の官公庁の調査は見つかりませんでした。",
  },
  {
    q: "食事中のスマホはなぜ良くないとされるのですか？",
    a: "日本小児科医会は食事中の画面の視聴をやめるよう提言しており、家族の会話が減ることなどが理由に挙げられています。研究では食事中の画面と食習慣や体重との関連が報告されていますが、原因かどうかは分かっていません。",
  },
  {
    q: "「食事中は禁止」のルールを決めている家庭は多いですか？",
    a: "モバイル社会研究所の2018年の調査では、スマホのルールを決めている保護者のうち「食事中にスマホを利用しない」を決めている割合は小学1〜3年生68％、中学生82％でした。",
  },
  {
    q: "親が食事中にスマホを使うと子どもはどう感じますか？",
    a: "ドコモの調査で、親の食事中のスマホに何かを感じる小学生は63.0％で、その57.1％が「使わないでほしい」と答えています。",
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

export default function ShokujiChuSmartphonePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "食事中のスマホ", datePublished: '2026-12-27', dateModified: '2026-12-27', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "食事中のスマホ" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">食事</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">食事中のスマホ：子どもと親の使用率・家庭のルール・提言</h1>
          <p className="text-g600 text-lg">食事中のスマホについて、子どもと親の使用率、家庭のルール、小児科の団体の提言、研究で分かっていることを公表資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">食事中のスマホは、子どもより親のほうが多く使っています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2018年のドコモの調査では、食事中にスマホを使うのは小学生35.0％・中学生42.0％・高校生56.0％、親は62.3％でした。</li>
              <li>・「食事中はスマホ禁止」は子どものスマホのルールで最も多く、日本小児科医会も2004年から食事中の画面を控えるよう提言しています。</li>
              <li>・食事中の画面と食習慣・体重の関連を示す研究がありますが、原因かどうかは分かっていません。</li>
            </ul>
          </div>

          <h2 className="section-title">食事中にスマホを使う子どもは、高校生で56.0％（2018年調査）</h2>
          <p className="text-sm text-g700 mb-3">NTTドコモが2018年3月に、スマホを使う小学生（10歳以上）〜高校生300人と、小中高生の子どもを持つ親300人に行ったインターネット調査です。親子で一緒に食事をしない人は対象から除いています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">回答者</th>
                  <th className="p-3 text-left border-b-2 border-blue">食事中に自分がスマホを使う</th>
                  <th className="p-3 text-left border-b-2 border-blue">食事中に相手（親／子ども）がスマホを使う</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学生（100人）</td>
                  <td className="p-3 text-left text-g700">35.0％</td>
                  <td className="p-3 text-left text-g700">65.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学生（100人）</td>
                  <td className="p-3 text-left text-g700">42.0％</td>
                  <td className="p-3 text-left text-g700">53.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生（100人）</td>
                  <td className="p-3 text-left text-g700">56.0％</td>
                  <td className="p-3 text-left text-g700">49.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">親（300人）</td>
                  <td className="p-3 text-left text-g700"><strong>62.3％</strong></td>
                  <td className="p-3 text-left text-g700">48.0％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">学年が上がるほど子どもの使用は増えますが、最も多いのは親でした。親が食事中にスマホを使うと「何かを感じる」と答えた子どもは小学生63.0％・中学生54.0％・高校生50.0％で、小学生が感じたことは「使わないでほしい」57.1％、「自分の話を聞いていない」31.7％、「つまらない」30.2％でした。</p>
          <p className="text-sm text-g700 mb-3">子どもが食事中に画面を見る割合を全国規模で調べた官公庁の調査は、2026年12月27日時点で見つかりませんでした。上の値は1社の調査で、8年前のものです。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://cdn.kyodonewsprwire.jp/prwfile/release/M102603/201804173017/_prw_OR1fl_1IXkGhRE.pdf", "NTTドコモ「親と子の食事中のスマホマナー調査」報道用資料（2018年4月16日・PDF）")}、{a("https://kyodonewsprwire.jp/release/201804173017", "共同通信PRワイヤー 配信ページ（NTTドコモ 2018年4月）")}。報道用資料 1〜2頁（図2-1・2-2・3-1・3-2）（{CHECKED}）</p>
          <h2 className="section-title">「食事中は使わない」は家庭のルールで最も多い</h2>
          <p className="text-sm text-g700 mb-3">同じドコモの調査で、子どものスマホのルールとして最も多かったのが「食事中はスマホ禁止」でした（ルールがある子どものうち小学生52.6％・中学生48.3％・高校生52.1％）。食事中にスマホを手元（食卓の上）に置く子どもは小学生27.0％・中学生22.0％・高校生35.0％、親は27.7％です。</p>
          <p className="text-sm text-g700 mb-3">NTTドコモ モバイル社会研究所の2018年の調査（関東の小中学生と保護者500組）でも、スマホのルールを決めている保護者のうち「食事中にスマホを利用しない」を決めている割合は次のとおりでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">子どもの学年</th>
                  <th className="p-3 text-left border-b-2 border-blue">「食事中にスマホを利用しない」</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学1〜3年生（47人）</td>
                  <td className="p-3 text-left text-g700">68％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学4〜6年生（69人）</td>
                  <td className="p-3 text-left text-g700">74％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学1〜3年生（130人）</td>
                  <td className="p-3 text-left text-g700">82％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査には「食事中」の選択肢はなく、近い項目の「利用する場所」をルールにしている保護者は34.0％（ルールを決めている保護者2,372人のうち。小学生の保護者は46.6％）でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://cdn.kyodonewsprwire.jp/prwfile/release/M102603/201804173017/_prw_OR1fl_1IXkGhRE.pdf", "NTTドコモ「親と子の食事中のスマホマナー調査」報道用資料（2018年4月16日・PDF）")}、{a("https://www.moba-ken.jp/project/children/kodomo09.html", "NTTドコモ モバイル社会研究所「子どものケータイ利用に関する調査2018」")}、{a("https://www.moba-ken.jp/project/children/kod_ict_no01.pdf", "同 2017年の子ども調査（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）")}。モバイル社会研究所の値は図2から読み取り。こども家庭庁は報告書 100頁（{CHECKED}）</p>
          <h2 className="section-title">小児科の団体の提言</h2>
          <p className="text-sm text-g700 mb-3">日本小児科医会は2004年の提言で「授乳中、食事中のテレビ・ビデオの視聴は止めましょう」とし、日本小児科学会の委員会も同じ年に「授乳中や食事中はテレビをつけないようにしましょう」と提言しています。どちらもスマホが普及する前の提言ですが、食事中の画面を控える考え方は同じです。</p>
          <p className="text-sm text-g700 mb-3">旭川小児科医会の5歳児健診対策チームが2026年4月に作った資料は、「食事中の利用や寝室への持ち込みは、家族の会話がなくなり、遅寝の習慣がつきます」として、食事中の利用を禁止するよう勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.jpa-web.org/dcms_media/other/ktmedia_teigenzenbun.pdf", "日本小児科医会「『子どもとメディア』の問題に対する提言」（2004年2月・PDF）")}、{a("https://www.jpeds.or.jp/uploads/files/20040401_TV_teigen.pdf", "日本小児科学会 こどもの生活環境改善委員会「乳幼児のテレビ・ビデオ長時間視聴は危険です」（2004年4月・PDF）")}、{a("https://www.city.asahikawa.hokkaido.jp/kurashi/218/225/227/d083675_d/fil/media.pdf", "旭川小児科医会 5歳児健診対策チーム「子どもとデジタルメディアの上手なつきあい方」（2026年4月・旭川市・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">研究で分かっていること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">研究</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">結果</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Ghobadi ほか（2018・メタ解析）</td>
                  <td className="p-3 text-left text-g700">20の観察研究・84,825人</td>
                  <td className="p-3 text-left text-g700">テレビを見ながら食べることは過体重と関連（オッズ比1.28）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Gleeson ほか（2026）</td>
                  <td className="p-3 text-left text-g700">米国ニューヨーク市の2〜6歳と保護者314組</td>
                  <td className="p-3 text-left text-g700">食事中の画面使用は、果物・野菜が少なく、甘い物・加糖飲料が多いことと関連</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Hammons・Fiese（2011・メタ解析）</td>
                  <td className="p-3 text-left text-g700">17研究・182,836人</td>
                  <td className="p-3 text-left text-g700">家族で食べる回数が週3回以上の子どもは、過体重のオッズが12％低い</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Radesky ほか（2014・観察）</td>
                  <td className="p-3 text-left text-g700">ファストフード店で幼い子どもと食事をする保護者55人</td>
                  <td className="p-3 text-left text-g700">40人が食事中に機器を使用。没頭している保護者ほど子どもに厳しく反応する傾向</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">いずれも「関連」を示したもので、画面が原因だと証明したものではありません。また、スマホではなくテレビを対象にした研究や、海外の研究が中心です。日本の子どもについて食事中のスマホを直接調べた査読論文は見つかりませんでした。</p>
          <p className="text-sm text-g700 mb-3">国内では、京都市教育委員会の中学2年生への調査（令和元年度・回収1,780人）で、食事中にテレビ・スマホ・パソコン等を「見ないことが多い」生徒のほうが、栄養バランスを考えている割合が高い結果でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pubmed.ncbi.nlm.nih.gov/29266643/", "Ghobadi ほか（Obesity Reviews 2018・PubMed）")}、{a("https://pubmed.ncbi.nlm.nih.gov/43144876/", "Gleeson ほか（Childhood Obesity 2026・PubMed）")}、{a("https://pubmed.ncbi.nlm.nih.gov/21536618/", "Hammons・Fiese（Pediatrics 2011・PubMed）")}、{a("https://pubmed.ncbi.nlm.nih.gov/24616357/", "Radesky ほか（Pediatrics 2014・PubMed）")}、{a("https://www.city.kyoto.lg.jp/kyoiku/cmsfiles/contents/0000271/271924/R0309houkokusho.pdf", "京都市教育委員会「令和元年度 中学校給食の充実及び食育の推進に関する実態調査」詳細分析結果報告書（PDF）")}。京都市は報告書 11頁（{CHECKED}）</p>
          <h2 className="section-title">家族で食べる回数は減っている</h2>
          <p className="text-sm text-g700 mb-3">農林水産省の令和7年度食育白書によると、朝食・夕食を家族と一緒に食べる「共食」の回数は週8.6回で、第4次食育推進基本計画の目標（週11回以上）を下回り、平成23年度の10.4回から減っています（20歳以上への調査）。一緒に食べる機会が限られるほど、その時間をスマホなしで過ごす意味は大きくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.maff.go.jp/j/syokuiku/wpaper/r7/attach/pdf/r7_wpaper-11.pdf", "農林水産省「令和7年度 食育白書」第3部（PDF）")}、{a("https://www.maff.go.jp/j/syokuiku/plan/4_plan/attach/pdf/index-29.pdf", "農林水産省「第4次食育推進基本計画」（PDF）")}。白書 177〜178頁（{CHECKED}）</p>
          <h2 className="section-title">家庭でのルールの決め方（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 「食事中はスマホを食卓に置かない」など、使わないだけでなく置き場所まで決める（手元にあると使いやすいため）。</li>
            <li>2. 親も同じルールを守る。ドコモの調査では、親のスマホ使用にもルールを作るべきだと答えた子どもが小学生で43.0％いました。</li>
            <li>3. 連絡を待つ必要があるときなど、例外の扱いを先に決めておく。</li>
            <li>4. テレビをつけたまま食べる習慣も合わせて見直す。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">家庭のルール全体の決め方は「子どものスマホのルール」、親自身の使い方は「親のスマホ依存」で解説しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://cdn.kyodonewsprwire.jp/prwfile/release/M102603/201804173017/_prw_OR1fl_1IXkGhRE.pdf", "NTTドコモ「親と子の食事中のスマホマナー調査」報道用資料（2018年4月16日・PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://cdn.kyodonewsprwire.jp/prwfile/release/M102603/201804173017/_prw_OR1fl_1IXkGhRE.pdf", "NTTドコモ「親と子の食事中のスマホマナー調査」報道用資料（2018年4月16日・PDF）")}、{a("https://www.moba-ken.jp/project/children/kodomo09.html", "NTTドコモ モバイル社会研究所「子どものケータイ利用に関する調査2018」")}、{a("https://www.jpa-web.org/dcms_media/other/ktmedia_teigenzenbun.pdf", "日本小児科医会「『子どもとメディア』の問題に対する提言」（2004年2月・PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
              <Link href="/knowledge/oya-smartphone-izon/" className="btn-accent">親のスマホ依存</Link>
              <Link href="/knowledge/smartphone-neru-mae/" className="btn-primary">寝る前のスマホ</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
