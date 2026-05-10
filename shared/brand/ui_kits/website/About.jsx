const About = () => {
  const stats = [
    { n: '20+', l: '년 교육 경력' },
    { n: '1,000+', l: '누적 수강생' },
    { n: '45', l: '이상 점수 보유 강사진' },
    { n: '100%', l: '만족도' },
  ];
  return (
    <section className="ib-about">
      <div className="ib-about__inner">
        <div className="ib-about__head">
          <h2 className="h2">IB SOLUTION 소개</h2>
          <span className="gold-rule" style={{marginTop:18}}/>
          <p className="lead" style={{maxWidth:640, marginTop:22}}>
            20년 전통의 교육 노하우와 최신 교육 기술을 결합하여 학생 개개인의 잠재력을 최대한 발휘할 수 있도록 돕습니다.
          </p>
        </div>
        <div className="ib-about__grid">
          <div className="ib-about__image">
            <img src="../../assets/marketing-plan.png" alt=""/>
          </div>
          <div className="ib-about__copy">
            <h3 className="h3">차별화된 교육 시스템</h3>
            <p style={{marginTop:14, color:'var(--fg-muted)', lineHeight:1.7}}>
              체계적인 단계별 학습과 개인별 맞춤 관리를 통해 최고의 학습 효과를 보장합니다.
              Imperial College London, Princeton, UCL 출신의 대표강사진이 DP1·DP2 전 과목을 직접 지도합니다.
            </p>
            <ul className="ib-about__list">
              <li>1:1 멘토링 · 개인별 진도 관리</li>
              <li>IA/EE 프로젝트 전담 지도</li>
              <li>실시간 내신 예측 리포트</li>
              <li>소수정예 수업 (평균 4-6명)</li>
            </ul>
          </div>
        </div>
        <div className="ib-about__stats">
          {stats.map((s,i) => (
            <div key={i} className="ib-about__stat">
              <div className="ib-about__stat-n">{s.n}</div>
              <div className="ib-about__stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const aboutStyles = `
.ib-about{padding:80px 0;background:var(--cream-white);}
.ib-about__inner{max-width:1280px;margin:0 auto;padding:0 32px;}
.ib-about__head{text-align:center;display:flex;flex-direction:column;align-items:center;}
.ib-about__grid{margin-top:60px;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
.ib-about__image{border-radius:16px;overflow:hidden;box-shadow:var(--shadow-md);aspect-ratio:1;}
.ib-about__image img{width:100%;height:100%;object-fit:cover;display:block;}
.ib-about__list{margin-top:20px;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;}
.ib-about__list li{position:relative;padding-left:22px;color:var(--beige-dark);font-size:14px;}
.ib-about__list li::before{content:"";position:absolute;left:0;top:7px;width:8px;height:8px;background:#C9A876;border-radius:9999px;}
.ib-about__stats{margin-top:60px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;}
.ib-about__stat{text-align:center;padding:24px 18px;background:rgba(255,255,255,0.6);backdrop-filter:blur(6px);border:1px solid rgba(232,220,198,0.5);border-radius:16px;}
.ib-about__stat-n{font-size:2.25rem;color:#C9A876;font-weight:500;line-height:1;}
.ib-about__stat-l{margin-top:8px;font-size:13px;color:rgba(107,91,79,0.7);}
@media (max-width: 900px){.ib-about__grid{grid-template-columns:1fr;}.ib-about__stats{grid-template-columns:repeat(2,1fr);}}
`;

Object.assign(window, { About, aboutStyles });
