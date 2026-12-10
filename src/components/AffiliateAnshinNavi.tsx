// felmat「お使いのスマホのGPS機能で、ご家族などの居場所がわかる【安心ナビ】」提携コード（felmat 10955・12/4 支給・12/10 設置）。
// 計測リンク・計測タグは支給コードのまま改変しない（計測リンクは開かない）。
// <a> の中身だけ、広告主向けの長い支給文言を読者向けに差し替え（felmat 規約13条の範囲・AffiliateAnshinWatcher と同じ扱い）。
const TEXT_LINK =
  '<a href="https://t.felmat.net/fmcl?ak=D109558.1.W152295T.N1380288" target="_blank" rel="nofollow noopener">安心ナビの公式サイトを見る</a><img src="https://t.felmat.net/fmimp/D109558.W152295T.N1380288" width="1" height="1" alt="" style="border:none;" />';

export function AnshinNaviAffText({ className = '' }: { className?: string }) {
  return (
    <span className={className}>
      <span className="block text-xs text-g600 mb-1">PR（提携広告）</span>
      <span className="aff-text" dangerouslySetInnerHTML={{ __html: TEXT_LINK }} />
    </span>
  );
}
