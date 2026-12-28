import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { HamicAffText } from '@/components/AffiliateHamic';

export const metadata: Metadata = {
  title: 'Hamic（ハミック）の口コミ・評判｜App Store 3.3・Google Play 2.8と2028年春のサービス終了予定【2026年11月】',
  description:
    'Hameeのキッズスマホ「Hamic」は端末の販売とシェアプランの受付を終了し、新規契約はできません（2026年12月29日 公式確認）。App Store 3.3・Google Play 2.8の評価と、2028年春のサービス終了予定、利用中の方の解約条件を整理しています。',
};

const faqData = [
  { q: 'Hamicは今から新しく契約できますか？', a: 'できません。Hamic公式サイトには「Hamic MIELSの端末（本体）の販売は終了しました」「シェアプランの新規受付は終了しました」と記載されています。旧機種のHamic POCKET Lも公式ストアでは全色が売り切れです（いずれも2026年12月29日確認）。すでに利用中の方は、2028年春に予定されているサービス終了まで、これまでどおり使えます。' },
  { q: 'HamicはスマートフォンとGPS端末のどちらに近いですか？', a: 'Hamicはキッズスマートフォン型のデバイスです。GPSによる位置確認に加え、専用アプリでのメッセージ・通話やカメラを搭載しており、スマートフォンに近い使い勝手です。アプリの利用やフィルタリングは、保護者がGoogleファミリーリンクで設定します（Hamic公式 料金ページ・2026年11月28日確認）。' },
  { q: 'Hamicの月額料金はいくらですか？', a: '端末を購入した方は月額1,100円（税込）、シェアプラン（レンタル）を利用中の方は月額2,200円（税込・最低契約期間6ヶ月）です。どちらもデータ通信1GB/月と、通話・メッセージ・みまもり機能が含まれます（Hamic公式「MIELS / MIELS nico の価格・料金」・2026年12月29日確認）。端末の販売とシェアプランの新規受付は終了しています。' },
  { q: 'メッセージ機能はどのように使いますか？', a: '専用アプリ「Hamicアプリ」で、テキスト・スタンプ・写真のやりとりが可能です。LINEに似た操作感のため、お子さまも直感的に使えます。送受信の相手は保護者が管理できます。' },
  { q: 'カメラ機能はありますか？', a: 'はい。カメラを搭載しています。撮影した写真をメッセージで送信したり、保護者のアプリで確認したりできます。' },
  { q: 'GPS見守り機能はありますか？', a: 'はい。リアルタイムの位置確認、移動履歴、エリア通知などのGPS見守り機能を標準で搭載しています。' },
  { q: 'Hamicのサービスはいつまで使えますか？', a: 'Hamic公式FAQでは、2028年春にサービスを終了する予定とされています。正確な終了日は2026年11月時点で未定で、2027年中に案内され、確定した終了日は90日以上前までに知らされます。終了までは従来どおり使え、いつでも違約金なしで解約できます（Hamic公式FAQ・2026年12月29日確認）。' },
  { q: 'Hamicの口コミ・評判はどうですか？', a: '保護者が使うHamicアプリの評価は、App Storeで3.3（243件）、Google Playで2.8（102件）です（2026年12月9日確認）。アプリの評価のため、端末そのものの評価とは異なる点にご注意ください。' },
  { q: 'Hamicから110番やキッズケータイに電話できますか？', a: 'Hamic公式FAQでは、Hamic端末の通話はデータ通信を使うもので「電話番号を用いた音声通話非対応」とされています。そのため、電話番号あての発信（110番・119番や、キッズケータイなど電話番号で通話する端末を含む）はこの仕様では想定されていないと当サイトでは判断しています。110番について明記した公式の記載は、2026年12月9日時点で当サイトでは確認できていません。緊急時の連絡手段は、契約前にご家庭で決めておくことをおすすめします（Hamic公式FAQ・2026年12月9日確認）。' },
  { q: 'HamicでLINEは使えますか？', a: 'Hamic MIELS nicoの公式ページでは「電話番号認証が必要なアプリはご利用いただけません」とされています。LINEの新規登録は通常、電話番号の認証を使うため、Hamicの回線だけでLINEを始めることは難しいとお考えください。アプリの追加は保護者がGoogleファミリーリンクで許可する仕組みです（Hamic公式 MIELS nico ページ・2026年12月9日確認）。' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function HamicPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Article", "headline": "Hamic レビュー", "datePublished": "2026-03-15", "dateModified": "2026-12-29", "author": {"@type": "Organization", "name": "子供見守りGPS最新情報 編集部", "url": "https://gps-kodomo.com/"}, "publisher": {"@type": "Organization", "name": "子供見守りGPS最新情報"}}) }} />
      <Breadcrumb items={[{ name: 'GPS端末レビュー', href: '/review/' }, { name: 'Hamic' }]} />

      {/* Hero */}
      <section className="bg-[#F4F7FA] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag-pill bg-orange text-white">キッズスマートフォン型</span>
            <span className="tag-pill bg-blue text-white">メッセージ機能</span>
            <span className="tag-pill bg-green text-white">カメラ搭載</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-g800 mb-4">
            Hamic レビュー
          </h1>
          <p className="text-g600 text-lg">Hamee提供 | キッズスマートフォン型 | メッセージ機能 | カメラ | GPS見守り</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          {/* 販売終了（2026-12-29 追加・公式で確認） */}
          <div className="mb-8 rounded-xl border-2 border-orange p-5 bg-orange-light">
            <h2 className="font-extrabold text-g800 mb-2">Hamicは新規の購入・契約ができなくなっています（2026年12月29日 公式確認）</h2>
            <ul className="space-y-2 text-sm text-g700">
              <li>・<strong>Hamic MIELS nico</strong>：公式サイトに「端末（本体）の販売は終了しました」と記載されています。専用アクセサリーの販売は続いています</li>
              <li>・<strong>シェアプラン（レンタル）</strong>：新規受付は終了しました。公式ストアの商品名には「再販予定なし」と表示されています</li>
              <li>・<strong>Hamic POCKET L</strong>：公式ストアでは全色が売り切れです</li>
              <li>・<strong>利用中の方</strong>：2028年春に予定されているサービス終了まで、これまでどおり使えます</li>
            </ul>
            <p className="text-sm text-g700 mt-3">これから見守り端末を選ぶ場合は、通話ができる機種として<Link href="/review/kids-phone4/" className="text-blue underline">キッズフォン4</Link>・<Link href="/review/myfirst-fone/" className="text-blue underline">myFirst Fone</Link>、親子でメッセージをやり取りできる機種として<Link href="/review/bot-talk/" className="text-blue underline">BoTトーク</Link>・<Link href="/review/mimori/" className="text-blue underline">みもりGPSトーク</Link>があります。</p>
            <p className="text-xs text-g500 mt-3">出典：Hamic公式「Hamic MIELS nico」「MIELS / MIELS nico の価格・料金」「MIELS nico シェアプラン」の各ページ、公式ストアの商品一覧。</p>
          </div>

          <h2 className="section-title">Hamicとは</h2>
          <p className="text-g600 mb-6">
            Hamicは、スマートフォンアクセサリー大手のHameeが提供する、キッズスマートフォン型の見守りデバイスです。
            GPSによる位置確認に加え、LINEのようなメッセージ機能やカメラを搭載しており、
            「GPS端末では機能が足りないが、スマートフォンを持たせるにはまだ早い」とお考えのご家庭向けに販売されていました。
            保護者が利用範囲を管理できる点が特長です。
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">基本スペック</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['提供元', 'Hamee（ハミィ）'],
                    ['端末タイプ', 'キッズスマートフォン型'],
                    ['月額料金', '1,100円（税込・データ通信1GB/月込み。追加データは200MB 220円・500MB 440円・1GB 880円。1GBを超えると最大256kbpsに制限）'],
                    ['通話・メッセージ', '専用のHamicアプリで通話・メッセージが可能（追加料金なし）'],
                    ['後継機種', 'Hamic MIELS／MIELS nico（販売終了・シェアプランの新規受付も終了。利用中の方の月額は購入1,100円・シェアプラン2,200円）'],
                    ['本体価格', '18,700円（税込・Hamic POCKET L。2026年12月29日時点で公式ストアは全色売り切れ）'],
                    ['測位方式', 'GPS+Wi-Fi'],
                    ['メッセージ', 'テキスト・スタンプ・写真'],
                    ['カメラ', '搭載'],
                    ['防水', 'IP64（Hamic POCKET L・専用ケース装着時）'],
                    ['バッテリー', '約1.5日が目安（Hamic POCKET L・2,000mAh）'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-g100">
                      <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                      <td className="py-2 text-g600">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-g500 mt-2">出典：Hamic公式「Hamic POCKETの価格・料金」「MIELS / MIELS nico の料金」（追加データの料金は2026年11月28日、月額・速度制限・販売状況・在庫は2026年12月29日確認）・Hamic POCKET 製品ページ・公式トップ。防水・バッテリーは2026年10月26日の公式ストアの製品ページによります。</p>
            </div>
            <div className="card-hover p-5">
              <h3 className="font-bold text-blue mb-3">コミュニケーション機能</h3>
              <div className="space-y-3">
                <div className="bg-orange-light rounded-xl p-4">
                  <p className="font-bold text-orange">LINE風メッセージ</p>
                  <p className="text-sm text-g600 mt-1">テキスト・スタンプ・写真でやりとりできます。送信相手は保護者が管理します。</p>
                </div>
                <div className="bg-blue-light rounded-xl p-4">
                  <p className="font-bold text-blue">カメラ機能</p>
                  <p className="text-sm text-g600 mt-1">撮影した写真をメッセージで送信でき、お子さまの目線を共有できます。</p>
                </div>
                <div className="bg-green-light rounded-xl p-4">
                  <p className="font-bold text-green-dark">GPS見守り</p>
                  <p className="text-sm text-g600 mt-1">リアルタイムの位置確認・移動履歴・エリア通知を標準で搭載しています。</p>
                </div>
              </div>
            </div>
          </div>

          {/* 現行機種 MIELS nico の仕様（2026-12-09 追加・公式製品ページで確認） */}
          <h2 className="section-title">最終機種 Hamic MIELS nico の仕様（販売終了）</h2>
          <p className="text-g600 mb-3 text-sm">最後に販売されていた端末はHamic MIELS nicoです。すでに販売を終了しているため、利用中の方の参考として掲載しています（上の基本スペックの防水・バッテリーは旧機種Hamic POCKET Lの値です）。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['画面', '4インチ（540×1080）'],
                  ['カメラ', '背面1,300万画素・前面800万画素'],
                  ['メモリ／ストレージ', '3GB／32GB（SDカード最大128GB）'],
                  ['電池', '3,500mAh（Hamic POCKET Lは2,000mAh）'],
                  ['防塵・防水', 'IP65（iFaceケース装着時）'],
                  ['大きさ・重さ', '137.3×67.9×18.4mm・188.3g（いずれもiFaceケース含む）'],
                  ['SIM', 'eSIM'],
                  ['防犯ブザー', '録音機能付き。作動時に現在地を記録・送信し、周囲の音を自動で録音して保護者に送信'],
                  ['ビーコン', '内蔵。電池切れや電源オフの状態でも、一定期間は位置情報を送信（公式は「2025年6月自社調べ」で他にない機能と説明）'],
                  ['アプリの管理', 'Googleファミリーリンクでアプリのインストール許可・利用時間の制限・閲覧制限'],
                  ['料金', '利用中の方の月額：購入した端末 1,100円／シェアプラン 2,200円（いずれも税込・データ1GB/月）。販売時の本体価格は29,700円、シェアプランの初期費用は3,300円'],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-g100">
                    <td className="py-2 font-semibold text-g700 w-1/3">{k}</td>
                    <td className="py-2 text-g600">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">出典：Hamic公式「Hamic MIELS nico」製品ページ（仕様は2026年12月9日、販売状況と月額は2026年12月29日確認）。</p>

          {/* 通話・LINE・緊急時（2026-12-09 追加・公式FAQで確認） */}
          <h2 className="section-title">通話・LINE・緊急時の連絡で確認したい仕様</h2>
          <ul className="space-y-2 text-sm text-g700 mb-3">
            <li>・<strong>電話番号を使った音声通話には対応していません。</strong>Hamic端末の通話はデータ通信を使うHamicアプリの通話です。そのため、迷惑電話がかかってこない一方で、電話番号あての発信（110番・119番、キッズケータイなど電話番号で通話する端末）はこの仕様では想定されていないと当サイトでは判断しています（110番について明記した公式の記載は確認できていません）</li>
            <li>・通話・メッセージの相手も、Hamicアプリを使う形です（公式のアプリページ・FAQの記載から当サイトが整理）</li>
            <li>・<strong>電話番号認証が必要なアプリは使えません</strong>（MIELS nico 公式ページ）。LINEの新規登録は通常、電話番号の認証を使うため、LINEを使わせたい目的には向きません</li>
            <li>・Googleファミリーリンクで<strong>スクールタイム</strong>を設定している間は、Hamicアプリを含むアプリが使えず、端末からの通話発信もできません。公式FAQは、この間に緊急で連絡が必要な場合は、防犯ブザーを引いて自動録音した音声を保護者に送る方法を案内しています（スクールタイム中はブザー音は鳴らず、画面表示のみ）</li>
            <li>・イヤホンを使った通話には対応していません（公式FAQ）</li>
          </ul>
          <p className="text-xs text-g500 mb-8">出典：Hamic公式「Hamic FAQ」・「Hamic MIELS nico」製品ページ・「Hamic APP」ページ（2026年12月9日確認）。</p>

          {/* サービス終了予定（2026-11-28 追加・公式FAQで確認） */}
          <div className="mb-8 rounded-xl border-2 border-orange p-5 bg-orange-light">
            <h2 className="section-title">Hamicは2028年春にサービス終了予定です</h2>
            <ul className="space-y-2 text-sm text-g700">
              <li>・Hamic公式FAQでは「2028年春に終了する予定」とされています。正確な終了日は2026年11月時点で未定で、2027年中に案内され、確定した終了日は<strong>終了日の90日以上前まで</strong>に知らされます</li>
              <li>・終了後は、Hamicアプリ（通話・メッセージ・スタンプ・ブザー通知）、ottaのサービス、電池が切れても見守れる機能が使えなくなります。Hamicアプリの過去のやりとりも見られなくなります</li>
              <li>・終了後も使えるのは、Wi-Fiでのインターネット・アプリ、カメラ、Googleファミリーリンクなどです。ただし、終了後は端末のソフトウェア更新（セキュリティ更新を含む）は行われません</li>
              <li>・端末が故障した場合は、サービス終了まで、購入日から1年の保証期間内であれば交換・修理の対象です</li>
              <li>・Hamic MIELSは終了後も「Android端末」として使えます。公式は、IIJmioのドコモ網のデータ通信専用eSIMで動作することを確認したとしています（Hamicの回線は他社への引き継ぎ〔MNP〕に対応していません）</li>
              <li>・終了までは従来どおり使え、<strong>いつでも違約金なしで解約</strong>できます。解約は申し込んだ月の末日まで使え、月額料金は日割りになりません。購入した端末は返送不要です</li>
            </ul>
            <p className="text-xs text-g500 mt-3">出典：Hamic公式「FAQ」・「サービス終了後も、Hamic MIELSをお使いいただくために」（2026年12月29日確認）。公式は「乗り換えを急ぐ必要はありません」と案内しており、具体的な日程は2027年中に知らされます。</p>
          </div>

          <h2 className="section-title">Hamicの口コミ・評判（アプリストアの評価）</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-g200"><th className="py-2 text-left">ストア</th><th className="py-2 text-left">評価</th><th className="py-2 text-left">件数</th><th className="py-2 text-left">備考</th></tr></thead>
              <tbody>
                <tr className="border-b border-g100"><td className="py-2">App Store（Hamic）</td><td className="py-2">3.3</td><td className="py-2">243件</td><td className="py-2">最終更新 2026年4月21日（バージョン5.3.4）</td></tr>
                <tr className="border-b border-g100"><td className="py-2">Google Play（Hamic）</td><td className="py-2">2.8</td><td className="py-2">102件</td><td className="py-2">11月28日の99件から3件増え、評価は2.8のまま</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-g500 mb-8">出典：App Store（iTunes Search API）・Google Play の Hamic アプリのページ（2026年12月9日に当サイトで再取得。App Storeは11月28日と同じ値）。保護者が使うアプリの評価で、端末そのものの評価ではありません。Amazon・楽天の端末の評価は、当サイトでは取得できませんでした。</p>

          {/* Features */}
          <h2 className="section-title">主な機能</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: '', title: 'メッセージ機能', desc: 'LINEのような操作感で、テキスト・スタンプ・写真のやりとりが可能です。' },
              { icon: '', title: 'カメラ', desc: '撮影した写真を保護者に送信し、お子さまの日常を共有できます。' },
              { icon: '', title: 'GPS位置確認', desc: 'リアルタイムでお子さまの現在地を確認できます。' },
              { icon: '', title: 'エリア通知', desc: '登録したエリアへの出入りを自動で通知します。到着・出発をすぐに把握できます。' },
              { icon: '', title: '利用制限管理', desc: '保護者がアプリの利用範囲や連絡先を管理できるため、安心して持たせることができます。' },
              { icon: '', title: 'スマートフォンの練習', desc: 'スマートフォンを持たせる前の練習用端末として適しています。段階的にITリテラシーを育むことができます。' },
            ].map((f) => (
              <div key={f.title} className="card-hover p-4">
                <h3 className="font-bold text-g800 text-sm mb-1">{f.title}</h3>
                <p className="text-sm text-g600">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Pros & Cons */}
          <h2 className="section-title">メリット・デメリット</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-green-light rounded-xl p-6">
              <h3 className="font-bold text-green-dark mb-3">メリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・LINEのようなメッセージ機能でコミュニケーションが充実</li>
                <li>・カメラを搭載し、写真の共有が可能</li>
                <li>・GPS見守り機能を標準搭載</li>
                <li>・SIM込みで月額1,100円のわかりやすい料金</li>
                <li>・スマートフォンを持たせる前の練習に適している点</li>
                <li>・保護者による利用制限管理が充実</li>
                <li>・防犯ブザーの作動時に、現在地と周囲の録音を保護者へ自動送信（MIELS nico・公式）</li>
                <li>・電話番号を持たないため、知らない番号からの電話がかからない</li>
              </ul>
            </div>
            <div className="bg-orange-light rounded-xl p-6">
              <h3 className="font-bold text-orange-dark mb-3">デメリット</h3>
              <ul className="space-y-2 text-sm text-g700">
                <li>・端末の販売とシェアプランの受付が終了しており、新規の契約ができない点（2026年12月29日 公式確認）</li>
                <li>・月額1,100円とGPS端末より高い料金</li>
                <li>・バッテリーの持ちは約1.5日が目安と短め（公式の目安）</li>
                <li>・学校への持ち込みの可否は学校ごとの規則によるため、事前の確認が必要な点</li>
                <li>・2028年春（予定）にサービスが終了する点（公式FAQ）</li>
                <li>・契約にはクレジットカードが必要で、月の途中から始めても日割りにならない点（公式 料金ページ）</li>
                <li>・画面があるため、遊びに使用される懸念がある点</li>
                <li>・電話番号を使った通話に対応しておらず、110番やキッズケータイの番号へは発信できないと考えられる点（公式FAQの仕様から当サイトが判断）</li>
                <li>・LINEなど電話番号認証が必要なアプリは使えない点（MIELS nico 公式ページ）</li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="section-title">よくある質問</h2>
          {faqData.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>{faq.q}</summary>
              <div className="faq-answer">{faq.a}</div>
            </details>
          ))}

          {/* CTA */}
          <div className="mt-10 text-center bg-blue-light rounded-2xl p-8">
            <h2 className="text-xl font-extrabold text-g800 mb-3">Hamicが気になる方へ</h2>
            <p className="text-g600 mb-6 text-sm">端末の販売とシェアプランの受付は終了しています（2026年12月29日 公式確認）。これから端末を選ぶ場合は、ほかの機種をご検討ください。</p>
            <div className="mb-6"><HamicAffText /></div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/" className="btn-primary">他の機種と比較する</Link>
              <Link href="/review/kids-phone/" className="btn-accent">キッズケータイとの比較を見る</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
