const Header = () => {
  const [open, setOpen] = React.useState(null); // 'tools' | 'about' | null
  const Icon = ({ d, size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: d}}/>
  );
  const tools = [
    { icon: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>', t: 'IB 과목 선택', d: '적성 분석을 통한 과목 추천' },
    { icon: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/>', t: 'IB 점수 관리', d: '내신 점수 예측 및 목표 설정' },
    { icon: '<path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>', t: 'IA/EE 관리', d: '프로젝트 진행률 및 일정 관리' },
    { icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>', t: '문제은행', d: '과목별 IB 기출 문제 모음' },
  ];
  return (
    <header className="ib-header">
      <div className="ib-header__inner">
        <a className="ib-header__brand" href="#">
          <img src="../../assets/ibsolution-logo.svg" alt="" width="40" height="40"/>
          <div>
            <div className="ib-header__wordmark">IBSOLUTION</div>
            <div className="ib-header__tag">Premium IB Education</div>
          </div>
        </a>
        <nav className="ib-header__nav">
          <a href="#" className="ib-nav__link active">홈</a>
          <a href="#" className="ib-nav__link">학원소개</a>
          <a href="#" className="ib-nav__link">강사진</a>
          <div className="ib-nav__group" onMouseEnter={() => setOpen('tools')} onMouseLeave={() => setOpen(null)}>
            <button className="ib-nav__link ib-nav__trigger">학습자료<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg></button>
            {open === 'tools' && (
              <div className="ib-dropdown">
                <div className="ib-dropdown__notice">🔒 로그인이 필요한 서비스입니다</div>
                {tools.map((it, i) => (
                  <div key={i} className="ib-dropdown__item">
                    <span className="ib-dropdown__ico"><Icon d={it.icon}/></span>
                    <div><div className="ib-dropdown__title">{it.t}</div><div className="ib-dropdown__desc">{it.d}</div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <a href="#" className="ib-nav__link">블로그</a>
          <a href="#" className="ib-nav__link">수강 후기</a>
        </nav>
        <div className="ib-header__actions">
          <Button variant="ghost" size="sm">로그인</Button>
          <Button variant="primary" size="sm">수강 신청</Button>
        </div>
      </div>
    </header>
  );
};

const headerStyles = `
.ib-header{position:sticky;top:0;z-index:50;background:rgba(253,248,243,0.95);backdrop-filter:blur(6px);border-bottom:1px solid rgba(232,220,198,0.3);}
.ib-header__inner{max-width:1280px;margin:0 auto;padding:14px 32px;display:flex;align-items:center;justify-content:space-between;gap:20px;}
.ib-header__brand{display:flex;align-items:center;gap:12px;text-decoration:none;}
.ib-header__wordmark{font-size:18px;font-weight:700;color:#6B5B4F;letter-spacing:0.01em;line-height:1.1;}
.ib-header__tag{font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:rgba(107,91,79,0.7);}
.ib-header__nav{display:flex;gap:28px;align-items:center;}
.ib-nav__link{color:#6B5B4F;font-size:14px;text-decoration:none;cursor:pointer;background:none;border:none;font-family:var(--font-sans);font-weight:500;position:relative;padding:6px 2px;display:inline-flex;align-items:center;gap:4px;transition:color 200ms;}
.ib-nav__link:hover,.ib-nav__link.active{color:#C9A876;}
.ib-nav__link.active::after{content:"";position:absolute;left:0;right:0;bottom:-6px;height:2px;background:#C9A876;border-radius:9999px;}
.ib-nav__group{position:relative;}
.ib-dropdown{position:absolute;top:calc(100% + 14px);left:-14px;width:320px;background:#fff;border:1px solid #E8DCC6;border-radius:12px;box-shadow:0 10px 30px -8px rgba(107,91,79,0.15);padding:8px 0;animation:ds-fade-in 200ms var(--ease-out);}
.ib-dropdown__notice{padding:10px 16px;font-size:11px;color:#C9A876;background:rgba(201,168,118,0.1);border-bottom:1px solid rgba(232,220,198,0.5);margin-bottom:6px;}
.ib-dropdown__item{display:flex;gap:12px;padding:11px 16px;cursor:pointer;transition:background 150ms;}
.ib-dropdown__item:hover{background:rgba(232,220,198,0.3);}
.ib-dropdown__ico{color:#8A7968;display:flex;}
.ib-dropdown__title{font-size:14px;font-weight:500;color:#6B5B4F;}
.ib-dropdown__desc{font-size:12px;color:rgba(107,91,79,0.7);margin-top:2px;}
.ib-header__actions{display:flex;gap:8px;}
`;

Object.assign(window, { Header, headerStyles });
