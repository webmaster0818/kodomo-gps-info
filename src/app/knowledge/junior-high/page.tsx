import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: '中学生にGPSは必要？過保護にならない持たせ方とスマホとの使い分け',
  description:
    '中学生にGPSが必要かは、スマートフォンを持つかどうかで分かれます。こども家庭庁の令和7年度調査（中学生の85.5％がスマートフォンでインターネットを利用）をもとに、専用GPSが役立つ場面、過保護と受け取られないためのルールの決め方、スマートフォンとの使い分けを解説します。',
};

const faqData = [
  { q: '中学生になったらGPSは不要ですか？', a: '不要とは限りません。こども家庭庁の令和7年度調査では、インターネットを使う中学生のうちスマートフォンで利用している割合は85.5％で、残りの約15％（当サイト計算）はスマートフォンを使わずに利用しています。スマートフォンを持たせない方針のご家庭や、スマートフォンの電池切れ・電源オフに備えたいご家庭では、専用GPSが選択肢になります。' },
  { q: '中学生にGPSを持たせるのは過保護ですか？', a: '持たせること自体よりも、使い方によって受け取られ方が変わります。本人の同意を得たうえで、「帰宅予定の時刻を過ぎても連絡がないときだけ位置を確認する」など、確認する場面を親子で決めておく方法をおすすめします。同じ調査では、インターネットの使い方について家庭のルールを決めている中学生は74.5％です。見守りの使い方も、そのルールの一つとして話し合っておくと安心です。' },
  { q: 'スマートフォンの位置情報と専用GPSでは、どちらがよいですか？', a: 'スマートフォンの位置情報共有は追加の費用がかからない一方、電池切れや本人による電源オフ・位置情報のオフで位置が分からなくなることがあります。専用GPSは位置の送信に機能を絞った機種が多く、電池の持ちは機種ごとに公式の仕様で確認が必要です（当サイトの「バッテリー比較」で機種ごとに比べています）。スマートフォンと専用GPSの併用も選択肢です。' },
  { q: '塾や部活で持たせる利点は何ですか？', a: '帰宅時間が遅くなる塾帰りや、部活で想定外の場所にいる場合でも、位置を確認できます。到着・出発の通知により、「今、家を出た」「塾に着いた」といった状況を自動で把握できます。' },
  { q: '子供が嫌がる場合はどうすればよいですか？', a: '一方的に持たせるのではなく、なぜ必要なのかを話し合うことが大切です。「何かあったときに探せる」という家族の安心のためであると説明し、過度な監視はしないことを伝えることをおすすめします。' },
  { q: '中学生でもトーク機能は必要ですか？', a: 'スマートフォンを持っている場合、トーク機能は不要な場合があります。位置確認に特化したシンプルな機種（みてね・あんしんウォッチャー等）で十分な場合も多くあります。' },
  { q: '高校生まで使い続けるのは一般的ですか？', a: '同じ調査では、スマートフォンでインターネットを利用している割合は高校生で97.8％と、中学生（85.5％）よりさらに高くなります。高校進学を機に、専用GPSからスマートフォンの位置情報共有機能（iPhoneの「探す」、Googleマップの現在地の共有など）への切り替えを検討する目安になります。' },
];

const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqData.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

