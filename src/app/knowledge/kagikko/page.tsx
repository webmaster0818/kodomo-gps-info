import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "鍵っ子とは？共働き1,254万世帯の時代の放課後｜一人で過ごす子の割合・居場所の数・帰宅時の約束を公的資料で確認【2026年12月】",
  description:
    "鍵っ子は公的な用語ではなく、行政は「保護者が昼間家庭にいない小学生」と呼びます。共働き世帯数の推移、放課後に一人で自宅にいる子の人数（埼玉県調査）、学童・児童館の数、警察が呼びかける帰宅時の約束をまとめました。",
  keywords: ["鍵っ子", "鍵っ子とは", "鍵っ子 割合", "鍵っ子 小学生 注意"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "「鍵っ子」は何年生から多いのですか？",
    a: "学年別に一人で過ごす割合を示した全国調査は見当たりませんでした。学童の登録児童は4年生から大きく減るため（2025年は3年生338,356人、4年生198,714人）、高学年になると一人で過ごす時間が増えると考えられます。",
  },
  {
    q: "鍵っ子は法律で禁止されていますか？",
    a: "子どもが一人で留守番をすることを年齢で禁止する国の法律はありません。時間の長さや時間帯、約束事を家庭で決めて判断します。",
  },
  {
    q: "帰宅したことを仕事中に知る方法はありますか？",
    a: "電話やメッセージのほか、GPS端末の「到着通知」（自宅などの登録した場所に着くと保護者のスマートフォンに知らせる機能）を使う方法があります。",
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

export default function KagikkoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "鍵っ子とは", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "鍵っ子とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">留守番</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">鍵っ子とは？放課後の実態と帰宅時の約束</h1>
          <p className="text-g600 text-lg">「鍵っ子」と呼ばれる子どもの放課後を、共働き世帯の統計・自治体の調査・警察の呼びかけで整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">鍵っ子は公的な用語ではありません。共働き世帯の増加で、放課後に一人で過ごす子どもは身近な存在です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2025年の共働き世帯は1,254万世帯で、専業主婦世帯の3.5倍です（内閣府）。</li>
              <li>・埼玉県の調査では、小1・小4の保護者28,673人のうち2,334人が「子ども一人で自宅にいる日がある」と答えました。</li>
              <li>・帰宅時は「周りを確認してから鍵を開ける」「来客・電話に出ない」が警察・自治体の共通の呼びかけです。</li>
            </ul>
          </div>

          <h2 className="section-title">「鍵っ子」は公的な用語ではありません</h2>
          <p className="text-sm text-g700 mb-3">「鍵っ子」は、親が仕事などで不在のため、自分で鍵を開けて帰宅する子どもを指す言葉として使われています。ただし、国の省庁が定義した用語ではありません。当サイトが確認した範囲では、文化庁や各省庁の資料に「鍵っ子」の定義は見当たりませんでした。</p>
          <p className="text-sm text-g700 mb-3">行政の文書では、こども家庭庁が放課後児童クラブの対象を「保護者が労働等により昼間家庭にいない小学生」と書き、厚生労働省の経緯資料は「共働き家庭など留守家庭の」児童と書いています。このページでは、これらの子どもを指して「鍵っ子」と呼びます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}、{a("https://www.mhlw.go.jp/topics/2015/02/dl/tp0219-13-05d.pdf", "厚生労働省「放課後児童対策の経緯」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">共働き世帯は専業主婦世帯の3.5倍になりました</h2>
          <p className="text-sm text-g700 mb-3">内閣府の男女共同参画白書によると、2025年の「雇用者の共働き世帯」は1,254万世帯で、「男性雇用者と無業の妻から成る世帯」（358万世帯）の3.5倍です。どちらも妻が64歳以下の世帯の数です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年</th>
                  <th className="p-3 text-left border-b-2 border-blue">共働き世帯</th>
                  <th className="p-3 text-left border-b-2 border-blue">専業主婦世帯</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1985年</td>
                  <td className="p-3 text-left text-g700">718万</td>
                  <td className="p-3 text-left text-g700">936万</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1991年</td>
                  <td className="p-3 text-left text-g700">871万</td>
                  <td className="p-3 text-left text-g700">864万</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2000年</td>
                  <td className="p-3 text-left text-g700">929万</td>
                  <td className="p-3 text-left text-g700">878万</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2010年</td>
                  <td className="p-3 text-left text-g700">986万</td>
                  <td className="p-3 text-left text-g700">737万</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2020年</td>
                  <td className="p-3 text-left text-g700">1,180万</td>
                  <td className="p-3 text-left text-g700">466万</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2025年</td>
                  <td className="p-3 text-left text-g700">1,254万</td>
                  <td className="p-3 text-left text-g700">358万</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">1991年に共働き世帯が初めて専業主婦世帯を上回り、その後は差が広がっています。2025年の共働き世帯のうち、妻がフルタイム（週35時間以上）の世帯は542万、パートの世帯は712万です。表は白書のデータから当サイトが年を選んで作成しました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.gender.go.jp/about_danjo/whitepaper/r08/zentai/html/honpen/b1_s00_01.html", "内閣府「令和8年版 男女共同参画白書」")}、{a("https://www.gender.go.jp/about_danjo/whitepaper/r08/zentai/html/honpen/csv/zuhyo00-05.csv", "同 特－5図のデータ（CSV）")}（{CHECKED}）</p>
          <h2 className="section-title">放課後に一人で家にいる子どもの割合</h2>
          <p className="text-sm text-g700 mb-3">放課後に一人で過ごす子どもの割合を学年別に示した全国調査は、当サイトが確認した範囲では見当たりませんでした。参考になるのが、埼玉県が2024年9〜10月に県内の公立小学校1年生・4年生の保護者に行った調査です（回答28,673人）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">平日の放課後の過ごし方</th>
                  <th className="p-3 text-left border-b-2 border-blue">人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者もきょうだいも不在で、子ども一人で自宅にいる（週5日）</td>
                  <td className="p-3 text-left text-g700">446人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同（週3〜4日）</td>
                  <td className="p-3 text-left text-g700">648人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同（週1〜2日）</td>
                  <td className="p-3 text-left text-g700">717人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同（月3〜4回）</td>
                  <td className="p-3 text-left text-g700">191人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同（月1〜2回）</td>
                  <td className="p-3 text-left text-g700">332人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">合計</td>
                  <td className="p-3 text-left text-g700">2,334人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">合計2,334人は回答者の約8.1％にあたります（割合は当サイトの計算で、1年生と4年生を合わせた値です）。夏休みなどの長期休みに一人で自宅にいる子どもは2,180人でした。</p>
          <p className="text-sm text-g700 mb-3">同じ調査で、平日の朝に子どもを一人で家に残すことについての不安（複数回答）は、「防犯面」が85.2％、「戸締りや火の始末など防災の面」が84.0％でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.saitama.lg.jp/documents/166938/kekka.pdf", "埼玉県「放課後と夏休み等の過ごしかた調査」結果（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">放課後の居場所の数</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">居場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">数</th>
                  <th className="p-3 text-left border-b-2 border-blue">時点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">放課後児童クラブ（学童）</td>
                  <td className="p-3 text-left text-g700">25,928か所・登録1,570,645人</td>
                  <td className="p-3 text-left text-g700">2025年5月1日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">同（速報値）</td>
                  <td className="p-3 text-left text-g700">登録1,602,037人・待機14,713人</td>
                  <td className="p-3 text-left text-g700">2026年5月1日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">放課後子供教室</td>
                  <td className="p-3 text-left text-g700">11,677教室（10,504校）</td>
                  <td className="p-3 text-left text-g700">2026年5月1日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童館</td>
                  <td className="p-3 text-left text-g700">4,168館</td>
                  <td className="p-3 text-left text-g700">2025年10月1日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">学童は保護者が昼間家庭にいない小学生が対象で、放課後子供教室は全ての児童が対象です。児童館は18歳未満の子どもが自由に来館できます。地域によっては待機児童が出ているため、早めに自治体の窓口で空き状況を確認してください。学年が上がると学童に入りにくくなる事情は「小4の壁」のページで詳しく説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/65a48f05/20260710_policies_kosodateshien_houkago-jidou_87.pdf", "同「令和8年度 放課後児童クラブの実施状況（速報値）」（PDF）")}、{a("https://manabi-mirai.mext.go.jp/upload/2026_chousa_gaiyou.pdf", "文部科学省「令和8年度 コミュニティ・スクール及び地域学校協働活動実施状況調査」概要（PDF）")}、{a("https://www.mhlw.go.jp/toukei/saikin/hw/fukushi/25/dl/soukatsu.pdf", "厚生労働省「令和7年 社会福祉施設等調査」総括表（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">帰宅したときの約束：警察・自治体の呼びかけ</h2>
          <p className="text-sm text-g700 mb-3">子どもが一人で帰宅し、家で過ごすときの注意を、警察や自治体の資料から集めました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">呼びかけの内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">出典</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">玄関の前</td>
                  <td className="p-3 text-left text-g700">鍵を持っていることを周りに分からないようにし、玄関先でスムーズに取り出す。ついてくる人がいないか確認してから家に入る</td>
                  <td className="p-3 text-left text-g700">千葉市</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">家に入るとき</td>
                  <td className="p-3 text-left text-g700">大きな声で「ただいま」と言う</td>
                  <td className="p-3 text-left text-g700">千葉市・神奈川県警</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">家の中</td>
                  <td className="p-3 text-left text-g700">在宅中も玄関や窓に鍵を掛ける。チェーンを掛ける習慣をつける</td>
                  <td className="p-3 text-left text-g700">長野県警・埼玉県警</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">来客</td>
                  <td className="p-3 text-left text-g700">留守番中は来客に対応しない。家族以外ならドアを開けない</td>
                  <td className="p-3 text-left text-g700">埼玉県警・千葉市</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">電話</td>
                  <td className="p-3 text-left text-g700">留守番電話にして出ない。出てしまったら保護者の不在を悟られないように答える</td>
                  <td className="p-3 text-left text-g700">千葉市・長野県警</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">侵入者がいたら</td>
                  <td className="p-3 text-left text-g700">安全な場所に逃げることを優先する</td>
                  <td className="p-3 text-left text-g700">長野県警</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">長野県警は、約束した内容を紙に書いて、目に付きやすい場所に貼っておくことを勧めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.chiba.jp/shimin/shimin/chiikianzen/02_kodomoanzenkakuho.html", "千葉市「子どもの留守番に係る防犯対策等について」")}、{a("https://www.pref.nagano.lg.jp/police/anshin/kodomojosei/korona.html", "長野県警察「子供の留守番中や外出時の安全対策」")}、{a("https://www.police.pref.saitama.lg.jp/documents/21675/bouhannsokuhou-2.pdf", "埼玉県警察「防犯速報 第2号」（2025年9月30日・PDF）")}、{a("https://www.police.pref.kanagawa.jp/assets/entry/d0171_58.pdf", "神奈川県警察 防犯資料（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">一人のときの火の扱い</h2>
          <p className="text-sm text-g700 mb-3">東京消防庁によると、2018年から2022年までの5年間に、管内で12歳以下の子どもの火遊びが原因の火災が87件起きました。年齢別では10歳が28件で最も多く、6歳以上では15時台から16時台に多く発生しています。発火源の約6割はライターでした。</p>
          <p className="text-sm text-g700 mb-3">事例には、子どもが一人で留守番をしているときに出火したものがあります。ライターやマッチは子どもの手の届かない場所に置いてください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/children_pwfire.html", "東京消防庁「日常生活における火災や事故を防止しよう」（子どもの火遊び）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておくこと（当サイトの整理）</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・帰宅したら、保護者に連絡する方法（電話・メッセージ・GPS端末の到着通知など）</li>
            <li>・鍵をなくしたときに行く場所と、連絡する相手</li>
            <li>・来客・電話には出ないという約束</li>
            <li>・火やガスを使ってよいかどうか</li>
            <li>・困ったときに駆け込める近所の家や「こども110番の家」</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この一覧は、上の警察・自治体の呼びかけをもとに当サイトが作成したものです。鍵の持たせ方は「子どもに家の鍵を持たせる方法」、留守番を始める年齢の考え方は「子どもの留守番は何歳から」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.pref.nagano.lg.jp/police/anshin/kodomojosei/korona.html", "長野県警察「子供の留守番中や外出時の安全対策」")}、{a("https://www.city.chiba.jp/shimin/shimin/chiikianzen/02_kodomoanzenkakuho.html", "千葉市「子どもの留守番に係る防犯対策等について」")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}、{a("https://www.pref.saitama.lg.jp/documents/166938/kekka.pdf", "埼玉県「放課後と夏休み等の過ごしかた調査」結果（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-kagi-motasekata/" className="btn-primary">子どもに家の鍵を持たせる方法</Link>
              <Link href="/knowledge/rusuban-nansai-kara/" className="btn-accent">子どもの留守番は何歳から</Link>
              <Link href="/knowledge/sho4-no-kabe/" className="btn-primary">小4の壁とは</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
