import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: "スクリーンタイムの抜け道を防ぐ保護者の設定｜パスコード・休止時間中にブロック・変更を許可（iOS 26/27）とファミリーリンクの対策【2026年12月】",
  description:
    "スクリーンタイムの制限が効かない主な原因と、保護者が塞げる設定を整理しました。パスコードの管理、休止時間中にブロック、変更を許可、常に許可（iOS 26・27）と、ファミリーリンクの管理停止・時計・別ユーザーの対策をAppleとGoogleの公式ヘルプで確認しています。",
  keywords: ["スクリーンタイム 抜け道", "スクリーンタイム 解除 対策", "スクリーンタイム 無視", "ファミリーリンク 抜け道"],
};

const CHECKED = '2026年12月26日確認';

const faqData = [
  {
    q: "スクリーンタイムを設定したのに使い続けられるのはなぜですか？",
    a: "iOS 26のユーザガイドでは、スクリーンタイムの制限は初期設定では制限に達したときに無視できるとしています。「休止時間中にブロック」をオンにすると、休止時間中は開けなくなります。",
  },
  {
    q: "子どもにパスコードを知られたらどうすればいいですか？",
    a: "パスコードを変更してください。iOS 26では、変更後にその日の残り時間について「休止時間」をオンにできます。iOS 27では、パスコードが最後に使われた日時を確認できます。",
  },
  {
    q: "ファミリーリンクは13歳になると子どもが外せますか？",
    a: "2026年12月26日時点の公式ヘルプでは、子どもが管理機能を停止するには18歳になるまで保護者の承認が必要で、停止されると保護者と子どもの両方に通知が届くとしています。",
  },
  {
    q: "子どもが時計を変えて制限をすり抜けられますか？",
    a: "ファミリーリンクのヘルプでは、子どもの端末の時計を変更するには利用時間の上限を無効にする必要があるとしています。",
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

export default function ScreenTimeNukemichiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: "スクリーンタイムの抜け道を防ぐ設定", datePublished: '2026-12-26', dateModified: '2026-12-26', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: "スクリーンタイムの抜け道を防ぐ設定" }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag-pill bg-blue text-white">iPhone</span>
            <span className="tag-pill bg-orange text-white">設定</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">スクリーンタイムの抜け道を防ぐ保護者の設定</h1>
          <p className="text-g600 text-lg">制限が効かなくなる主な原因と、保護者が塞げる設定を、AppleとGoogleの公式ヘルプとこども家庭庁の調査で整理しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">抜け道の多くは設定の抜けです。パスコードと「ブロック」の設定を先に確認します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・iOS 26は、スクリーンタイムの制限が初期設定では「無視」できます。「休止時間中にブロック」をオンにしてください。</li>
              <li>・スクリーンタイム・パスコードは保護者の端末で設定し、知られたらすぐ変更します。</li>
              <li>・ファミリーリンクは、18歳になるまで子どもだけでは管理を停止できません。</li>
            </ul>
          </div>

          <h2 className="section-title">制限が効かなくなる主な原因</h2>
          <p className="text-sm text-g700 mb-3">スクリーンタイムやファミリーリンクの制限が「効かない」とき、多くは設定の抜けが原因です。本ページでは、外し方の手順ではなく、各社の公式ヘルプにある「保護者が塞げる設定」をまとめます。iPhoneの説明は、iOS 26とiOS 27で設定の名前が異なります。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">よくある原因</th>
                  <th className="p-3 text-left border-b-2 border-blue">保護者が確認する設定</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">スクリーンタイム・パスコードを子どもが知っている</td>
                  <td className="p-3 text-left text-g700">保護者の端末から設定し、知られたら変更する</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">制限に達しても「無視」できる</td>
                  <td className="p-3 text-left text-g700">iOS 26 は「休止時間中にブロック」をオン</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">「常に許可」のアプリが多い</td>
                  <td className="p-3 text-left text-g700">常に許可するアプリを必要なものだけにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">アカウントや年齢の設定を変えられる</td>
                  <td className="p-3 text-left text-g700">「変更を許可」（iOS 27 は「設定の変更を許可」）で変更させない</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Androidで別のユーザーに切り替える</td>
                  <td className="p-3 text-left text-g700">他のプロファイルをパスワードやPINでロックする</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">こども家庭庁の令和7年度調査では、子どものスマートフォンのフィルタリングに「加入したが、解除した」と答えた保護者が10.3％（小学生の保護者4.4％・中学生8.3％・高校生15.1％）でした。誰が解除したかは調査では分かりません。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」概要（概要15・17・PDF）")}。フィルタリングの値は概要17のグラフ（画像）を当サイトで読み取ったものです（{CHECKED}）</p>
          <h2 className="section-title">iPhone：スクリーンタイム・パスコード</h2>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・<strong>保護者の端末で設定する</strong>：Appleは、ファミリー共有で子どものアカウントを管理している場合、子どもの端末ではなく保護者の端末でパスコードを設定する必要があるとしています。</li>
            <li>・<strong>通知と最後に使われた日時を見る</strong>：子どもの端末でパスコードが使われると、保護者に通知が届きます（iOS 26 では iOS 18.5 以降）。iOS 27 は「パスコードと管理」の「最後に使用」で、パスコードが最後に使われた日時を確認できます。</li>
            <li>・<strong>推測されにくい番号にする</strong>：Appleは、生年月日・電話番号・「1234」のようなよくあるパターンを避けるよう勧めています。</li>
            <li>・<strong>知られたらすぐ変える</strong>：iOS 26 のユーザガイドは、パスコードを変更したうえで、その日の残り時間について「休止時間」をオンにできると説明しています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">パスコードを忘れた場合に備えて、設定時に「スクリーンタイムパスコードの復旧」を省略しないことが勧められています。子どもの分は、保護者が自分の端末で変更します。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/126533", "Apple「スクリーンタイムパスコードを作成する方法」（iOS 27）")}、{a("https://support.apple.com/ja-jp/guide/child-safety/ty3v2rlzjie5/web", "Apple「子供と家族向けのAppleデバイス」パスコード（iOS 27）")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph272b4c4bd/26/ios/26", "iPhoneユーザガイド（iOS 26）スクリーンタイムパスコード")}、{a("https://support.apple.com/ja-jp/102677", "Apple「スクリーンタイムパスコードを忘れた場合」")}（{CHECKED}）</p>
          <h2 className="section-title">iPhone：制限を「無視」させない設定</h2>
          <p className="text-sm text-g700 mb-3">iOS 26 のユーザガイドは、<strong>スクリーンタイムの制限は初期設定では、制限に達したときに無視できる</strong>としています。「休止時間」で「休止時間中にブロック」をオンにすると、制限されたアプリは休止時間中に開けなくなります（オフのままだと、リマインダーが出てもそのまま使い続けられます）。</p>
          <p className="text-sm text-g700 mb-3">iOS 27 では「休止時間」「App使用時間の制限」が「スクリーンタイムのスケジュール」「許容時間」に変わりました。時間の延長は、子どもからのリクエストを保護者が承認する方式で、「15分間許可」「1時間許可」「終日許可」から選びます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認する設定</th>
                  <th className="p-3 text-left border-b-2 border-blue">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">常に許可</td>
                  <td className="p-3 text-left text-g700">許容時間を使い切っても使えるアプリ。初期設定では FaceTime・マップ・電話・メッセージなどが常に使える（iOS 27）。必要なものだけにする</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">変更を許可（iOS 26）</td>
                  <td className="p-3 text-left text-g700">パスコードとFace ID、アカウント、モバイルデータ通信などの変更を「許可しない」にできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">設定の変更を許可（iOS 27）</td>
                  <td className="p-3 text-left text-g700">「Face IDとパスコード」「位置情報サービス」「自分の位置情報を共有」などを変えられないようにできる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">アプリの承認</td>
                  <td className="p-3 text-left text-g700">ブロックしたアプリは淡色表示になる。子どもからの例外のリクエストは24時間以内に承認しないと送り直しが必要（iOS 27）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">iOS 26 版の記事は、「コンテンツとプライバシーの制限」をオフにすると制限が一時停止するとしています。この切り替えもスクリーンタイム・パスコードで守られるため、パスコードの管理が最も重要です。アプリごとの時間制限の手順は「iPhoneのアプリ制限のかけ方」で紹介しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "iPhoneユーザガイド（iOS 26）休止時間")}、{a("https://support.apple.com/ja-jp/guide/child-safety/dq4vly6fq1je/web", "Apple「子供と家族向けのAppleデバイス」時間延長のリクエスト（iOS 27）")}、{a("https://support.apple.com/ja-jp/guide/child-safety/j103x81xtz4g/web", "Apple「子供と家族向けのAppleデバイス」常に許可（iOS 27）")}、{a("https://web.archive.org/web/20260917014149/https://support.apple.com/ja-jp/105121", "Apple 105121（iOS 26 版・Internet Archive の保存版）")}、{a("https://support.apple.com/ja-jp/guide/child-safety/nzglr8yl0hwv/web", "Apple「子供と家族向けのAppleデバイス」設定の変更を許可（iOS 27）")}、{a("https://support.apple.com/ja-jp/125399", "Apple「お子様のアプリを承認またはブロックする」（iOS 27）")}、{a("https://support.apple.com/ja-jp/108806", "Apple「お子様のスクリーンタイムを管理する」")}（{CHECKED}）</p>
          <h2 className="section-title">Android：ファミリーリンクで塞げること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">確認すること</th>
                  <th className="p-3 text-left border-b-2 border-blue">公式ヘルプの説明</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">管理機能の停止</td>
                  <td className="p-3 text-left text-g700">子どもが管理機能を停止するには、18歳になるまで保護者の承認が必要。停止されると保護者と子どもの両方に通知が届く</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">端末の時計</td>
                  <td className="p-3 text-left text-g700">子どもの端末の時計を変更するには、利用時間の上限を無効にする必要がある</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">別のユーザー</td>
                  <td className="p-3 text-left text-g700">子どものアカウントでログインしていないユーザープロファイルには設定が適用されない。他のプロファイルをパスワードやPINでロックすると、ユーザーの切り替えで設定をすり抜けることを防げる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">Chromeのシークレットモード</td>
                  <td className="p-3 text-left text-g700">ファミリーリンクで管理されているアカウントで Chrome にログインしている場合はオフになる</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-3 text-left font-bold text-g800 min-w-[5.5em]">アプリの制限</td>
                  <td className="p-3 text-left text-g700">システムアプリには制限を設定できない。時間無制限にしたアプリは1日の利用時間に数えられない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-g700 mb-3">以前のヘルプには「13歳以上の子どもは自分で管理を停止できる」「許可なく停止すると端末が一時的にロックされる」という説明がありましたが、2026年12月26日時点の現行ヘルプでは、上の表のとおり18歳まで保護者の承認が必要という説明に変わっています。管理を外す場合の注意は「ファミリーリンクの解除」で整理しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://support.google.com/families/answer/7106787?hl=ja", "ファミリーリンク ヘルプ（管理機能の停止）")}、{a("https://support.google.com/families/answer/7103340?hl=ja", "ファミリーリンク ヘルプ（利用時間の上限）")}、{a("https://support.google.com/families/answer/7158477?hl=ja", "ファミリーリンク ヘルプ（複数のユーザー）")}、{a("https://support.google.com/families/answer/7087030?hl=ja", "ファミリーリンク ヘルプ（Chrome の管理）")}、{a("https://support.google.com/families/answer/15957417?hl=ja", "ファミリーリンク ヘルプ（アプリの制限）")}（{CHECKED}）</p>
          <h2 className="section-title">設定だけで防ぎきれないこと</h2>
          <p className="text-sm text-g700 mb-3">どの設定にも例外があり、端末の更新で項目の名前や場所が変わります。こども家庭庁の調査で、保護者が「利用してよい時間や場所を決めている」と答えた割合は38.4％、機器の設定で時間を管理している割合は20.8％でした（スマートフォンを使う青少年の保護者）。</p>
          <ul className="space-y-1.5 text-sm text-g700 mb-3">
            <li>・制限を外されたときは、まず理由を聞く（足りない時間・使いたいアプリが分かると、設定を見直せる）。</li>
            <li>・時間の延長はリクエストで頼めることを子どもに伝え、承認のルールを決めておく。</li>
            <li>・家庭のルールを紙に書いて共有する（「子どものスマホのルール」に例があります）。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">この節の箇条書きは当サイトの整理です。</p>
          <p className="text-xs text-g400 mb-8">出典：{a("https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/9a55b57d-cd9d-4cf6-8ed4-3da8efa12d63/67f41585/20260327_policies_youth-kankyou_internet_research_results-etc_21.pdf", "こども家庭庁「令和7年度 青少年のインターネット利用環境実態調査」概要（概要15・17・PDF）")}（{CHECKED}）</p>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典：{a("https://support.apple.com/ja-jp/guide/iphone/iphb0c7313c9/26/ios/26", "iPhoneユーザガイド（iOS 26）休止時間")}、{a("https://support.apple.com/ja-jp/guide/iphone/iph272b4c4bd/26/ios/26", "iPhoneユーザガイド（iOS 26）スクリーンタイムパスコード")}、{a("https://support.google.com/families/answer/7106787?hl=ja", "ファミリーリンク ヘルプ（管理機能の停止）")}、{a("https://support.google.com/families/answer/7103340?hl=ja", "ファミリーリンク ヘルプ（利用時間の上限）")}（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/iphone-app-seigen/" className="btn-primary">iPhoneのアプリ制限のかけ方</Link>
              <Link href="/knowledge/family-link-kaijo/" className="btn-accent">ファミリーリンクの解除</Link>
              <Link href="/knowledge/kodomo-smartphone-rule/" className="btn-primary">子どものスマホのルール</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
