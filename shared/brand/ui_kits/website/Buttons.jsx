/* Primitive buttons — mirrors shadcn Button variants used in the site. */
const Button = ({ variant = 'primary', size = 'md', children, icon, ...rest }) => {
  const cls = `btn btn-${variant} btn-${size}` + (rest.className ? ' ' + rest.className : '');
  return (
    <button {...rest} className={cls}>
      {icon && <span className="btn-ico">{icon}</span>}
      {children}
    </button>
  );
};

const btnStyles = `
.btn{font-family:var(--font-sans);font-weight:500;font-size:14px;border:none;cursor:pointer;
     transition:background-color 200ms, color 200ms, border-color 200ms;display:inline-flex;
     align-items:center;justify-content:center;gap:8px;border-radius:10px;}
.btn-ico{display:inline-flex;}
.btn-md{padding:12px 28px;}
.btn-sm{padding:9px 18px;font-size:13px;}
.btn-lg{padding:14px 36px;font-size:15px;}
.btn-primary{background:#8A7968;color:#fff;}
.btn-primary:hover{background:#6B5B4F;}
.btn-outline{background:transparent;border:1px solid #8A7968;color:#8A7968;}
.btn-outline:hover{background:#8A7968;color:#fff;}
.btn-gold{background:transparent;border:1px solid #C9A876;color:#C9A876;}
.btn-gold:hover{background:#C9A876;color:#fff;}
.btn-ghost{background:transparent;color:#6B5B4F;padding:8px 14px;}
.btn-ghost:hover{color:#C9A876;}
`;

Object.assign(window, { Button, btnStyles });
