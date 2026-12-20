import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "生成AIと著作権｜子どもがAIで作った絵・文章をSNSや宿題に使うときの注意を文化庁・文科省の資料で確認【2026年12月】",
  description:
    "生成AIで作った絵や文章は、既存の作品との類似性と依拠性があれば著作権侵害になりえます。家で楽しむ場合とSNSに投稿する場合の違い、AI生成物の著作権、学校の課題での注意点を文化庁・文部科学省の資料で確認しました。",
  keywords: "生成AI 著作権,AI 著作権 子供,AIイラスト 著作権,生成AI 宿題,AI 画像 SNS 著作権",
};

const CHECKED = '2026年12月20日確認';

const faqData = [
  {
    q: "生成AIで作った絵は著作権侵害になりますか？",
    a: "既存の作品との類似性と依拠性が認められれば、著作権侵害になりえます。作風や画風が似ているだけなら侵害にはならないと文化庁は整理しています。",
  },
  {
    q: "家で楽しむだけでも問題になりますか？",
    a: "私的使用の範囲であれば、生成物が既存の作品に似ていても権利者の許諾は必要ないと文化庁は説明しています。SNSへの投稿などは私的使用の範囲外です。",
  },
  {
    q: "AIで作った絵に子どもの著作権はありますか？",
    a: "AIに短い指示を出しただけの生成物は著作物にならない可能性があります。子どもが創作的に描き足した部分は、通常、著作物性が認められます。",
  },
  {
    q: "学校の宿題に生成AIを使ってもよいですか？",
    a: "文部科学省のガイドラインは、出力をそのまま自分の成果物として提出することは評価基準などによっては不適切・不正にあたるとしています。使ってよいかは先生の指示に従ってください。",
  },
  {
    q: "ChatGPTは何歳から使えますか？",
    a: "OpenAIの利用規約では13歳以上で、18歳未満は親権者などの許可が必要です（2026年12月20日確認）。",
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

export default function SeiseiAiChosakukenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "生成AIと著作権", datePublished: '2026-12-20', dateModified: '2026-12-20', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "生成AIと著作権" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">AI</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">生成AIと著作権：子どもが使うときに知っておきたいこと</h1>
          <p className="text-g600 text-lg">生成AIで作った絵や文章と著作権の関係、家で楽しむ場合とSNSに投稿する場合の違い、学校の課題での注意点を、文化庁・文部科学省の資料と著作権法の条文で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：家で楽しむのは自由。SNS投稿や提出の前に、既存の作品に似ていないか確認する</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・既存の作品との「類似性」と「依拠性」が認められれば、AIで作ったものでも著作権侵害になりうる</li>
              <li>・私的使用の範囲なら許諾は不要。SNS投稿や学校のHP掲載、コンテスト応募は範囲外</li>
              <li>・文部科学省は、生成AIの出力をそのまま自分の成果物として提出することは不適切・不正にあたる場合があるとしている</li>
            </ul>
          </div>

          <h2 className="section-title">生成AIと著作権：「作る段階」と「使う段階」で考える</h2>
          <p className="text-sm text-g700 mb-3">文化庁の文化審議会著作権分科会法制度小委員会が2024年3月15日にまとめた「AIと著作権に関する考え方について」は、生成AIと著作権の関係を、大きく「開発・学習段階」と「生成・利用段階」に分けて整理しています。子どもが生成AIで絵や文章を作る場面は、このうち「生成・利用段階」にあたります。</p>
          <p className="text-sm text-g700 mb-3">同じ文書では、生成AIで作ったものでも、既存の著作物との「類似性」と「依拠性」が認められれば、著作権者は差止めや損害賠償を請求できるとし、故意による著作権侵害には刑事罰の適用もありうるとしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">判断のポイント</th>
                  <th className="p-3 text-left border-b-2 border-blue">文化庁・文部科学省の説明（要旨）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">類似性</td>
                  <td className="p-3 text-left text-g700">既存の著作物の表現上の本質的な特徴が感じ取れるかどうかなどで判断される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">依拠性</td>
                  <td className="p-3 text-left text-g700">既存の著作物をもとに作ったかどうか。利用者が元の作品を知っていてAIで似たものを作らせた場合は依拠性が認められる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">作風・画風</td>
                  <td className="p-3 text-left text-g700">作風や画風といったアイデアが似ているだけで、表現が似ていなければ著作権侵害にならない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">キャラクター名などの入力</td>
                  <td className="p-3 text-left text-g700">作品のタイトルやキャラクター名などを入力した場合は、元の作品を知っていたと推認される事情となり、依拠性が認められやすくなる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf", "文化庁「AIと著作権に関する考え方について」（PDF）")}19・24・33〜35頁、{a("https://www.bunka.go.jp/seisaku/chosakuken/pdf/94097701_01.pdf", "文化庁「AIと著作権に関するチェックリスト＆ガイダンス」（PDF）")}27〜28頁（{CHECKED}）</p>
          <h2 className="section-title">家で楽しむだけなら許諾は不要。SNSに載せると話が変わる</h2>
          <p className="text-sm text-g700 mb-3">著作権法第30条は、個人や家庭内などで使うための複製（私的使用）を認めています。文化庁のチェックリスト＆ガイダンスは、私的使用の範囲であれば、仮に生成物が既存の著作物に似ていても権利者の許諾は必要なく、生成や私的な鑑賞ができるとしています。そのうえで、生成物をさらに利用しようとする場合は、著作権侵害にならないか確認が必要だと説明しています。</p>
          <p className="text-sm text-g700 mb-3">文部科学省のガイドラインも、私用のパソコンで既存の画像などに似た生成物を作ることは私的使用の範囲内として認められうる一方、その生成物をSNSなどにアップロードすることは私的使用の範囲外となり、権利制限規定が適用されない場合があると例を挙げています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">場面</th>
                  <th className="p-3 text-left border-b-2 border-blue">考え方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">家で作って自分や家族で見る</td>
                  <td className="p-3 text-left text-g700">私的使用の範囲。似ていても許諾は不要とされている</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">授業の中で使う</td>
                  <td className="p-3 text-left text-g700">著作権法第35条により、授業に必要な範囲で利用できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">SNS・動画サイトに投稿する</td>
                  <td className="p-3 text-left text-g700">私的使用の範囲外。既存の作品に似ていれば著作権侵害になる可能性がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">学校のHPに載せる・コンテストに出す</td>
                  <td className="p-3 text-left text-g700">授業目的の範囲を超えるため第35条は適用されず、著作権侵害になる可能性がある</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">著作権侵害の罰則は、著作権法第119条第1項で10年以下の拘禁刑または1,000万円以下の罰金（併科あり）と定められています。この罪は、原則として著作権者の告訴がなければ起訴されない親告罪です（第123条。対価を得る目的で作品をそのまま配信した場合などの例外があります）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.bunka.go.jp/seisaku/chosakuken/pdf/94097701_01.pdf", "文化庁「AIと著作権に関するチェックリスト＆ガイダンス」（PDF）")}26〜28頁、{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省「初等中等教育段階における生成AIの利活用に関するガイドライン（Ver.2.0）」（PDF）")}12・19頁、{a("https://laws.e-gov.go.jp/law/345AC0000000048", "著作権法（e-Gov法令検索）")}第30条・第35条・第119条・第123条（{CHECKED}）</p>
          <h2 className="section-title">AIで作った絵や文章に著作権はあるか</h2>
          <p className="text-sm text-g700 mb-3">文化庁の考え方では、AIは法的な人格を持たないため、著作権法の「創作する者」にはあたらないとしています。また、AIへの指示が表現に至らないアイデアにとどまる場合は、生成物に著作物性は認められないと考えられるとしています。著作権法は著作物を「思想又は感情を創作的に表現したもの」と定義しています（第2条第1項第1号）。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・人がどれだけ創作的に関わったかを、指示（プロンプト）の分量・内容、生成の試行回数、複数の生成物からの選択などを総合して判断する</li>
            <li>・試行回数が多いこと自体は、創作的な関わりの判断に影響しないと考えられる</li>
            <li>・人がAIの生成物に創作的な加筆・修正をした部分は、通常、著作物性が認められる</li>
          </ul>
          <p className="text-sm text-g700 mb-3">つまり、短い指示でAIに作らせただけの絵は、子どもが作ったものであっても著作物にならない可能性があります。自分で描き足した部分は、子ども自身の著作物になりえます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf", "文化庁「AIと著作権に関する考え方について」（PDF）")}39〜41頁、{a("https://laws.e-gov.go.jp/law/345AC0000000048", "著作権法（e-Gov法令検索）")}第2条（{CHECKED}）</p>
          <h2 className="section-title">学校の課題やコンクールで使うときの注意</h2>
          <p className="text-sm text-g700 mb-3">文部科学省の「初等中等教育段階における生成AIの利活用に関するガイドライン」（Ver.2.0・2024年12月26日）は、次の点を示しています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・生成AIの利活用を想定していないコンクールの作品やレポートなどで、生成AIの出力をそのまま自分の成果物として応募・提出することは、評価基準や応募規約によっては不適切または不正な行為にあたる</li>
            <li>・詩や俳句の創作、音楽・美術などの表現・鑑賞など、感性や独創性を発揮させたい場面で安易に使わせることは、不適切と考えられる例に挙げられている</li>
            <li>・キャラクター名などの特定の固有名詞を入力するなど、既存の作品に似たものを意図した生成は行わない</li>
            <li>・生成物を使う前に、インターネット検索などで既存の作品に似ていないか確認する</li>
            <li>・生成AIを使ったときは、サービスの名称、入力したプロンプト、使った日付を明示する</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省「初等中等教育段階における生成AIの利活用に関するガイドライン（Ver.2.0）」（PDF）")}12・18〜20頁（{CHECKED}）</p>
          <h2 className="section-title">子どもが使う前に：サービスの年齢条件を確認する</h2>
          <p className="text-sm text-g700 mb-3">文部科学省のガイドラインは、年齢制限や保護者の同意の必要性、生成物のライセンスの所在など、サービス提供者の最新の利用規約を確認して守る必要があるとしています。主なサービスの年齢条件は次のとおりです（2026年12月20日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">サービス</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式の年齢条件</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ChatGPT（OpenAI）</td>
                  <td className="p-3 text-left text-g700">13歳以上（または国で必要な最低年齢以上）。18歳未満は親権者または法定後見人の許可が必要</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Gemini（Google）</td>
                  <td className="p-3 text-left text-g700">個人・学校用のGoogleアカウントで使うには13歳以上（またはお住まいの国の該当する年齢以上）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Microsoft Copilot</td>
                  <td className="p-3 text-left text-g700">国の法律に応じて少なくとも13歳以上。18歳未満は一部の機能が無効・制限されることがある</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">Geminiのヘルプには、13歳未満のファミリーリンクで管理されたアカウントの扱いについて、ページ内で説明が食い違っている箇所がありました。13歳未満の利用は、Googleのヘルプで最新の扱いを確認してください。各サービスの詳しい年齢条件は「ChatGPTの年齢制限」「Geminiの年齢制限」のページで説明しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省 ガイドライン（PDF）")}10・25頁、{a("https://openai.com/ja-JP/policies/terms-of-use/", "OpenAI 利用規約")}、{a("https://support.google.com/gemini/answer/13278668?hl=ja", "Gemini アプリ ヘルプ 13278668")}、{a("https://www.microsoft.com/ja-jp/microsoft-copilot/for-individuals/termsofuse", "Microsoft Copilot 利用規約")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で決めておきたいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 既存のキャラクター名や作品名を入れて画像を作らない</li>
            <li>2. AIで作ったものをSNSに投稿する前に、保護者に見せる</li>
            <li>3. 学校の課題やコンクールに使ってよいかは、先生や応募要項で確かめる。使ったら使ったことを書く</li>
            <li>4. 使うサービスの年齢条件を保護者が確認する</li>
          </ol>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf", "文化庁「AIと著作権に関する考え方について」（PDF）")}、{a("https://www.bunka.go.jp/seisaku/chosakuken/pdf/94097701_01.pdf", "文化庁「AIと著作権に関するチェックリスト＆ガイダンス」（PDF）")}、{a("https://www.mext.go.jp/content/20241226-mxt_shuukyo02-000030823_001.pdf", "文部科学省 生成AIガイドライン Ver.2.0（PDF）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/chatgpt-nenrei-seigen/" className="btn-primary">ChatGPTの年齢制限</Link>
              <Link href="/knowledge/gemini-nenrei-seigen/" className="btn-accent">Geminiの年齢制限</Link>
              <Link href="/knowledge/shozoken-sns/" className="btn-primary">SNSの肖像権</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
