import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ワンクリック詐欺の対処法｜子どものスマホに「登録完了」と出たら連絡しない・支払わない、画面の閉じ方と小中高生の相談件数の推移【2026年12月】",
  description:
    "子どものスマホに突然「登録完了」と料金の請求が表示されたときの対処を、IPAと国民生活センターの資料で整理しています。iPhoneとAndroidの画面の閉じ方、電話や支払いをした後の相談先も掲載しています。",
  keywords: ["ワンクリック詐欺", "ワンクリック詐欺 対処", "ワンクリック詐欺 スマホ", "ワンクリック請求 子供"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "「登録完了」の画面を無視しても大丈夫ですか？",
    a: "IPAは、決して連絡しない、支払わないよう案内しています。画面に出る端末の情報だけでは個人は特定されません。請求書が実際に届いた場合や不安な場合は、消費者ホットライン188に相談してください。",
  },
  {
    q: "子どもが電話をかけてしまいました。どうすればよいですか？",
    a: "その後の電話やメールには応じず、伝えてしまった内容を書き出してから、最寄りの消費生活センター（188）に相談してください。追加の支払いには応じないでください。",
  },
  {
    q: "画面を閉じてもまた表示されます。",
    a: "ブラウザの「ページの復元」を押すと、同じ画面がもう一度表示されます。復元は選ばずに、請求画面のタブを閉じてください。",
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

export default function OneClickSagiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ワンクリック詐欺の対処法", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ワンクリック詐欺の対処法" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">詐欺対策</span>
            <span className="tag-pill bg-orange text-white">スマホ</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ワンクリック詐欺の対処法｜子どものスマホに「登録完了」と出たとき</h1>
          <p className="text-g600 text-lg">子どものスマートフォンに突然「登録完了」や請求の画面が出たときの対処を、IPAと国民生活センターの資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">連絡せず、支払わず、ブラウザのタブを閉じます</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>連絡しない</strong>：「退会」「誤作動の方はこちら」などの案内にも電話やメールをしません。</li>
              <li>・<strong>支払わない</strong>：一度支払うと、取り戻すことは困難です。</li>
              <li>・<strong>個人は特定されていない</strong>：画面にIPアドレスや機種名が出ていても、それだけで名前や住所は伝わりません。</li>
            </ul>
          </div>

          <h2 className="section-title">ワンクリック詐欺とは</h2>
          <p className="text-sm text-g700 mb-3">サイトの画像や年齢確認のボタンを押しただけで、契約に同意していないのに「有料会員の登録が完了した」などと表示し、料金を請求する手口です。IPAや国民生活センターは「ワンクリック請求」と呼んでいます。画面には次のような特徴があります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・IPアドレスや端末の情報を表示し、個人を特定したように見せる</li>
            <li>・「24時間以内」などと期限を示し、早い連絡を求める</li>
            <li>・「契約は法的に有効」と主張し、法的措置や遅延の料金を持ち出す</li>
            <li>・問い合わせや取り消しの連絡先を繰り返し表示する</li>
          </ul>
          <p className="text-sm text-g700 mb-3">IPAは、連絡させてお金を支払わせることが目的だと説明しています。アダルトサイトだけでなく、国民生活センターには、占いの広告だと思って押したところ登録完了の画面が出たという相談も寄せられています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}、{a("https://www.kokusen.go.jp/soudan_topics/data/adultsite.html", "国民生活センター アダルト情報サイト")}（{CHECKED}）</p>
          <h2 className="section-title">画面の閉じ方</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">使っているブラウザ</th>
                  <th className="p-3 text-left border-b-2 border-blue">閉じ方</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Safari（iPhone・iPad）</td>
                  <td className="p-3 text-left text-g700">画面下部のタブ選択アイコンを長押しし、「タブを閉じる」を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Google Chrome（スマートフォン）</td>
                  <td className="p-3 text-left text-g700">画面上部のタブ選択アイコンを長押しし、「タブを閉じる」を選ぶ</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">パソコン（Windows）</td>
                  <td className="p-3 text-left text-g700">Altキーを押しながらF4キーを押す。閉じない場合は、タスクマネージャーでブラウザの「タスクの終了」を選ぶ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">ブラウザを開き直したときに「ページの復元」を勧める表示が出ても、「復元」は押さないでください。同じ画面がもう一度表示されます。IPAの手順は2022年7月の公開で、機種やOSの版によってアイコンの位置が異なる場合があります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}（{CHECKED}）</p>
          <h2 className="section-title">状況別の対応</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">状況</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">画面が出ただけ</td>
                  <td className="p-3 text-left text-g700">タブを閉じます。連絡や支払いは必要ありません</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">電話やメールをしてしまった</td>
                  <td className="p-3 text-left text-g700">その後の連絡には応じず、請求が届いた場合は消費生活センターに相談します</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">お金や電子マネーを渡してしまった</td>
                  <td className="p-3 text-left text-g700">すぐに消費者ホットライン188と、警察相談専用電話 #9110 に相談します。支払いの控えや電子マネーのカードは捨てずに残します</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">不安で判断がつかない</td>
                  <td className="p-3 text-left text-g700">消費者ホットライン188に電話すると、最寄りの消費生活センターなどを案内されます</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">国民生活センターの事例には、「誤作動の人はこちらにお電話ください」という表示に電話したところ、いったん30万円を支払えば返金すると言われ、電子マネーで支払ったが返金されなかったというものがあります。「後で返金する」という説明には応じないでください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}、{a("https://www.kokusen.go.jp/mimamori/mj_mailmag/mj-shinsen523.html", "国民生活センター 見守り新鮮情報 第523号")}。#9110への相談と控えの保管は当サイトの案内です（{CHECKED}）</p>
          <h2 className="section-title">小中高生の相談件数の推移</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">年度</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">高校生</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2014</td>
                  <td className="p-3 text-left text-g700">1,517件</td>
                  <td className="p-3 text-left text-g700">3,603件</td>
                  <td className="p-3 text-left text-g700">3,606件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2016</td>
                  <td className="p-3 text-left text-g700">728件</td>
                  <td className="p-3 text-left text-g700">1,737件</td>
                  <td className="p-3 text-left text-g700">1,502件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2018</td>
                  <td className="p-3 text-left text-g700">237件</td>
                  <td className="p-3 text-left text-g700">532件</td>
                  <td className="p-3 text-left text-g700">381件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2020</td>
                  <td className="p-3 text-left text-g700">130件</td>
                  <td className="p-3 text-left text-g700">349件</td>
                  <td className="p-3 text-left text-g700">316件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2021（区分の変更後）</td>
                  <td className="p-3 text-left text-g700">125件</td>
                  <td className="p-3 text-left text-g700">298件</td>
                  <td className="p-3 text-left text-g700">230件</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">2023</td>
                  <td className="p-3 text-left text-g700">57件</td>
                  <td className="p-3 text-left text-g700">138件</td>
                  <td className="p-3 text-left text-g700">114件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">「アダルト情報サイト」に関する相談の件数です。報告書は、小学生の相談について、押しただけで登録完了となり請求画面が出る「ワンクリック請求」の内容が多いと説明しています。2014年度は小中高の合計が8,726件でしたが、2020年度は795件まで減りました。2021年度から「アダルト情報」という新しい区分に変わったため、2020年度以前とは単純に比べられません。</p>
          <p className="text-sm text-g700 mb-3">全年齢では、2025年度も3,447件の相談があります。件数は減っていますが、手口はなくなっていません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.kokusen.go.jp/pdf/n-20250305_1_2.pdf", "国民生活センター「未成年者の消費者トラブルについての現況調査」報告書")}（表1-1〜1-3）、{a("https://www.kokusen.go.jp/soudan_topics/data/adultsite.html", "国民生活センター アダルト情報サイト")}。合計は当サイトの計算です（{CHECKED}）</p>
          <h2 className="section-title">契約は成立しているのか</h2>
          <p className="text-sm text-g700 mb-3">契約は、申し込みと承諾の意思が合って成立します（民法522条）。契約する意思がないのに一方的に「登録完了」と表示されただけでは、この条件を満たしません。誤って申し込みのボタンを押した場合も、法律には次の定めがあります。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>未成年者の契約の取り消し</strong>：未成年者が保護者などの同意を得ずに結んだ契約は、原則として取り消せます（民法5条）。ただし、成人だと信じさせるためにうそをついた場合などは、取り消せないことがあります（民法21条）。</li>
            <li>・<strong>操作の誤り</strong>：事業者が申し込み内容を確認する画面を設けていない場合、申し込む意思がなく誤って送信した消費者は、重大な不注意があっても取り消しを主張できます（電子契約法3条）。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">取り消しを伝えるためであっても、請求の画面に書かれた連絡先には連絡しないでください。必要な手続きは、消費生活センターに確認してから進めます。</p>
          <p className="text-xs text-g400 mb-8">出典：e-Gov法令検索 {a("https://laws.e-gov.go.jp/law/129AC0000000089", "民法")}・{a("https://laws.e-gov.go.jp/law/413AC0000000095", "電子契約法（電子消費者契約に関する民法の特例に関する法律）")}、{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}。個別の契約の判断は消費生活センターや弁護士にご確認ください（{CHECKED}）</p>
          <h2 className="section-title">家庭での予防</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・「変な画面が出たら、叱らないからすぐに見せて」と先に伝えておきます。子どもが隠して1人で電話や支払いをすることを防ぐためです。</li>
            <li>・年齢に合ったフィルタリングを設定します。設定の方法は「<Link href="/knowledge/anshin-filter/" className="text-blue underline">あんしんフィルター</Link>」「<Link href="/knowledge/safesearch-settei/" className="text-blue underline">セーフサーチの設定</Link>」で紹介しています。</li>
            <li>・よく似た手口に、「ウイルスに感染しました」と表示して電話をかけさせる偽の警告があります。IPAへの相談は2026年7〜9月で1,160件と、ワンクリック請求の21件を大きく上回っています。対処は同じで、表示された番号に電話をしません。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.ipa.go.jp/security/anshin/reports/2026q3outline.html", "IPA 安心相談窓口 2026年第3四半期の相談状況")}。1つ目は当サイトの提案です（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.ipa.go.jp/security/anshin/attention/2022/mgdayori20220706.html", "IPA「ワンクリック請求の手口に引き続き注意」")}、{a("https://www.kokusen.go.jp/mimamori/mj_mailmag/mj-shinsen523.html", "国民生活センター 見守り新鮮情報 第523号")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/nise-site-miwakekata/" className="btn-primary">偽サイトの見分け方</Link>
              <Link href="/knowledge/anshin-filter/" className="btn-accent">あんしんフィルター</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
