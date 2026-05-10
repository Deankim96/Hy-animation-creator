const Footer = () => {
  return (
    <footer className="ib-footer">
      <div className="ib-footer__inner">
        <div className="ib-footer__col ib-footer__brand">
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:16}}>
            <img src="../../assets/ibsolution-logo.svg" alt="" width="40" height="40" style={{filter:'invert(1) brightness(1.4)'}}/>
            <div>
              <div style={{fontSize:18,fontWeight:700,color:'#fff',letterSpacing:'0.01em'}}>IBSOLUTION</div>
              <div style={{fontSize:10,letterSpacing:'0.15em',textTransform:'uppercase',color:'#B8A082'}}>Premium IB Education</div>
            </div>
          </div>
          <p style={{fontSize:13,lineHeight:1.7,color:'rgba(255,255,255,0.7)',maxWidth:320}}>
            압구정 IB 이과 원탑. Imperial College London·Princeton·UCL 출신 강사진과 함께하는 프리미엄 IB 교육.
          </p>
        </div>
        <div className="ib-footer__col">
          <h4 className="ib-footer__h">바로가기</h4>
          <a>학원소개</a><a>강사진</a><a>수강 후기</a><a>블로그</a><a>수강 신청</a>
        </div>
        <div className="ib-footer__col">
          <h4 className="ib-footer__h">IB 과정</h4>
          <a>IB Math AA</a><a>IB Physics HL</a><a>IB Chemistry HL</a><a>IB Biology HL</a><a>IA · EE 지도</a>
        </div>
        <div className="ib-footer__col">
          <h4 className="ib-footer__h">오시는 길</h4>
          <div className="ib-footer__meta"><span>📍</span>서울 강남구 압구정로</div>
          <div className="ib-footer__meta"><span>📞</span>02-XXX-XXXX</div>
          <div className="ib-footer__meta"><span>✉</span>info@ibsolution.co.kr</div>
          <div className="ib-footer__meta"><span>🕐</span>평일 14:00 – 22:00</div>
        </div>
      </div>
      <div className="ib-footer__bottom">
        <span>© 2025 IBSOLUTION. All rights reserved.</span>
        <span style={{color:'rgba(255,255,255,0.5)'}}>개인정보처리방침 · 이용약관</span>
      </div>
    </footer>
  );
};

const footerStyles = `
.ib-footer{background:#6B5B4F;color:#fff;padding:60px 0 0;}
.ib-footer__inner{max-width:1280px;margin:0 auto;padding:0 32px 40px;display:grid;grid-template-columns:2fr 1fr 1fr 1.2fr;gap:40px;}
.ib-footer__h{font-size:13px;color:#C9A876;margin:0 0 14px;font-weight:500;letter-spacing:0.05em;}
.ib-footer__col a{display:block;color:rgba(255,255,255,0.7);font-size:13px;text-decoration:none;padding:5px 0;cursor:pointer;transition:color 200ms;}
.ib-footer__col a:hover{color:#C9A876;}
.ib-footer__meta{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:rgba(255,255,255,0.7);margin-bottom:10px;}
.ib-footer__bottom{border-top:1px solid rgba(255,255,255,0.2);padding:20px 32px;max-width:1280px;margin:0 auto;display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,0.6);}
@media (max-width: 900px){.ib-footer__inner{grid-template-columns:1fr 1fr;}}
`;

Object.assign(window, { Footer, footerStyles });
