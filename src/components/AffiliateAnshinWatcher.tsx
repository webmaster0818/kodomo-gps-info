// felmat「あんしんウォッチャー LE／あんしんウォッチャー（au HOME）」提携コード（2026-12-02 提携承認・felmat 7915）。
// 計測リンク・計測タグは支給コードのまま改変しない（計測リンクは開かない）。
// <a> の中身だけ、広告主向けの支給文言「あんしんウォッチャー獲得プロモーション」を読者向けに差し替え（felmat 規約13条の範囲）。
const TEXT_LINK =
  '<a href="https://t.felmat.net/fmcl?ak=S7915R.1.V119397T.N1380288" target="_blank" rel="nofollow noopener">あんしんウォッチャーの公式サイト（au HOME）を見る</a><img src="https://t.felmat.net/fmimp/S7915R.V119397T.N1380288" width="1" height="1" alt="" style="border:none;" />';

export function AnshinWatcherAffText({ className = '' }: { className?: string }) {
  return (
    <span className={className}>
      <span className="block text-xs text-g600 mb-1">PR（提携広告）</span>
      <span className="aff-text" dangerouslySetInnerHTML={{ __html: TEXT_LINK }} />
    </span>
  );
}
