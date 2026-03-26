import { useState } from 'react';

export default function JakDzialaRenderowanie() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCode, setShowCode] = useState(false);

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h1 style={s.title}>Jak działa renderowanie w Reactcie</h1>

        <div style={s.tabsContainer}>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 'overview' ? s.tabButtonActive : {}),
            }}
            onClick={() => setActiveTab('overview')}
          >
            Przegląd
          </button>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 'phases' ? s.tabButtonActive : {}),
            }}
            onClick={() => setActiveTab('phases')}
          >
            Fazy procesu
          </button>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 'example' ? s.tabButtonActive : {}),
            }}
            onClick={() => setActiveTab('example')}
          >
            Praktyka
          </button>
        </div>

        {activeTab === 'overview' && (
          <div style={s.content}>
            <h2>1. Czym są obiekty Reactowe?</h2>
            <p>
              Komponenty Reacta zwracają <strong>obiekty JavaScript</strong>,
              a nie gotowe elementy DOM. Ten koncept stanowi fundament działania
              Reacta.
            </p>

            <button
              style={s.toggleButton}
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? '▼ Ukryj kod' : '▶ Pokaż kod'}
            </button>

            {showCode && (
              <pre style={s.codeBlock}>
                {`// Co piszemy w JSX
<button>Pokaż spoiler</button>

// React zamienia na:
React.createElement('button', null, 'Pokaż spoiler');

// To zwraca obiekt:
{
  type: 'button',
  props: { children: 'Pokaż spoiler' },
  key: null,
  ref: null
}`}
              </pre>
            )}

            <h2>2. Dlaczego DOM jest niedostępny w komponencie?</h2>
            <p>
              W momencie, gdy React wykonuje funkcję komponentu, żaden element
              jeszcze nie istnieje w drzewie DOM. Dlatego <code>document.querySelector()</code> zwraca{' '}
              <code>null</code>.
            </p>

            <h2>3. Rola React DOM</h2>
            <p>
              React DOM jest odpowiedzialne za transformację obiektów na
              rzeczywiste elementy DOM. To jest ten magiczny most między
              wirtualnymi obiektami a widoczną stroną.
            </p>
          </div>
        )}

        {activeTab === 'phases' && (
          <div style={s.content}>
            <h2>Faza 1: Renderowanie (Render Phase)</h2>
            <div style={s.phaseBox}>
              <p style={s.phaseTitle}>Co się dzieje:</p>
              <ul style={s.list}>
                <li>React wywołuje funkcję komponentu</li>
                <li>Zbiera obiekty reprezentujące strukturę</li>
                <li>Nic nie trafia do DOM</li>
              </ul>
            </div>

            <h2>Faza 2: DOM Commit (Commit Phase)</h2>
            <div style={s.phaseBox}>
              <p style={s.phaseTitle}>Co się dzieje:</p>
              <ul style={s.list}>
                <li>React DOM transformuje obiekty na elementy</li>
                <li>Elementy są dodawane do drzewa DOM</li>
                <li>Przeglądarka wyświetla strukturę</li>
              </ul>
            </div>

            <h2>Porównanie wydajności</h2>
            <p style={s.highlight}>
              Operacje na obiektach JavaScript są <strong>tysiące razy szybsze</strong> niż na
              DOM. Dlatego React pracuje wewnętrznie na obiektach, a zmiany
              w DOM robi inteligentnie.
            </p>
          </div>
        )}

        {activeTab === 'example' && (
          <div style={s.content}>
            <h2>Praktyczny przykład: Karta filmowa</h2>
            <p>Oto komponent, który demonstruje działanie Reacta:</p>

            <pre style={s.codeBlock}>
              {`export default function MovieCard() {
  // W tym miejscu button nie istnieje w DOM!
  // document.querySelector('button') → null

  return (
    <>
      <h1>Gwiezdne Wojny 5</h1>
      <button>Pokaż spoiler</button>
      <p>Vader to ojciec Luke'a!</p>
    </>
  );
}`}
            </pre>

            <h2>Co się dzieje krok po kroku:</h2>

            <div style={s.stepBox}>
              <strong>Krok 1: Render Phase</strong>
              <p>React wywołuje `MovieCard()` i zbiera obiekty.</p>
              <div style={s.codeSmall}>
                Zbiera 3 obiekty: h1, button, p
              </div>
            </div>

            <div style={s.stepBox}>
              <strong>Krok 2: Commit Phase</strong>
              <p>React DOM tworzy rzeczywiste elementy i dodaje do DOM.</p>
              <div style={s.codeSmall}>
                Teraz `document.querySelector('button')` zadziała!
              </div>
            </div>

            <h2>Błędy, których unikamy w Reactcie:</h2>
            <div style={s.errorBox}>
              <p style={s.errorTitle}>❌ Błęd: Tradycyjne podejście</p>
              <pre style={s.codeSmall}>
                {`const btn = document.querySelector('button');
btn.addEventListener('click', () => {
  // To nie zadziała!
});`}
              </pre>
            </div>

            <div style={s.successBox}>
              <p style={s.successTitle}>✓ Poprawnie: Sposób Reacta</p>
              <pre style={s.codeSmall}>
                {`<button onClick={() => {
  // To zadziała!
}}>
  Pokaż spoiler
</button>`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    padding: '20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  card: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '40px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: '32px',
    color: '#1a1a1a',
    marginBottom: '30px',
    fontWeight: '700',
  },
  tabsContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    borderBottom: '2px solid #e0e0e0',
  },
  tabButton: {
    padding: '12px 20px',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#666',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    borderBottom: '3px solid transparent',
    transition: 'all 0.3s ease',
  },
  tabButtonActive: {
    color: '#0d6efd',
    borderBottomColor: '#0d6efd',
  },
  content: {
    lineHeight: '1.8',
    color: '#333',
  },
  toggleButton: {
    padding: '10px 15px',
    backgroundColor: '#0d6efd',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    marginTop: '15px',
    marginBottom: '15px',
  },
  codeBlock: {
    backgroundColor: '#f5f5f5',
    padding: '15px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '13px',
    lineHeight: '1.6',
    border: '1px solid #e0e0e0',
    marginBottom: '20px',
  },
  codeSmall: {
    backgroundColor: '#f5f5f5',
    padding: '10px',
    borderRadius: '4px',
    fontSize: '12px',
    fontFamily: 'monospace',
    marginTop: '8px',
    border: '1px solid #e0e0e0',
  },
  phaseBox: {
    backgroundColor: '#e8f4f8',
    padding: '20px',
    borderRadius: '4px',
    marginTop: '15px',
    marginBottom: '20px',
    borderLeft: '4px solid #0d6efd',
  },
  phaseTitle: {
    fontWeight: '600',
    marginBottom: '10px',
    color: '#0d6efd',
  },
  list: {
    marginLeft: '20px',
    color: '#333',
  },
  highlight: {
    backgroundColor: '#fff3cd',
    padding: '15px',
    borderRadius: '4px',
    marginTop: '15px',
    borderLeft: '4px solid #ffc107',
  },
  stepBox: {
    backgroundColor: '#f0f0f0',
    padding: '15px',
    borderRadius: '4px',
    marginTop: '15px',
    marginBottom: '15px',
    borderLeft: '4px solid #198754',
  },
  errorBox: {
    backgroundColor: '#f8d7da',
    padding: '15px',
    borderRadius: '4px',
    marginTop: '15px',
    marginBottom: '15px',
    borderLeft: '4px solid #dc3545',
  },
  errorTitle: {
    color: '#721c24',
    fontWeight: '600',
    marginBottom: '10px',
  },
  successBox: {
    backgroundColor: '#d4edda',
    padding: '15px',
    borderRadius: '4px',
    marginTop: '15px',
    marginBottom: '15px',
    borderLeft: '4px solid #198754',
  },
  successTitle: {
    color: '#155724',
    fontWeight: '600',
    marginBottom: '10px',
  },
};
