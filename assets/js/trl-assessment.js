/**
 * TRL Assessment Tool — Frontend JS v0.1
 * Ethinamane Foundation | https://ethinamane.com
 * Based on NTRAF (National Technology Readiness Assessment Framework), Dec 2025
 * PSA Reference: https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf
 */
(function () {
  'use strict';

  // ═══════════════════════════════════════════════════════════════════
  //  DATA: TRL DEFINITIONS
  // ═══════════════════════════════════════════════════════════════════
  const TRL_DEFS = [
    null,
    { stage: 'Basic Technology Research',       def: 'Basic principles observed and reported',                                           color: '#c0392b' },
    { stage: 'Research to Prove Feasibility',   def: 'Technology concept formulated',                                                    color: '#e74c3c' },
    { stage: 'Research to Prove Feasibility',   def: 'Experimental proof of concept',                                                    color: '#e67e22' },
    { stage: 'Technology Demonstration',        def: 'Component and/or system validation in lab',                                         color: '#f39c12' },
    { stage: 'Technology Demonstration',        def: 'Laboratory scale, similar system validation in relevant environment',               color: '#e9b84d' },
    { stage: 'Technology Demonstration',        def: 'Engineering/pilot-scale prototype demonstrated in relevant environment',            color: '#8bc34a' },
    { stage: 'System Commissioning',            def: 'Full scale system prototype demonstration in operational environment',              color: '#27ae60' },
    { stage: 'System Commissioning',            def: 'System complete and qualified through test and demonstration',                     color: '#16a085' },
    { stage: 'System Operations',               def: 'Actual system proven in operational environment over full range of expected conditions', color: '#1abc9c' },
  ];

  // ═══════════════════════════════════════════════════════════════════
  //  DATA: LEVEL 1 — TOP-LEVEL QUESTIONS (TRL 9 DOWN TO 1)
  // ═══════════════════════════════════════════════════════════════════
  const LEVEL1 = [
    { trl: 9, q: 'Has the actual system successfully operated over the full range of conditions in the operational environment?', doc: 'Operational Environment Testing Report — data and findings from testing the actual system in various operational conditions, demonstrating successful operation.' },
    { trl: 8, q: 'Has the actual system successfully operated in a limited operational environment?', doc: 'Limited Operational Environment Testing Report — data and findings from testing the actual system in specific operational conditions to validate its performance.' },
    { trl: 7, q: 'Has the full-scale system prototype successfully been demonstrated in a relevant operational environment?', doc: 'Full-Scale System Prototype Demonstration Report — documents the successful demonstration of the full-scale system prototype in a relevant operational environment, including performance metrics and results.' },
    { trl: 6, q: 'Has the engineering/pilot-scale prototype been demonstrated in a relevant environment?', doc: 'Engineering/Pilot-Scale Prototype Demonstration Report — details on the successful demonstration of the engineering or pilot-scale prototype in an applicable environment, highlighting key performance aspects.' },
    { trl: 5, q: 'Has the laboratory-scale prototype been validated in a relevant environment?', doc: 'Laboratory-Scale Prototype Validation Report — data and outcomes of validating the laboratory-scale prototype in an environment relevant to its intended application.' },
    { trl: 4, q: 'Has the component / system been validated in a laboratory setting?', doc: 'Component/System Validation Report — data and findings related to the validation of individual components or the entire system in a controlled laboratory setting.' },
    { trl: 3, q: 'Has the proof of concept been demonstrated in a simulated environment?', doc: "Proof of Concept Simulation Report — details about the simulation methodology, data sources, results, analysis, conclusions, and recommendations for the demonstrated concept's feasibility." },
    { trl: 2, q: 'Has the technical solution for the system and/or process concept been formulated?', doc: 'Technical Solution Formulation Document — outline the proposed technical solution, including architecture, design, and key components. Provide a clear description of how the solution addresses the identified problem with diagrams.' },
    { trl: 1, q: 'Have the basic technology and principles been observed and reported?', doc: 'Research Observation Report with supporting Literature Review and Research Findings.' },
  ];

  // ═══════════════════════════════════════════════════════════════════
  //  DATA: LEVEL 2 — DETAILED CRITERIA (All TRL 1–9)
  // ═══════════════════════════════════════════════════════════════════
  const LEVEL2 = {
    1: [
      { cat:'T', critical:true,  q:'Paper studies confirm basic principles',                                      doc:'Literature Review, Scientific Papers Confirming Principles' },
      { cat:'T', critical:true,  q:'Research hypothesis has been formulated',                                    doc:'Hypothesis Formulation Documentation' },
      { cat:'P', critical:true,  q:'Key stakeholders are identified (sponsor, funding source, interested parties)', doc:'Stakeholder Identification and Communication Records' },
      { cat:'T', critical:false, q:'Do rough calculations support the concept?',                                 doc:'Preliminary calculations and supporting data' },
      { cat:'T', critical:false, q:'Physical laws and assumptions used in new technologies are defined',          doc:'Assumption Documentation, Laws and Principles Applied' },
      { cat:'P', critical:false, q:'Initial scientific observations reported in journals/conference proceedings/technical reports', doc:'Published Observations and Technical Report' },
      { cat:'T', critical:false, q:'Basic scientific principles observed',                                       doc:'Scientific Observations and Findings' },
      { cat:'T', critical:false, q:'Basic characterisation data exists',                                         doc:'Characterisation Data and Initial Observations' },
      { cat:'P', critical:false, q:'Research team and facility/lab identified for conducting research',          doc:'Research Team and research facility/lab Identification' },
    ],
    2: [
      { cat:'T', critical:true,  q:'Potential application(s) for the system or component have been identified',  doc:'Application Identification and Feasibility Study conducted and recorded' },
      { cat:'T', critical:true,  q:'Paper studies show that the application(s) is/are technically feasible',     doc:'Feasibility Studies and Supporting Research' },
      { cat:'T', critical:true,  q:'An apparent theoretical or empirical design solution has been identified',   doc:'Design Identification and Documentation' },
      { cat:'T', critical:true,  q:'Expected performance predictions of each technological element documented (based on shortlisted scientific principles)', doc:'Performance Predictions and Documentation' },
      { cat:'P', critical:true,  q:'Qualitative idea of risk areas (cost, schedule, performance) documented',    doc:'Document related to quality assessment and performance measurement' },
      { cat:'P', critical:true,  q:'Rough idea of how to market the technology (target audience, discovery channels) documented', doc:'Rough Marketing Strategy and Audience Identification' },
      { cat:'P', critical:false, q:'Customer/end user identified',                                               doc:'Customer Identification Documentation' },
      { cat:'P', critical:false, q:'Known what system/programme the technology will support',                    doc:'Identification of relevant system and its documentation' },
      { cat:'T', critical:false, q:'Desktop environment specifications documented',                              doc:'Desktop Environment Specifications Documentation' },
      { cat:'P', critical:false, q:'Customer expresses interest in the application',                             doc:'Customer Interest and Communication Records' },
      { cat:'T', critical:false, q:'Initial analysis identifies what major functions need to be performed',      doc:'Preliminary Function Analysis and Documentation' },
      { cat:'P', critical:false, q:'System architecture defined in terms of major functions to be performed',    doc:'System Architecture Documentation' },
      { cat:'T', critical:false, q:'Rigorous analytical studies confirm basic principles',                       doc:'Analytical Studies Reports' },
      { cat:'P', critical:false, q:'Analytical studies reported in journals/conference proceedings/technical reports', doc:'Analytical Studies Publications and Reports' },
      { cat:'T', critical:false, q:'Individual parts of the technology work (no real attempt at integration)',   doc:'Individual Component Testing Records' },
      { cat:'P', critical:false, q:'Investment strategy sheet (cost, plan) prepared',                            doc:'Sheet containing costing and planning' },
      { cat:'P', critical:false, q:'Capabilities and limitations of researchers and research facilities are known', doc:'Researcher and Facility Assessment Documentation' },
      { cat:'T', critical:false, q:'Experiments required for feasibility are identified',                        doc:'Experiment Details Documentation' },
    ],
    3: [
      { cat:'T', critical:true,  q:'Predictions of elements/components of technology validated by Analytical and/or Experimental Studies', doc:'Predictions Validation Records' },
      { cat:'P', critical:true,  q:'Preliminary system performance characteristics and measures have been identified and estimated', doc:'Preliminary System Performance Characteristics Documentation' },
      { cat:'T', critical:true,  q:'Laboratory experiments verify the feasibility of the application',           doc:'Feasibility Verification Through Laboratory Experiments and Reports' },
      { cat:'T', critical:true,  q:'Predictions of elements of technology capability validated by Laboratory Experiments', doc:'Predictions Validation Through Laboratory Experiments, documented results and reports' },
      { cat:'T', critical:true,  q:'Cross-technology effects (if any) have begun to be identified',              doc:'Cross-Technology Effect Identification; reports outline how different technologies or components may interact' },
      { cat:'T', critical:true,  q:'Performance Metrics for the system have been established',                   doc:'Performance Metrics Documentation' },
      { cat:'P', critical:true,  q:'Scaling studies have been started',                                          doc:'Documentation of Scaling of Technology' },
      { cat:'T', critical:true,  q:'The individual components have been tested at a laboratory scale',           doc:'Testing of Components and Their Results' },
      { cat:'T', critical:true,  q:"Overall system requirements for the end user's application are known",      doc:'System Requirements Documentation' },
      { cat:'P', critical:false, q:'Some key process and safety requirements for developing the technology are identified', doc:'Key Process and Safety Requirement Identification' },
      { cat:'T', critical:false, q:'Science is known to the extent that mathematical and/or computer models and simulations are possible', doc:'Mathematical/Computer Models and Simulation Plans' },
      { cat:'M', critical:false, q:'Only basic laboratory research equipment used to verify physical principles (no system components)', doc:'Equipment Verification Records' },
      { cat:'P', critical:false, q:'Customer representative identified to work with development team',            doc:'Customer Representative Identification and Communication' },
      { cat:'P', critical:false, q:'Voice of Customer understood and documented',                                doc:'Document Customer Feedback or Inputs' },
      { cat:'T', critical:false, q:'Paper studies indicate that system components ought to work together',       doc:'Research Papers and Articles' },
      { cat:'M', critical:false, q:'Current manufacturability concepts assessed',                                doc:'Manufacturability Assessment Record and Documentation' },
      { cat:'M', critical:false, q:'Sources of key components for laboratory testing identified',                doc:'Identification of Key Component Sourcing Documented' },
      { cat:'T', critical:false, q:'Scientific feasibility fully demonstrated',                                  doc:'Demonstration Results and Reports' },
      { cat:'T', critical:false, q:'Analysis of present state of the art shows that technology fills a need',    doc:'Documentation of Technology Fit for Purpose' },
      { cat:'P', critical:false, q:'Risk mitigation strategies identified',                                      doc:'Risk Management Plan and Strategy Documented' },
      { cat:'P', critical:false, q:'Rudimentary best-value analysis performed (not including cost factors)',     doc:'Best Value Analysis Records' },
    ],
    4: [
      { cat:'M', critical:true,  q:'Piece parts and components in pre-production form exist',                    doc:'Pre-Production Component Documentation' },
      { cat:'T', critical:true,  q:'Modelling and Simulation used to simulate some components and interfaces between components', doc:'Simulation Reports, Interface Compatibility Report' },
      { cat:'P', critical:true,  q:'System performance metrics established and subsystem/component requirements derived from system metrics', doc:'Performance Metric Documentation and List of Components' },
      { cat:'M', critical:true,  q:'Available components assembled into system breadboard',                      doc:'System Breadboard Assembly Documentation' },
      { cat:'T', critical:true,  q:'Laboratory experiments with available components show that they work together', doc:'Lab Experiment Reports' },
      { cat:'T', critical:true,  q:'Technology demonstrates basic functionality in simplified/simulated environment', doc:'Basic Functionality Demonstration Reports' },
      { cat:'M', critical:true,  q:'Key manufacturing processes identified and assessed in laboratory',           doc:'Manufacturing Process Assessment Report' },
      { cat:'T', critical:true,  q:'Low-fidelity technology "system" integration and engineering completed in a lab environment', doc:'Simplified Overview of the Integration Between Different Components or Systems' },
      { cat:'P', critical:true,  q:'Preliminary Failure Mode and Effects Analysis (FMEA) or Risk Waterfall analysis performed', doc:'Risk Analysis Report' },
      { cat:'T', critical:false, q:'Cross-technology issues (if any) have been fully identified',                doc:'Cross-Technology Issue Identification Documentation' },
      { cat:'M', critical:false, q:'Laboratory components tested are surrogates for system components',          doc:'Laboratory Component Testing Documentation and Reports' },
      { cat:'T', critical:false, q:'Analysis completed to establish component compatibility',                    doc:'Component Compatibility Report' },
      { cat:'P', critical:false, q:'Science and Technology exit criteria established (understood, documented, agreed upon by sponsor)', doc:'Relevant Documents' },
      { cat:'M', critical:false, q:'Scalable technology prototypes have been produced',                          doc:'Scalable Prototype Documentation' },
      { cat:'P', critical:false, q:'Draft conceptual designs documented',                                        doc:'Conceptual Design Documentation' },
      { cat:'M', critical:false, q:'Design techniques identified/defined for small-application analysis/simulation', doc:'Design Technique Documentation' },
      { cat:'P', critical:false, q:'Initial cost drivers identified',                                            doc:'Costs Documents and Drivers of Cost' },
      { cat:'M', critical:false, q:'Integration studies have been started',                                      doc:'Report on Study Conducted on Integration of Components' },
      { cat:'P', critical:false, q:'Scaling documents and diagrams of technology completed',                     doc:'Reports and Documents Related to Scaling' },
      { cat:'M', critical:false, q:'Mitigation strategies identified to address manufacturability/producibility shortfalls', doc:'Mitigation Strategy Documentation' },
      { cat:'P', critical:false, q:'Integrated Product Team (IPT) formally established with charter',            doc:'IPT Charter Document' },
      { cat:'P', critical:false, q:'Technology availability dates established',                                  doc:'Relevant Documents' },
    ],
    5: [
      { cat:'T', critical:true,  q:'Interfaces between components/subsystems are realistic (Breadboard with realistic interfaces)', doc:'Interface Realism Documentation' },
      { cat:'T', critical:true,  q:'High-fidelity lab integration of system completed and lab-scale prototype created; ready for test in realistic/simulated environments', doc:'High-Fidelity Lab Integration Documentation' },
      { cat:'M', critical:true,  q:'Initial assessment of assembly needs performed',                             doc:'Assembly Need Assessment' },
      { cat:'P', critical:true,  q:'Value analysis includes life-cycle cost analysis',                           doc:'Value Analysis with Life-Cycle Cost Documentation' },
      { cat:'T', critical:false, q:'Cross-technology effects (if any) identified and established through analysis', doc:'Cross-Technology Effect Identified and Established, Documented and Reported' },
      { cat:'M', critical:false, q:'Pre-production hardware available',                                          doc:'Pre-Production Hardware Availability Documentation' },
      { cat:'M', critical:false, q:'Trade studies and lab experiments define key manufacturing processes',        doc:'Trade Study and Experiment Documentation' },
      { cat:'M', critical:false, q:'Tooling and machines demonstrated in lab',                                   doc:'Tooling and Machine Demonstration Documentation' },
      { cat:'P', critical:false, q:'Form, fit, and function for application addressed in conjunction with end user development staff', doc:'Related Document' },
      { cat:'T', critical:false, q:'Fidelity of system mock-up improves from breadboard to brassboard',          doc:'Mock-Up Fidelity Improvement Documentation' },
      { cat:'M', critical:false, q:'Quality and reliability considered, but target levels not yet established',   doc:'Quality and Reliability Assessment' },
      { cat:'P', critical:false, q:'Draft Systems Engineering Master Plan (SEMP) completed',                     doc:'Master Plan Document' },
      { cat:'P', critical:false, q:'Draft Test & Evaluation Master Plan (TEMP) completed',                       doc:'Report of Test Conducted' },
    ],
    6: [
      { cat:'T', critical:true,  q:'Cross-technology issue measurement and performance characteristic validations completed', doc:'Cross-Technology Issue Measurement and Validation Documentation' },
      { cat:'T', critical:true,  q:'Operating environment for the eventual system is known and documented',       doc:'Operating and Reliability Document' },
      { cat:'T', critical:true,  q:'Representative model/prototype tested in high-fidelity lab/simulated operational environment', doc:'Representative Model Document' },
      { cat:'T', critical:true,  q:'Realistic environment (outside the lab, but not the eventual operating environment) tested', doc:'Realistic Environment Testing Documentation' },
      { cat:'M', critical:true,  q:'Critical manufacturing processes prototyped',                                doc:'CMP Documentation' },
      { cat:'P', critical:true,  q:'Technology Transition Agreement coordinated and approved by end user',        doc:'Architecture, Functional and Non-Functional Requirements, Hardware/Software Specifications, Security, Testing, Deployment, and Maintenance Guidelines' },
      { cat:'P', critical:true,  q:'Technology "system" specification complete',                                  doc:'Related Report' },
      { cat:'P', critical:true,  q:'Final Technical Report completed',                                           doc:'Final Report' },
      { cat:'M', critical:true,  q:'Production issues identified and major ones resolved',                       doc:'Production Issue Identification and Resolution Documentation' },
      { cat:'T', critical:true,  q:'Engineering feasibility fully demonstrated',                                  doc:"Assessment and Testing of Project's Engineering Feasibility Report" },
      { cat:'P', critical:true,  q:'Final Transition Plan with Business Case prepared',                          doc:'Strategy and Justification for Transitioning Project or System to its Final Operational State' },
      { cat:'M', critical:false, q:'Quality and reliability levels on manufacturing established',                 doc:'Standard Quality Documentation' },
      { cat:'P', critical:false, q:'Collection of actual maintainability, reliability, and supportability data started', doc:'Data Collection for Maintenance and Reliability' },
      { cat:'M', critical:false, q:'Investment needs for process and tooling determined',                         doc:'Investment Needs Documentation' },
      { cat:'P', critical:false, q:'Final Test & Evaluation Master Plan (TEMP) completed',                        doc:'Final Test and Master Evaluation Master Plan Document' },
      { cat:'P', critical:false, q:'Final Systems Engineering Master Plan (SEMP) completed',                     doc:'Related Document' },
      { cat:'M', critical:false, q:'Production demonstrations complete',                                         doc:'Production Demonstration Documentation' },
    ],
    7: [
      { cat:'M', critical:true,  q:'Materials and manufacturing processes and procedures initially demonstrated',  doc:'Procedures and Outcomes of Testing and Validating Materials and Manufacturing Processes' },
      { cat:'T', critical:true,  q:'Technology or system tested in relevant operational environment (but not the eventual platform, e.g., test-bed aircraft)', doc:'Procedures and Results of Testing a System or Product in its Intended Operational Environment' },
      { cat:'M', critical:true,  q:'Materials, processes, methods, and design techniques moderately developed and verified', doc:'Documentation on Moderately Developed Materials, Processes, Methods, and Design Techniques' },
      { cat:'T', critical:true,  q:'Components are representative of production components',                      doc:'Report on How a Selected Component Accurately Represents the Characteristics and Performance of the Larger System' },
      { cat:'T', critical:true,  q:'Fully integrated prototype demonstrated in actual or simulated operational environment', doc:'Records the Procedures, Results, and Evaluations of a Fully Integrated Prototype Validating its Functionality and Performance in Real-World Context' },
      { cat:'P', critical:true,  q:'Safety/Adverse effects issues have been identified and mitigated',            doc:'Compile Information on Potential Hazards, Safety Measures, and Adverse Effects; Risk Management for Regulatory Compliance' },
      { cat:'M', critical:false, q:'Pre-production hardware is available (quantities may be limited)',            doc:'Confirms Availability of Hardware Components Before Production Phase' },
      { cat:'M', critical:false, q:'Production planning is complete',                                            doc:'Strategies, Schedules, and Processes for Efficiently Manufacturing Products' },
      { cat:'T', critical:false, q:'Most functionality available for demonstration in simulated operational environment', doc:'Report on Availability and Performance of System in Simulated Operational Setting' },
      { cat:'M', critical:false, q:'Prototype improves to pre-production quality',                               doc:'Report on Measures and Strategies to Enhance Quality Before Full-Scale Production' },
      { cat:'T', critical:false, q:'System prototype successfully tested in a field environment',                 doc:'Records Procedures, Observations, and Outcomes of Testing System in Intended Field' },
      { cat:'M', critical:false, q:'Ready for Low Rate Initial Production (LRIP)',                               doc:'Criteria and Preparations Necessary for Low-Rate Initial Production Phase' },
    ],
    8: [
      { cat:'T', critical:true,  q:'Technology/system form, fit, and function has been demonstrated in operational environment', doc:'Replacement or Alternative Component/System Maintains Same Form, Fit, and Function as Original' },
      { cat:'M', critical:true,  q:'Manufacturing processes demonstrate acceptable yield and producibility levels', doc:'Manufacturing Process Documentation' },
      { cat:'T', critical:true,  q:'All functionality demonstrated in simulated operational environment',         doc:'Record Procedures, Results, and Findings of Demonstrating Functionality and Performance in Simulated Operational Setting' },
      { cat:'M', critical:true,  q:'All materials are in production and readily available',                      doc:'Availability of Materials Documentation' },
      { cat:'T', critical:true,  q:'System qualified through test and evaluation on actual platform (DT&E completed); system meets specifications', doc:'System Qualification Documentation including Test Protocols, Test Results, Inspection Reports, Validation Procedures, and Compliance Records' },
      { cat:'M', critical:false, q:'Cost estimates are within 125% of cost goals',                               doc:'Calculations and Explanations of Projected Costs' },
      { cat:'P', critical:false, q:'Most training documentation completed and under configuration control',       doc:'Documentation on Management and Oversight of Training Materials' },
      { cat:'P', critical:false, q:'Most maintenance documentation completed and under configuration control',    doc:'Maintenance Documentation Control' },
      { cat:'M', critical:false, q:'Ready for Full Rate Production',                                             doc:'Criteria, Assessments, and Preparations Necessary to Determine Production Readiness' },
    ],
    9: [
      { cat:'T', critical:true,  q:'System/technology functions as defined in Operational Concept document',     doc:'Record of System/Project in Alignment with Operational Concept, meeting Intended Operational Requirements, Goals, and Specifications' },
      { cat:'M', critical:true,  q:'Design is stable; few or no design changes required',                       doc:'Documentation of Strategies Integrating Cost-Effectiveness into Planning, Development, and Execution of the Project' },
      { cat:'T', critical:true,  q:'System has been installed and deployed in the intended operational environment', doc:'Instructions Guiding Deployment into Production Environment; Detailed Steps, Configurations, and Considerations for Smooth Transition' },
      { cat:'T', critical:true,  q:'Actual system fully demonstrated in operational conditions',                  doc:'Comprehensive Record of Procedures, Results, and Findings of Complete Demonstration of System Functionality under Real-World or Simulated Conditions' },
      { cat:'T', critical:true,  q:'Operational Test and Evaluation (OT&E) completed',                          doc:'Test Plans, Test Results, Findings, Recommendations, and Corrective Actions or Follow-Up Steps Based on OT&E Outcomes' },
      { cat:'P', critical:true,  q:'All documentation completed and compliant with established standards/regulations', doc:'Checklists, Sign-Off Sheets, or Formal Reports Indicating All Necessary Documents Have Been Prepared, Reviewed, and Are in Compliance' },
      { cat:'M', critical:false, q:'Cost estimates are within 110% of cost goals or cost goals are met',         doc:'Cost Estimate Compliance Documentation including Cost Estimates, Budget Allocations, Financial Reports' },
      { cat:'M', critical:false, q:'Affordability issues built into initial production and evolutionary acquisition milestones', doc:'Affordability Integration Documentation' },
      { cat:'P', critical:false, q:'Training Plan has been implemented',                                         doc:'Records and Details Related to Execution of Training Plan' },
      { cat:'M', critical:false, q:'All manufacturing processes controlled to 6-sigma or appropriate quality level', doc:'Documentation for Process Workflows, Quality Control Measures, Standard Operating Procedures' },
      { cat:'M', critical:false, q:'Stable production achieved',                                                 doc:'Data on Production Processes, Quality Control Measures, and Performance Metrics' },
    ],
  };

  // ═══════════════════════════════════════════════════════════════════
  //  STATE
  // ═══════════════════════════════════════════════════════════════════
  let state = {
    currentScreen:  0,
    preScore:       0,
    level1Answers:  {},
    anticipatedTRL: null,
    level2Answers:  {},
    certifiedTRL:   null,
    saved:          false,
  };

  // ═══════════════════════════════════════════════════════════════════
  //  HELPERS — scoped DOM queries
  // ═══════════════════════════════════════════════════════════════════
  const app = document.getElementById('trl-assessment-app');
  function $(sel) { return app ? app.querySelector(sel) : null; }
  function $$(sel) { return app ? Array.from(app.querySelectorAll(sel)) : []; }

  // ═══════════════════════════════════════════════════════════════════
  //  NAVIGATION
  // ═══════════════════════════════════════════════════════════════════
  const SCREENS  = ['trl-screen-intro','trl-screen-techinfo','trl-screen-level0','trl-screen-level1','trl-screen-level2','trl-screen-results'];
  const STEP_IDS = ['trl-ps0','trl-ps1','trl-ps2','trl-ps3','trl-ps4','trl-ps5'];

  function goTo(n) {
    SCREENS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('active', i === n);
    });
    STEP_IDS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('active', 'done');
      if (i < n) el.classList.add('done');
      else if (i === n) el.classList.add('active');
    });
    state.currentScreen = n;
    if (app) app.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (n === 3) renderLevel1();
    if (n === 5) { computeCertifiedTRL(); renderResults(); saveAssessmentToDB(); }
  }

  function goToLevel2() {
    computeAnticipated();
    renderLevel2();
    goTo(4);
  }

  function goToResults() { goTo(5); }

  function restartAssessment() {
    state = { currentScreen: 0, preScore: 0, level1Answers: {}, anticipatedTRL: null, level2Answers: {}, certifiedTRL: null, saved: false };
    $$('.trl-ind-cb').forEach(cb => { cb.checked = false; });
    updateScore();
    goTo(0);
  }

  // ═══════════════════════════════════════════════════════════════════
  //  LEVEL 0 — SCORING
  // ═══════════════════════════════════════════════════════════════════
  function updateScore() {
    let total = 0;
    $$('.trl-ind-cb').forEach((cb, i) => {
      const wrap = document.getElementById('trl-ind-wrap-' + i);
      if (cb.checked) { total += parseInt(cb.dataset.score, 10); if (wrap) wrap.classList.add('checked'); }
      else { if (wrap) wrap.classList.remove('checked'); }
    });
    state.preScore = total;
    const scoreNum = document.getElementById('trl-scoreNum');
    const scoreBar = document.getElementById('trl-scoreBar');
    const scoreBand = document.getElementById('trl-scoreBand');
    if (scoreNum) scoreNum.textContent = total;
    if (scoreBar) scoreBar.style.width = Math.round(total / 130 * 100) + '%';
    let band;
    if (total <= 22)      band = 'TRL 1–3';
    else if (total <= 70) band = 'TRL 4–6';
    else                  band = 'TRL 7–9';
    if (scoreBand) scoreBand.textContent = band;
  }

  // ═══════════════════════════════════════════════════════════════════
  //  LEVEL 1 — RENDER & LOGIC
  // ═══════════════════════════════════════════════════════════════════
  function renderLevel1() {
    const container = document.getElementById('trl-level1Questions');
    if (!container) return;
    container.innerHTML = '';
    LEVEL1.forEach(item => {
      const def = TRL_DEFS[item.trl];
      const ans = state.level1Answers[item.trl];
      const card = document.createElement('div');
      card.className = 'trl-question-card' + (ans === 'yes' ? ' answered-yes' : ans === 'no' ? ' answered-no' : '');
      card.id = 'trl-l1card-' + item.trl;
      card.innerHTML = `
        <div class="trl-q-header">
          <div class="trl-badge" style="background:${def.color}">TRL${item.trl}</div>
          <div class="trl-q-info">
            <h4>${def.stage}</h4>
            <p>${def.def}</p>
          </div>
        </div>
        <div class="trl-q-body">${item.q}</div>
        <div class="trl-q-doc"><strong>Required Documentation:</strong> ${item.doc}</div>
        <div class="trl-radio-group">
          <div class="trl-radio-btn yes-btn${ans === 'yes' ? ' selected' : ''}" data-trl="${item.trl}" data-val="yes">✅ Yes — I have supporting documentation</div>
          <div class="trl-radio-btn no-btn${ans === 'no' ? ' selected' : ''}"  data-trl="${item.trl}" data-val="no">❌ No — Not yet achieved</div>
        </div>`;
      container.appendChild(card);
    });

    // Attach click handlers
    $$('.trl-radio-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        setL1(parseInt(this.dataset.trl, 10), this.dataset.val);
      });
    });

    updateLevel1State();
  }

  function setL1(trl, val) {
    state.level1Answers[trl] = val;
    renderLevel1();
  }

  function computeAnticipated() {
    let anticipated = null;
    for (let t = 9; t >= 1; t--) {
      if (state.level1Answers[t] === 'yes') { anticipated = t; break; }
    }
    state.anticipatedTRL = anticipated;
  }

  function updateLevel1State() {
    computeAnticipated();
    const resultEl = document.getElementById('trl-anticipatedResult');
    const btn      = document.getElementById('trl-toLevel2Btn');
    if (state.anticipatedTRL) {
      if (resultEl) {
        resultEl.style.display = 'flex';
        const txt = resultEl.querySelector('#trl-anticipatedText');
        if (txt) txt.innerHTML = `<strong>Anticipated TRL: ${state.anticipatedTRL}</strong> — Your technology's anticipated readiness level is TRL ${state.anticipatedTRL} (${TRL_DEFS[state.anticipatedTRL].stage}). Proceed to the Detailed Criteria assessment to verify this claim.`;
      }
      if (btn) btn.disabled = false;
    } else {
      if (resultEl) resultEl.style.display = 'none';
      if (btn) btn.disabled = true;
    }
  }

  // ═══════════════════════════════════════════════════════════════════
  //  LEVEL 2 — RENDER
  // ═══════════════════════════════════════════════════════════════════
  function renderLevel2() {
    const atrl    = state.anticipatedTRL || 1;
    const header  = document.getElementById('trl-level2Header');
    if (header) header.innerHTML = `Answering criteria for <strong>TRL 1 through TRL ${atrl}</strong> (your Anticipated TRL). All <strong style="color:var(--trl-critical)">Critical (C)</strong> criteria must be YES to certify each level.`;

    const container = document.getElementById('trl-level2Sections');
    if (!container) return;
    container.innerHTML = '';

    for (let t = 1; t <= atrl; t++) {
      const def      = TRL_DEFS[t];
      const criteria = LEVEL2[t] || [];
      const section  = document.createElement('div');
      section.className = 'trl-section';
      const critCount   = criteria.filter(c => c.critical).length;
      section.innerHTML = `
        <div class="trl-section-header" style="background:${def.color}">
          <div class="trl-badge" style="background:rgba(0,0,0,.2);font-size:.85rem;">TRL ${t}</div>
          <h3>${def.stage} — ${def.def}</h3>
          <div class="trl-section-badge">${critCount} Critical / ${criteria.length} Total</div>
        </div>`;

      criteria.forEach((c, idx) => {
        const key = `${t}-${idx}`;
        const ans = state.level2Answers[key];
        const row = document.createElement('div');
        row.className = 'trl-criteria-row' + (c.critical ? ' trl-critical-row' : '') +
          (c.critical && ans === 'yes' ? ' trl-passed' : c.critical && ans === 'no' ? ' trl-failed' : '');
        row.id = 'trl-l2row-' + key;
        row.innerHTML = `
          <div>
            <span class="trl-cat-badge trl-cat-${c.cat}">${c.cat}</span>
            ${c.critical ? '<div class="trl-critical-flag">CRITICAL</div>' : ''}
          </div>
          <div></div>
          <div>
            <div class="trl-criteria-text">${c.q}</div>
            <div class="trl-criteria-doc">📄 ${c.doc}</div>
          </div>
          <div class="trl-yn-toggle">
            <button class="trl-yn-btn${ans === 'yes' ? ' y-active' : ''}" data-key="${key}" data-val="yes" type="button">Yes</button>
            <button class="trl-yn-btn${ans === 'no'  ? ' n-active' : ''}" data-key="${key}" data-val="no"  type="button">No</button>
          </div>`;
        section.appendChild(row);
      });
      container.appendChild(section);
    }

    // Attach click handlers
    $$('.trl-yn-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        setL2(this.dataset.key, this.dataset.val);
      });
    });
  }

  function setL2(key, val) {
    state.level2Answers[key] = val;
    const row = document.getElementById('trl-l2row-' + key);
    if (!row) return;
    const [tStr, idxStr] = key.split('-');
    const c = LEVEL2[parseInt(tStr, 10)][parseInt(idxStr, 10)];
    row.className = 'trl-criteria-row' + (c.critical ? ' trl-critical-row' : '') +
      (c.critical && val === 'yes' ? ' trl-passed' : c.critical && val === 'no' ? ' trl-failed' : '');
    row.querySelectorAll('.trl-yn-btn').forEach(btn => {
      btn.className = 'trl-yn-btn' + (btn.dataset.val === 'yes' && val === 'yes' ? ' y-active' : btn.dataset.val === 'no' && val === 'no' ? ' n-active' : '');
    });
  }

  // ═══════════════════════════════════════════════════════════════════
  //  COMPUTE CERTIFIED TRL
  // ═══════════════════════════════════════════════════════════════════
  function computeCertifiedTRL() {
    const atrl = state.anticipatedTRL || 1;
    let certified = 0;
    for (let t = 1; t <= atrl; t++) {
      const criteria  = LEVEL2[t] || [];
      let passLevel   = true;
      criteria.forEach((c, idx) => {
        if (c.critical && state.level2Answers[`${t}-${idx}`] !== 'yes') passLevel = false;
      });
      if (passLevel) certified = t;
      else break;
    }
    state.certifiedTRL = certified;
  }

  // ═══════════════════════════════════════════════════════════════════
  //  RENDER RESULTS
  // ═══════════════════════════════════════════════════════════════════
  function renderResults() {
    const atrl = state.anticipatedTRL || 1;
    const ctrl = state.certifiedTRL  || 0;
    const def  = ctrl > 0 ? TRL_DEFS[ctrl] : null;

    // Gaps
    const gaps = [];
    for (let t = 1; t <= atrl; t++) {
      (LEVEL2[t] || []).forEach((c, idx) => {
        if (c.critical && state.level2Answers[`${t}-${idx}`] !== 'yes') gaps.push({ trl: t, ...c });
      });
    }

    let totalQ = 0, answered = 0, critPassed = 0, critTotal = 0;
    for (let t = 1; t <= atrl; t++) {
      (LEVEL2[t] || []).forEach((c, idx) => {
        totalQ++;
        if (state.level2Answers[`${t}-${idx}`]) answered++;
        if (c.critical) {
          critTotal++;
          if (state.level2Answers[`${t}-${idx}`] === 'yes') critPassed++;
        }
      });
    }

    const techName  = (document.getElementById('trl-techName')  || {}).value || 'Unnamed Technology';
    const orgName   = (document.getElementById('trl-orgName')   || {}).value || '—';
    const piName    = (document.getElementById('trl-piName')    || {}).value || '—';
    const sectorEl  = document.getElementById('trl-sector');
    const sector    = sectorEl ? sectorEl.options[sectorEl.selectedIndex].text : '—';
    const assessDate= (document.getElementById('trl-assessDate') || {}).value || new Date().toISOString().slice(0,10);
    const cteName   = (document.getElementById('trl-cteName')   || {}).value || '—';
    const techDesc  = (document.getElementById('trl-techDesc')  || {}).value || '';

    const isFullPass  = ctrl === atrl;
    const isPartial   = ctrl > 0 && ctrl < atrl;
    const statusLabel = isFullPass ? '✅ Certified' : isPartial ? '⚠️ Partial' : '❌ Not Certified';
    const statusClass = isFullPass ? 'trl-status-pass' : isPartial ? 'trl-status-partial' : 'trl-status-fail';

    const container = document.getElementById('trl-resultsContent');
    if (!container) return;

    container.innerHTML = `
      <div style="margin-bottom:16px;font-size:.8rem;color:#8a9aaa;">Assessment Report · ${assessDate} · NTRAF v1.0 | An Ethinamane Foundation Initiative</div>

      <div class="trl-result-hero" style="background:linear-gradient(135deg,${ctrl > 0 ? def.color : '#555'} 0%,#0a2342 100%);">
        <div style="position:relative;z-index:1;">
          <div style="font-size:.88rem;opacity:.8;margin-bottom:6px;">${techName}</div>
          <div class="trl-result-trl-num">TRL ${ctrl > 0 ? ctrl : '—'}</div>
          <div class="trl-result-trl-label">${ctrl > 0 ? def.stage : 'Assessment Incomplete'}</div>
          <div style="margin-top:10px;">
            <span class="trl-result-stage">Anticipated: TRL ${atrl} · ${TRL_DEFS[atrl].stage}</span>
            <span class="trl-result-status ${statusClass}">${statusLabel}</span>
          </div>
          ${ctrl > 0 ? `<div style="font-size:.8rem;opacity:.7;margin-top:8px;">${def.def}</div>` : ''}
        </div>
      </div>

      <!-- META -->
      <div class="trl-card" style="margin-bottom:18px;">
        <div class="trl-card-body" style="padding:18px 24px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;font-size:.84rem;">
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">Organization</div><strong>${orgName}</strong></div>
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">Principal Investigator</div><strong>${piName}</strong></div>
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">Sector / Domain</div><strong>${sector}</strong></div>
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">CTE Assessed</div><strong>${cteName}</strong></div>
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">Pre-Assessment Score</div><strong>${state.preScore} / 130</strong></div>
            <div><div style="color:#8a9aaa;font-size:.73rem;margin-bottom:3px;">Assessment Date</div><strong>${assessDate}</strong></div>
          </div>
        </div>
      </div>

      <!-- STATS -->
      <div class="trl-result-grid">
        <div class="trl-stat-card">
          <div class="trl-stat-num" style="color:${ctrl > 0 ? def.color : '#999'}">${ctrl > 0 ? ctrl : '—'}</div>
          <div class="trl-stat-label">Certified TRL</div>
        </div>
        <div class="trl-stat-card">
          <div class="trl-stat-num" style="color:${critPassed === critTotal ? 'var(--trl-pass)' : 'var(--trl-critical)'}">${critPassed}/${critTotal}</div>
          <div class="trl-stat-label">Critical Criteria Passed</div>
        </div>
        <div class="trl-stat-card">
          <div class="trl-stat-num">${answered}/${totalQ}</div>
          <div class="trl-stat-label">Total Criteria Answered</div>
        </div>
      </div>

      <!-- TRL PROGRESSION -->
      <div class="trl-card" style="margin-bottom:18px;">
        <div class="trl-card-body" style="padding:18px 24px;">
          <h3 style="font-size:.92rem;color:var(--trl-blue-dark);margin-bottom:12px;border:none;padding:0;">TRL Progression Status</h3>
          <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:5px;">
            ${[1,2,3,4,5,6,7,8,9].map(t => {
              let st = '', lbl = '';
              if (t <= ctrl)       { st = `background:${TRL_DEFS[t].color};color:#fff;`; lbl = '✓'; }
              else if (t <= atrl)  { st = `background:${TRL_DEFS[t].color}40;border:2px dashed ${TRL_DEFS[t].color};color:${TRL_DEFS[t].color};`; lbl = '?'; }
              else                 { st = 'background:#eee;color:#aaa;'; lbl = ''; }
              return `<div style="${st}border-radius:8px;padding:8px 2px;text-align:center;font-weight:700;font-size:.8rem;">TRL ${t}<div style="font-size:.62rem;margin-top:2px;">${lbl}</div></div>`;
            }).join('')}
          </div>
        </div>
      </div>

      ${gaps.length > 0 ? `
      <div class="trl-gap-section">
        <div class="trl-gap-header">
          <h4>⚠️ Critical Gaps Identified (${gaps.length})</h4>
          <span style="font-size:.78rem;color:var(--trl-critical);margin-left:auto;">Resolve these to achieve TRL ${atrl}</span>
        </div>
        ${gaps.map(g => `
          <div class="trl-gap-item">
            <div class="trl-gap-icon">!</div>
            <div>
              <div style="font-size:.7rem;font-weight:700;color:${TRL_DEFS[g.trl].color};margin-bottom:2px;">TRL ${g.trl} — ${g.cat === 'T' ? 'Technology' : g.cat === 'M' ? 'Manufacturing' : 'Programmatic'}</div>
              <div class="trl-gap-text">${g.q}</div>
              <div class="trl-gap-doc">Required Documentation: ${g.doc}</div>
            </div>
          </div>`).join('')}
      </div>` : `
      <div class="trl-alert trl-alert-success" style="margin-bottom:18px;">
        <span class="trl-alert-icon">🎉</span>
        <span><strong>All critical criteria met!</strong> Your technology has been verified at TRL ${ctrl}.</span>
      </div>`}

      <!-- ROADMAP -->
      <div class="trl-roadmap">
        <h3>📍 Recommendations & Next Steps</h3>
        <div class="trl-road-items">
          ${ctrl > 0 ? `<div class="trl-road-item"><div class="trl-road-dot trl-road-done"></div><div class="trl-road-text"><strong>✓ Achieved TRL ${ctrl}</strong> — ${TRL_DEFS[ctrl].stage}. Document all supporting evidence for your TRA report.</div></div>` : ''}
          ${gaps.length > 0 ? `<div class="trl-road-item"><div class="trl-road-dot trl-road-current"></div><div class="trl-road-text"><strong>Address ${gaps.length} critical gap(s)</strong> — Resolve the missing critical criteria with tangible documentation before advancing.</div></div>` : ''}
          ${ctrl < atrl ? `<div class="trl-road-item"><div class="trl-road-dot trl-road-next"></div><div class="trl-road-text"><strong>Target: TRL ${ctrl + 1}</strong> — ${TRL_DEFS[ctrl + 1].stage}. ${TRL_DEFS[ctrl + 1].def}.</div></div>` : ''}
          ${ctrl === atrl && ctrl < 9 ? `<div class="trl-road-item"><div class="trl-road-dot trl-road-next"></div><div class="trl-road-text"><strong>Consider targeting TRL ${ctrl + 1}</strong> — ${TRL_DEFS[ctrl + 1].stage}. Re-run this assessment after advancing.</div></div>` : ''}
          <div class="trl-road-item"><div class="trl-road-dot trl-road-next"></div><div class="trl-road-text"><strong>Submit TRA Report</strong> — Include the assessed TRL, rationale, planned TRL progression timeline, gap areas, and risk assessment for your funding review committee.</div></div>
          ${ctrl >= 6 ? `<div class="trl-road-item"><div class="trl-road-dot trl-road-next"></div><div class="trl-road-text"><strong>Technology Transfer</strong> — At TRL 6+, begin coordinating with industrial partners and ensure your Technology Transition Agreement is in place.</div></div>` : ''}
        </div>
      </div>

      <!-- DETAILED SUMMARY -->
      <div class="trl-card" style="margin-top:18px;">
        <div class="trl-card-header">
          <h3 style="font-size:.95rem;">Detailed Criteria Summary</h3>
          <p>Complete record of all Level 2 assessment responses for TRL 1–${atrl}.</p>
        </div>
        <div class="trl-card-body" style="padding:0;">
          ${Array.from({ length: atrl }, (_, i) => {
            const t = i + 1;
            const crit = LEVEL2[t] || [];
            const lvlPassed = crit.filter(c => c.critical).every((c, j) => state.level2Answers[`${t}-${crit.indexOf(c)}`] === 'yes');
            return `
            <div style="border-bottom:1px solid var(--trl-border);">
              <div style="padding:11px 18px;background:${TRL_DEFS[t].color}18;border-bottom:1px solid ${TRL_DEFS[t].color}30;display:flex;align-items:center;gap:10px;">
                <span style="font-weight:700;color:${TRL_DEFS[t].color};">TRL ${t}</span>
                <span style="font-size:.84rem;color:#5a6a7a;">${TRL_DEFS[t].stage}</span>
                <span style="margin-left:auto;font-size:.73rem;padding:2px 10px;border-radius:20px;background:${lvlPassed ? '#e8f8f0' : '#fff0f0'};color:${lvlPassed ? 'var(--trl-pass)' : 'var(--trl-critical)'};">${lvlPassed ? '✓ Passed' : '✗ Failed'}</span>
              </div>
              ${crit.map((c, idx) => {
                const ans = state.level2Answers[`${t}-${idx}`];
                const lbl = ans === 'yes' ? '✅ Yes' : ans === 'no' ? '❌ No' : '⬜ Not Answered';
                return `<div style="padding:8px 18px;border-bottom:1px solid #f0f0f0;display:flex;gap:10px;align-items:flex-start;${c.critical && ans === 'no' ? 'background:#fff8f8;' : ''}">
                  <span class="trl-cat-badge trl-cat-${c.cat}" style="flex-shrink:0;margin-top:2px;">${c.cat}</span>
                  ${c.critical ? '<span style="font-size:.62rem;color:var(--trl-critical);font-weight:700;background:#fde8e8;padding:2px 5px;border-radius:3px;flex-shrink:0;margin-top:2px;">C</span>' : '<span style="width:28px;flex-shrink:0;"></span>'}
                  <div style="flex:1;font-size:.8rem;">${c.q}</div>
                  <div style="flex-shrink:0;font-size:.78rem;font-weight:600;color:${ans === 'yes' ? 'var(--trl-pass)' : ans === 'no' ? '#c0392b' : '#aaa'};">${lbl}</div>
                </div>`;
              }).join('')}
            </div>`;
          }).join('')}
        </div>
      </div>

      <!-- DB SAVE STATUS -->
      <div id="trl-save-status-bar" style="text-align:center;margin-top:14px;">
        <span id="trl-save-msg" class="trl-save-status saving">⏳ Saving results to database…</span>
      </div>

      <div class="trl-footer-attr">
        Generated by the NTRAF TRL Assessment Tool · National Technology Readiness Assessment Framework (December 2025)<br>
        Developed by CII at the behest of the <a href="https://psa.gov.in/CMS/web/sites/default/files/publication/National%20Technology%20Readiness%20Assessment%20Framework_Final.pdf" target="_blank" rel="noopener">Office of the Principal Scientific Adviser to the Government of India</a><br>
        <strong>An <a href="https://ethinamane.com" target="_blank" rel="noopener">Ethinamane Foundation</a> initiative</strong>
      </div>
    `;
  }

  // ═══════════════════════════════════════════════════════════════════
  //  SAVE TO DATABASE (WordPress AJAX)
  // ═══════════════════════════════════════════════════════════════════
  function saveAssessmentToDB() {
    if (state.saved) return;                     // Don't double-save
    if (typeof trlAssessmentData === 'undefined') return; // Not in WP context

    const atrl = state.anticipatedTRL || 0;
    const ctrl = state.certifiedTRL   || 0;

    // Compute stats
    let totalQ = 0, answered = 0, critPassed = 0, critTotal = 0;
    const gaps = [];
    for (let t = 1; t <= atrl; t++) {
      (LEVEL2[t] || []).forEach((c, idx) => {
        totalQ++;
        const ans = state.level2Answers[`${t}-${idx}`];
        if (ans) answered++;
        if (c.critical) {
          critTotal++;
          if (ans === 'yes') critPassed++;
          else gaps.push({ trl: t, cat: c.cat, q: c.q, doc: c.doc });
        }
      });
    }

    const techName  = (document.getElementById('trl-techName')  || {}).value || '';
    const orgName   = (document.getElementById('trl-orgName')   || {}).value || '';
    const piName    = (document.getElementById('trl-piName')    || {}).value || '';
    const sectorEl  = document.getElementById('trl-sector');
    const sector    = sectorEl ? sectorEl.options[sectorEl.selectedIndex].text : '';
    const assessDate= (document.getElementById('trl-assessDate') || {}).value || '';
    const cteName   = (document.getElementById('trl-cteName')   || {}).value || '';
    const techDesc  = (document.getElementById('trl-techDesc')  || {}).value || '';

    const body = new FormData();
    body.append('action',          'trl_save_assessment');
    body.append('nonce',           trlAssessmentData.nonce);
    body.append('tech_name',       techName);
    body.append('org_name',        orgName);
    body.append('pi_name',         piName);
    body.append('sector',          sector);
    body.append('assess_date',     assessDate);
    body.append('cte_name',        cteName);
    body.append('tech_desc',       techDesc);
    body.append('pre_score',       state.preScore);
    body.append('anticipated_trl', atrl);
    body.append('certified_trl',   ctrl);
    body.append('critical_passed', critPassed);
    body.append('critical_total',  critTotal);
    body.append('total_answered',  answered);
    body.append('total_criteria',  totalQ);
    body.append('gaps_json',       JSON.stringify(gaps));
    body.append('l1_answers_json', JSON.stringify(state.level1Answers));
    body.append('l2_answers_json', JSON.stringify(state.level2Answers));

    fetch(trlAssessmentData.ajaxUrl, { method: 'POST', body: body })
      .then(r => r.json())
      .then(data => {
        const msg = document.getElementById('trl-save-msg');
        if (!msg) return;
        if (data.success) {
          state.saved = true;
          msg.className = 'trl-save-status saved';
          msg.textContent = `✅ Results saved (Record #${data.data.record_id})`;
        } else {
          msg.className = 'trl-save-status error';
          msg.textContent = '⚠️ Could not save to database: ' + (data.data && data.data.message ? data.data.message : 'Unknown error');
        }
      })
      .catch(() => {
        const msg = document.getElementById('trl-save-msg');
        if (msg) { msg.className = 'trl-save-status error'; msg.textContent = '⚠️ Network error — results not saved.'; }
      });
  }

  // ═══════════════════════════════════════════════════════════════════
  //  EXPOSE PUBLIC API (for inline onclick in template)
  // ═══════════════════════════════════════════════════════════════════
  window.trlApp = {
    goTo,
    goToLevel2,
    goToResults,
    restartAssessment,
    updateScore,
    setL1,
    setL2,
  };

  // ═══════════════════════════════════════════════════════════════════
  //  INIT
  // ═══════════════════════════════════════════════════════════════════
  document.addEventListener('DOMContentLoaded', function () {
    const dateEl = document.getElementById('trl-assessDate');
    if (dateEl) dateEl.value = new Date().toISOString().slice(0, 10);
    updateScore();
  });

})();
