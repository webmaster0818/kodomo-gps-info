import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'あんしんフィルターとは｜ドコモ・au・UQ mobile・ソフトバンク・ワイモバイルの料金・年齢設定・解除方法を公式で比較【2026年11月】',
  description:
    '携帯各社の「あんしんフィルター」を各社公式ページで比較しています。月額無料・18歳未満は原則加入という共通点と、年齢4段階の設定、保護者ができること、解除の手続き、ドコモの設定変更障害（2026年10月7日から継続中）をまとめています。',
  keywords: ['あんしんフィルター', 'あんしんフィルター 解除', 'あんしんフィルター for docomo', 'あんしんフィルター for au', 'あんしんフィルター ソフトバンク'],
};

const CHECKED = '2026年11月29日確認';

type Row = { carrier: string; name: string; fee: string; apply: string; os: string; release: string };

const rows: Row[] = [
  { carrier: 'ドコモ', name: 'あんしんフィルター for docomo', fee: '無料', apply: '不要', os: 'iPhone・iPad は iOS／iPadOS 15.0以上（最新アプリ）、Android はドコモアプリ管理から入手', release: '加入しない場合は「フィルタリングサービス不要申出書」を提出' },
  { carrier: 'au・UQ mobile・povo', name: 'あんしんフィルター for au', fee: '無料', apply: '不要', os: 'Android 5.0以上、iOS 12.0以上（Google Pixel シリーズなど一部機種は対象外）', release: 'アプリの利用停止は管理者が子どもの端末で操作（管理者ページからの端末削除も可）' },
  { carrier: 'ソフトバンク', name: 'あんしんフィルター', fee: '無料', apply: '必要', os: 'iOS 13以降、Android 8.0以上（Google Pixel シリーズなどを除く）', release: 'サービス解除はソフトバンクショップのみ。18歳未満は保護者が来店し法定代理人同意書を提出' },
  { carrier: 'ワイモバイル', name: 'あんしんフィルター', fee: '無料', apply: '必要', os: 'iOS 11以降、Android 4.0以上（一部機種を除く）', release: '「フィルタリングサービスを利用しない旨の申出書」を提出' },
];

