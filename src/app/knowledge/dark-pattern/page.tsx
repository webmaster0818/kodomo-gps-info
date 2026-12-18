import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ダークパターンとは｜7つの種類と例、76.2％が見たことがある調査、子どものゲーム課金との関係と日本の法律を消費者庁・OECDの資料で確認【2026年12月】",
  description:
    "ダークパターンとは何かをOECDの7分類で整理し、消費者庁の調査（76.2％が見たことがある・解約妨害の実験）、子どものゲーム課金での海外の処分例、特定商取引法の最終確認画面のルールと家庭での対策をまとめました。",
  keywords: ["ダークパターン", "ダークパターン とは", "ダークパターン 例", "ダークパターン 法律"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "ダークパターンとは簡単に言うと何ですか？",
    a: "ネットの画面の作り方で、利用者が本当は望まない購入・登録・継続をさせてしまう仕組みです。OECD は「行為の強制」「妨害」「緊急性」など7種類に分けています。",
  },
  {
    q: "ダークパターンは違法ですか？",
    a: "日本には「ダークパターン」をまとめて禁止する法律はありません。ただし、通販の最終確認画面で誤認させる表示は特定商取引法で禁止されており、誤認して申し込んだ場合は取り消せることがあります。",
  },
  {
    q: "子どもがゲームで課金しすぎないためには？",
    a: "子ども専用のアカウントでペアレンタルコントロールを設定し、課金を保護者の承認制にします。保護者のアカウントのままで端末を渡すと、保護者が決済したとみなされる場合があります。",
  },
  {
    q: "解約できないサブスクはどこに相談すればよいですか？",
    a: "消費者ホットライン「188」に電話すると、近くの消費生活センターを案内してもらえます。画面の撮影などで、申し込みや解約の画面を記録しておくと相談しやすくなります。",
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

export default function DarkPatternPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ダークパターンとは", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ダークパターンとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ネットの危険</span>
            <span className="tag-pill bg-orange text-white">お金</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ダークパターンとは｜種類と例・調査・子どもの課金・法律</h1>
          <p className="text-g600 text-lg">ダークパターンの意味と種類を、OECD と消費者庁の資料で確認し、子どものゲーム課金や通販での注意点を整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：画面の作り方で、望まない購入・登録・継続に誘導する仕組みです。日本の消費者の76.2％が見たことがあります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>定義</strong>：消費者の自主的な選択を損なう画面の作り方（OECD 2022）。</li>
              <li>・<strong>種類</strong>：行為の強制・インターフェース干渉・執拗な繰り返し・妨害・こっそり・社会的証明・緊急性の7つ。</li>
              <li>・<strong>調査</strong>：76.2％が見たことがあり、解約を妨害すると解約できた人が38.5％→26.5％に（消費者庁の委託調査）。</li>
              <li>・<strong>法律</strong>：通販の最終確認画面で誤認させる表示は特定商取引法で禁止。</li>
            </ul>
          </div>

          <h2 className="section-title">ダークパターンとは</h2>
          <p className="text-sm text-g700 mb-3">OECD（経済協力開発機構）は2022年の報告書で、ダークパターンを、主にネットの画面の作り方によって、消費者の自主性や意思決定・選択を損なう商売のやり方と定義しています。消費者を欺いたり、強要したり、操作したりして、直接・間接に不利益を与えることが多いとしています。</p>
          <p className="text-sm text-g700 mb-3">OECD は種類を7つに分けています（例は消費者庁の仮訳）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">分類</th>
                  <th className="p-3 text-left border-b-2 border-blue">例</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">行為の強制</td>
                  <td className="p-3 text-left text-g700">望ましい範囲を超えて個人情報の開示を強制する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">インターフェース干渉</td>
                  <td className="p-3 text-left text-g700">事業者に都合のよい選択肢を目立たせる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">執拗な繰り返し</td>
                  <td className="p-3 text-left text-g700">設定を変えるよう何度も求める</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">妨害</td>
                  <td className="p-3 text-left text-g700">サービスのキャンセルを難しくする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">こっそり</td>
                  <td className="p-3 text-left text-g700">取引の最後の段階で、選べない料金を追加する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">社会的証明</td>
                  <td className="p-3 text-left text-g700">ほかの人が買ったことを知らせる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">緊急性</td>
                  <td className="p-3 text-left text-g700">期限を知らせるカウントダウンタイマー</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/policy/consumer_research/international_affairs/assets/consumer_research_cms209_230327_01.pdf", "消費者庁 OECD「ダーク・コマーシャル・パターン」仮訳")}、{a("https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/10/dark-commercial-patterns_9f6169cd/44f5e846-en.pdf", "OECD Digital Economy Papers No.336（2022年10月）")}（{CHECKED}）</p>
          <h2 className="section-title">データ：76.2％が見たことがあり、102サイト中75で「事前選択」</h2>
          <p className="text-sm text-g700 mb-3">消費者庁の委託調査（2025年12月〜2026年1月・1,200人）では、28種類のダークパターンのうち<strong>何らかを見たことがある人は76.2％</strong>、過去12か月に経験した人は37.5％でした。</p>
          <p className="text-sm text-g700 mb-3">同じ調査の実験（各群400人）では、架空の動画サブスクで解約の画面に妨害を入れるほど、解約できた人の割合が下がりました。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">解約の画面</th>
                  <th className="p-3 text-left border-b-2 border-blue">解約した人の割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">妨害なし（対照群）</td>
                  <td className="p-3 text-left text-g700">38.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">解約ページを見つけにくくする</td>
                  <td className="p-3 text-left text-g700">33.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">さらに継続ボタンの事前選択とポップアップで継続へ誘導</td>
                  <td className="p-3 text-left text-g700">26.5％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">別の調査では、国内の通販サイトなど102サイトを調べ、該当が多かったのは「事前選択」75サイト、「偽りの階層表示」69サイト、「お客様の声」56サイト、「強制登録」45サイト、「キャンセル困難」38サイトでした。どちらの調査も、研究者の責任で書かれたもので消費者庁の公式見解ではないと明記されており、ゲームは調査対象に入っていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_02.pdf", "消費者庁「Webページ等におけるいわゆるダークパターンに対する消費者意識調査」概要版（令和8年6月）")}、{a("https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_01.pdf", "同 報告書")}、{a("https://www.caa.go.jp/policies/future/icprc/research_010/assets/caa_futurer101_0407_01.pdf", "消費者庁「いわゆる『ダークパターン』に関する取引の実態調査」（2025年3月）")}（{CHECKED}）</p>
          <h2 className="section-title">子どもとゲーム：海外では処分の例も</h2>
          <p className="text-sm text-g700 mb-3">OECD の報告書は、ゲーム、特にルートボックス（いわゆるガチャ）の設計にダークパターンが見られると指摘し、子どもは報酬に敏感で仮想通貨の価値を理解しにくいことなどから影響を受けやすいとしています。</p>
          <p className="text-sm text-g700 mb-3">米国の連邦取引委員会（FTC）は2022年12月19日、フォートナイトの Epic Games が合計5億2,000万ドルを支払うことで合意したと発表しました。内訳は、子どものプライバシー保護の規則（COPPA）違反の制裁金2億7,500万ドルと、ダークパターンなどによる請求の返金2億4,500万ドルです。FTC は、分かりにくいボタンの配置で意図しない課金が起きたことや、2018年まで子どもがボタンを押すだけで保護者の関与なしに V-Bucks を買えたことを指摘しています。</p>
          <p className="text-sm text-g700 mb-3">日本の国民生活センターによると、オンラインゲームの相談のうち契約者が小中高生のものは2022年度に4,024件で、契約購入金額の平均は約33万円でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/10/dark-commercial-patterns_9f6169cd/44f5e846-en.pdf", "OECD（2022）")}、{a("https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations", "FTC プレスリリース（2022年12月19日）")}、{a("https://www.kokusen.go.jp/pdf/n-20240313_1.pdf", "国民生活センター（2024年3月13日）")}、{a("https://www.kokusen.go.jp/soudan_topics/data/game.html", "同 オンラインゲームの相談")}（{CHECKED}）</p>
          <h2 className="section-title">日本の法律：通販の「最終確認画面」</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">法令</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特定商取引法12条の6</td>
                  <td className="p-3 text-left text-g700">通販の申込みの最終確認画面に、分量・価格・支払時期・引渡時期・申込期間・解約の条件などの表示を義務づけ、申込みになることを誤認させる表示を禁止（2022年6月1日施行）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特定商取引法13条の2</td>
                  <td className="p-3 text-left text-g700">解約を妨げるために、うそを告げることを禁止</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特定商取引法15条の4</td>
                  <td className="p-3 text-left text-g700">12条の6に違反する表示で誤認して申し込んだ場合、申込みを取り消せる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">民法5条</td>
                  <td className="p-3 text-left text-g700">未成年者が法定代理人の同意なしにした契約は取り消せる（年齢を偽るなどした場合は取り消せないことがある：21条）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">いまの法律に「ダークパターン」という言葉はありません。消費者庁の検討会は2026年9月の中間取りまとめで、ダークパターンなどについて「一定程度包括的な規律を検討すべき」としています（法改正は決まっていません）。</p>
          <p className="text-sm text-g700 mb-3">通販の「定期購入」の相談は、2025年度に93,065件ありました（国民生活センター・2026年5月31日現在）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/351AC0000000057", "e-Gov 法令検索 特定商取引法")}、{a("https://www.no-trouble.caa.go.jp/pdf/20241119la02_09.pdf", "消費者庁「通信販売の申込み段階における表示についてのガイドライン」")}、{a("https://www.cao.go.jp/consumer/iinkai/2026/502/doc/20261110_shiryou1-1.pdf", "消費者委員会 第502回 資料1-1（2026年11月10日）")}、{a("https://www.kokusen.go.jp/soudan_topics/data/subscription_traps.html", "国民生活センター「定期購入」")}。表は当サイトの要約です（{CHECKED}）</p>
          <h2 className="section-title">子どもと一緒にできる対策</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「残りわずか」「あと○分」の表示を見たら、いったん画面を閉じて考える。</li>
            <li>・申し込む前に最終確認画面で、金額・回数・解約の条件を確認する。</li>
            <li>・子ども専用のアカウントを作り、ペアレンタルコントロールで課金を保護者の承認制にする。</li>
            <li>・保護者のアカウントはログアウトしてから端末を渡す。パスワードは子どもに教えない。</li>
            <li>・決済完了のメールや明細をこまめに確認する。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">困ったときは、消費者ホットライン「188」で近くの消費生活センターを案内してもらえます。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/pdf/n-20240313_1.pdf", "国民生活センター（2024年3月13日）保護者へのアドバイス")}、{a("https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/", "消費者庁 消費者ホットライン")}。1つ目と2つ目は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.caa.go.jp/policies/policy/consumer_research/international_affairs/assets/consumer_research_cms209_230327_01.pdf", "消費者庁 OECD 仮訳")}、{a("https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_02.pdf", "消費者庁 消費者意識調査 概要版")}、{a("https://laws.e-gov.go.jp/law/351AC0000000057", "特定商取引法")}、{a("https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/", "消費者ホットライン")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/kodomo-kakin-henkin/" className="btn-primary">子どもの課金の返金</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-accent">オンラインゲームの危険性</Link>
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-primary">偽サイトの見分け方</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
