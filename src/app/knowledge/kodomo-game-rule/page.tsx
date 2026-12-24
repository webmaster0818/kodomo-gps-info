import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どものゲームのルール例6項目｜時間・場所・お金・相手・ソフト・守れなかったときの決め方と、親子の認識の差を調査で確認【2026年12月】",
  description:
    "子どものゲームのルールを、時間・場所・お金・相手・ソフト・守れなかったときの6項目で例示します。「守られている」と答えた子どもは57.3％、保護者は23.0％という大分県の調査や、国民生活センターの課金対策をもとに決め方を整理しました。",
  keywords: ["子供 ゲーム ルール", "ゲーム ルール 小学生", "ゲーム ルール 例", "ゲーム 約束 家庭"],
};

const CHECKED = '2026年12月24日確認';

const faqData = [
  {
    q: "ゲームは1日何時間までにすればよいですか？",
    a: "ゲームだけの上限を国が定めた資料は確認できませんでした。厚生労働省の睡眠ガイド2023は、小・中・高校生について、テレビやスマホも含めたスクリーンタイムを1日2時間以下にすることが推奨されていると紹介しています。平均の時間や香川県の条例の目安は「子どものゲーム時間は1日何時間？」で紹介しています。起きる時刻と必要な睡眠時間から、終わりの時刻を先に決める方法があります。",
  },
  {
    q: "ルールを守れなかったら、ゲーム機を取り上げてもよいですか？",
    a: "取り上げるかどうかの公的な基準は確認できませんでした。突然取り上げるより、守れなかったときの対応を先に決めておく方が、子どもも結果を予想できます。続けて守れない場合は、ルールが今の生活に合っているかを見直してください。",
  },
  {
    q: "きょうだいで違うルールにしてもよいですか？",
    a: "年齢によって必要な睡眠時間や遊ぶソフトが違うため、分けて決める方法もあります。違う理由と、何年生になったら変えるのかを一緒に伝えると、納得しやすくなります。",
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

export default function KodomoGameRulePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どものゲームのルール", datePublished: '2026-12-24', dateModified: '2026-12-24', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どものゲームのルール" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ゲーム</span>
            <span className="tag-pill bg-orange text-white">家庭のルール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どものゲームのルール：決めておきたい6項目と例</h1>
          <p className="text-g600 text-lg">家庭で決めるゲームのルールの例と決め方を、自治体の調査と国民生活センターなどの資料をもとに整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">時間だけでなく、場所・お金・相手・ソフト・守れなかったときの対応まで決めます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・大分県の調査では、ルールが「守られている」と答えた子どもは57.3％、保護者は23.0％でした。</li>
              <li>・金額のルールがある家庭は1割台です。課金は約束だけでなく、承認制の設定と組み合わせます。</li>
              <li>・「19時に電源を切る」のように、親子で同じ判断ができる書き方にします。</li>
            </ul>
          </div>

          <h2 className="section-title">決めておきたい6つの項目とルールの例</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">ルールの例</th>
                  <th className="p-3 text-left border-b-2 border-blue">決める理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">時間</td>
                  <td className="p-3 text-left text-g700">平日と休日の終わりの時刻を決める</td>
                  <td className="p-3 text-left text-g700">「何分」より守れたかを確かめやすい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">場所</td>
                  <td className="p-3 text-left text-g700">リビングで遊ぶ。寝室には持ち込まない</td>
                  <td className="p-3 text-left text-g700">画面の内容や終わりの時刻に気づきやすい</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">お金</td>
                  <td className="p-3 text-left text-g700">課金は毎回、買う前に保護者へ聞く。上限は1か月単位で決める</td>
                  <td className="p-3 text-left text-g700">無断の課金の相談が多い</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">相手</td>
                  <td className="p-3 text-left text-g700">知らない人とボイスチャットをしない。名前・学校・写真を伝えない</td>
                  <td className="p-3 text-left text-g700">ゲームの中で知り合った相手とのトラブルを防ぐ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ソフト</td>
                  <td className="p-3 text-left text-g700">買う前に年齢区分マークを親子で確認する</td>
                  <td className="p-3 text-left text-g700">年齢に合わない表現を避ける</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">守れなかったとき</td>
                  <td className="p-3 text-left text-g700">翌日の時間を短くするなど、先に決めておく</td>
                  <td className="p-3 text-left text-g700">その場の感情で決めずに済む</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ルールの例は、下で紹介する公的機関の資料を参考に当サイトが作成したものです。全部を一度に決める必要はありません。小学生は時間・場所・お金の3つから始めると、覚えやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}、{a("https://www.edu.pref.ibaraki.jp/katei/images/page/11/A4_ge-muru-ru.pdf", "茨城県教育委員会「家族で話し合うゲームのルール」（PDF）")}、{a("https://www.cero.gr.jp/publics/index/17/", "CERO「レーティング制度」")}（{CHECKED}）</p>
          <h2 className="section-title">「守られている」と答えた子どもは57.3％、保護者は23.0％</h2>
          <p className="text-sm text-g700 mb-3">大分県が2025年7月に行った調査では、家庭のルールについて、子どもと保護者の答えに大きな差がありました。ゲームに限らず、インターネットの利用全般のルールを聞いたものです。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">質問</th>
                  <th className="p-3 text-left border-b-2 border-blue">子ども</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ルールがある</td>
                  <td className="p-3 text-left text-g700">63.9％</td>
                  <td className="p-3 text-left text-g700">81.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">守られている</td>
                  <td className="p-3 text-left text-g700">57.3％</td>
                  <td className="p-3 text-left text-g700">23.0％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">少し守られている</td>
                  <td className="p-3 text-left text-g700">32.8％</td>
                  <td className="p-3 text-left text-g700">60.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">あまり守られていない</td>
                  <td className="p-3 text-left text-g700">7.0％</td>
                  <td className="p-3 text-left text-g700">14.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ほとんど守られていない</td>
                  <td className="p-3 text-left text-g700">2.8％</td>
                  <td className="p-3 text-left text-g700">2.5％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">親が決めたつもりのルールを、子どもはルールだと思っていない場合があります。「守れた」と判断する基準も、親子で違う可能性があります。「早めに終わる」ではなく「19時に電源を切る」のように、誰が見ても同じ答えになる書き方にすると、食い違いを減らせます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pref.oita.jp/uploaded/attachment/2254810.pdf", "大分県「令和7年度 青少年のネット利用実態調査結果」（PDF）")}。ルールの有無は子ども1,158人・保護者441人、守られているかはルールがあると答えた子ども740人・保護者361人の回答。基準についての説明は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">ルールの内容は「時間」に偏りがち</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">ルールの内容（複数回答）</th>
                  <th className="p-3 text-left border-b-2 border-blue">子ども</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用する時間</td>
                  <td className="p-3 text-left text-g700">73.6％</td>
                  <td className="p-3 text-left text-g700">79.2％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用する内容</td>
                  <td className="p-3 text-left text-g700">27.6％</td>
                  <td className="p-3 text-left text-g700">51.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用する場所</td>
                  <td className="p-3 text-left text-g700">13.0％</td>
                  <td className="p-3 text-left text-g700">28.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">利用する金額</td>
                  <td className="p-3 text-left text-g700">12.6％</td>
                  <td className="p-3 text-left text-g700">14.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">成績が下がったら使えない</td>
                  <td className="p-3 text-left text-g700">15.0％</td>
                  <td className="p-3 text-left text-g700">18.8％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ調査で、金額のルールがあると答えた割合は子ども・保護者とも1割台でした。時間だけを決めている家庭は、次に説明するお金のルールも加えることをお勧めします。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://pref.oita.jp/uploaded/attachment/2254810.pdf", "大分県「令和7年度 青少年のネット利用実態調査結果」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">お金のルールは、設定とセットで決める</h2>
          <p className="text-sm text-g700 mb-3">国民生活センターによると、小中高生が契約当事者となったオンラインゲームの相談は、2022年度に4,024件あり、契約購入金額の平均は約33万円でした。年齢を限らないオンラインゲーム全体の相談は、2025年度が6,234件です。</p>
          <p className="text-sm text-g700 mb-3">相談の事例には、保護者のアカウントのまま端末を貸した例や、以前に入力したクレジットカード番号が残っていた例があります。約束だけでは防ぎにくいため、同センターは次の対策を挙げています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・保護者のスマホで遊ばせるときは、保護者のアカウントを必ずログオフする</li>
            <li>・子ども専用のアカウントを作り、課金を承認制にする</li>
            <li>・決済時のパスワードは、子どもが類推できないものにする</li>
            <li>・子どもの端末に入力したカード情報は、忘れずに削除する</li>
            <li>・キャリア決済の上限額を低くする</li>
            <li>・決済完了メールや明細を日頃から確認する</li>
          </ul>
          <p className="text-sm text-g700 mb-3">熊本県も2026年7月に、祖父母のスマホで孫が課金した事例を挙げて注意を呼びかけています。帰省先で端末を借りるときのルールも決めておくと安心です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}、{a("https://www.kokusen.go.jp/soudan_topics/data/game.html", "国民生活センター「オンラインゲーム」相談件数")}、{a("https://www.pref.kumamoto.jp/uploaded/life/272803_854422_misc.pdf", "熊本県「消費者トラブル注意報 第126号」（2026年7月16日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">ソフトを選ぶときのルール：年齢区分マーク</h2>
          <p className="text-sm text-g700 mb-3">CEROの年齢区分マークは、家庭用ゲームソフトなどの表現内容をもとに、対象年齢を表示する制度です。マークは、それぞれの表示年齢以上向けの内容が含まれていることを示します。難しさや遊ぶ時間の長さを示すものではありません。</p>
          <p className="text-sm text-g700 mb-3">友だちの家で遊ぶソフトは、保護者が気づきにくい部分です。「年齢区分が自分の年齢より上のソフトは、友だちの家でも先に聞く」と決めておく方法があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cero.gr.jp/publics/index/17/", "CERO「レーティング制度」")}。2つ目の段落は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">ルールの決め方と見直し方</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもに、遊びたいソフトと、やめにくい場面を聞きます。</li>
            <li>2. 保護者が心配していることを伝えます。</li>
            <li>3. 上の6項目から、必要なものを選んで一緒に決めます。</li>
            <li>4. 紙に書いて、ゲーム機の近くに貼ります。</li>
            <li>5. ゲーム機やスマホの制限機能を、決めた内容に合わせて設定します。</li>
            <li>6. 1か月後に見直します。進級や長期休みの前にも見直します。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">茨城県教育委員会は、ルールは家族で決めて家族で守ること、親がメディアとの付き合い方の手本を示すことを勧めています。同じ資料には、決めたルールを紙に書いて貼り出しているという保護者の声も載っています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.edu.pref.ibaraki.jp/katei/images/page/11/A4_ge-muru-ru.pdf", "茨城県教育委員会「家族で話し合うゲームのルール」（PDF）")}。手順は資料を参考に当サイトが作成しました（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mhlw.go.jp/content/001305530.pdf", "厚生労働省「健康づくりのための睡眠ガイド2023」（PDF）")}、{a("https://pref.oita.jp/uploaded/attachment/2254810.pdf", "大分県「令和7年度 青少年のネット利用実態調査結果」（PDF）")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}、{a("https://www.edu.pref.ibaraki.jp/katei/images/page/11/A4_ge-muru-ru.pdf", "茨城県教育委員会「家族で話し合うゲームのルール」（PDF）")}。2つ目・3つ目の回答は当サイトの見解です（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-game-jikan/" className="btn-primary">子どものゲーム時間</Link>
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-accent">子どもの課金と返金</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
