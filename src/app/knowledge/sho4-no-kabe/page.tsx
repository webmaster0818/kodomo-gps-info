import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "小4の壁とは？学童の待機児童は4年生が最多（5,589人）｜対象学年の決まり・代わりの居場所・自治体の例を公的資料で確認【2026年12月】",
  description:
    "小4の壁は、4年生で学童に入りにくくなることです。法律上は6年生まで対象ですが、2025年の待機児童16,330人のうち4年生が5,589人で最多でした。学年別の数、対象学年を限る市町村の数、放課後子供教室・児童館、国の対策をまとめました。",
  keywords: ["小4の壁", "小4の壁 学童", "小4の壁 対策", "学童 4年生 待機"],
};

const CHECKED = '2026年12月23日確認';

const faqData = [
  {
    q: "小4の壁はなぜ起きるのですか？",
    a: "学童の定員に限りがあり、多くの自治体で低学年が優先されるためです。こども家庭庁の調査では、2025年の待機児童は4年生が5,589人で全学年で最多でした。",
  },
  {
    q: "4年生は学童に入れないのですか？",
    a: "法律では6年生まで対象です。ただし、自治体によっては対象を3年生や4年生までとしているほか、定員を超えると低学年が優先されます。お住まいの自治体の入所基準を確認してください。",
  },
  {
    q: "学童に入れなかったら、どこで過ごす子どもが多いですか？",
    a: "こども家庭庁のアンケートでは、学童を利用できなかった子どもの主な過ごし方は「自宅で過ごしている（留守番）」が63.9％でした。",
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

export default function Sho4NoKabePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "小4の壁とは", datePublished: '2026-12-23', dateModified: '2026-12-23', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "小4の壁とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">学童</span>
            <span className="tag-pill bg-orange text-white">小学生</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">小4の壁とは？学童の待機児童と代わりの居場所</h1>
          <p className="text-g600 text-lg">小学4年生で学童に入りにくくなる「小4の壁」を、こども家庭庁の統計と国の対策で整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">法律上は6年生まで学童の対象ですが、待機児童は4年生が最も多くなっています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2025年5月1日の待機児童16,330人のうち、4年生は5,589人（34.2％）です。</li>
              <li>・対象学年を6年生までにしている市町村は96.0％で、壁の主な原因は定員と低学年の優先です。</li>
              <li>・代わりの居場所として、放課後子供教室（11,677教室）と児童館（4,168館）があります。</li>
            </ul>
          </div>

          <h2 className="section-title">小4の壁とは：学童に入りにくくなり、放課後の居場所に困ること</h2>
          <p className="text-sm text-g700 mb-3">「小4の壁」は、子どもが小学4年生になると放課後児童クラブ（学童）に入りにくくなり、放課後の過ごし方や保護者の働き方を見直す必要が出てくることを指す言葉です。国が定義した用語ではありませんが、統計を見ると、学童の待機児童は4年生で最も多くなっています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">法律上は6年生まで対象：2015年度からの変更</h2>
          <p className="text-sm text-g700 mb-3">児童福祉法第6条の3第2項は、放課後児童健全育成事業の対象を「小学校に就学している児童であつて、その保護者が労働等により昼間家庭にいないもの」と定めています。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の資料によると、2015年度（平成27年度）の法改正で、対象が「おおむね10歳未満」から小学6年生までに広がりました。法律の上では、4年生以上も学童の対象です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/322AC0000000164", "e-Gov 法令検索 児童福祉法")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">学年別の登録児童数と待機児童数（2025年5月1日）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学年</th>
                  <th className="p-3 text-left border-b-2 border-blue">登録児童数</th>
                  <th className="p-3 text-left border-b-2 border-blue">待機児童数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">1年生</td>
                  <td className="p-3 text-left text-g700">456,418人</td>
                  <td className="p-3 text-left text-g700">1,966人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2年生</td>
                  <td className="p-3 text-left text-g700">422,493人</td>
                  <td className="p-3 text-left text-g700">1,805人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">3年生</td>
                  <td className="p-3 text-left text-g700">338,356人</td>
                  <td className="p-3 text-left text-g700">3,305人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">4年生</td>
                  <td className="p-3 text-left text-g700">198,714人</td>
                  <td className="p-3 text-left text-g700">5,589人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">5年生</td>
                  <td className="p-3 text-left text-g700">102,111人</td>
                  <td className="p-3 text-left text-g700">2,644人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">6年生</td>
                  <td className="p-3 text-left text-g700">52,553人</td>
                  <td className="p-3 text-left text-g700">1,021人</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">合計</td>
                  <td className="p-3 text-left text-g700">1,570,645人</td>
                  <td className="p-3 text-left text-g700">16,330人</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">4年生は登録児童全体の12.7％ですが、待機児童では34.2％を占め、全学年で最も多くなっています。前年（2024年）も4年生の待機児童は5,707人（32.3％）で最多でした。</p>
          <p className="text-sm text-g700 mb-3">2026年5月1日の速報値では、登録児童数は1,602,037人、待機児童数は14,713人です。速報値には学年別の数が載っていません。待機児童は年度の途中で減る傾向があり、2025年10月1日時点では7,363人でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/65a48f05/20260710_policies_kosodateshien_houkago-jidou_87.pdf", "同「令和8年度 放課後児童クラブの実施状況（速報値）」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">対象学年を3年生・4年生までにしている市町村</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の調査では、条例や要綱で学童の対象学年を定めている1,633市町村のうち、96.0％（1,568）が6年生までを対象にしています。3年生までが35（2.1％）、4年生までが29（1.8％）、5年生までが1でした。</p>
          <p className="text-sm text-g700 mb-3">対象学年を6年生までにしていない65市町村が、対象外の子どもにどう対応しているかは次のとおりです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象外の子どもへの対応</th>
                  <th className="p-3 text-left border-b-2 border-blue">市町村数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">放課後子供教室</td>
                  <td className="p-3 text-left text-g700">20（30.8％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童館</td>
                  <td className="p-3 text-left text-g700">12（18.5％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自治体独自の事業</td>
                  <td className="p-3 text-left text-g700">2</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">その他</td>
                  <td className="p-3 text-left text-g700">18</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特に対応していない</td>
                  <td className="p-3 text-left text-g700">13（20.0％）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">多くの市町村は6年生までを対象にしているため、「4年生から学童に入れない」のは主に定員と低学年の優先によるものです。お住まいの自治体の入所基準で、4年生以上の扱いを確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">自治体の例：練馬区・江東区</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>練馬区</strong>：一部の学童クラブで高学年（4〜6年生）を受け入れています。2026年度は10施設で、先着順の受付です。区は「今年度対象であっても、次年度は対象とならない場合があります」としています。</li>
            <li>・<strong>江東区</strong>：学童にあたる「江東きっずクラブB登録」の対象は、1〜3年生と、障害等のある4〜6年生です。放課後子ども教室にあたる「A登録」は1〜6年生が対象で、利用要件・定員はなく、年額は登録料500円・保険料500円です（2027年度の利用案内）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/gakudo/060221kougakunenn.html", "練馬区「学童クラブにおける高学年の受入れ」")}、{a("https://www.city.koto.lg.jp/583211/kodomo/hokago/gakudo/documents/r9riyouannnai.pdf", "江東区「令和9年度 江東きっずクラブ 利用案内」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">学童の代わりになる居場所</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">居場所</th>
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">放課後子供教室</td>
                  <td className="p-3 text-left text-g700">その学校の全ての児童</td>
                  <td className="p-3 text-left text-g700">全国11,677教室。73.2％が学校の敷地内で実施。開催は月1回程度以下が30.9％、週4〜5回が19.8％と地域差が大きい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">児童館</td>
                  <td className="p-3 text-left text-g700">18歳未満の全ての子ども</td>
                  <td className="p-3 text-left text-g700">全国4,168館。ガイドラインは「こどもが自らの意思でひとりでも利用することができる」と定めている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">習い事・民間の学童</td>
                  <td className="p-3 text-left text-g700">事業者による</td>
                  <td className="p-3 text-left text-g700">費用・送迎の有無は事業者ごとに異なる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">放課後子供教室は毎日開かれているとは限りません。開催日と時間を学校や自治体で確認してください。費用について、国の資料に「無料」と定めた記載は見当たりませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://manabi-mirai.mext.go.jp/upload/2026_chousa_gaiyou.pdf", "文部科学省「令和8年度 コミュニティ・スクール及び地域学校協働活動実施状況調査」概要（PDF）")}、{a("https://www.mhlw.go.jp/toukei/saikin/hw/fukushi/25/dl/soukatsu.pdf", "厚生労働省「令和7年 社会福祉施設等調査」総括表（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/8f03ee44-b4a9-4206-a613-e0ecf72b380c/509f86c8/20241206_policies_kosodateshien_jidoukan_13.pdf", "こども家庭庁「児童館ガイドライン」改正通知（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">待機になった家庭の過ごし方：国のアンケート</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁が2025年7月に、学童を利用できなかった子どもの保護者に行ったアンケート（回答1,865件）では、待機中の学年（複数回答）は4年生が689件で最も多く、主な過ごし方は「自宅で過ごしている（留守番）」が1,191件（63.9％）でした。</p>
          <p className="text-sm text-g700 mb-3">自由記述には「低学年優先は理解できるが、柔軟な対応を望む」（約40件）、「夏休みなど長期休みは一人で家にいるのが不安」（約100件）という声がありました。このアンケートは全学年をまとめた集計で、4年生だけの割合ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c8ae9a5b/20251222_policies_kosodateshien_houkago-jidou_79.pdf", "こども家庭庁「放課後のこどもの過ごし方に関する保護者アンケート」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">国の対策：放課後児童対策パッケージ2026</h2>
          <p className="text-sm text-g700 mb-3">国は2025年12月に「放課後児童対策パッケージ2026」をまとめました。学童の登録児童数は2030年頃に約165万人でピークを迎えると推計し、その受け皿の確保を目標にしています。小学校の普通教室を時間で使い分けるなど、学校施設の活用を進めるとしています。</p>
          <p className="text-sm text-g700 mb-3">通知には「小学校高学年を中心とした放課後児童クラブ退所後のこどもの居場所を確保する」と書かれ、児童館で高学年向けのプログラムを開発するとしています。予算の金額は、概要版・通知には書かれていませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/8b4fb424/20251225_policies_kosodateshien_houkago-jidou_81.pdf", "こども家庭庁「放課後児童対策パッケージ2026」概要版（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/d9486cbb/20251225_policies_kosodateshien_houkago-jidou_82.pdf", "同 通知（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">4年生になる前に家庭で確認したいこと（当サイトの整理）</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 自治体の学童の入所基準で、4年生以上の扱い（対象かどうか・優先順位）を確認する</li>
            <li>2. 学校の放課後子供教室の開催日と、近くの児童館の場所を調べる</li>
            <li>3. 一人で過ごす日の約束（帰宅の連絡・来客・火の扱い）を決める</li>
            <li>4. 長期休みの過ごし方を、早めに家族で話し合う</li>
          </ol>
          <p className="text-sm text-g700 mb-3">一人で過ごすときの約束は「鍵っ子とは」「子どもの留守番は何歳から」のページで、警察・自治体の資料をもとに説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf", "こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（PDF）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c8ae9a5b/20251222_policies_kosodateshien_houkago-jidou_79.pdf", "こども家庭庁「放課後のこどもの過ごし方に関する保護者アンケート」（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kagikko/" className="btn-primary">鍵っ子とは</Link>
              <Link href="/knowledge/rusuban-nansai-kara/" className="btn-accent">子どもの留守番は何歳から</Link>
              <Link href="/knowledge/after-school/" className="btn-primary">学童・放課後の見守り</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
