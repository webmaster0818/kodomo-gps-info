import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "ゲーム配信と著作権｜7社の配信ガイドラインを比較（収益化・BGM・ネタバレ）・YouTubeの警告3回でチャンネル停止【2026年12月】",
  description:
    "ゲーム実況・配信と著作権の関係を、著作権法の条文と7社の公式配信ガイドラインの比較で整理しました。収益化の可否、BGMやムービーの扱い、YouTubeの警告ルール、子どもが始める前の確認点を掲載しています。",
  keywords: "ゲーム 配信 著作権,ゲーム実況 著作権,ゲーム実況 ガイドライン,ゲーム実況 収益化,子供 ゲーム実況",
};

const CHECKED = '2026年12月21日確認';

const faqData = [
  {
    q: "ゲーム実況は著作権違反になりますか？",
    a: "ゲームの映像には著作権がありますが、多くのゲーム会社は個人による配信を動画・配信ガイドラインで許可しています。ガイドラインの範囲内であれば配信できますが、ガイドラインが無い作品や禁止事項に当たる配信は著作権侵害になるおそれがあります。",
  },
  {
    q: "ゲーム実況で収益化（広告・スーパーチャット）はできますか？",
    a: "カプコン・ドラゴンクエストシリーズ・セガ・バンダイナムコ・eFootball™・Minecraftなどは、配信サイトの収益化機能による収益を認めています。ただし条件は会社ごとに異なるため、各社のガイドラインを確認してください。",
  },
  {
    q: "ゲームのBGMだけを投稿してもよいですか？",
    a: "カプコンやドラゴンクエストシリーズなど多くのガイドラインで、BGMや音楽だけを聴かせる動画は禁止されています。",
  },
  {
    q: "著作権侵害の罰則はどのくらいですか？",
    a: "著作権法第119条第1項で、10年以下の拘禁刑もしくは1,000万円以下の罰金、または両方と定められています。YouTubeでは90日以内に警告を3回受けるとチャンネルが停止されます。",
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

export default function GameHaishinChosakukenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "ゲーム配信と著作権", datePublished: '2026-12-21', dateModified: '2026-12-21', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "ゲーム配信と著作権" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">お役立ち</span>
            <span className="tag-pill bg-orange text-white">ゲーム</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">ゲーム配信と著作権｜各社のガイドラインと注意点</h1>
          <p className="text-g600 text-lg">ゲームの映像には著作権があり、配信できるのはゲーム会社のガイドラインで許可された範囲です。主要7社のガイドラインを比較し、子どもがゲーム実況を始める前に確認したい点を整理しました（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：個人のゲーム実況は多くの会社が許可していますが、BGMだけ・ムービーだけの動画は禁止が多く、条件は作品ごとに異なります</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・ゲームの映像を配信できるのは、各社の動画・配信ガイドラインで許可された範囲に限られます</li>
              <li>・比較した7社すべてが個人の配信を認め、広告などによる収益化も条件付きで認めています</li>
              <li>・BGMの抜き出し・ムービーのみの投稿は多くの会社で禁止。ドラクエはガイドライン公開作品のみ配信可能です</li>
              <li>・YouTubeでは90日以内に著作権侵害の警告を3回受けるとチャンネルが停止されます</li>
            </ul>
          </div>

          <h2 className="section-title">ゲーム実況・配信が許されている理由</h2>
          <p className="text-sm text-g700 mb-3">ゲームの映像・音楽・キャラクターには著作権があり、著作権法第23条では、著作物を公衆送信（インターネットでの配信を含みます）する権利は著作者が専有すると定めています。そのため、ゲームの映像を配信できるのは、ゲーム会社が公開している「動画・配信ガイドライン」で許可されている範囲に限られます。ガイドラインが無い作品や、ガイドラインで禁止されている内容を配信すると、著作権侵害になるおそれがあります。</p>
          <p className="text-sm text-g700 mb-3">著作権法第119条第1項では、著作権を侵害した者は10年以下の拘禁刑もしくは1,000万円以下の罰金（または両方）と定められています。なお、この罪は原則として告訴がなければ起訴されない親告罪です（第123条）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://laws.e-gov.go.jp/law/345AC0000000048", "著作権法（e-Gov法令検索）")}第23条・第32条・第119条・第123条、{a("https://www.bunka.go.jp/seisaku/chosakuken/seidokaisetsu/seminar/2024/pdf/94088901_01.pdf", "文化庁「著作権制度の概要について」（令和6年度講習会資料）")}（{CHECKED}）</p>
          <h2 className="section-title">主なゲーム会社の配信ガイドラインの比較</h2>
          <p className="text-sm text-g700 mb-3">当サイトでは、7社（シリーズ）の公式ガイドラインを読み比べ、子どもがゲーム実況を始める前に確認したい点を表にまとめました（2026年12月21日確認）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社・作品</th>
                  <th className="p-3 text-left border-b-2 border-blue">個人の配信</th>
                  <th className="p-3 text-left border-b-2 border-blue">収益化（広告・投げ銭）</th>
                  <th className="p-3 text-left border-b-2 border-blue">主な禁止事項</th>
                  <th className="p-3 text-left border-b-2 border-blue">更新日</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">カプコン</td>
                  <td className="p-3 text-left text-g700">許可（個別の許諾は不要）</td>
                  <td className="p-3 text-left text-g700">可（YouTube・Twitchのパートナープログラム、自発的な寄付・投げ銭）</td>
                  <td className="p-3 text-left text-g700">BGMだけを抜き出す投稿、ムービーのみの投稿、発売日前の投稿、感想を付けないスクリーンショットのみの掲載</td>
                  <td className="p-3 text-left text-g700">2025年12月1日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">スクウェア・エニックス「ドラゴンクエスト」シリーズ</td>
                  <td className="p-3 text-left text-g700">日本国内の個人のみ・ガイドライン公開作品のみ</td>
                  <td className="p-3 text-left text-g700">可（広告収益・Super Chat）</td>
                  <td className="p-3 text-left text-g700">ムービーシーンや音楽だけを見せる動画。JASRACと契約済みのサイトに限る。作品ごとに権利表記あり</td>
                  <td className="p-3 text-left text-g700">2021年1月14日改定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">セガ</td>
                  <td className="p-3 text-left text-g700">許可（正規に利用している個人）</td>
                  <td className="p-3 text-left text-g700">可（パートナー機能等に限る）</td>
                  <td className="p-3 text-left text-g700">実況・コメントなどを付けない投稿、映像・音楽の分割投稿、チート解説。ストーリーの核心は「ネタバレあり」の表記</td>
                  <td className="p-3 text-left text-g700">2026年10月19日</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">バンダイナムコエンターテインメント</td>
                  <td className="p-3 text-left text-g700">許可（個人・個人事業主）</td>
                  <td className="p-3 text-left text-g700">可（パートナープログラム・Super Chat等は営利目的とみなさない）</td>
                  <td className="p-3 text-left text-g700">協賛・提携を装うこと。ネタバレの表示</td>
                  <td className="p-3 text-left text-g700">2022年1月26日制定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">コナミ『eFootball™』</td>
                  <td className="p-3 text-left text-g700">許可（個人）</td>
                  <td className="p-3 text-left text-g700">可（配信サイトの収益化機能）</td>
                  <td className="p-3 text-left text-g700">ゲーム内の楽曲の使用（BGMの音量を0に）、選手画像などの抜き出し、生成AIへの入力</td>
                  <td className="p-3 text-left text-g700">2026年12月2日制定</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Minecraft（Mojang）</td>
                  <td className="p-3 text-left text-g700">許可</td>
                  <td className="p-3 text-left text-g700">可（広告収益。無料で視聴でき、独自のコメント等を十分に付けた場合）</td>
                  <td className="p-3 text-left text-g700">動画やストリームのコピーの販売</td>
                  <td className="p-3 text-left text-g700">ページに記載なし</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800">Supercell（ブロスタ・クラロワなど）</td>
                  <td className="p-3 text-left text-g700">許可（ファンコンテンツ）</td>
                  <td className="p-3 text-left text-g700">広告・寄付・コーチングのみ可</td>
                  <td className="p-3 text-left text-g700">「非公式であり、Supercellによる承認を受けていません」という告知の掲載が必要。違反に警告はしないと明記</td>
                  <td className="p-3 text-left text-g700">2023年9月27日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">どの会社も「個人であれば配信できる」点は共通していますが、音楽の扱い、ムービーシーンの扱い、必要な表記は会社ごとに異なります。また、カプコン・セガ・バンダイナムコは、作品ごとの個別ガイドラインがある場合はそちらが優先されるとしています。配信する前に、遊ぶ作品の公式サイトで個別の規定を確認してください。任天堂の作品については、任天堂の公式サイトに掲載されているガイドラインをご確認ください（本ページでは取り上げていません）。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.capcom-games.com/ja-jp/video-policy/", "カプコン動画ガイドライン（個人向け）")}、{a("https://www.dragonquest.jp/guideline/", "「ドラゴンクエスト」シリーズ ガイドライン")}、{a("https://www.dragonquest.jp/guideline/dq3/hd2d/", "HD-2D版 ドラゴンクエストIII ガイドライン")}、{a("https://www.sega.co.jp/streaming_guideline/", "セガ ゲームプレイ映像利用に関するガイドライン")}、{a("https://www.bandainamcoent.co.jp/info/videopolicy/", "バンダイナムコエンターテインメント ゲーム実況ポリシー")}、{a("https://www.konami.com/efootball/ja/page/video-guidelines", "『eFootball™』動画投稿ガイドライン")}、{a("https://www.minecraft.net/ja-jp/usage-guidelines", "Minecraft 利用ガイドライン")}、{a("https://supercell.com/en/fan-content-policy/jp/", "Supercell ファンコンテンツポリシー")}（{CHECKED}）</p>
          <h2 className="section-title">YouTubeで著作権侵害の警告を受けるとどうなるか</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>著作権侵害の警告</strong>：YouTubeでは、90日以内に著作権侵害の警告を3回受けると、チャンネルが停止されます。停止されると、関連付けられているチャンネルがすべて停止され、新しいチャンネルも作成できなくなります。</li>
            <li>・<strong>Content ID</strong>：権利者が登録した映像・音楽と一致すると、権利者の設定に応じて、動画のブロック、広告による収益化（収益は権利者へ）、統計情報の追跡のいずれかが行われます。</li>
            <li>・<strong>年齢の条件</strong>：YouTubeの利用規約では、利用は13歳以上が条件です。13歳未満は、保護者が有効にした場合に限り利用できます。</li>
            <li>・<strong>ライブ配信</strong>：16歳未満のユーザーが大人と一緒にライブ配信をする場合などには、大人が配信に映っている必要があるなどの条件があります。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/youtube/answer/2814000?hl=ja", "YouTube ヘルプ「著作権侵害の警告について」")}、{a("https://support.google.com/youtube/answer/2797370?hl=ja", "YouTube ヘルプ「Content ID の仕組み」")}、{a("https://www.youtube.com/t/terms?hl=ja&gl=JP", "YouTube 利用規約")}、{a("https://support.google.com/youtube/answer/2853834?hl=ja", "YouTube ヘルプ「YouTube ライブ配信への制限を受けないために」")}（{CHECKED}）</p>
          <h2 className="section-title">子どもが配信を始める前に家族で確認したいこと</h2>
          <ol className="space-y-1.5 text-sm text-g700 mb-3">
            <li>1. <strong>遊ぶ作品にガイドラインがあるか</strong>：ドラゴンクエストシリーズのように、ガイドラインを公開している作品だけが配信できる場合があります。</li>
            <li>2. <strong>音楽・ムービーの扱い</strong>：BGMだけ、ムービーシーンだけの動画は多くの会社で禁止されています。eFootball™のようにBGMの音量を0にするよう求める作品もあります。</li>
            <li>3. <strong>ほかの人の作品を使わない</strong>：市販の音楽、他人のイラストや動画を背景やサムネイルに使う場合は、それぞれの権利者の許可が必要です。引用として使えるのは、著作権法第32条の条件（公正な慣行に合致し、目的上正当な範囲内）を満たす場合に限られます。</li>
            <li>4. <strong>収益化の条件</strong>：収益化できるのは、各社が認める配信サイトの機能に限られます。動画の販売や有料会員限定の公開を認めていない会社もあります。</li>
            <li>5. <strong>年齢と保護者の管理</strong>：YouTubeは13歳以上が条件です。投げ銭・個人情報の注意点は関連ページもご覧ください。</li>
          </ol>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.dragonquest.jp/guideline/", "「ドラゴンクエスト」シリーズ ガイドライン")}、{a("https://www.konami.com/efootball/ja/page/video-guidelines", "『eFootball™』動画投稿ガイドライン")}、{a("https://laws.e-gov.go.jp/law/345AC0000000048", "著作権法 第32条")}、{a("https://www.capcom-games.com/ja-jp/video-policy/", "カプコン動画ガイドライン")}（{CHECKED}）</p>
          <p className="text-sm text-g700 mb-3">本ページは各社の公開ガイドラインと法令の条文をもとにした一般的な情報です。個別の判断が必要な場合は、各ゲーム会社の窓口や専門家にご相談ください。</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://laws.e-gov.go.jp/law/345AC0000000048", "著作権法")}、{a("https://www.capcom-games.com/ja-jp/video-policy/", "カプコン")}、{a("https://www.dragonquest.jp/guideline/", "ドラゴンクエスト")}、{a("https://support.google.com/youtube/answer/2814000?hl=ja", "YouTube ヘルプ")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/seisei-ai-chosakuken/" className="btn-primary">生成AIと著作権</Link>
              <Link href="/knowledge/shozoken-sns/" className="btn-accent">SNSの肖像権</Link>
              <Link href="/knowledge/online-game-kiken/" className="btn-primary">オンラインゲームの危険性</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
