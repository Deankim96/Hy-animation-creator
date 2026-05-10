const Hero = () => {
  const taglines = [
    '월드 탑 클래스 강사진',
    'Imperial College London, Princeton, UCL 출신 강사진',
    '품격있는 프리미엄 교육과 완벽한 학습 환경',
  ];
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % taglines.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="ib-hero">
      <div className="ib-hero__inner">
        <div className="ib-hero__text">
          <span className="eyebrow">Premium IB Education · 압구정</span>
          <h1 className="h1" style={{marginTop: 16}}>
            프리미엄 IB 교육의<br/>시작, <span style={{color:'#C9A876'}}>IBSOLUTION</span>
          </h1>
          <div className="ib-hero__rotator">
            <span key={idx} className="ds-fade-in">{taglines[idx]}</span>
          </div>
          <p className="lead" style={{marginTop: 20, maxWidth: 540}}>
            최고의 강사진과 체계적인 커리큘럼으로 여러분의 꿈을 현실로 만들어 드립니다.
          </p>
          <div style={{display:'flex', gap:12, marginTop:28}}>
            <Button variant="primary" size="lg">수강 신청하기</Button>
            <Button variant="outline" size="lg">학원 둘러보기</Button>
          </div>
        </div>
        <div className="ib-hero__imagery">
          <img src="../../assets/marketing-interior.png" alt=""/>
          <div className="ib-hero__overlay"></div>
          <div className="ib-hero__callout">
            <div style={{fontSize:'2rem',color:'#C9A876',fontWeight:500,lineHeight:1}}>1,000+</div>
            <div style={{fontSize:12,color:'rgba(107,91,79,0.7)',marginTop:4}}>수강생 · 성공적인 수료</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const heroStyles = `
.ib-hero{padding:80px 0;background:var(--gradient-page);}
.ib-hero__inner{max-width:1280px;margin:0 auto;padding:0 32px;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
.ib-hero__rotator{margin-top:18px;height:28px;font-size:18px;color:#8A7968;font-weight:500;}
.ib-hero__rotator span{display:inline-block;animation:ds-fade-in-up 0.6s var(--ease-out);}
.ib-hero__imagery{position:relative;border-radius:20px;overflow:hidden;box-shadow:var(--shadow-lg);aspect-ratio:4/5;max-height:540px;}
.ib-hero__imagery img{width:100%;height:100%;object-fit:cover;display:block;}
.ib-hero__overlay{position:absolute;inset:0;background:linear-gradient(to top, rgba(107,91,79,0.35), rgba(107,91,79,0.1), transparent);}
.ib-hero__callout{position:absolute;right:20px;bottom:20px;background:rgba(255,255,255,0.85);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.6);border-radius:12px;padding:16px 22px;box-shadow:var(--shadow-md);text-align:center;}
@media (max-width: 900px){.ib-hero__inner{grid-template-columns:1fr;}}
`;

Object.assign(window, { Hero, heroStyles });