const faqData = [
  {
    q: 'あんしんフィルターは有料ですか？',
    a: 'ドコモ・au（UQ mobile・povo を含む）・ソフトバンク・ワイモバイルの各社公式ページで、月額利用料はいずれも無料と案内されています。申込みはドコモと au が「不要」、ソフトバンクとワイモバイルが「必要」です（2026年11月29日確認）。',
  },
  {
    q: '18歳未満は必ず加入しなければなりませんか？',
    a: '青少年インターネット環境整備法第15条により、携帯電話事業者は契約者または使用者が18歳未満の場合、フィルタリングサービスの利用を条件に役務を提供することとされています。ただし、保護者が利用しない旨を申し出た場合は除かれます。各社とも、加入しない場合は保護者による申出書の提出などの手続きを案内しています。',
  },
  {
    q: '年齢の設定は何段階ありますか？',
    a: 'ドコモ・au・ソフトバンクとも「小学生」「中学生」「高校生」「高校生プラス」の4段階です。ソフトバンクは「高校生プラス」を高校生レベルに加えて SNS を利用できる設定と説明しています。ソフトバンクでは68種類のカテゴリから個別に選ぶこともできます。',
  },
  {
    q: 'あんしんフィルターで子どもの居場所は確認できますか？',
    a: 'ソフトバンクは、あらかじめ設定した時間帯の居場所の履歴を確認できる機能を案内していますが、iPhone・iPad では利用できません。au の「エリア検索」は2026年3月17日に提供を終了しており、代わりにファミリー共有・ファミリーリンク、または安心ナビ（月額330円）が案内されています。ドコモの公式ページでは位置確認の機能は確認できませんでした。',
  },
  {
    q: 'ドコモのあんしんフィルターが設定変更できません。',
    a: 'ドコモの公式ページでは、委託先データセンターのシステム障害により、2026年10月7日午前3時40分から設定変更ができない状態が続いていると告知されています。既存の設定に基づく制限は通常どおり動作している一方、新規の申込みは利用できず、復旧までの間はファミリーリンクやスクリーンタイムなど OS 標準の機能を使うよう案内されています（2026年11月29日確認・復旧見込みは未定）。',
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

export default function AnshinFilterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: 'あんしんフィルターとは｜携帯各社の料金・年齢設定・解除方法', datePublished: '2026-11-29', dateModified: '2026-11-29', author: { '@type': 'Organization', name: '子供見守りGPS最新情報 編集部', url: 'https://gps-kodomo.com/' }, publisher: { '@type': 'Organization', name: '子供見守りGPS最新情報' } }) }} />
      <Breadcrumb items={[{ name: 'お役立ち情報', href: '/knowledge/' }, { name: 'あんしんフィルターとは' }]} />

      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-blue text-white">子どものスマホ</span>
            <span className="tag-pill bg-orange text-white">フィルタリング</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">あんしんフィルターとは｜携帯各社の料金・年齢設定・解除方法</h1>
          <p className="text-g600 text-lg">ドコモ・au（UQ mobile・povo）・ソフトバンク・ワイモバイルが提供する「あんしんフィルター」を、各社の公式ページと法令の条文で比較しています（{CHECKED}）。</p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card-hover p-6 mb-8">
            <h2 className="font-extrabold text-g800 mb-2">結論：各社とも月額無料で、18歳未満は原則として加入します</h2>
            <ul className="space-y-1.5 text-sm text-g700">
              <li>・<strong>料金</strong>：4社とも月額無料です。申込みはドコモ・au が不要、ソフトバンク・ワイモバイルが必要です。</li>
              <li>・<strong>年齢設定</strong>：ドコモ・au・ソフトバンクは「小学生／中学生／高校生／高校生プラス」の4段階から選べます。</li>
              <li>・<strong>解除</strong>：18歳未満の場合は保護者の申出書や同意書が必要です。ソフトバンクの解除はショップでのみ受け付けています。</li>
              <li>・<strong>注意</strong>：ドコモは2026年10月7日から設定変更ができない障害が続いており、新規の申込みも利用できません（復旧見込みは未定）。</li>
            </ul>
          </div>

          <h2 className="section-title">各社のあんしんフィルターの比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">会社</th>
                  <th className="p-3 text-left border-b-2 border-blue">サービス名</th>
                  <th className="p-3 text-left border-b-2 border-blue">月額</th>
                  <th className="p-3 text-left border-b-2 border-blue">申込み</th>
                  <th className="p-3 text-left border-b-2 border-blue">対応OS</th>
                  <th className="p-3 text-left border-b-2 border-blue">加入しない・解除する場合</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.carrier} className="border-b border-gray-100 align-top">
                    <td className="p-3 font-bold text-g800 whitespace-nowrap">{r.carrier}</td>
                    <td className="p-3 text-g700">{r.name}</td>
                    <td className="p-3 text-g700">{r.fee}</td>
                    <td className="p-3 text-g700">{r.apply}</td>
                    <td className="p-3 text-g700">{r.os}</td>
                    <td className="p-3 text-g700">{r.release}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">
            出典：ドコモ {a('https://www.docomo.ne.jp/service/anshin_filter/', 'あんしんフィルター for docomo')}・{a('https://www.docomo.ne.jp/service/filtering/', 'フィルタリングサービス')}、au {a('https://www.au.com/mobile/service/anshin-filter/', 'あんしんフィルター for au')}、UQ mobile {a('https://www.uqwimax.jp/mobile/plan/option/', 'オプション一覧')}、ソフトバンク {a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/', 'あんしんフィルター')}、ワイモバイル {a('https://www.ymobile.jp/service/filtering/', 'フィルタリングサービス')}（{CHECKED}）。UQ mobile は「あんしんフィルター for au」として au と同じサービスが案内されています。ワイモバイルの対応OSはワイモバイルのページの記載で、ソフトバンクのページの記載とは一致しません。
          </p>

          <h2 className="section-title">法律で決まっていること</h2>
          <p className="text-sm text-g700 mb-2">青少年インターネット環境整備法（平成20年法律第79号）では、18歳未満（第2条）の利用について、携帯電話事業者などに次の義務を定めています。</p>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>第13条（青少年確認）</strong>：契約の前に、契約者や端末を使う人が18歳未満かどうかを確認します。子どもに使わせる目的で契約する人は、その旨を申し出ることとされています。</li>
            <li>・<strong>第14条（説明）</strong>：有害な情報を閲覧する可能性があることと、フィルタリングの必要性・内容を説明します。</li>
            <li>・<strong>第15条（フィルタリングの提供）</strong>：契約者または使用者が18歳未満の場合、フィルタリングサービスの利用を条件に提供します。保護者が利用しない旨を申し出た場合は除かれます。</li>
            <li>・<strong>第16条（有効化措置）</strong>：端末の販売時に、フィルタリングを有効にする措置を講じます。保護者が希望しない旨を申し出た場合は除かれます。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://laws.e-gov.go.jp/law/420AC1000000079', 'e-Gov 法令検索「青少年が安全に安心してインターネットを利用できる環境の整備等に関する法律」')}（{CHECKED}）。こども家庭庁の令和7年度調査では、青少年の保護者の54.3％がフィルタリングに「契約時または契約変更時に加入した」と回答しています（{a('https://www.cfa.go.jp/policies/youth-kankyou/internet_research/results-etc/', 'こども家庭庁 青少年のインターネット利用環境実態調査')}）。</p>

          <h2 className="section-title">年齢設定の4段階</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>小学生</strong>：ドコモは、はじめて使う子どもや操作に少し慣れた子ども向けと説明しています。</li>
            <li>・<strong>中学生</strong>：操作におおむね慣れた子ども向け（ドコモ）。</li>
            <li>・<strong>高校生</strong>：利用のルール・マナー・危険性を理解した子ども向け（ドコモ）。</li>
            <li>・<strong>高校生プラス</strong>：高校生レベルに加えて SNS を利用できる設定です（ソフトバンク）。ドコモは SNS 利用のルール・マナー・危険性を理解した子ども向けと説明しています。</li>
          </ul>
          <p className="text-sm text-g700 mb-3">iPhone では、アプリの制限が App Store の年齢区分で一律にかかる点に注意が必要です。au は「16+」以上のアプリが学齢設定に関係なく制限され個別の許可はできないと、ソフトバンクはアプリのフィルタリングに「13+」が自動で設定されると案内しています。</p>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.docomo.ne.jp/service/anshin_filter/about/', 'ドコモ あんしんフィルターでできること')}・{a('https://www.docomo.ne.jp/service/anshin_filter/usage/', '使い方')}、{a('https://www.au.com/mobile/service/anshin-filter/service/', 'au サービス内容')}、{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/access_control/', 'ソフトバンク アクセス制限')}（{CHECKED}）</p>

          <h2 className="section-title">保護者ができること</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-blue-light">
                  <th className="p-3 text-left border-b-2 border-blue">機能</th>
                  <th className="p-3 text-left border-b-2 border-blue">ドコモ</th>
                  <th className="p-3 text-left border-b-2 border-blue">au・UQ mobile</th>
                  <th className="p-3 text-left border-b-2 border-blue">ソフトバンク</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">アプリの個別許可</td><td className="p-3 text-g700">保護者ページで許可・制限を切り替え、子どもからの利用申請も受付</td><td className="p-3 text-g700">Android のみ</td><td className="p-3 text-g700">管理サイトで承認（アプリの許可は iPhone・iPad 不可）</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">利用時間の制限</td><td className="p-3 text-g700">曜日ごとに30分単位</td><td className="p-3 text-g700">曜日ごとの利用時間帯</td><td className="p-3 text-g700">利用時間の管理</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">利用状況の確認</td><td className="p-3 text-g700">公式ページでは確認できず</td><td className="p-3 text-g700">7日前までの利用状況</td><td className="p-3 text-g700">閲覧履歴</td></tr>
                <tr className="border-b border-gray-100 align-top"><td className="p-3 font-bold text-g800">居場所の確認</td><td className="p-3 text-g700">公式ページでは確認できず</td><td className="p-3 text-g700">エリア検索は2026年3月17日に終了</td><td className="p-3 text-g700">設定した時間帯の居場所の履歴（iPhone・iPad 不可）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.docomo.ne.jp/service/anshin_filter/about/', 'ドコモ')}、{a('https://www.au.com/mobile/service/anshin-filter/usage/', 'au 使い方')}・{a('https://www.au.com/mobile/service/anshin-filter/service/', 'サービス内容')}、{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/', 'ソフトバンク')}・{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/access_release/', '解除申請')}（{CHECKED}）。ソフトバンクは「発着信履歴」機能を2026年12月1日に終了すると告知しています。</p>

          <h2 className="section-title">解除・アンインストールの手順</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>ドコモ</strong>：子どもの端末で歯車アイコンから「あんしんフィルターの初期化」を選びパスワードを入力し、初期化してからアプリを削除します。初期化せずに削除すると保護者に確認のメールが届きます。iPhone で初期化せずに削除した場合は、プロファイルを個別に削除する必要があります。</li>
            <li>・<strong>au・UQ mobile</strong>：管理者が子どもの端末でアプリを起動し、設定の「サービス利用停止」から管理者IDとパスワードを入力して停止します。端末が手元にない場合は管理者ページから端末を削除できます。</li>
            <li>・<strong>ソフトバンク</strong>：サービスの解除はソフトバンクショップでのみ受け付けています。18歳未満の場合は保護者が来店し、法定代理人同意書を提出します。</li>
            <li>・<strong>ワイモバイル</strong>：「フィルタリングサービスを利用しない旨の申出書」を提出します。解除に関する条例がある自治体では、条例に定める正当な理由を記した書面が必要です。</li>
          </ul>
          <p className="text-xs text-g400 mb-8">出典：{a('https://www.docomo.ne.jp/service/anshin_filter/usage/', 'ドコモ 使い方')}・{a('https://www.docomo.ne.jp/service/anshin_filter/notice/', 'ご利用上の注意')}、{a('https://www.au.com/mobile/service/anshin-filter/usage/', 'au 使い方')}、{a('https://www.softbank.jp/mobile/service/filtering/anshin-filter/', 'ソフトバンク')}、{a('https://www.ymobile.jp/service/filtering/', 'ワイモバイル')}（{CHECKED}）</p>

          <div className="card-hover p-5 mb-8 bg-orange-light/40">
            <p className="text-sm text-g700">
              あんしんフィルターはスマートフォン向けのサービスです。通話と位置確認だけでよい年齢であれば、ネットに接続できないキッズケータイや子ども用GPS端末も選択肢になります。「<Link href="/knowledge/smartphone-vs-gps/" className="text-blue underline">子供にスマホとGPS、どっちがいい？</Link>」「<Link href="/compare/carrier/" className="text-blue underline">キャリア別比較</Link>」もご覧ください。
            </p>
          </div>

          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}
          <p className="text-xs text-g400 mt-3">出典は上記の各社公式ページ・法令（{CHECKED}）</p>

          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">関連情報</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/family-link-settei/" className="btn-primary">ファミリーリンクの設定</Link>
              <Link href="/knowledge/smartphone-izon-app/" className="btn-accent">スマホ依存対策の無料機能</Link>
              <Link href="/knowledge/junior-high/" className="btn-primary">中学生にGPSは必要？</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
