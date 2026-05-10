const Teachers = () => {
  const roster = [
    { name: '김도엽', role: '대표원장 · 수학·물리', edu: 'Imperial College London 이론물리학과', subjects: ['IB Math AA', 'IB Physics HL'], tag: '압구정 IB 원탑' },
    { name: '이서윤', role: '대표강사 · 화학', edu: 'University College London 생화학과', subjects: ['IB Chemistry HL', 'IA/EE 지도'], tag: '화학 스페셜리스트' },
    { name: '박지훈', role: '대표강사 · 수학', edu: 'Princeton University 수학과', subjects: ['IB Math AA', 'IB Math AI'], tag: '내신·시험 대비' },
    { name: '최민재', role: '대표강사 · 생물', edu: 'Cornell University 생명과학과', subjects: ['IB Biology HL', 'IA 지도'], tag: '실험 레포트 전담' },
  ];
  return (
    <section className="ib-teachers">
      <div className="ib-teachers__inner">
        <div className="ib-teachers__head">
          <h2 className="h2">전문 강사진</h2>
          <span className="gold-rule" style={{marginTop:18}}/>
          <p className="lead" style={{maxWidth:600, marginTop:22}}>
            Imperial College London · Princeton · UCL 출신의 대표강사진이 DP1·DP2 전 과목을 직접 지도합니다.
          </p>
        </div>
        <div className="ib-teachers__grid">
          {roster.map((t,i) => (
            <article key={i} className="ib-teacher">
              <div className="ib-teacher__avatar">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color:'#B8A082'}}>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="ib-teacher__tag">{t.tag}</div>
              <div className="ib-teacher__name">{t.name}</div>
              <div className="ib-teacher__role">{t.role}</div>
              <div className="ib-teacher__edu">({t.edu})</div>
              <div className="ib-teacher__subjects">
                {t.subjects.map((s,j) => <span key={j} className="ib-teacher__chip">{s}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const teacherStyles = `
.ib-teachers{padding:80px 0;background:var(--gradient-page);}
.ib-teachers__inner{max-width:1280px;margin:0 auto;padding:0 32px;}
.ib-teachers__head{text-align:center;display:flex;flex-direction:column;align-items:center;}
.ib-teachers__grid{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;}
.ib-teacher{background:#fff;border:1px solid rgba(232,220,198,0.5);border-radius:16px;padding:26px 22px;text-align:center;box-shadow:var(--shadow-sm);transition:box-shadow 250ms, transform 250ms;}
.ib-teacher:hover{box-shadow:var(--shadow-xl);transform:translateY(-4px);}
.ib-teacher__avatar{width:96px;height:96px;border-radius:9999px;background:rgba(232,220,198,0.5);margin:0 auto 16px;display:grid;place-items:center;}
.ib-teacher__tag{display:inline-block;font-size:10.5px;letter-spacing:0.05em;color:#C9A876;background:rgba(201,168,118,0.1);padding:3px 10px;border-radius:9999px;margin-bottom:10px;}
.ib-teacher__name{font-size:18px;font-weight:500;color:var(--beige-dark);}
.ib-teacher__role{font-size:13px;color:#8A7968;margin-top:3px;}
.ib-teacher__edu{font-size:11.5px;color:rgba(107,91,79,0.6);margin-top:6px;}
.ib-teacher__subjects{margin-top:14px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;}
.ib-teacher__chip{font-size:11.5px;background:rgba(232,220,198,0.6);color:var(--beige-dark);padding:4px 10px;border-radius:9999px;}
@media (max-width: 1024px){.ib-teachers__grid{grid-template-columns:repeat(2,1fr);}}
`;

Object.assign(window, { Teachers, teacherStyles });
