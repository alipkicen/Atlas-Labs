import { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { supabase } from '../lib/supabase.js';
import { useReveal } from '../hooks/useReveal.js';

function formatDate(d) {
  if (!d) return null;
  const dt = new Date(d + 'T00:00:00');
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function Verify() {
  const scopeRef = useRef(null);
  const [code, setCode] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);

  useReveal(scopeRef);

  const runVerification = async () => {
    if (isChecking) return;
    const value = code.trim();

    if (!value) {
      setResult(null);
      return;
    }
    if (value.length > 64) {
      setResult({ type: 'invalid', code: value });
      return;
    }
    if (!supabase) {
      setResult({ type: 'config' });
      return;
    }

    setIsChecking(true);
    try {
      const { data, error } = await supabase.rpc('verify_product_code', { p_code: value });
      if (error) {
        console.error('verify_product_code error:', error);
        setResult({ type: 'error' });
      } else {
        const row = Array.isArray(data) ? data[0] : data;
        if (row && row.found) {
          setResult({ type: 'authentic', row });
        } else {
          setResult({ type: 'invalid', code: value });
        }
      }
    } catch (err) {
      console.error('verify_product_code failed:', err);
      setResult({ type: 'error' });
    } finally {
      setIsChecking(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') runVerification();
  };

  return (
    <div ref={scopeRef}>
      <Helmet>
        <title>Verify Your Product | Atlas Research Labs</title>
        <meta name="description" content="Verify the authenticity of your Atlas Research Labs product. Enter your batch code to confirm it is a genuine, high-purity research compound." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.atlaslabs.my/verify" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Atlas Research Labs" />
        <meta property="og:title" content="Verify Your Product | Atlas Research Labs" />
        <meta property="og:description" content="Verify the authenticity of your Atlas Research Labs product by entering your batch code." />
        <meta property="og:url" content="https://www.atlaslabs.my/verify" />
        <meta property="og:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Verify Your Product | Atlas Research Labs" />
        <meta name="twitter:description" content="Verify the authenticity of your Atlas Research Labs product by entering your batch code." />
        <meta name="twitter:image" content="https://www.atlaslabs.my/assets/atlas-statue.png" />
      </Helmet>

      <section className="vpage">
        <div className="wrap">
          <div className="vpage-head rv">
            <p className="s-label">Product Verification</p>
            <h1 className="vpage-title">Verify Your <em>Atlas</em> Product</h1>
            <p className="vpage-sub">
              Enter the unique code printed on your product label. We'll check it against our
              verified batch records in real time.
            </p>
          </div>

          <div className="v-panel rv d1" id="vpagePanel">
            <label className="v-label" htmlFor="batchInput">Verification Code</label>
            <div className="v-inputrow">
              <input
                type="text"
                id="batchInput"
                className="v-input"
                placeholder="e.g. ARL-2026-0142"
                autoComplete="off"
                spellCheck="false"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={onKeyDown}
              />
              <button
                className={'btn-p mag' + (isChecking ? ' loading' : '')}
                id="verifyBtn"
                type="button"
                disabled={isChecking}
                onClick={runVerification}
              >
                Verify
              </button>
            </div>
            <div className="v-result" id="verifyResult">
              {result?.type === 'authentic' && <AuthenticCard row={result.row} />}
              {result?.type === 'invalid' && <InvalidCard code={result.code} />}
              {result?.type === 'error' && <ErrorCard />}
              {result?.type === 'config' && <ConfigCard />}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function AuthenticCard({ row }) {
  const mfg = formatDate(row.manufactured_date);
  return (
    <div className="v-rcard ok">
      <div className="v-ricon">✓</div>
      <div>
        <div className="v-rtitle">Authentic Atlas Product</div>
        <div className="v-rmeta">
          Product <span>{row.product_name}</span><br />
          {row.batch_number && <>Batch <span>{row.batch_number}</span><br /></>}
          {mfg && <>Manufactured <span>{mfg}</span><br /></>}
          Status <span>{row.previously_verified ? 'Previously verified' : 'First verification'}</span>
        </div>
        {row.previously_verified && (
          <div className="v-rwarn">
            ⚠ This product has been verified previously (checked {row.verification_count} times).
            If you did not purchase from an authorized seller, please inspect the product carefully.
          </div>
        )}
      </div>
    </div>
  );
}

function InvalidCard({ code }) {
  return (
    <div className="v-rcard bad">
      <div className="v-ricon">✗</div>
      <div>
        <div className="v-rtitle">Invalid Code</div>
        <div className="v-rmeta">
          This product may not be genuine. We couldn't match <span>{code}</span> to any verified
          batch on file.
        </div>
      </div>
    </div>
  );
}

function ErrorCard() {
  return (
    <div className="v-rcard warn">
      <div className="v-ricon">!</div>
      <div>
        <div className="v-rtitle">Couldn't Check This Code</div>
        <div className="v-rmeta">
          Something went wrong reaching our verification service. Please try again in a moment, or
          contact support if this keeps happening.
        </div>
      </div>
    </div>
  );
}

function ConfigCard() {
  return (
    <div className="v-rcard warn">
      <div className="v-ricon">!</div>
      <div>
        <div className="v-rtitle">Verification Not Configured Yet</div>
        <div className="v-rmeta">
          Add your Supabase URL and anon key to the environment (VITE_SUPABASE_URL /
          VITE_SUPABASE_ANON_KEY) to activate this feature.
        </div>
      </div>
    </div>
  );
}
