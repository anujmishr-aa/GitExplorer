export default function RepoSkeleton() {
  return (
    <div className="repo-card skeleton" aria-hidden="true">
      <div className="repo-card-top">
        <div className="skel-line title"></div>
        <div className="skel-badge"></div>
      </div>
      <div className="skel-line desc"></div>
      <div className="skel-line desc2"></div>
      <div className="repo-footer" style={{ marginTop: '12px' }}>
        <div className="skel-line stat"></div>
        <div className="skel-line stat"></div>
        <div className="skel-badge" style={{ marginLeft: 'auto' }}></div>
      </div>
    </div>
  );
}