export default function JuniorHighPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "中学生にGPSは必要？過保護にならない持たせ方とスマホとの使い分け", "datePublished": "2026-03-15", "dateModified": "2027-01-01", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'お役立ち', href: '/knowledge/' }, { name: '中学生向け' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">中学生にGPSは必要？</h1>
          <p className="text-g600 text-lg">塾・部活での活用、スマートフォンとの使い分け、思春期の子供を見守る際の考え方を解説します。</p>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-2xl border-2 border-blue bg-white p-6">
            <h2 className="text-xl font-extrabold text-g800 mb-3">結論：中学生にGPSが必要かは「スマートフォンを持つか」で分かれます</h2>
            <ul className="space-y-2 text-g700 mb-4">
              <li>・<strong>スマートフォンを持たせない場合</strong>：塾帰りや部活の遠征で居場所を確かめる手段として、専用GPSが役立ちます。</li>
              <li>・<strong>スマートフォンを持たせる場合</strong>：まずは追加の費用がかからない位置情報共有機能で足ります。電池切れや電源オフが心配な場合に、専用GPSを併用します。</li>
              <li>・<strong>過保護が気になる場合</strong>：本人の同意を得て、確認する場面（帰宅予定の時刻を過ぎたときなど）を親子で決めておくと、監視ではなく備えとして受け止めてもらいやすくなります。</li>
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <caption className="text-left text-g700 font-bold mb-2">インターネットを使う青少年が利用している機器（令和7年度）</caption>
                <thead>
                  <tr className="bg-[#F4F7FA]">
                    <th className="p-2 text-left border-b-2 border-blue">学校段階</th>
                    <th className="p-2 text-right border-b-2 border-blue">スマートフォン</th>
                    <th className="p-2 text-right border-b-2 border-blue">契約していないスマートフォン</th>
                    <th className="p-2 text-right border-b-2 border-blue">携帯電話</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 border-b">小学生（847人）</td><td className="p-2 text-right border-b">49.0％</td><td className="p-2 text-right border-b">23.5％</td><td className="p-2 text-right border-b">11.5％</td></tr>
                  <tr className="bg-blue-light"><td className="p-2 border-b font-bold">中学生（1,199人）</td><td className="p-2 text-right border-b font-bold">85.5％</td><td className="p-2 text-right border-b">11.7％</td><td className="p-2 text-right border-b">3.9％</td></tr>
                  <tr><td className="p-2 border-b">高校生（972人）</td><td className="p-2 text-right border-b">97.8％</td><td className="p-2 text-right border-b">7.0％</td><td className="p-2 text-right border-b">2.1％</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-g700 mt-3">インターネットを使う中学生の約15％（100％−85.5％・当サイト計算）は、スマートフォンを使わずに利用しています。数値は「その機器でインターネットを利用している割合」で、所有率とは異なります。また、インターネットの使い方について家庭のルールを決めている中学生は74.5％です。</p>
            <p className="text-xs text-g400 mt-2">出典：<a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf" target="_blank" rel="noopener noreferrer" className="underline">こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」報告書（PDF）</a>。図表2-1-1-2-2（21〜22頁・インターネット利用者ベース）、家庭のルールの有無（69頁）。調査期間は2025年11月1日〜12月18日。2027年1月1日確認。</p>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="section-title">中学生にGPSが役立つ場面</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <p className="text-2xl mb-2"></p>
              <h3 className="font-bold text-g800 mb-1">塾帰り・夜遅い時間</h3>
              <p className="text-sm text-g600">帰宅時間が遅い塾帰りに、現在地を確認できるため安心です。</p>
            </div>
            <div className="card-hover p-5">
              <p className="text-2xl mb-2"></p>
              <h3 className="font-bold text-g800 mb-1">部活の遠征・大会</h3>
              <p className="text-sm text-g600">練習試合や遠征など、普段と異なる場所への移動も確認できます。</p>
            </div>
            <div className="card-hover p-5">
              <p className="text-2xl mb-2"></p>
              <h3 className="font-bold text-g800 mb-1">電車通学</h3>
              <p className="text-sm text-g600">乗り換えや遅延時の状況も把握できます。</p>
            </div>
            <div className="card-hover p-5">
              <p className="text-2xl mb-2"></p>
              <h3 className="font-bold text-g800 mb-1">スマートフォンを持たせていないご家庭</h3>
              <p className="text-sm text-g600">スマートフォンを持たせない方針の場合でも、GPS端末で見守ることができます。</p>
            </div>
          </div>

          <h2 className="section-title">スマートフォンを持つ場合のGPS端末の位置づけ</h2>
          <div className="card-hover p-5 mb-8">
            <p className="text-g600 mb-3">スマートフォンを持っている場合は、位置情報共有アプリで足りることもあります。ただし、以下の場合はGPS専用端末の併用が有効です。</p>
            <ul className="space-y-2 text-g600">
              <li>✓ 子供がスマートフォンの電源を切る、または位置情報をオフにする可能性がある場合</li>
              <li>✓ バッテリー切れで位置情報を取得できなくなる事態を避けたい場合</li>
              <li>✓ スマートフォンの紛失時にも位置を把握したい場合</li>
            </ul>
          </div>

          <h2 className="section-title">思春期の子供と向き合う際の確認事項</h2>
          <div className="space-y-4 mb-8">
            {[
              { title: '「監視」ではなく「見守り」であることの説明', desc: '24時間位置情報を追うのではなく、「何かあったときの備え」であることを伝えてください。' },
              { title: '使い方のルールの共同決定', desc: '「○時を過ぎても帰宅していないときのみ確認する」など、親子で合意したルールを作ることで、信頼関係を損なわずに済みます。' },
              { title: '本人の了承を得たうえでの利用', desc: '知らない間に位置を確認されることは、本人にとって不快です。同意を得てから使うことが、トラブルを避けるための基本です。' },
            ].map((item) => (
              <div key={item.title} className="card-hover p-5">
                <h3 className="font-bold text-g800 mb-1">{item.title}</h3>
                <p className="text-sm text-g600">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (<details key={i} className="faq-item"><summary>{faq.q}</summary><div className="faq-answer">{faq.a}</div></details>))}

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">中学生に適した機種を探す</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">全機種ランキング</Link>
              <Link href="/knowledge/overprotective/" className="btn-accent">過保護にならない使い方</Link>
              <Link href="/compare/battery-life/" className="btn-accent">バッテリー比較</Link>
              <Link href="/knowledge/chugakusei-smartphone-jikan/" className="btn-accent">中学生のスマホ利用時間</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
