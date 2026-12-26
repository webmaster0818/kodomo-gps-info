import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "AI依存とは｜診断名はなく、子どもの生成AI利用率（小8.6％・中30.8％・高46.2％）と研究で分かっていること・各社の対策【2026年12月】",
  description:
    "AI依存（AIチャットボットへの依存）に医学的な診断名はありません。WHO・米国精神医学会・政府答弁書の記載、こども家庭庁と総務省の調査での子どもの生成AI利用率、OpenAIの研究の範囲、各社の対策と国の方針を一次資料で整理しました。",
  keywords: ["AI依存", "AI依存 子供", "生成AI 依存", "チャットボット 依存"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "AI依存は病気ですか？",
    a: "2026年12月26日時点で、WHOのICD-11や米国精神医学会のDSM-5-TRに「AI依存」という診断名はありません。行動の嗜癖として分類されているのはゲーム障害とギャンブル障害です。",
  },
  {
    q: "子どもの何割が生成AIを使っていますか？",
    a: "こども家庭庁の令和7年度調査では、小学生（10歳以上）8.6％、中学生30.8％、高校生46.2％がインターネットの利用内容として生成AIを挙げています。",
  },
  {
    q: "長く使うと良くないという研究はありますか？",
    a: "OpenAIとMIT Media Labの研究では、毎日長く使う人ほど孤独感などの指標が悪い傾向がありました。ただし原因かどうかは示しておらず、18歳未満は対象外です。",
  },
  {
    q: "ChatGPTの利用時間を保護者が制限できますか？",
    a: "2025年9月29日に始まった保護者による管理で、利用できない時間帯を設定できます。設定にはアカウントの連携が必要です。",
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

export default function AiIzonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "AI依存とは", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "AI依存とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">生成AI</span>
            <span className="tag-pill bg-orange text-white">依存</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">AI依存とは：子どもと生成AIについて、分かっていることと家庭でできること</h1>
          <p className="text-g600 text-lg">「AI依存」の位置づけ、子どもの生成AIの利用状況、研究と各社の対策、国の方針を公的資料と各社の発表で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">「AI依存」は病名ではなく、子どもを対象にした研究もまだ少ない段階です</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・WHO・米国精神医学会の分類に「AI依存」はなく、政府も定義は明らかでないとしています。</li>
              <li>・生成AIを使う割合は、小学生（10歳以上）8.6％・中学生30.8％・高校生46.2％です（こども家庭庁 令和7年度）。</li>
              <li>・文部科学省の改訂素案（2026年12月）が、AIへの心理的・感情的な依存のリスクを新たに挙げています。</li>
            </ul>
          </div>

          <h2 className="section-title">「AI依存」に医学的な診断名はありません</h2>
          <p className="text-sm text-g700 mb-3">「AI依存」は、AIチャットボットとの会話をやめられない、AIに頼りすぎて人に相談しなくなる、といった状態を指して使われる言葉です。2026年12月26日時点で、医学的な診断名や公的な定義は確認できませんでした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認した資料</th>
                  <th className="p-3 text-left border-b-2 border-blue">記載の内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">WHO（ICD-11）</td>
                  <td className="p-3 text-left text-g700">「行動の嗜癖による障害」に分類されているのはゲーム障害とギャンブル障害。ゲーム障害は、通常12か月以上続き生活に重大な支障が出ている場合に診断される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">米国精神医学会（DSM-5-TR）</td>
                  <td className="p-3 text-left text-g700">今後の研究が必要な状態としてインターネットゲーム障害を掲載。インターネット全般・SNS・スマートフォンの利用の問題は含まないと明記</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">日本政府（答弁書・2025年6月6日）</td>
                  <td className="p-3 text-left text-g700">「会話型生成AIとの過度なやり取りに起因する心理的依存」は意味が必ずしも明らかでないため答えられないとしたうえで、心身への影響は関係府省庁が連携して情報収集するとしている</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">このため本ページでは「AI依存」を病名ではなく、利用の偏りを表す一般的な言葉として扱います。子どもの様子が心配な場合は、ゲーム・ネット依存に対応している医療機関や、地域の精神保健福祉センターに相談できます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.who.int/news-room/q-a-detail/gaming-disorder", "WHO「Gaming disorder」Q&A")}、{a("https://www.who.int/health-topics/addictive-behaviour", "WHO「Addictive behaviour」")}、{a("https://www.psychiatry.org/patients-families/internet-gaming", "米国精神医学会「Internet Gaming」")}、{a("https://www.shugiin.go.jp/internet/itdb_shitsumon.nsf/html/shitsumon/b217209.htm", "衆議院 答弁書（内閣衆質217第209号・2025年6月6日）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもはどのくらい生成AIを使っているか</h2>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査で、インターネットの利用内容として「生成AI（ChatGPT、Copilot、Gemini 等）」を挙げた割合です。生成AIは令和7年度から新しく加わった項目です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">生成AIを利用（令和7年度）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">小学生（10歳以上）</td>
                  <td className="p-3 text-left text-g700">8.6％（847人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">中学生</td>
                  <td className="p-3 text-left text-g700">30.8％（1,199人）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">高校生</td>
                  <td className="p-3 text-left text-g700">46.2％（972人。女子は54.5％）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">総数</td>
                  <td className="p-3 text-left text-g700">29.5％（3,030人）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">総務省の2025年度の調査では、生成AIの使い道として「チャットボットと会話する」を選んだ割合が、高校1年生で24.6％、中学生で25.6％、小学校高学年で17.3％でした（いずれも、生成AIを使ったことがある人のうちの割合）。令和8年版の情報通信白書では、何らかの生成AIサービスを使っている（過去に使ったことがある）15〜19歳は91.7％で、年齢層の中で最も高い割合でした。</p>
          <p className="text-sm text-g700 mb-3">AIへの相談や会話の時間を、小中高生について直接たずねた公的な調査は確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（図表2-1-1-4-2・PDF）")}、{a("https://www.soumu.go.jp/main_content/001070857.pdf", "総務省「2025年度 青少年のインターネット・リテラシー指標等に係る調査」（PDF）")}、{a("https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/pdf/n1110000.pdf", "総務省「令和8年版 情報通信白書」第1部第1章（PDF）")}。調査の時期は、こども家庭庁が令和7年11〜12月、総務省のリテラシー調査が2025年度です（{CHECKED}）</p>
          <h2 className="section-title">研究で分かっていること・分かっていないこと</h2>
          <p className="text-sm text-g700 mb-3">OpenAIとMIT Media Labは2025年3月に、ChatGPTの使い方と心の状態の関係を調べた2つの研究を公表しました。1つは約4,000万件のやり取りの自動分析、もう1つは981人が4週間ChatGPTを使った試験です。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・感情的なやり取りを含む会話は、大多数の会話には見られなかった。</li>
            <li>・毎日長く使う人ほど、孤独感やAIへの感情的な依存などの指標が悪い傾向があった（使った長さとの関連で、原因かどうかは示していない）。</li>
            <li>・音声モードは、短時間なら良い結果、毎日長く使うと悪い結果と関連していた。</li>
          </ul>
          <p className="text-sm text-g700 mb-3"><strong>どちらの研究も18歳未満は対象外</strong>で、査読前の段階として公表されています。そのまま子どもに当てはめることはできません。子どもとAIチャットボットの関係を調べた研究は、まだ少ないのが現状です。</p>
          <p className="text-sm text-g700 mb-3">米国心理学会は2025年6月の勧告で、AIとの関係は「不健全な依存」を生むおそれがあるとし、利用を長引かせる設計を減らすこと、初期設定を最も保護的にすることなどを開発者に求めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://openai.com/index/affective-use-study/", "OpenAI・MIT Media Lab の研究の紹介（2025年3月21日）")}、{a("https://arxiv.org/abs/2503.17473", "MIT Media Lab ほか 無作為化比較試験の論文（arXiv 2503.17473）")}、{a("https://web.archive.org/web/20261208/https://www.apa.org/topics/artificial-intelligence-machine-learning/health-advisory-ai-adolescent-well-being", "米国心理学会「Health advisory: AI and adolescent well-being」（2025年6月・Internet Archive の保存版）")}（{CHECKED}）</p>
          <h2 className="section-title">AIの会社が取っている対策</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社・時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">OpenAI（2025年8月4日）</td>
                  <td className="p-3 text-left text-g700">長時間の利用の途中で、休憩を促すリマインダーの表示を開始。利用時間の長さを成功の目安にしないと説明</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">OpenAI（2025年9月29日）</td>
                  <td className="p-3 text-left text-g700">保護者による管理を開始。保護者が「利用できない時間帯」を設定でき、音声モード・メモリ・画像生成をオフにできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">OpenAI（2025年10月27日）</td>
                  <td className="p-3 text-left text-g700">1週間に利用した人の約0.15％に、ChatGPTへの強い感情的な愛着の兆候が見られたと公表</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Character.AI（2024年12月12日）</td>
                  <td className="p-3 text-left text-g700">1時間の利用ごとに通知を表示</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Character.AI（2025年10月29日）</td>
                  <td className="p-3 text-left text-g700">18歳未満が自由に会話する機能を、11月25日までに終了すると発表</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ChatGPTの年齢条件や保護者による管理の詳しい設定は「ChatGPTの年齢制限」、恋人型のAIアプリについては「AI彼氏・AI彼女と子ども」で整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://openai.com/index/optimizing-chatgpt/", "OpenAI「What we're optimizing ChatGPT for」（2025年8月4日）")}、{a("https://openai.com/index/introducing-parental-controls/", "OpenAI 保護者による管理の紹介（2025年9月29日）")}、{a("https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/", "OpenAI（2025年10月27日）")}、{a("https://blog.character.ai/how-character-ai-prioritizes-teen-safety/", "Character.AI（2024年12月12日）")}、{a("https://blog.character.ai/u18-chat-announcement/", "Character.AI（2025年10月29日）")}（{CHECKED}）</p>
          <h2 className="section-title">国の方針（2026年12月時点）</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の生成AIガイドライン（Ver.2.0・2024年12月）は、学習の場面で「AIに依存したり、AIの答えを鵜呑みにしたりする」ことで必要な学習過程が省かれることに注意を促しています。2026年12月23日に示された改訂の素案では、新たに「心理的・感情的に依存するリスク」を挙げ、AIとの対話に依存することで周囲の人への相談や人間同士の関わりが薄くなるおそれに触れています。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の報告書（案）も、生成AIチャットサービスについて「過度な利用による依存等のリスク」を指摘し、事業者向けの安全ガイドラインづくりを進めるべきとしています。どちらも2026年12月26日時点では確定版ではありません（素案・意見募集中）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省「初等中等教育段階における生成AIの利活用に関するガイドライン Ver.2.0」（PDF・28頁）")}、{a("https://www.mext.go.jp/content/20261223-mxt_shuukyo01-000054295_005.pdf", "文部科学省 中央教育審議会 資料1-2-1（ガイドライン改訂の素案・2026年12月23日・PDF）")}、{a("https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000326071", "こども家庭庁「青少年インターネット環境整備法の在り方等に関する報告書（案）」（e-Gov 意見募集・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭でできること</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 子どもが使っているAIアプリと、その年齢条件を一緒に確認する（多くは13歳以上。恋人型のアプリは App Store で18+のものがある）。</li>
            <li>2. 利用する時間帯を決める。ChatGPTは保護者による管理で、利用できない時間帯を設定できる。</li>
            <li>3. 悩みをAIに相談すること自体を否定せず、「人にも相談できる」ことを伝え、相談先（家族・学校・相談窓口）を一緒に確認しておく。</li>
            <li>4. 睡眠・学校・友人関係に影響が出ていないかを見る。気になるときは、使った時間を記録して医療機関などに相談する。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">この節は、上で紹介した各社の機能と国の資料をもとにした当サイトの整理です。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.who.int/news-room/q-a-detail/gaming-disorder", "WHO「Gaming disorder」Q&A")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（図表2-1-1-4-2・PDF）")}、{a("https://openai.com/index/affective-use-study/", "OpenAI・MIT Media Lab の研究の紹介（2025年3月21日）")}、{a("https://openai.com/index/introducing-parental-controls/", "OpenAI 保護者による管理の紹介（2025年9月29日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/chatgpt-nenrei-seigen/" className="btn-primary">ChatGPTの年齢制限</Link>
              <Link href="/knowledge/ai-kareshi/" className="btn-accent">AI彼氏・AI彼女と子ども</Link>
              <Link href="/knowledge/game-izonsho-check/" className="btn-primary">ゲーム依存症のチェック</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
