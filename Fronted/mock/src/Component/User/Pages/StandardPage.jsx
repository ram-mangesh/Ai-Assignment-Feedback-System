import { useNavigate } from "react-router-dom";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');
.sc-card {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 18px; padding: 24px; cursor: pointer;
  transition: all 0.25s; position: relative; overflow: hidden;
  font-family: 'DM Sans', sans-serif;
}
.sc-card::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at 80% 20%, rgba(0,229,192,0.06), transparent 60%);
  pointer-events: none;
}
.sc-card:hover {
  border-color: rgba(0,229,192,0.3); transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,229,192,0.08);
}
.sc-icon-wrap {
  width: 48px; height: 48px; border-radius: 14px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; margin-bottom: 16px;
}
.sc-name {
  font-family: 'Playfair Display', serif;
  font-size: 20px; font-weight: 700; color: #e8edf5;
  letter-spacing: -0.01em; margin-bottom: 6px;
}
.sc-hint { font-size: 13px; color: #7a8ba8; margin-bottom: 20px; }
.sc-footer {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06);
}
.sc-subjects-count {
  font-size: 12px; color: #7a8ba8;
  display: flex; align-items: center; gap: 6px;
}
.sc-arrow {
  width: 32px; height: 32px; border-radius: 9px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.2);
  display: flex; align-items: center; justify-content: center;
  color: #00e5c0; font-size: 14px; transition: all 0.2s;
}
.sc-card:hover .sc-arrow { background: rgba(0,229,192,0.2); transform: translateX(2px); }
`;

const StandardCard = ({ standard }) => {
  const navigate = useNavigate();

  return (
    <>
      <style>{STYLES}</style>
      <div className="sc-card" onClick={() => navigate(`/standard/${standard.id}`)}>
        <div className="sc-icon-wrap">📚</div>
        <div className="sc-name">{standard.name}</div>
        <div className="sc-hint">Tap to view all subjects and topics</div>
        <div className="sc-footer">
          <div className="sc-subjects-count">
            📖 {standard.subjectCount || "—"} subjects
          </div>
          <div className="sc-arrow">→</div>
        </div>
      </div>
    </>
  );
};

export default StandardCard;
