import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "Grokの危険性｜子どもが使える年齢（規約13歳・App Store 16+・Google Play 18歳以上）と、国の対応・学習オフとブロックの設定【2026年12月】",
  description:
    "生成AI「Grok」を子どもが使うときの危険を、公式の規約と国の資料で整理しています。規約とアプリストアで異なる年齢、画像の加工をめぐる内閣府や海外の対応、会話を学習に使わせない設定、iPhoneとAndroidでアプリを止める手順を掲載しています。",
  keywords: ["Grok 危険", "Grok 危険性", "Grok 年齢制限", "Grok 子供"],
};

const CHECKED = '2026年12月22日確認';

const faqData = [
  {
    q: "Grokは小学生が使ってもよいですか？",
    a: "規約では13歳以上が条件のため、小学生は利用の対象外です。プライバシーポリシーにも、13歳未満に向けたサービスではないと書かれています。",
  },
  {
    q: "Grokに入力した内容はAIの学習に使われますか？",
    a: "使われることがあります。FAQの案内では、設定の［Improve the model］をオフにすると、学習に使われないようにできます。設定に関わらず、氏名・学校名・写真は入力しないことをおすすめします。",
  },
  {
    q: "GrokとChatGPTでは、年齢の条件が違いますか？",
    a: "どちらの規約も13歳以上で、18歳未満は保護者の許可が必要としています。ChatGPTには保護者が連携して設定するペアレンタルコントロールがありますが、Grokでは同じ機能の公式の説明を確認できませんでした。",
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

export default function GrokKikenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "Grokの危険性と子どもの利用", datePublished: '2026-12-22', dateModified: '2026-12-22', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "Grokの危険性と子どもの利用" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">AI</span>
            <span className="tag-pill bg-orange text-white">安全設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">Grokは危険？子どもが使える年齢と、保護者が知っておきたいリスク・設定</h1>
          <p className="text-g600 text-lg">Xでも使われる生成AI「Grok（グロック）」の年齢の条件と、子どもが使うときのリスク、保護者ができる設定を、公式の規約と公的資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">規約では13歳以上で、17歳までは保護者の許可が必要です。Google Playの表示は18歳以上です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>不適切な応答</strong>：規約に、粗野な言葉や性的な場面、暴力を含む応答がありうると書かれています。</li>
              <li>・<strong>画像の加工</strong>：実在の人物の不適切な画像をめぐり、内閣府が2026年1月に改善を求めました。</li>
              <li>・<strong>家庭の判断</strong>：ストアの年齢表示を基準に、使わせない場合はアプリをブロックします。使わせる場合は、写真と個人情報を入れない約束と、学習に使わせない設定を先に済ませます。</li>
            </ul>
          </div>

          <h2 className="section-title">何歳から使える？規約とアプリストアで年齢が違います</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">年齢</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Grokの利用規約</td>
                  <td className="p-3 text-left text-g700">13歳以上（国の定める最低年齢がある場合はその年齢）。13〜17歳は保護者の許可と、保護者による規約への同意が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">App Store</td>
                  <td className="p-3 text-left text-g700">16+。「成人向けまたはわいせつなテーマ」が「頻繁」と表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play</td>
                  <td className="p-3 text-left text-g700">18歳以上</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">X（Grokを組み込んでいるSNS）</td>
                  <td className="p-3 text-left text-g700">13歳以上</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">規約の13歳は、サービスを使える最低の年齢です。ストアの表示は内容に応じた年齢の目安で、2つのストアの間でも違いがあります。規約では、未成年の利用について保護者が責任を負うとも定められています。13歳以上だから安心と考えず、高い側の年齢を基準に、子どもに合うかを判断してください。</p>
          <p className="text-sm text-g700 mb-3">Grokの運営会社は、規約では SpaceX Super Intelligence（SpaceXSI）、App Storeの開発者名は X Corp. と書かれています。海外の公的機関の発表には、xAI という社名も出てきます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://spacexsi.com/legal/terms-of-service", "Grokの利用規約（2026年10月27日更新・英語）")}、{a("https://apps.apple.com/jp/app/grok/id6670324846", "App Store")}、{a("https://play.google.com/store/apps/details?id=ai.x.grok&hl=ja&gl=JP", "Google Play")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/6a2fff8f-9008-4085-843a-e4e495974f9c/a18cd657/20260605_councils_internet-kaigi_95974f9c_13.pdf", "こども家庭庁の会議資料（調査研究報告書・26・29頁）")}。Xの年齢はこども家庭庁の資料によります（{CHECKED}）</p>
          <h2 className="section-title">子どもが使うときの5つのリスク</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>年齢に合わない応答</strong>：規約は、使う機能や入力の内容によって、粗野な言葉、性的な場面、暴力を含む会話になる場合があるとしています。</li>
            <li>2. <strong>画像の加工による加害と被害</strong>：友だちの写真を加工すると、いたずらのつもりでも相手を深く傷つけ、犯罪になる場合があります。Grokの利用ポリシーも、子どもを性的に扱うことを禁じています。</li>
            <li>3. <strong>誤った情報</strong>：FAQは、不正確な応答や不適切な応答をすることがあるとしています。IPAは、もっともらしい誤答を完全に防ぐ方法はまだ分かっていないと説明しています。</li>
            <li>4. <strong>個人情報の入力</strong>：個人情報保護委員会は、入力した個人情報が学習に使われ、出力されるリスクがあるとしています。</li>
            <li>5. <strong>頼りすぎ</strong>：悩みをAIだけに話していると、大人が気づくのが遅れることがあります。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">3〜5はGrokに限らず、生成AI全般に共通するリスクです。5は当サイトの整理です。文部科学省のガイドラインは、学校で生成AIを使う場合に、氏名や写真などの個人情報を入力させないよう求めています。家庭でも同じ約束にすると分かりやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://spacexsi.com/legal/terms-of-service", "Grokの利用規約（2026年10月27日更新・英語）")}、{a("https://spacexsi.com/legal/acceptable-use-policy", "利用ポリシー（英語）")}、{a("https://spacexsi.com/legal/faq", "GrokのFAQ（2025年5月12日付・英語）")}、{a("https://www.ipa.go.jp/digital/ai/security/rcu1hd0000009h9u-att/1-1.pdf", "IPA「AI利用者のためのセキュリティ豆知識」（2026年3月）")}、{a("https://www.ppc.go.jp/files/pdf/230602_alert_generative_AI_service.pdf", "個人情報保護委員会「生成AIサービスの利用に関する注意喚起等」（2023年6月2日）")}、{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省「生成AIの利活用に関するガイドライン Ver.2.0」（2024年12月26日・19頁）")}（{CHECKED}）</p>
          <h2 className="section-title">画像の加工をめぐる国と海外の対応</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">動き</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年1月16日</td>
                  <td className="p-3 text-left text-g700">内閣府の小野田大臣が会見で、X社に速やかな改善を求め、書面で照会したと説明。その時点でも不適切な画像の出力が見られると述べた</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年1月26日</td>
                  <td className="p-3 text-left text-g700">欧州委員会が、デジタルサービス法に基づきXへの正式な調査を開始</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年6月</td>
                  <td className="p-3 text-left text-g700">こども家庭庁の会議資料に、X社から改善措置などの報告を受け、継続的に協議中と記載</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2026年6月11日</td>
                  <td className="p-3 text-left text-g700">カナダのプライバシーコミッショナーが、X Corp. と xAI の法律違反を認定</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">日本で行政の処分や指導があったかどうか、欧州委員会の調査の結論は、確認した資料には見当たりませんでした。改善が進んでいる可能性もあるため、上の表は各時点の内容として読んでください。</p>
          <p className="text-sm text-g700 mb-3">警察庁によると、生成AIなどで18歳未満の性的な画像が作られた事案は令和7年に114件あり、加工した側の約6割は同級生か同じ学校の人でした。生成AIの使用を確認できたのは24件で、Grokに限った数字ではありません。法律と被害にあったときの手順は<Link href="/knowledge/deepfake/" className="text-blue underline">ディープフェイクとは</Link>で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cao.go.jp/minister/2510_k_onoda/kaiken/20260116kaiken.html", "内閣府 小野田大臣 記者会見（2026年1月16日）")}、{a("https://digital-strategy.ec.europa.eu/en/news/commission-investigates-grok-and-xs-recommender-systems-under-digital-services-act", "欧州委員会（2026年1月26日・英語）")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/6a2fff8f-9008-4085-843a-e4e495974f9c/a18cd657/20260605_councils_internet-kaigi_95974f9c_13.pdf", "こども家庭庁の会議資料（調査研究報告書・26・29頁）")}、{a("https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_260611/", "カナダのプライバシーコミッショナー（2026年6月11日・英語）")}、{a("https://www.npa.go.jp/publications/statistics/safetylife/pdf_r7_syonenkohosiryo.pdf", "警察庁の広報資料（2026年2月26日・12頁）")}（{CHECKED}）</p>
          <h2 className="section-title">使わせる場合に確認したい設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">目的</th>
                  <th className="p-3 text-left border-b-2 border-blue">操作（英語の表示名）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">会話を学習に使わせない（アプリ）</td>
                  <td className="p-3 text-left text-g700">［Settings］＞［Data Controls］＞［Improve the model］をオフ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">会話を学習に使わせない（Web版）</td>
                  <td className="p-3 text-left text-g700">［Settings］＞［Data］＞［Improve the model］をオフ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">履歴を残さずに使う</td>
                  <td className="p-3 text-left text-g700">画面右上のおばけのアイコンから［Private Chat］を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">履歴をまとめて消す</td>
                  <td className="p-3 text-left text-g700">［Settings］＞［Data Controls］＞［Delete All Conversations］。消えるまで最大30日かかる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">学習をオフにしても、応答への評価などのフィードバックは学習に使われることがあります。FAQは2025年5月の日付で、現在の画面と項目名が違う場合があります。Private Chat は履歴が残らないため、子どもに使わせる場合は、保護者が内容を確認できなくなる点に注意してください。</p>
          <p className="text-sm text-g700 mb-3">子ども向けのモードの有無と、XのアプリからGrokだけを外せるかは、公式の説明を確認できませんでした。Xの中のGrokも使わせたくない場合は、Xのアプリごと制限する方法になります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://spacexsi.com/legal/faq", "GrokのFAQ（2025年5月12日付・英語）")}。Private Chat の注意と、Xのアプリごと制限する方法は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">アプリを使えないようにする手順</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">端末</th>
                  <th className="p-3 text-left border-b-2 border-blue">手順</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone・iPad（iOS 27）</td>
                  <td className="p-3 text-left text-g700">［設定］＞［ファミリー］＞お子様の名前＞［アプリとウェブサイト］からGrokを選び、［アプリをブロック］。アプリは消えず、グレー表示になる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Android</td>
                  <td className="p-3 text-left text-g700">ファミリー リンクでお子様を選択＞［利用時間］＞［利用時間の制限］＞［アプリの利用制限］からGrokを選び、［許可済み］を切り替えて［ブロック中］にする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">アプリを止めても、ブラウザから使える場合があります。iPhoneでは同じ画面でウェブサイトもブロックできます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105121", "Apple サポート（2026年12月19日）")}、{a("https://support.google.com/families/answer/7103028?hl=ja", "Google ファミリー リンク ヘルプ")}（{CHECKED}）</p>
          <h2 className="section-title">被害にあったとき・見つけたとき</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・加工された画像を見つけたら、URLと画面を記録します。画像を友だちに転送して確認することは避けます。</li>
            <li>・Grokで作られた同意のない性的な画像は、アカウントがなくても公式の窓口から報告できます。</li>
            <li>・18歳未満が関わる場合は、警察相談専用電話 #9110 か、性犯罪被害相談電話 #8103 に相談します。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://spacexsi.com/legal/help-center/non-consensual-intimate-content", "同意のない画像の報告（英語）")}、{a("https://www.mext.go.jp/content/20260409-mxt_kyousei01-000047289_4.pdf", "警察庁の啓発チラシ（文部科学省の依頼文の参考資料）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://spacexsi.com/legal/terms-of-service", "Grokの利用規約（2026年10月27日更新・英語）")}、{a("https://spacexsi.com/legal/privacy-policy", "プライバシーポリシー（2026年12月11日更新・英語）")}、{a("https://spacexsi.com/legal/faq", "GrokのFAQ（2025年5月12日付・英語）")}。ChatGPTについては当サイトの「ChatGPTの年齢制限」で OpenAI の公式の案内を確認しています（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/chatgpt-nenrei-seigen/" className="btn-primary">ChatGPTの年齢制限</Link>
              <Link href="/knowledge/deepfake/" className="btn-accent">ディープフェイクとは</Link>
              <Link href="/knowledge/gemini-nenrei-seigen/" className="btn-primary">Geminiの年齢制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
