import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "SNS疲れとは｜中学生・高校生が負担に感じること（既読・やり取りが終わらない）の割合と、家庭でできる対処を総務省の調査で確認【2026年12月】",
  description:
    "子どものSNS疲れについて、中学生・高校生が負担に感じている内容の割合を総務省の2つの調査で比較しています。ミュートや夜間の通知停止など相手に知られにくい対処、保護者の声のかけ方、相談先も掲載しています。",
  keywords: ["SNS 疲れ", "SNS疲れ 中学生", "SNS疲れ 高校生", "SNS疲れ 対処"],
};

const CHECKED = '2026年12月16日確認';

const faqData = [
  {
    q: "SNS疲れを感じている中高生はどのくらいいますか？",
    a: "総務省の調査では、SNSを使う中学生の41.6％、高校生の40.9％が負担に「あてはまるものはない」と答えました。残りの約6割が、何らかの悩みや負担を感じている計算です。調査は平成26年と平成28年に公表されたものです。",
  },
  {
    q: "ミュートすると相手に知られますか？",
    a: "Instagramのヘルプでは、ミュートしたことは相手に通知されないと案内されています。フォローをやめることとも異なり、つながりを保ったまま投稿を見ないようにできます。",
  },
  {
    q: "利用時間を減らせばSNS疲れはなくなりますか？",
    a: "必ずなくなるとは言えません。モバイル社会研究所の調査では、毎日使う人も週に数回以下の人も、6〜7割が情報の多さに疲れを感じていました。時間だけでなく、通知や見る相手の見直しもあわせて行います。",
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

export default function SnsTsukarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "SNS疲れとは", datePublished: '2026-12-16', dateModified: '2026-12-16', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "SNS疲れとは" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">SNS</span>
            <span className="tag-pill bg-orange text-white">家庭のルール</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">SNS疲れとは｜中高生が負担に感じることと家庭での対処</h1>
          <p className="text-g600 text-lg">中学生・高校生がSNSのどのような点を負担に感じているのかを、総務省などの調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">総務省の調査（2014年・2015年）では、SNSを使う中高生の約6割が何らかの悩みや負担を感じていました</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>中学生で多い負担</strong>：「友だちとのやり取りをなかなか終わらせられない」が24.4％で最多です。</li>
              <li>・<strong>高校生で多い負担</strong>：「書いた内容を後から『あれで良かったか』と悩む」が27.7％で最多です。</li>
              <li>・<strong>最初の対処</strong>：通知を減らす、特定の相手をミュートする、終わりの時刻を家庭で決める、の3つから始められます。</li>
            </ul>
          </div>

          <h2 className="section-title">SNS疲れの意味</h2>
          <p className="text-sm text-g700 mb-3">SNS疲れは、SNSでのやり取りや情報の多さを負担に感じる状態を指して使われる言葉です。当サイトが確認した公的資料には、医学的または法的な定義は見当たりませんでした。大きく分けると、<strong>人間関係の負担</strong>（返信、既読、悪口への不安）と、<strong>情報の多さによる負担</strong>があります。</p>
          <p className="text-sm text-g700 mb-3">NTTドコモ モバイル社会研究所は、「SNSには情報があふれていて、ついていくのに疲れる」と感じる状態を「情報疲労」と定義して調べています。15〜59歳のSNS利用者4,031人への調査（2025年2月）では、XやInstagramを毎日使う人も週に数回以下の人も、6〜7割が情報疲労を感じていました。利用の頻度だけでは、疲れの有無は判断できません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.moba-ken.jp/project/service/20260219.html", "NTTドコモ モバイル社会研究所（2026年2月19日）")}（{CHECKED}）</p>
          <h2 className="section-title">中学生・高校生が負担に感じていること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">負担に感じること（複数回答）</th>
                  <th className="p-3 text-left border-b-2 border-blue">中学生</th>
                  <th className="p-3 text-left border-b-2 border-blue">高校生</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">友だちとのやり取りをなかなか終わらせられない</td>
                  <td className="p-3 text-left text-g700">24.4％</td>
                  <td className="p-3 text-left text-g700">17.6％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">メッセージを読んだことがわかる機能（既読など）がある</td>
                  <td className="p-3 text-left text-g700">19.4％</td>
                  <td className="p-3 text-left text-g700">22.4％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">友だちのメッセージをチェックすること</td>
                  <td className="p-3 text-left text-g700">16.8％</td>
                  <td className="p-3 text-left text-g700">11.8％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">自分の書いたメッセージに反応がない</td>
                  <td className="p-3 text-left text-g700">16.0％</td>
                  <td className="p-3 text-left text-g700">15.9％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">見ていない間に自分の悪口が書かれていないか心配になる</td>
                  <td className="p-3 text-left text-g700">15.4％</td>
                  <td className="p-3 text-left text-g700">7.5％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">メッセージがきたらすぐに返事を書かなければいけない</td>
                  <td className="p-3 text-left text-g700">15.3％</td>
                  <td className="p-3 text-left text-g700">12.1％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">書いた内容を後から「あれで良かったか」と悩む</td>
                  <td className="p-3 text-left text-g700">（項目なし）</td>
                  <td className="p-3 text-left text-g700">27.7％</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">あてはまるものはない</td>
                  <td className="p-3 text-left text-g700">41.6％</td>
                  <td className="p-3 text-left text-g700">40.9％</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">2つの調査を並べると、中学生は高校生より「悪口が書かれていないか心配になる」の割合が約2倍で、「やり取りを終わらせられない」も高くなっています。中学生では男女差もあり、「やり取りを終わらせられない」は女子30.6％、男子17.3％でした。</p>
          <p className="text-sm text-g700 mb-3">中学生の調査は横浜市内の公立中学校（2015年2〜3月）、高校生の調査は東京都の都立高校（2014年1月）を対象としています。いずれも10年以上前の調査のため、現在の割合を示すものではなく、負担の種類を知る目安としてご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/iicp/chousakenkyu/data/research/survey/telecom/2016/20160630_02.pdf", "総務省情報通信政策研究所「中学生のインターネットの利用状況と依存傾向に関する調査」（平成28年6月）")}15頁、{a("https://www.soumu.go.jp/main_content/000302913.pdf", "同「高校生のスマートフォン・アプリ利用とネット依存傾向に関する調査」（平成26年7月）")}23頁。比較は当サイトによるものです（{CHECKED}）</p>
          <h2 className="section-title">負担の種類ごとの対処</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">負担の種類</th>
                  <th className="p-3 text-left border-b-2 border-blue">できること</th>
                  <th className="p-3 text-left border-b-2 border-blue">補足</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">通知が気になる</td>
                  <td className="p-3 text-left text-g700">夜間や勉強中の通知を止める</td>
                  <td className="p-3 text-left text-g700">Instagramの13〜17歳向けアカウントは、22時〜7時に通知を止める設定が初期状態で有効です。<Link href="/knowledge/instagram-jikan-seigen/" className="text-blue underline">インスタの時間制限</Link>で手順を紹介しています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">特定の人の投稿を見るのがつらい</td>
                  <td className="p-3 text-left text-g700">その人をミュートする</td>
                  <td className="p-3 text-left text-g700">Instagramでは、ミュートしたことは相手に通知されず、フォローも外れません</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">やり取りが終わらない</td>
                  <td className="p-3 text-left text-g700">「21時以降は返信しない」など時刻を決め、友だちにも伝える</td>
                  <td className="p-3 text-left text-g700">家庭の決まりを理由にすると、子どもが断りやすくなります</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">文字だけで誤解が起きる</td>
                  <td className="p-3 text-left text-g700">送る前に見直す。伝えにくい内容は電話で話す</td>
                  <td className="p-3 text-left text-g700">総務省の事例集も、流れの速いグループトークでの見直しと電話の利用を勧めています</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">つい長時間見てしまう</td>
                  <td className="p-3 text-left text-g700">アプリごとの時間の上限を設定する</td>
                  <td className="p-3 text-left text-g700"><Link href="/knowledge/short-douga-izon/" className="text-blue underline">ショート動画の制限</Link>・<Link href="/knowledge/smartphone-izon-app/" className="text-blue underline">スマホの使いすぎ対策</Link>をご覧ください</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://help.instagram.com/469042960409432", "Instagramヘルプセンター ミュート")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case01.html", "総務省 インターネットトラブル事例集（2026年版）事例1")}。時刻の決め方と断り方の例は当サイトの提案です（{CHECKED}）</p>
          <h2 className="section-title">保護者が気をつけたいこと</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>すぐに取り上げない</strong>：友だちとの連絡手段でもあるため、まず何が負担なのかを聞き、通知やミュートなど小さな変更から試します。</li>
            <li>・<strong>いじめの可能性を確かめる</strong>：総務省の事例集は、グループトークでの無視やグループから外す行為、名前を書かない悪口は人目につきにくく、発見が遅れがちだと説明しています。気になる画面はスクリーンショットで残します。</li>
            <li>・<strong>睡眠への影響を見る</strong>：夜のやり取りが続いている場合は、<Link href="/knowledge/smartphone-neru-mae/" className="text-blue underline">寝る前のスマホの止め方</Link>もあわせてご確認ください。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">悪口や仲間外れがある場合は、「<Link href="/knowledge/net-ijime/" className="text-blue underline">ネットいじめの現状と相談先</Link>」「<Link href="/knowledge/sns-hibou-chushou/" className="text-blue underline">SNSの誹謗中傷への対応</Link>」をご覧ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case01.html", "総務省 インターネットトラブル事例集 事例1")}。1つ目と3つ目は当サイトの見解です（{CHECKED}）</p>
          <h2 className="section-title">つらい気持ちが続くときの相談先</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">窓口</th>
                  <th className="p-3 text-left border-b-2 border-blue">電話番号</th>
                  <th className="p-3 text-left border-b-2 border-blue">受付</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">24時間子供SOSダイヤル（文部科学省）</td>
                  <td className="p-3 text-left text-g700">0120-0-78310</td>
                  <td className="p-3 text-left text-g700">夜間・休日を含め24時間</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">チャイルドライン（18歳まで）</td>
                  <td className="p-3 text-left text-g700">0120-99-7777</td>
                  <td className="p-3 text-left text-g700">毎日16時〜21時（12月29日〜1月3日は休止）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">眠れない、食欲がない、学校に行けないといった状態が続くときは、SNSの使い方の問題だけと考えず、学校のスクールカウンセラーやかかりつけの医療機関にもご相談ください。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.mext.go.jp/a_menu/shotou/seitoshidou/06112216.html", "文部科学省 子供のSOSの相談窓口")}、{a("https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/", "厚生労働省 電話相談窓口")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.soumu.go.jp/iicp/chousakenkyu/data/research/survey/telecom/2016/20160630_02.pdf", "総務省情報通信政策研究所「中学生のインターネットの利用状況と依存傾向に関する調査」（平成28年6月）")}、{a("https://help.instagram.com/469042960409432", "Instagramヘルプセンター ミュート")}、{a("https://www.moba-ken.jp/project/service/20260219.html", "NTTドコモ モバイル社会研究所（2026年2月19日）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/instagram-jikan-seigen/" className="btn-primary">インスタの時間制限</Link>
              <Link href="/knowledge/sns-hibou-chushou/" className="btn-accent">SNSの誹謗中傷</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
