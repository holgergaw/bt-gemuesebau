const Contact = () => {
  return (
    <main className="section section-light" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container text-center">
        <span className="overline-text">Kontakt aufnehmen</span>
        <h1 className="mb-md">Lassen Sie uns gemeinsam wachsen.</h1>
        <p className="max-w-600 mx-auto mb-lg">
          Egal ob Handelsanfrage, Qualitätsmanagement oder Karriere. Wir sind für Sie da. <br/>
          Bitte füllen Sie das folgende Formular aus, wir melden uns in der Regel innerhalb von 24 Stunden.
        </p>
        
        <form style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Name</label>
            <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>E-Mail</label>
            <input type="email" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>Nachricht</label>
            <textarea rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
          </div>
          <button type="submit" className="btn btn-primary mt-sm" style={{ width: '100%' }}>Nachricht senden</button>
        </form>
      </div>
    </main>
  );
};

export default Contact;
