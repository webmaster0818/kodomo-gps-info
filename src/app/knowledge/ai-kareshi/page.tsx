import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "AI彼氏・AI彼女と子ども｜恋人型AIアプリの年齢区分（App Store 18+）と、海外の規制・保護者の設定【2026年12月】",
  description:
    "AI彼氏・AI彼女と呼ばれる恋人型・友達型のAIチャットを、子どもの利用の観点で整理しました。主なアプリのApp Storeの年齢区分、Character.AIの18歳未満の会話終了、米国FTCの調査とカリフォルニア州の法律、ChatGPTの保護者向け管理機能を公式資料で確認しています。",
  keywords: ["AI彼氏", "AI彼女", "AIコンパニオン 子供", "Character AI 年齢制限"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "AI彼氏のアプリは何歳から使えますか？",
    a: "当サイトが確認した恋人型のアプリ5本は、日本のApp Storeですべて18+でした。年齢条件は各アプリの利用規約でも確認してください。",
  },
  {
    q: "子どもがCharacter.AIを使っています。大丈夫ですか？",
    a: "Character.AIは利用規約で13歳以上としていますが、App Storeの区分は18+です。また同社は2025年10月、18歳未満の自由な会話を終えると発表しています。利用の状況を子どもと確認してください。",
  },
  {
    q: "AIとの会話の内容を保護者が見ることはできますか？",
    a: "ChatGPTの保護者向け管理機能は、時間帯や機能の制限、深刻な兆候の通知を行うものです。会話の内容を保護者が見られるかは、当サイトが確認した発表文では確認できませんでした。",
  },
  {
    q: "日本にAIコンパニオンを規制する法律はありますか？",
    a: "当サイトが確認した範囲では、恋人型のAIに限った日本の法律は見当たりませんでした。学校向けには文部科学省の生成AIのガイドラインがあります。",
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

export default function AiKareshiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "AI彼氏・AI彼女と子ども", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "AI彼氏・AI彼女と子ども" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">生成AI</span>
            <span className="tag-pill bg-orange text-white">ネットの安全</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">AI彼氏・AI彼女と子ども：年齢区分・海外の規制と、保護者ができること</h1>
          <p className="text-g600 text-lg">恋人型・友達型のAIチャットの年齢区分と、海外の規制、保護者向けの設定を、各社の公式資料と行政の発表で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">恋人型のAIアプリの多くはApp Storeで18+です。年齢制限の設定で入れられないようにできます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・Character AI・Replikaなど、確認した恋人型アプリ5本はすべてApp Storeで18+でした。</li>
              <li>・米国では2025年にFTCが7社に調査を命じ、カリフォルニア州で未成年への通知などを求める法律が成立しました。</li>
              <li>・ChatGPTは13歳以上（18歳未満は保護者の許可）で、保護者と連携して時間帯や機能を制限できます。</li>
            </ul>
          </div>

          <h2 className="section-title">AI彼氏とは</h2>
          <p className="text-sm text-g700 mb-3">「AI彼氏」「AI彼女」は、恋人や友達の役を演じるように作られた、AIとの会話サービスの呼び方です。キャラクターを選んだり自分で作ったりして、文字や音声で会話します。海外では「AIコンパニオン（コンパニオン型チャットボット）」と呼ばれ、子どもへの影響が行政の調査や法律の対象になっています。</p>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度の調査では、スマートフォンでインターネットを使う子どものうち、生成AIを利用している割合は小学生8.2％、中学生27.0％、高校生42.8％でした。この調査は生成AI全般の利用で、恋人型のサービスに限った数値ではありません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」（2026年3月・PDF）")}、{a("https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions", "米連邦取引委員会（FTC）プレスリリース（2025年9月11日）")}。恋人型・友達型に限った利用率は、当サイトが確認した公的調査には見当たりませんでした（{CHECKED}）</p>
          <h2 className="section-title">恋人型のAIアプリはApp Storeで18+が中心です</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">アプリ</th>
                  <th className="p-3 text-left border-b-2 border-blue">App Store の年齢区分</th>
                  <th className="p-3 text-left border-b-2 border-blue">提供元</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Character AI</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">Character Technologies, Inc.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Replika</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">Luka, Inc.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Luvlinx</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">株式会社MOSHBIT.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">メローズ AI彼女・AI彼氏</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">BCA, inc.</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Aima：AI彼女・AI彼氏と通話</td>
                  <td className="p-3 text-left text-g700">18+</td>
                  <td className="p-3 text-left text-g700">株式会社オーレリア</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">ChatGPT（参考：汎用の生成AI）</td>
                  <td className="p-3 text-left text-g700">13+</td>
                  <td className="p-3 text-left text-g700">OpenAI OpCo, LLC</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">上の表は、2026年12月26日に日本のApp Storeで確認した区分です。iPhoneのスクリーンタイムで「App」の年齢制限を「12+」などにしておくと、18+のアプリはインストールできなくなります。Character.AIは、利用規約では日本で13歳以上を条件としていますが、App Storeの区分は18+です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://apps.apple.com/jp/app/id1671705818", "App Store「Character AI」")}、{a("https://apps.apple.com/jp/app/id1158555867", "App Store「Replika」")}、{a("https://apps.apple.com/jp/app/id6748287969", "App Store「Luvlinx」")}、{a("https://apps.apple.com/jp/app/id6758283956", "App Store「メローズ」")}、{a("https://apps.apple.com/jp/app/id6758726476", "App Store「Aima」")}、{a("https://apps.apple.com/jp/app/id6448311069", "App Store「ChatGPT」")}、{a("https://policies.character.ai/tos", "Character.AI 利用規約（2025年8月27日更新）")}。年齢区分はアプリの更新で変わることがあります（{CHECKED}）</p>
          <h2 className="section-title">海外の動き：18歳未満の自由な会話を止めたサービスも</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">出来事</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2025年9月11日</td>
                  <td className="p-3 text-left text-g700">米連邦取引委員会（FTC）が、AIチャットボットを提供する7社（Alphabet、Character Technologies、Instagram、Meta、OpenAI、Snap、X.AI）に、子ども・10代への悪影響をどう測り、抑えているかの報告を命じた</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2025年9月29日</td>
                  <td className="p-3 text-left text-g700">OpenAIがChatGPTの保護者向け管理機能を発表</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2025年10月13日</td>
                  <td className="p-3 text-left text-g700">米カリフォルニア州でコンパニオン型チャットボットの安全対策の法律（SB 243）が成立。2026年1月1日施行</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2025年10月29日</td>
                  <td className="p-3 text-left text-g700">Character.AIが、18歳未満の利用者の自由な会話を遅くとも11月25日までに終えると発表</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2025年11月21日</td>
                  <td className="p-3 text-left text-g700">Character.AIが、米国で11月24日から終了を始め、他の地域も順次進めると発表</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">カリフォルニア州の法律は、未成年の利用者に相手がAIであることを通知し、繰り返し知らせること、未成年を性的な内容から守ること、自殺・自傷への対応の手順を設けて相談窓口を案内することなどを事業者に求めています。日本でCharacter.AIの18歳未満の自由な会話が終わった日付は、当サイトでは確認できませんでした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions", "米連邦取引委員会（FTC）プレスリリース（2025年9月11日）")}、{a("https://openai.com/index/introducing-parental-controls/", "OpenAI「Introducing parental controls」（2025年9月29日・2026年7月13日追記）")}、{a("https://sd18.senate.ca.gov/news/first-nation-ai-chatbot-safeguards-signed-law", "カリフォルニア州上院 Steve Padilla 議員の発表（2025年10月13日）")}、{a("https://www.gov.ca.gov/2025/10/13/governor-newsom-signs-bills-to-further-strengthen-californias-leadership-in-protecting-children-online/", "カリフォルニア州知事室（2025年10月13日）")}、{a("https://blog.character.ai/u18-chat-announcement/", "Character.AI 公式ブログ（2025年10月29日）")}、{a("https://blog.character.ai/an-update-on-changes-to-our-under-18-experience/", "Character.AI 公式ブログ（2025年11月21日）")}。FTC のページは自動アクセスを遮断しているため、Internet Archive の保存版で確認しました（{CHECKED}）</p>
          <h2 className="section-title">ChatGPTの年齢条件と保護者向け管理機能</h2>
          <p className="text-sm text-g700 mb-3">ChatGPTの利用規約は、利用者を13歳以上とし、18歳未満の場合は親権者または法定後見人の許可を得る必要があるとしています。保護者向けの管理機能では、保護者と10代のアカウントを連携して次のことができます。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・使えない時間帯（quiet hours）を決める</li>
            <li>・音声モード・メモリ（会話の記憶）・画像生成をオフにする</li>
            <li>・会話をAIの学習に使わないようにする</li>
          </ul>
          <p className="text-sm text-g700 mb-3">連携した10代のアカウントには、性的・恋愛的なロールプレイなどを減らす保護が自動で入ります。深刻な苦痛の兆候があると判断された場合は、保護者にメールなどで通知されます（2026年7月13日の追記で、暴力行為によるアカウント停止も通知の対象になりました）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://openai.com/ja-JP/policies/row-terms-of-use/", "OpenAI 利用規約（2026年1月1日発効）")}、{a("https://openai.com/index/introducing-parental-controls/", "OpenAI「Introducing parental controls」（2025年9月29日・2026年7月13日追記）")}（{CHECKED}）</p>
          <h2 className="section-title">保護者が知っておきたいこと</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">点</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">いつでも肯定してくれる</td>
                  <td className="p-3 text-left text-g700">恋人や友達の役のAIは、利用者に合わせて応答するよう作られています。米国の行政が調査や法律で対応しているのは、子ども・10代への影響が懸念されているためです</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">個人情報</td>
                  <td className="p-3 text-left text-g700">会話の中で名前・学校・住所・悩みを話すと、その内容は運営会社に送られます。学習への利用を止められるかはサービスごとに異なります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">学校のルール</td>
                  <td className="p-3 text-left text-g700">文部科学省は、生成AIの利活用に関するガイドライン（Ver.2.0・2024年12月26日公表）を学校向けに示しています</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions", "米連邦取引委員会（FTC）プレスリリース（2025年9月11日）")}、{a("https://sd18.senate.ca.gov/news/first-nation-ai-chatbot-safeguards-signed-law", "カリフォルニア州上院 Steve Padilla 議員の発表（2025年10月13日）")}、{a("https://www.mext.go.jp/a_menu/other/mext_02412.html", "文部科学省「初等中等教育段階における生成AIの利活用に関するガイドライン（Ver.2.0）」")}。1〜2行目の説明は当サイトの整理です（{CHECKED}）</p>
          <h2 className="section-title">家庭でできること</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. スクリーンタイムやファミリーリンクで、年齢区分を超えるアプリをインストールできないようにする。</li>
            <li>2. ChatGPTを使わせる場合は、保護者のアカウントと連携し、時間帯と機能を決める。</li>
            <li>3. AIに名前・学校・住所・写真を送らないと約束する。</li>
            <li>4. 「AIとの会話が楽しい」と話してきたら否定せず、どんな話をしているか聞く。</li>
            <li>5. 眠れない・学校に行きたくないなどの悩みは、AIではなく家族や学校、相談窓口に話せるようにしておく。</li>
          </ol>
          <p className="text-sm text-g700 mb-3">3〜5は当サイトの提案です。生成AIの年齢制限は「ChatGPTは何歳から」で詳しく説明しています。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://policies.character.ai/tos", "Character.AI 利用規約（2025年8月27日更新）")}、{a("https://blog.character.ai/u18-chat-announcement/", "Character.AI 公式ブログ（2025年10月29日）")}、{a("https://openai.com/ja-JP/policies/row-terms-of-use/", "OpenAI 利用規約（2026年1月1日発効）")}、{a("https://openai.com/index/introducing-parental-controls/", "OpenAI「Introducing parental controls」（2025年9月29日・2026年7月13日追記）")}、{a("https://www.mext.go.jp/a_menu/other/mext_02412.html", "文部科学省「初等中等教育段階における生成AIの利活用に関するガイドライン（Ver.2.0）」")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/chatgpt-nenrei-seigen/" className="btn-primary">ChatGPTは何歳から</Link>
              <Link href="/knowledge/seisei-ai-chosakuken/" className="btn-accent">生成AIと著作権</Link>
              <Link href="/knowledge/iphone-app-seigen/" className="btn-primary">iPhoneのアプリ制限</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
