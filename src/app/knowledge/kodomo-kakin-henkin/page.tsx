import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "子どもの課金は返金できる？｜相談1,385件の87％が一部以上返金・Apple／Google Playの申請手順と未成年者取消の条件【2026年12月】",
  description:
    "子どもが無断で課金したときの返金の手順を、消費者庁のマニュアルとApple・Google Playの公式ヘルプで整理しています。未成年者取消の3つの条件、事業者に断られたときの考え方、申請前にそろえる情報も掲載しています。",
  keywords: ["子供 課金 返金", "子供 ゲーム 課金 返金", "未成年者取消 課金", "課金 返金 申請"],
};

const CHECKED = '2026年12月18日確認';

const faqData = [
  {
    q: "返金を申請すると、ゲームのアカウントは使えなくなりますか？",
    a: "使えなくなることがあります。消費者庁のマニュアルは、取り消した後に同じアカウントでゲームができなくなることがあると説明しています。Robloxも、無断の請求に関わったアカウントは削除される場合があるとしています。",
  },
  {
    q: "プリペイドカードで課金した場合も取り消せますか？",
    a: "消費者庁のマニュアルは、子どもが現金を持ち出してプリペイド型電子マネーを買い、課金した例も相談事例に挙げています。支払い方法だけで取り消せなくなるとは書かれていません。カードの番号と購入時のレシートを保存して、消費生活センターに相談してください。",
  },
  {
    q: "3歳の子どもが誤って押した課金も対象ですか？",
    a: "対象になる可能性があります。消費者庁のマニュアルは、3歳のような幼い子どもの場合、未成年者取消のほかに、契約の意味を理解できない人による契約は無効である（民法第3条の2）と主張することも考えられるとしています。",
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

export default function KodomoKakinHenkinPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "子どもの課金の返金", datePublished: '2026-12-18', dateModified: '2026-12-18', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "子どもの課金の返金" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お金</span>
            <span className="tag-pill bg-orange text-white">ゲーム</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">子どもの課金を返金してもらう手順｜申請先と未成年者取消の条件</h1>
          <p className="text-g600 text-lg">子どもが保護者に無断で課金したときの返金の手順と条件を、消費者庁・国民生活センターの資料と各社の公式ヘルプで整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">保護者の同意がない課金は取り消せる可能性があります。まず課金を止め、AppleやGoogle Playなど支払い先の窓口に返金を申請してください</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>返金された割合</strong>：消費生活センターなどが関わった令和3年度の相談1,385件では、87％が一部または全額の返金を受けています。</li>
              <li>・<strong>申請先</strong>：支払いを受けた会社で決まります。iPhoneはApple、AndroidはGoogle Playが基本です。</li>
              <li>・<strong>断られたとき</strong>：消費者ホットライン「188」で、最寄りの消費生活センターに相談できます。</li>
            </ul>
          </div>

          <h2 className="section-title">相談センターが関わった1,385件では、87％が一部以上の返金を受けています</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">結果（令和3年度）</th>
                  <th className="p-3 text-left border-b-2 border-blue">件数</th>
                  <th className="p-3 text-left border-b-2 border-blue">割合</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">一部または全額の返金あり</td>
                  <td className="p-3 text-left text-g700">1,207件</td>
                  <td className="p-3 text-left text-g700">87％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">　うち相談員が事業者との間に入ったもの</td>
                  <td className="p-3 text-left text-g700">1,016件</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">　うち助言を受けて自分で交渉したもの</td>
                  <td className="p-3 text-left text-g700">191件</td>
                  <td className="p-3 text-left text-g700">—</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">返金なし</td>
                  <td className="p-3 text-left text-g700">178件</td>
                  <td className="p-3 text-left text-g700">13％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">この割合は、未成年者のオンラインゲームの課金について、相談員が間に入った相談と、助言を受けて本人が交渉した相談だけを集計したものです。センターに相談せずに申請した人は含まれないため、誰でも87％の確率で返金されるという意味ではありません。また、返金ありには一部だけの返金も含まれます。</p>
          <p className="text-sm text-g700 mb-3">オンラインゲームの相談件数は、2023年度が8,473件、2024年度が7,191件、2025年度が6,234件です（大人の相談を含みます）。小中高生に限ると、2022年度は4,024件で、契約購入金額の平均は約33万円でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_16.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル 概要」（令和4年6月）")}、{a("https://www.kokusen.go.jp/soudan_topics/data/game.html", "国民生活センター「オンラインゲーム」相談件数（2026年7月31日更新）")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}（{CHECKED}）</p>
          <h2 className="section-title">返金を申請する手順</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. 課金を止めます。気づいた後も課金が続くと、保護者が認めたものと主張されるおそれがあります。</li>
            <li>2. 子どもに、いつ・どのゲームで・いくら使ったかを確認します。消費者庁のマニュアルは、子どもが課金をなかなか認めない場合があると説明しています。</li>
            <li>3. 購入履歴や領収書のメール、カードや携帯電話の明細を保存します。</li>
            <li>4. 支払いを受けた会社の窓口に申請します。未成年者が保護者の同意なく課金したことを書きます。</li>
            <li>5. 断られた場合や、金額が大きい場合は、消費者ホットライン「188」に相談します。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（令和4年6月）")}。手順は当サイトが整理したものです（{CHECKED}）</p>
          <h2 className="section-title">支払い先ごとの申請先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">支払い先</th>
                  <th className="p-3 text-left border-b-2 border-blue">申請の方法</th>
                  <th className="p-3 text-left border-b-2 border-blue">判断の目安</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Apple（App Store）</td>
                  <td className="p-3 text-left text-g700">reportaproblem.apple.com にサインインし、「返金をリクエストする」を選ぶ。理由とアイテムを選んで送信する</td>
                  <td className="p-3 text-left text-g700">24〜48時間で状況が更新される</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play</td>
                  <td className="p-3 text-left text-g700">play.google.com の［お支払いと定期購入］＞［予算と履歴］で、注文の［問題を報告する］を選び、フォームに記入する</td>
                  <td className="p-3 text-left text-g700">通常は1日以内、最長で4日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Roblox（ゲームの例）</td>
                  <td className="p-3 text-left text-g700">カード・PayPal・Google Play での購入はRobloxの窓口。Apple・PlayStation・Xbox・Amazonなどでの購入は、それぞれの会社に申請する</td>
                  <td className="p-3 text-left text-g700">記載なし</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・Appleは、ファミリー共有の管理者であれば、家族の購入分も管理者のアカウントから申請できます。請求が保留中の間は申請できません。</li>
            <li>・Google Playは、家族が誤って購入した場合も払い戻しのリクエストを受け付けています。購入から48時間以上たっている場合は、アプリの開発者に問い合わせるよう案内しています。</li>
            <li>・Robloxは、カード会社に異議を申し立てる前に、Robloxの窓口へ連絡するよう求めています。申し立ての後は、Robloxから返金できなくなるためです。無断の請求に関わったアカウントは、削除されることがあります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/118223", "Apple「Appleから購入したアプリやコンテンツの返金手続きをする」")}、{a("https://support.google.com/googleplay/answer/15574897?hl=ja", "Google Play ヘルプ「Google Play で払い戻しをリクエストする」")}、{a("https://support.google.com/googleplay/answer/2479637?hl=ja", "Google Play ヘルプ「Google Play の払い戻しポリシーについて」")}、{a("https://en.help.roblox.com/hc/en-us/articles/203312650-Unauthorized-Charges-Refund-Requests", "Roblox ヘルプ「Unauthorized Charges & Refund Requests」（英語）")}（{CHECKED}）</p>
          <h2 className="section-title">未成年者取消が認められる3つの条件</h2>
          <p className="text-sm text-g700 mb-3">民法では、18歳未満の人が保護者の同意なく結んだ契約は、取り消すことができます。消費者庁のマニュアルは、相談を受けたときに次の3点を確認するとしています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認する点</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                  <th className="p-3 text-left border-b-2 border-blue">民法</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者の同意がないか</td>
                  <td className="p-3 text-left text-g700">保護者が課金を認めていないこと</td>
                  <td className="p-3 text-left text-g700">第5条第1項・第2項</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自由に使ってよいお金ではないか</td>
                  <td className="p-3 text-left text-g700">小遣いなど、使うことを許していたお金の範囲ではないこと</td>
                  <td className="p-3 text-left text-g700">第5条第3項</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">大人だと信じさせていないか</td>
                  <td className="p-3 text-left text-g700">相手をだますような方法（詐術）を使っていないこと</td>
                  <td className="p-3 text-left text-g700">第21条</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">取り消しが認められた場合は、ゲームで購入したアイテムやポイントを、残っている範囲で返すことになります。同じアカウントで遊べなくなることもあるため、申請の前に子どもに説明してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（令和4年6月）")}、{a("https://laws.e-gov.go.jp/law/129AC0000000089", "e-Gov 法令検索「民法」")}（{CHECKED}）</p>
          <h2 className="section-title">事業者に断られたときの考え方</h2>
          <p className="text-sm text-g700 mb-3">消費者庁のマニュアルは、断られた例ごとに、次のような考え方を示しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">断られた理由の例</th>
                  <th className="p-3 text-left border-b-2 border-blue">マニュアルの考え方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">年齢確認で「成年」を選んでいる</td>
                  <td className="p-3 text-left text-g700">「成年ですか」に「はい」を押しただけの場合は、詐術に当たらない例とされている。うその生年月日を入力した場合は、ほかの事情も含めて判断する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">月500円なので小遣いの範囲である</td>
                  <td className="p-3 text-left text-g700">金額が低いことだけで、自由に使ってよいお金だったとは判断できない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ペアレンタルコントロールを使っていない</td>
                  <td className="p-3 text-left text-g700">保護者の監督が十分かどうかは、未成年者取消の条件ではない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">「二度と取り消さない」という誓約書を求められた</td>
                  <td className="p-3 text-left text-g700">取り消せる場合は、誓約書を出さなくても取り消しを主張できる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">気づいた後も課金が続いている</td>
                  <td className="p-3 text-left text-g700">保護者が認めたと主張されるおそれがある。返金されるまで課金を続けさせない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">保護者のアカウントで課金した場合は、見方が分かれます。国民生活センターは、アカウントの持ち主である保護者が決済したとみなされる場合もあるとしています。一方、消費者庁のマニュアルは、保護者のスマートフォンを使った場合でも、契約したのは子どもであると考えられるとしています。あきらめる前に、相談窓口で確認してください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_16.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル 概要」（令和4年6月）")}、{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（令和4年6月）")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}。個別の事情によって結論は変わります（{CHECKED}）</p>
          <h2 className="section-title">申請の前にそろえる情報</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・課金した子どもの年齢</li>
            <li>・ゲームの名前、課金した日と金額、ゲームのアカウント</li>
            <li>・アカウントを設定した人と、登録した生年月日</li>
            <li>・支払い方法（カード・携帯電話料金との合算・プリペイドカードなど）と、その名義</li>
            <li>・課金に気づいた日と、その後の対応</li>
            <li>・ふだん、ゲームの課金をどこまで認めていたか</li>
            <li>・ゲームの画面に、年齢や保護者の同意を確認する表示があったか</li>
            <li>・家庭用ゲーム機の場合は、本体のシリアル番号</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（令和4年6月）")}。マニュアルの聞き取り項目を、当サイトが家庭向けに言い換えています（{CHECKED}）</p>
          <h2 className="section-title">同じことを繰り返さないための設定</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">対象</th>
                  <th className="p-3 text-left border-b-2 border-blue">設定</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">iPhone</td>
                  <td className="p-3 text-left text-g700">設定＞ファミリー＞子どもの名前＞「アプリとウェブサイト」＞「制限」＞「承認と購入のリクエスト」をオンにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Play</td>
                  <td className="p-3 text-left text-g700">ファミリーグループで、購入に保護者の承認が必要な設定にする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">保護者のスマホを貸すとき</td>
                  <td className="p-3 text-left text-g700">AppleやGoogleの保護者のアカウントからログオフする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">携帯電話料金との合算払い</td>
                  <td className="p-3 text-left text-g700">上限額を下げる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">クレジットカード</td>
                  <td className="p-3 text-left text-g700">子どもの端末に入力した番号は、使った後に削除する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/105055", "Apple「『承認と購入のリクエスト』でお子様の購入やダウンロードを承認する」")}、{a("https://support.google.com/families/answer/7039872?hl=ja", "Google For Families ヘルプ「Google Play での購入の承認」")}、{a("https://www.kokusen.go.jp/news/data/n-20240313_1.html", "国民生活センター「子どものオンラインゲーム 無断課金につながるあぶない場面に注意！！」（2024年3月13日）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_17.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル」（令和4年6月）")}、{a("https://www.caa.go.jp/notice/assets/future_caa_cms201_220629_16.pdf", "消費者庁「オンラインゲームに関する消費生活相談対応マニュアル 概要」（令和4年6月）")}、{a("https://en.help.roblox.com/hc/en-us/articles/203312650-Unauthorized-Charges-Refund-Requests", "Roblox ヘルプ「Unauthorized Charges & Refund Requests」（英語）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
              <Link href="/knowledge/parental-control/" className="btn-accent">ペアレンタルコントロール</Link>
              <Link href="/knowledge/game-izonsho-check/" className="btn-primary">ゲーム依存症のチェック</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
