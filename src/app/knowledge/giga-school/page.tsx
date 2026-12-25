import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "GIGAスクール構想とは｜目的・整備の経過・2024年度からの端末更新（1台5.5万円補助）と、家庭への持ち帰り88.6％【2026年12月】",
  description:
    "GIGAスクール構想は、1人1台端末と高速ネットワークを学校に整備する国の取り組みです。2019年12月に始まり、2023年度末に全国で整備を完了しました。授業での活用状況、家庭への持ち帰り、2024年度からの端末更新、家庭の費用と健康面の約束を文部科学省の資料で整理しました。",
  keywords: ["GIGAスクール構想", "GIGAスクール構想とは", "1人1台端末", "GIGAスクール 第2期"],
};

const CHECKED = '2026年12月25日確認';

const faqData = [
  {
    q: "GIGAは何の略ですか？",
    a: "今回確認した文部科学省の資料には、GIGAの英語の正式表記が見当たりませんでした。文部科学省の資料では「GIGAスクール構想」と表記されています。",
  },
  {
    q: "端末を壊したら、保護者が弁償するのですか？",
    a: "自治体によって異なります。通常の使い方で壊れた場合は負担なし、故意や紛失の場合は負担を求める例が多く見られます。お住まいの自治体や学校の案内を確認してください。",
  },
  {
    q: "家に持ち帰った端末で、ゲームや動画を見てもよいですか？",
    a: "学校や自治体のルールによります。多くの場合、学習に関係のない使い方は認められていません。学校から配られた約束を親子で確認してください。",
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

export default function GigaSchoolPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "GIGAスクール構想とは", datePublished: '2026-12-25', dateModified: '2026-12-25', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "GIGAスクール構想とは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">学校</span>
            <span className="tag-pill bg-orange text-white">ICT</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">GIGAスクール構想とは：目的・経過・端末更新と家庭で確認したいこと</h1>
          <p className="text-g600 text-lg">GIGAスクール構想の目的と整備の経過、授業と家庭での活用状況、端末の更新、家庭の費用を、文部科学省と国立教育政策研究所の資料で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">1人1台端末と高速ネットワークを学校に整備し、学びに活用する国の取り組みです</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・2019年12月の補正予算から始まり、2023年度末に全国で整備が完了しました。</li>
              <li>・授業で端末をほぼ毎日・週3回以上使う小学校は95.4％、家庭で使えるようにしている小学校は88.6％です（2026年度）。</li>
              <li>・2024年度から端末の更新（第2期）が進んでおり、国は1台あたり5.5万円を基準に3分の2を補助しています。</li>
            </ul>
          </div>

          <h2 className="section-title">GIGAスクール構想とは</h2>
          <p className="text-sm text-g700 mb-3">GIGAスクール構想は、1人1台の端末と、高速大容量の通信ネットワークを学校に整備し、活用する国の取り組みです。文部科学省は、教育の質を高め、全ての子どもの可能性を引き出す「個別最適な学び」と「協働的な学び」を実現することを目的としています。</p>
          <p className="text-sm text-g700 mb-3">始まりは、2019年12月13日に閣議決定された令和元年度補正予算案です。文部科学大臣は同月のメッセージで、端末を「鉛筆やノートと並ぶマストアイテム」と表現しました。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/other/index_00011111.htm", "文部科学省「GIGAスクール構想について」")}、{a("https://www.mext.go.jp/content/20191225-mxt_syoto01_000003278_03.pdf", "文部科学大臣メッセージ（2019年12月19日・PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">整備の経過：当初の予定より早く、ほぼ全国で完了</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">時期</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な出来事</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2019年12月</td>
                  <td className="p-3 text-left text-g700">令和元年度補正予算（2,318億円）。公立学校の端末は1台あたり上限4.5万円を国が補助</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2020年6月</td>
                  <td className="p-3 text-left text-g700">令和2年度補正予算で、2023年度までの予定だった整備を前倒し</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2021年3月末</td>
                  <td className="p-3 text-left text-g700">96.5％の自治体等が納品を完了する見込み</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2023年3月末</td>
                  <td className="p-3 text-left text-g700">99.9％（1,810自治体等）が整備を完了</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">2023年度末</td>
                  <td className="p-3 text-left text-g700">残る2自治体の整備完了を確認</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2026年3月1日時点で、公立学校の児童生徒1人あたりの学習者用コンピュータは1.1台、普通教室の無線LANの整備率は97.6％です。2019年3月は1人あたり0.2台、無線LANは41.0％でした。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20200219-mxt_jogai02-000003278_403.pdf", "文部科学省 令和元年度補正予算の資料（PDF）")}、{a("https://www.mext.go.jp/content/20200625-mxt_syoto01-000003278_2.pdf", "文部科学省 令和2年度補正予算の資料（PDF）")}、{a("https://www.mext.go.jp/content/20230711-mxt_shuukyo01-000009827_01.pdf", "文部科学省 端末の利活用状況等の調査（2023年7月・PDF）")}、{a("https://www.mext.go.jp/a_menu/other/mext_00921.html", "文部科学省 端末の整備状況の調査一覧")}、{a("https://www.mext.go.jp/content/20261124-mxt_shuukyo01-000051746_000.pdf", "文部科学省「令和7年度 学校における教育の情報化の実態等に関する調査結果（概要）」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">授業での活用と、家庭への持ち帰り</h2>
          <p className="text-sm text-g700 mb-3">2026年度の全国学力・学習状況調査では、端末を授業で「ほぼ毎日」または「週3回以上」使っている学校が、小学校で95.4％、中学校で93.5％でした。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">学校の回答（2026年度）</th>
                  <th className="p-3 text-left border-b-2 border-blue">小学校</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学校</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">授業でほぼ毎日・週3回以上使用</td>
                  <td className="p-3 text-left text-g700">95.4％</td>
                  <td className="p-3 text-left text-g700">93.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">毎日持ち帰り、毎日家庭で使用</td>
                  <td className="p-3 text-left text-g700">27.6％</td>
                  <td className="p-3 text-left text-g700">31.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">毎日持ち帰り、時々使用</td>
                  <td className="p-3 text-left text-g700">15.5％</td>
                  <td className="p-3 text-left text-g700">22.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">時々持ち帰り、時々使用</td>
                  <td className="p-3 text-left text-g700">45.5％</td>
                  <td className="p-3 text-left text-g700">34.3％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">家庭で使えるようにしている（上の3つの合計）</td>
                  <td className="p-3 text-left text-g700">88.6％</td>
                  <td className="p-3 text-left text-g700">88.1％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">多くの学校で、端末を家庭に持ち帰る運用が行われています。家庭での使い方は学校ごとに異なりますので、学校から配られる約束やお便りを確認してください。持ち帰ったときの使用時間や、壊したときの費用の例は「学校のタブレットのルール」で比較しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nier.go.jp/26chousakekkahoukoku/report/data/26summary.pdf", "国立教育政策研究所「令和8年度 全国学力・学習状況調査の結果（概要）」54頁（PDF）")}。合計は同資料の値です（{CHECKED}）</p>
          <h2 className="section-title">2024年度からの第2期：端末の更新</h2>
          <p className="text-sm text-g700 mb-3">1期目に整備した端末は、5年ほどかけて順次更新されます。文部科学省は、令和5年度補正予算で都道府県に基金を作り、次の条件で更新を支援しています。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">項目</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">補助の基準額</td>
                  <td className="p-3 text-left text-g700">1台あたり5万5,000円</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">国の補助率（公立）</td>
                  <td className="p-3 text-left text-g700">3分の2</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">予備機</td>
                  <td className="p-3 text-left text-g700">15％以内</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">調達の方法</td>
                  <td className="p-3 text-left text-g700">都道府県ごとの共同調達会議に参加し、共同で調達する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">基金の期間</td>
                  <td className="p-3 text-left text-g700">2029年3月31日まで（2028年度末）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">同じ補正予算に計上されたのは、2025年度までの更新分（全体の約7割）です。2026年度以降の更新分の予算は、今回確認した資料には記載がありませんでした。「NEXT GIGA」という呼び方も見られますが、文部科学省の資料では「GIGAスクール構想第2期」と表記されています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20240201-mxt_shuukyo01-000033777_001.pdf", "文部科学省 事務連絡「令和5年度補正予算案への対応について」（PDF）")}、{a("https://www.mext.go.jp/content/20240201-mxt_shuukyo01-000033777_2.pdf", "文部科学省「GIGAスクール構想加速化基金管理運営要領」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭の費用と通信環境</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・公立の小中学校の端末は、国の補助を受けて自治体が整備しています。ただし、「保護者の負担はない」と国が明記した文言は、今回確認した資料には見当たりませんでした。費用の扱いは自治体の案内で確認してください。</li>
            <li>・Wi-Fiのない家庭向けに、自治体がモバイルルーターを貸し出すための国の補助（令和2年度補正予算147億円）がありました。</li>
            <li>・就学援助の対象品目に「オンライン学習通信費」が含まれます。支給の有無と額は自治体ごとに異なります。</li>
            <li>・高等学校は、保護者が端末を用意する方式（BYOD）が多く、保護者負担の端末は全体の49.2％でした（2024年度当初）。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20200625-mxt_syoto01-000003278_2.pdf", "文部科学省 令和2年度補正予算の資料（PDF）")}、{a("https://www.mext.go.jp/content/20210414-mxt_jogai01-000014225_001.pdf", "文部科学省 通知「1人1台端末の積極的な利活用等について」（2021年3月12日・PDF）")}、{a("https://www.mext.go.jp/a_menu/shotou/career/05010502/017.htm", "文部科学省 就学援助制度について")}、{a("https://www.mext.go.jp/content/20240806-mxt_jogai02-000020467_01.pdf", "文部科学省「高等学校段階における学習者用端末の整備状況について（令和6年度当初）」（PDF）")}（{CHECKED}）</p>
          <h2 className="section-title">家庭で確認しておきたい健康面の約束</h2>
          <p className="text-sm text-g700 mb-3">文部科学省は、端末を使うときの目の健康について、次の目安を示しています。子ども向けのリーフレット「タブレットを使うときの5つのやくそく」にも同じ内容が載っています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・目と画面の距離を30cm以上離す</li>
            <li>・30分に1回は、20秒以上、画面から目を離して遠くを見る</li>
            <li>・時々体を動かす</li>
            <li>・明るい部屋で使う</li>
            <li>・寝る1時間前には使うのをやめる</li>
          </ul>
          <p className="text-sm text-g700 mb-3">2021年3月の通知では、端末を扱う際のルール、健康面への配慮、個人情報の扱い、トラブル時の連絡方法の4点を、学校と保護者で事前に確認しておくよう求めています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/content/20210414-mxt_jogai01-000014225_001.pdf", "文部科学省 通知「1人1台端末の積極的な利活用等について」（2021年3月12日・PDF）")}、{a("https://www.mext.go.jp/content/20260424-mxt_kenshoku-000049282_3.pdf", "文部科学省「タブレットを使うときの5つのやくそく」（PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.mext.go.jp/a_menu/other/index_00011111.htm", "文部科学省「GIGAスクール構想について」")}、{a("https://www.mext.go.jp/content/20210414-mxt_jogai01-000014225_001.pdf", "文部科学省 通知「1人1台端末の積極的な利活用等について」（2021年3月12日・PDF）")}。2つ目・3つ目の回答は当サイトの見解です。壊したときの費用の例は「学校のタブレットのルール」を参照（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/school-tablet-rule/" className="btn-primary">学校のタブレットのルール</Link>
              <Link href="/knowledge/smartphone-me-warukunaru/" className="btn-accent">スマホで目が悪くなる？</Link>
              <Link href="/knowledge/smartphone-literacy/" className="btn-primary">スマホリテラシー</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
