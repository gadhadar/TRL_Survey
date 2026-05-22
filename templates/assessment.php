<?php
/**
 * TRL Assessment Tool — Shortcode Template
 * Rendered by [trl_assessment] shortcode.
 */
if ( ! defined( 'ABSPATH' ) ) exit;
?>
<div id="trl-assessment-app">

  <!-- ═══════ HEADER ═══════ -->
  <div class="trl-header">
    <div class="trl-header-inner">
      <div class="trl-header-logo">⚙️</div>
      <div class="trl-header-titles">
        <h2>Technology Readiness Assessment Tool</h2>
        <p>National Technology Readiness Assessment Framework (NTRAF) · Office of the Principal Scientific Adviser, Govt. of India</p>
      </div>
      <div class="trl-header-badge">NTRAF v1.0 · December 2025</div>
    </div>
    <div class="trl-attribution">
      <span>An <strong><a href="https://ethinamane.com" target="_blank" rel="noopener">Ethinamane Foundation</a></strong> initiative ·</span>
      <span>Based on the <a href="https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf" target="_blank" rel="noopener">NTRAF Framework (PSA, Dec 2025)</a></span>
    </div>
  </div>

  <!-- ═══════ PROGRESS ═══════ -->
  <div class="trl-progress-wrap">
    <div class="trl-progress-inner">
      <div class="trl-steps" id="trl-progressSteps">
        <div class="trl-step active" id="trl-ps0"><div class="trl-step-num">1</div><div class="trl-step-label">Introduction</div></div>
        <div class="trl-step"        id="trl-ps1"><div class="trl-step-num">2</div><div class="trl-step-label">Tech Info</div></div>
        <div class="trl-step"        id="trl-ps2"><div class="trl-step-num">3</div><div class="trl-step-label">Pre-Assessment</div></div>
        <div class="trl-step"        id="trl-ps3"><div class="trl-step-num">4</div><div class="trl-step-label">Anticipated TRL</div></div>
        <div class="trl-step"        id="trl-ps4"><div class="trl-step-num">5</div><div class="trl-step-label">Detailed Criteria</div></div>
        <div class="trl-step"        id="trl-ps5"><div class="trl-step-num">✓</div><div class="trl-step-label">Results</div></div>
      </div>
    </div>
  </div>

  <div class="trl-main">

    <!-- ═══════════════════════ SCREEN 0: INTRO ═══════════════════════ -->
    <div class="trl-screen active" id="trl-screen-intro">
      <div class="trl-card">
        <div class="trl-card-header">
          <h3>Technology Readiness Level (TRL) Assessment</h3>
          <p>A structured, evidence-based evaluation of your technology's maturity — based on the National Technology Readiness Assessment Framework (NTRAF) developed by the Confederation of Indian Industry (CII) at the behest of the Office of the Principal Scientific Adviser to the Government of India.</p>
        </div>
        <div class="trl-card-body">
          <div class="trl-alert trl-alert-info">
            <span class="trl-alert-icon">ℹ️</span>
            <span>TRL was developed by NASA and adopted globally as the standard metric for technology maturity. This tool implements the NTRAF three-step methodology used for national R&amp;D funding decisions in India. Framework reference: <a href="https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf" target="_blank" rel="noopener">PSA NTRAF Document (Dec 2025)</a>.</span>
          </div>

          <h4 style="font-size:.92rem;color:var(--trl-blue-dark);margin-bottom:10px;">The TRL Scale (TRL 1 – 9)</h4>
          <div class="trl-scale">
            <div class="trl-block trl-b1">1<small>Basic Research</small></div>
            <div class="trl-block trl-b2">2<small>Feasibility Concept</small></div>
            <div class="trl-block trl-b3">3<small>Proof of Concept</small></div>
            <div class="trl-block trl-b4">4<small>Lab Validation</small></div>
            <div class="trl-block trl-b5">5<small>Relevant Env. Test</small></div>
            <div class="trl-block trl-b6">6<small>Prototype Demo</small></div>
            <div class="trl-block trl-b7">7<small>System Prototype</small></div>
            <div class="trl-block trl-b8">8<small>System Complete</small></div>
            <div class="trl-block trl-b9">9<small>System Operations</small></div>
          </div>

          <div class="trl-info-grid">
            <div class="trl-info-box">
              <h4>📋 Step 1 — Pre-Assessment (Level 0)</h4>
              <p>Score 9 indicators across Proof of Concept, Prototype Development, and Manufacturing/Commercialisation to estimate your initial TRL band.</p>
            </div>
            <div class="trl-info-box">
              <h4>🎯 Step 2 — Anticipated TRL (Level 1)</h4>
              <p>Answer top-level milestone questions from TRL 9 downward. The first "Yes" (with documentation) becomes your Anticipated TRL.</p>
            </div>
            <div class="trl-info-box">
              <h4>🔍 Step 3 — Detailed Criteria (Level 2)</h4>
              <p>Verify all readiness criteria for each TRL up to your Anticipated TRL. All <strong>Critical</strong> criteria must be met to achieve certification.</p>
            </div>
          </div>

          <div class="trl-alert trl-alert-warn">
            <span class="trl-alert-icon">⚠️</span>
            <span><strong>Pass / Fail Rule:</strong> If any <em>Critical</em> criterion for a given TRL is answered NO, the technology is pegged at TRL (n−1). Non-critical criteria are recorded for completeness but do not block certification.</span>
          </div>

          <div class="trl-btn-row" style="border-top:none;padding-top:0;margin-top:10px;">
            <span style="font-size:.8rem;color:#8a9aaa;">Estimated time: 15–25 minutes</span>
            <button class="trl-btn trl-btn-primary" onclick="trlApp.goTo(1)" type="button">Start Assessment →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════ SCREEN 1: TECH INFO ═══════════════════════ -->
    <div class="trl-screen" id="trl-screen-techinfo">
      <div class="trl-card">
        <div class="trl-card-header">
          <h3>Technology Information</h3>
          <p>Provide basic details about the technology being assessed. This information will appear in your final TRA report.</p>
        </div>
        <div class="trl-card-body">
          <div class="trl-form-group">
            <label for="trl-techName">Technology / Project Name *</label>
            <input type="text" id="trl-techName" placeholder="e.g., High-Efficiency Solar Cell with Perovskite Layer">
          </div>
          <div class="trl-form-row">
            <div class="trl-form-group">
              <label for="trl-orgName">Organization / Institution *</label>
              <input type="text" id="trl-orgName" placeholder="e.g., IIT Delhi / DRDO">
            </div>
            <div class="trl-form-group">
              <label for="trl-piName">Principal Investigator / Assessor *</label>
              <input type="text" id="trl-piName" placeholder="e.g., Dr. A. Sharma">
            </div>
          </div>
          <div class="trl-form-row">
            <div class="trl-form-group">
              <label for="trl-sector">Technology Domain / Sector</label>
              <select id="trl-sector">
                <option value="general">General / Hardware / Engineering</option>
                <option value="healthcare">Healthcare &amp; Pharmaceuticals</option>
                <option value="software">Software / Digital / AI</option>
                <option value="energy">Energy &amp; Clean Technology</option>
                <option value="aerospace">Aerospace &amp; Defence</option>
                <option value="agriculture">Agriculture &amp; Food Technology</option>
                <option value="materials">Advanced Materials</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div class="trl-form-group">
              <label for="trl-assessDate">Assessment Date</label>
              <input type="date" id="trl-assessDate">
            </div>
          </div>
          <div class="trl-form-group">
            <label for="trl-techDesc">Brief Technology Description</label>
            <textarea id="trl-techDesc" placeholder="Describe the technology, its primary application, and current development stage in 2–4 sentences."></textarea>
          </div>
          <div class="trl-form-group">
            <label for="trl-cteName">Critical Technology Element (CTE) being assessed</label>
            <input type="text" id="trl-cteName" placeholder="e.g., Perovskite absorber layer stability under UV exposure">
            <small>A technology element is "critical" if it is new/novel and critical to the project's success. TRL assessments are typically performed per CTE.</small>
          </div>
          <div class="trl-btn-row">
            <button class="trl-btn trl-btn-secondary" onclick="trlApp.goTo(0)" type="button">← Back</button>
            <button class="trl-btn trl-btn-primary"   onclick="trlApp.goTo(2)" type="button">Continue: Pre-Assessment →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════ SCREEN 2: LEVEL 0 ═══════════════════════ -->
    <div class="trl-screen" id="trl-screen-level0">
      <div class="trl-card">
        <div class="trl-card-header">
          <h3>Step 1 — Pre-Assessment (Level 0)</h3>
          <p>Select all indicators below that currently apply to your technology. Your total score estimates which TRL band your technology falls in.</p>
        </div>
        <div class="trl-card-body">
          <div class="trl-alert trl-alert-info">
            <span class="trl-alert-icon">📊</span>
            <span>Check every indicator your technology has achieved. Each carries a weighted score. The aggregate maps to a TRL band (1–3, 4–6, or 7–9).</span>
          </div>

          <!-- GROUP A -->
          <div class="trl-indicator-group">
            <div class="trl-indicator-group-title trl-poc-title">🔬 A — Proof of Concept (TRL 1–3)</div>
            <label class="trl-indicator-item" id="trl-ind-wrap-0">
              <input type="checkbox" class="trl-ind-cb" data-score="5" data-idx="0" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Minimal evidence of a theoretical concept or basic principles has been established</span></div>
              <div class="trl-indicator-score">+5 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-1">
              <input type="checkbox" class="trl-ind-cb" data-score="7" data-idx="1" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Some initial feasibility analysis has been conducted</span></div>
              <div class="trl-indicator-score">+7 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-2">
              <input type="checkbox" class="trl-ind-cb" data-score="10" data-idx="2" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Clear proof of concept has been demonstrated (experiments/simulations confirming feasibility)</span></div>
              <div class="trl-indicator-score">+10 pts</div>
            </label>
          </div>

          <!-- GROUP B -->
          <div class="trl-indicator-group">
            <div class="trl-indicator-group-title trl-proto-title">🛠️ B — Prototype Development (TRL 4–6)</div>
            <label class="trl-indicator-item" id="trl-ind-wrap-3">
              <input type="checkbox" class="trl-ind-cb" data-score="12" data-idx="3" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Early-stage prototype development is underway with some measurable progress</span></div>
              <div class="trl-indicator-score">+12 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-4">
              <input type="checkbox" class="trl-ind-cb" data-score="16" data-idx="4" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Ongoing development with a functional prototype demonstrating core capabilities</span></div>
              <div class="trl-indicator-score">+16 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-5">
              <input type="checkbox" class="trl-ind-cb" data-score="20" data-idx="5" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Advanced prototype demonstrating key functionalities has been built and tested</span></div>
              <div class="trl-indicator-score">+20 pts</div>
            </label>
          </div>

          <!-- GROUP C -->
          <div class="trl-indicator-group">
            <div class="trl-indicator-group-title trl-mfg-title">🏭 C — Manufacturing / Commercialisation (TRL 7–9)</div>
            <label class="trl-indicator-item" id="trl-ind-wrap-6">
              <input type="checkbox" class="trl-ind-cb" data-score="23" data-idx="6" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Initial stages of planning for manufacturing and commercialisation have commenced</span></div>
              <div class="trl-indicator-score">+23 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-7">
              <input type="checkbox" class="trl-ind-cb" data-score="27" data-idx="7" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Manufacturing processes have been initiated but are not yet at production scale</span></div>
              <div class="trl-indicator-score">+27 pts</div>
            </label>
            <label class="trl-indicator-item" id="trl-ind-wrap-8">
              <input type="checkbox" class="trl-ind-cb" data-score="30" data-idx="8" onchange="trlApp.updateScore()">
              <div class="trl-indicator-text"><span>Full-scale manufacturing is underway with established, validated processes</span></div>
              <div class="trl-indicator-score">+30 pts</div>
            </label>
          </div>

          <div class="trl-score-display" id="trl-scoreDisplay">
            <div>
              <div class="trl-score-num" id="trl-scoreNum">0</div>
              <div class="trl-score-label">Total Score (max 130)</div>
            </div>
            <div style="flex:1;padding:0 18px;">
              <div style="background:rgba(255,255,255,.2);border-radius:6px;overflow:hidden;height:10px;">
                <div id="trl-scoreBar" style="height:100%;background:#4af;border-radius:6px;width:0%;transition:width .4s;"></div>
              </div>
            </div>
            <div class="trl-score-band">
              <span>Estimated Band</span>
              <strong id="trl-scoreBand">—</strong>
            </div>
          </div>

          <div class="trl-btn-row">
            <button class="trl-btn trl-btn-secondary" onclick="trlApp.goTo(1)" type="button">← Back</button>
            <button class="trl-btn trl-btn-primary"   onclick="trlApp.goTo(3)" type="button">Continue: Anticipated TRL →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════ SCREEN 3: LEVEL 1 ═══════════════════════ -->
    <div class="trl-screen" id="trl-screen-level1">
      <div class="trl-card">
        <div class="trl-card-header">
          <h3>Step 2 — Anticipated TRL (Level 1 Questions)</h3>
          <p>Answer the top-level milestone question for each TRL, starting from TRL 9 downward. The <strong>highest TRL for which you can answer YES</strong> (with supporting documentation) is your Anticipated TRL.</p>
        </div>
        <div class="trl-card-body">
          <div class="trl-alert trl-alert-warn">
            <span class="trl-alert-icon">📌</span>
            <span>Answer <strong>YES</strong> only if you have actual supporting documentation available. Answering YES without evidence will not satisfy the Level 2 verification stage.</span>
          </div>
          <div id="trl-level1Questions"></div>
          <div id="trl-anticipatedResult" style="display:none;" class="trl-alert trl-alert-success">
            <span class="trl-alert-icon">✅</span>
            <span id="trl-anticipatedText"></span>
          </div>
          <div class="trl-btn-row">
            <button class="trl-btn trl-btn-secondary" onclick="trlApp.goTo(2)" type="button">← Back</button>
            <button class="trl-btn trl-btn-primary" id="trl-toLevel2Btn" onclick="trlApp.goToLevel2()" disabled type="button">Continue: Detailed Criteria →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════ SCREEN 4: LEVEL 2 ═══════════════════════ -->
    <div class="trl-screen" id="trl-screen-level2">
      <div class="trl-card">
        <div class="trl-card-header">
          <h3>Step 3 — Detailed Readiness Criteria (Level 2)</h3>
          <p id="trl-level2Header">Answer all criteria for each TRL level up to your Anticipated TRL. All <strong style="color:var(--trl-critical)">Critical (C)</strong> criteria must be answered YES to certify that TRL.</p>
        </div>
        <div class="trl-card-body">
          <div class="trl-legend">
            <div class="trl-legend-item"><div class="trl-legend-dot" style="background:var(--trl-critical);"></div> Critical — must be YES to pass</div>
            <div class="trl-legend-item"><div class="trl-legend-dot trl-cat-badge trl-cat-T" style="width:auto;height:auto;border-radius:4px;padding:0 6px;font-size:.65rem;font-weight:700;">T</div> Technology</div>
            <div class="trl-legend-item"><div class="trl-legend-dot trl-cat-badge trl-cat-M" style="width:auto;height:auto;border-radius:4px;padding:0 6px;font-size:.65rem;font-weight:700;">M</div> Manufacturing</div>
            <div class="trl-legend-item"><div class="trl-legend-dot trl-cat-badge trl-cat-P" style="width:auto;height:auto;border-radius:4px;padding:0 6px;font-size:.65rem;font-weight:700;">P</div> Programmatic / Quality</div>
          </div>
          <div id="trl-level2Sections"></div>
          <div class="trl-btn-row">
            <button class="trl-btn trl-btn-secondary" onclick="trlApp.goTo(3)" type="button">← Back</button>
            <button class="trl-btn trl-btn-primary"   onclick="trlApp.goToResults()" type="button">View Results →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════ SCREEN 5: RESULTS ═══════════════════════ -->
    <div class="trl-screen" id="trl-screen-results">
      <div id="trl-resultsContent"></div>
      <div class="trl-btn-row" style="border:none;margin-top:0;">
        <button class="trl-btn trl-btn-secondary" onclick="trlApp.goTo(4)" type="button">← Back to Assessment</button>
        <div style="display:flex;gap:10px;">
          <button class="trl-btn trl-btn-print" onclick="window.print()" type="button">🖨️ Print / Save PDF</button>
          <button class="trl-btn trl-btn-primary" onclick="trlApp.restartAssessment()" type="button">↺ New Assessment</button>
        </div>
      </div>
    </div>

  </div><!-- /.trl-main -->
</div><!-- /#trl-assessment-app -->
