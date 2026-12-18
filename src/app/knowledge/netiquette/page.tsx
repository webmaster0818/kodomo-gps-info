import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ネチケットとは｜意味と警視庁の「インターネット利用 7か条」、子どもに起こりやすいトラブルとの対応、学年別の教え方を公的資料で確認【2026年12月】",
  description:
    "ネチケットの意味を警視庁・総務省の説明とRFC 1855で整理しました。警視庁の7か条と総務省の事例集の対応表、学年に合わせた教え方、家庭のルールの実態を確認できます。",
  keywords: "ネチケット,ネチケット とは,ネチケット 例,ネチケット 子供",
};

const CHECKED = '2026年12月19日確認';

const faqData = [
  {
    q: "ネチケットとは簡単に言うと何ですか？",
    a: "インターネットを使ううえでお互いに守るルールやマナーのことです。「ネットワーク」と「エチケット」を組み合わせた言葉です（警視庁・総務省）。",
  },
  {
    q: "ネチケットの具体例を教えてください。",
    a: "警視庁の「インターネット利用 7か条」には、実生活と同じルールとマナーを守る、他人のプライバシーを尊重する、個人情報の入力に注意する、面と向かって言えないことは書かない、などがあります。",
  },
  {
    q: "ネチケットと情報モラルはどう違いますか？",
    a: "情報モラルは「情報社会で適正な活動を行うための基になる考え方と態度」（学習指導要領解説）で、ネットのルールやマナーのほか、危険の回避や健康との関わりも含みます。ネチケットはそのうちのマナーの部分にあたります。",
  },
  {
    q: "ネチケットの語源は何ですか？",
    a: "英語の network と etiquette を組み合わせた netiquette です。1995年10月に公開された RFC 1855「Netiquette Guidelines」は、メールや掲示板などでのマナーをまとめた文書として知られています。",
  },
  {
    q: "子どもにネチケットを教えるときに使える教材はありますか？",
    a: "総務省の「インターネットトラブル事例集」（2026年版）は、事例ごとに学習のポイントが付いています。文部科学省も「情報化社会の新たな問題を考えるための教材」として、SNSの利用マナーなどの動画を公開しています。",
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

export default function NetiquettePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ネチケット", datePublished: '2026-12-19', dateModified: '2026-12-19', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ネチケット" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">ネットリテラシー</span>
            <span className="tag-pill bg-orange text-white">教え方</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ネチケットとは｜ネットで守るルールとマナー</h1>
          <p className="text-g600 text-lg">ネチケットは「ネットワーク」と「エチケット」を組み合わせた言葉で、インターネットでお互いに守るルールやマナーのことです。意味・具体例・子どもへの教え方を、警視庁・総務省・文部科学省の資料で確認しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：ネチケットは、ネットでお互いに守るルールとマナーです。警視庁は7か条にまとめています</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・警視庁と総務省は「ネットワーク」＋「エチケット」の造語と説明しています</li>
              <li>・1995年のRFC 1855が、ネットのマナーをまとめた代表的な文書です</li>
              <li>・学校では「情報モラル」の一部として学びます</li>
              <li>・家庭で「投稿する内容」のルールを決めているのは28.0％です（こども家庭庁 令和7年度）</li>
            </ul>
          </div>

          <h2 className="section-title">ネチケットの意味</h2>
          <p className="text-sm text-g700 mb-3">警視庁は、ネチケットを「ネットワークとエチケットという言葉を組み合わせてつくられた造語で、インターネットを利用する上でお互いに守るべきルールやマナーのこと」と説明しています。総務省の「情報通信白書 for Kids」でも、「ネットワーク」と「エチケット」の合成語で、ネットワークを利用するうえでユーザーに求められるマナーとしています。</p>
          <p className="text-sm text-g700 mb-3">もとになった文書の一つが、1995年10月に公開された「RFC 1855 Netiquette Guidelines」（著者 Sally Hambridge）です。インターネットの標準ではなく、組織が自由に取り入れて使える最低限のガイドラインとして作られました。「はがきに書けないことはメールに書かない」「大文字だけの文は叫んでいるように見える」「感情的な返信は一晩おいてから送る」「相手が人間であることを忘れない」「チェーンレターを送らない」といった項目があります。</p>
          <p className="text-sm text-g700 mb-3">学校では、ネチケットは「情報モラル」の一部として教えられています。小学校学習指導要領解説（総則編）は、情報モラルを「情報社会で適正な活動を行うための基になる考え方と態度」と定め、ネットワーク上のルールやマナーを守ることの意味を考えさせる学習活動を例に挙げています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/cyber/notes/nechiketto.html", "警視庁「インターネット上の犯罪・トラブル防止のためのエチケット（ネチケット）」")}、{a("https://www.soumu.go.jp/hakusho-kids/word/line_05_na.html", "総務省「情報通信白書 for Kids」用語集")}、{a("https://www.rfc-editor.org/rfc/rfc1855", "RFC 1855 Netiquette Guidelines")}、{a("https://www.mext.go.jp/content/20230308-mxt_kyoiku02-100002607_001.pdf", "文部科学省 小学校学習指導要領（平成29年告示）解説 総則編 86頁")}（{CHECKED}）</p>
          <h2 className="section-title">警視庁の「インターネット利用 7か条」と、子どもに起こりやすいトラブル</h2>
          <p className="text-sm text-g700 mb-3">警視庁が示す7か条を、総務省「インターネットトラブル事例集（2026年版）」の事例と対応させました。事例との対応づけは当サイトによる整理です。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">警視庁の7か条</th>
                  <th className="p-3 text-left border-b-2 border-blue">子どもに起こりやすいトラブル（総務省 事例集）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">インターネット社会でも、実生活と同じルールとマナーを守る</td>
                  <td className="p-3 text-left text-g700">悪ふざけなどの不適切な投稿（事例18）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">他人のプライバシーを尊重する</td>
                  <td className="p-3 text-left text-g700">友人の写真を許可なく載せる（事例7：肖像権などの侵害にあたる可能性）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">住所・氏名などの個人情報を入力する時は、十分注意する</td>
                  <td className="p-3 text-left text-g700">気をつけてアップしてたはずなのに（事例17：閲覧範囲を制限する機能を使う）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">ID・パスワードの管理を徹底する</td>
                  <td className="p-3 text-left text-g700">アカウントの乗っ取り（当サイトの「LINE乗っ取り」「パスワードの使い回し」を参照）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">他人のミスを大げさに指摘しない</td>
                  <td className="p-3 text-left text-g700">有名人の悪口を投稿する人はいるけれど（事例20：再投稿でも責任を問われる可能性）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">メールを送る前に、内容をよく確認する</td>
                  <td className="p-3 text-left text-g700">文字だけのコミュニケーションは意外と難しい！？（事例1：速さより誤解されない表現を）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">面と向かって言えないことは書かない</td>
                  <td className="p-3 text-left text-g700">脅迫めいた投稿は悪意がなくてもダメ！（事例6）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/cyber/notes/nechiketto.html", "警視庁 インターネット利用 7か条")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case01.html", "総務省 事例1")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case07.html", "事例7")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case17.html", "事例17")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case18.html", "事例18")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case20.html", "事例20")}、{a("https://www.soumu.go.jp/use_the_internet_wisely/trouble/case/case06.html", "事例6")}。対応づけは当サイトによる整理（{CHECKED}）</p>
          <h2 className="section-title">学年に合わせて教えるポイント</h2>
          <p className="text-sm text-g700 mb-3">国立教育政策研究所の「情報モラル教育実践ガイダンス」（2011年3月）は、情報モラルを「心を磨く領域」と「知恵を磨く領域」の2領域・5分野に分けています。ネチケットに当たる「法の理解と遵守」の分野では、小学生の段階で「情報をやりとりする際のルールやマナーを理解し，それらを守る態度を学ぶ」ことを目標にしています。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>小学校低学年</strong>：生活の中でのルールやマナーを知ること（ガイダンスの指導項目 c1-1）、知らない人に連絡先を教えないこと（e1-2）</li>
            <li>・<strong>小学校中学年</strong>：情報の発信ややり取りのルールやマナーを知り、守ること（c2-1）</li>
            <li>・<strong>中学生・高校生</strong>：肖像権などの個人の権利を尊重すること（b4-1）、書き込みや再投稿の法的な責任、拡散した情報が消せないこと。学習指導要領解説は、発信した情報は広く公開される可能性があり、記録が残って完全には消せないことを理解させるとしています</li>
          </ul>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、家庭のネット利用のルールの内容として「送信・投稿する内容」を決めている家庭は28.0％、「メールやメッセージを送る相手」は27.3％で、「利用する時間」（73.5％）に比べて少数でした。時間のルールに加えて、何を書くか・誰と話すかのルールも話し合っておくと、ネチケットを具体的に伝えやすくなります。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.nier.go.jp/kaihatsu/jouhoumoral/guidance.pdf", "国立教育政策研究所「情報モラル教育実践ガイダンス」1・3頁")}、{a("https://www.mext.go.jp/content/20230308-mxt_kyoiku02-100002607_001.pdf", "文部科学省 学習指導要領解説 総則編 86〜87頁")}、{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/07b451ac-8c17-4479-ace3-d4d551ee7420/9b1da7cd/20260402_policies_youth-kankyou_internet_research_results-etc_r07_12.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査 報告書」73頁")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://www.keishicho.metro.tokyo.lg.jp/kurashi/cyber/notes/nechiketto.html", "警視庁")}、{a("https://www.soumu.go.jp/hakusho-kids/word/line_05_na.html", "総務省 情報通信白書 for Kids")}、{a("https://www.mext.go.jp/content/20230308-mxt_kyoiku02-100002607_001.pdf", "文部科学省")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/smartphone-literacy/" className="btn-primary">スマホリテラシーとは</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-accent">子どものスマホのルール</Link>
              <Link href="/knowledge/shozoken-sns/" className="btn-primary">肖像権とSNS</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
