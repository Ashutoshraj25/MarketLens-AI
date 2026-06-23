const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', padding: '2rem 0', marginTop: 'auto', backgroundColor: 'var(--bg-color)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} AI Investment Research Agent. For demonstration purposes only. Not financial advice.</p>
      </div>
    </footer>
  );
};

export default Footer;
