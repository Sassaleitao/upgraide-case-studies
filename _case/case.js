/* Folha do caso de estudo, por cima da réplica do site. Sem dependências. */
(function () {
  'use strict';

  var CASES = [
    {
      id: 'transdev',
      match: 'Instant answers',
      client: 'Transdev',
      logo: '/upgraide-case-studies/_case/logo-transdev.png',
      photo: '/upgraide-case-studies/_case/img/transdev.jpg',
      sector: 'Public transport',
      title: 'Voice AI for Passenger Support',
      summary: 'AI agents answer the passengers of every Transdev operator in Portugal, by phone and by chat.',
      card: { tag: 'Transdev', kpis: [['96x', 'Faster answers'], ['257%', 'ROI']] },
      kpis: [
        { n: 257, suf: '%', l: 'Return on investment' },
        { n: 3, unit: 'months', l: 'Payback' },
        { n: 30, suf: '%', l: 'Lower annual support costs' },
        { n: 96, suf: 'x', l: 'Faster answers' }
      ],
      challenge: {
        lead: 'Calls came in all at once, passengers waited on hold, and call center costs kept rising.',
        p: 'Transdev Portugal runs several regional bus operators, such as AveiroBus and MobiAve, among others. Passenger questions arrived by phone, by email and on each operator’s website, and most of them were routine: timetables, fares and routes.',
        points: [
          'Long waits whenever several calls came in at once',
          'Lower passenger satisfaction',
          'High call center costs, driven by requests that could have been automated'
        ]
      },
      solution: {
        lead: 'We built AI agents that answer every passenger at once, with no one left on hold.',
        p: 'One platform serves every operator with its own timetables, fares and rules. The Transdev team updates what the agents know directly on the platform, and the change goes live straight away, without IT.',
        steps: [
          ['Voice agent', 'Picks up every call and answers in European Portuguese.'],
          ['Website chat', 'The same agents, on each operator’s website.'],
          ['Data and insights', 'Every call and chat is tracked, with one place to see volumes, topics and what to improve.'],
          ['Human handoff', 'Complex cases go to the support team with the full context.']
        ]
      },
      results: {
        lead: 'Support costs down 30% a year.',
        p: 'Every passenger gets an answer straight away, on every channel, and the support team now spends its time on the cases that truly need a person.',
        compare: [
          { single: true, l: 'Annual support costs', tag: 'Including LLM costs', a: '−30%', al: 'Lower every year', bw: 100, aw: 70 }
        ]
      }
    },
    {
      id: 'dourogas',
      client: 'Dourogás',
      logo: '/upgraide-case-studies/images/clients/partner-09.svg',
      photo: '/upgraide-case-studies/_case/img/dourogas.jpg',
      sector: 'Energy',
      title: 'AI Tender Intelligence',
      summary: 'AI agents find, read, price and draft every public tender for Dourogás, so the team only bids where it can win.',
      card: { tag: 'Dourogás', kpis: [['100%', 'Tenders screened'], ['2 months', 'Payback']] },
      kpis: [
        { n: 172, suf: '%', l: 'Return on investment' },
        { n: 2, unit: 'months', l: 'Payback' },
        { n: 1920, unit: 'hours', l: 'Saved every year' },
        { n: 100, suf: '%', l: 'Of public tenders screened automatically' }
      ],
      challenge: {
        lead: '90% of the revenue came from public tenders, and every one was handled by hand.',
        p: 'Public tenders are the heart of Dourogás’ business, worth around 90% of its revenue. Each one had to be found, read, priced and drafted by hand, and once it was sent the team had little visibility of the market.',
        points: [
          'Hours spent reading tenders and drafting bids and contracts',
          'Prices and margins checked across scattered spreadsheets',
          'No view of who won, or at what price'
        ]
      },
      solution: {
        lead: 'We built an AI platform that takes every tender from notice to result.',
        p: 'The platform finds every new public tender, keeps only the ones that fit Dourogás, and prices them with live gas costs and regulated tariffs. The team sets the pricing rules and margins directly on the platform, and every bid follows the same logic.',
        steps: [
          ['Tender radar', 'Finds new public tenders every day and filters the ones worth bidding.'],
          ['Reading and drafting', 'AI agents read each tender and draft the bid documents and contracts.'],
          ['Price and margin model', 'Builds the bid price in real time, with gas costs and ERSE tariffs.'],
          ['Market insights', 'Tracks every result, to show who won, at what price, and where to compete next.']
        ]
      },
      results: {
        lead: 'Less time reading, more time winning.',
        p: 'The team now spends its time deciding where to compete and at what price, instead of reading documents and checking spreadsheets.',
        compare: [
          { single: true, l: 'Team time freed', tag: 'Every year', a: '1.2 FTE', al: 'Back to pricing and strategy' }
        ]
      }
    },
    {
      id: 'inapal',
      match: 'Invoices that handle themselves',
      client: 'Inapal Metal',
      logo: '/upgraide-case-studies/_case/logo-inapal.png',
      photo: '/upgraide-case-studies/_case/img/inapal.jpg',
      sector: 'Automotive manufacturing',
      title: 'AI Invoice Processing Agents',
      summary: 'AI agents do the accounting for every supplier invoice, from the inbox to the ERP, so finance only handles the exceptions.',
      card: { tag: 'Inapal Metal', kpis: [['86%', 'Processed automatically'], ['183%', 'ROI']] },
      kpis: [
        { n: 183, suf: '%', l: 'Return on investment' },
        { n: 6, unit: 'months', l: 'Payback' },
        { n: 86, suf: '%', l: 'Of invoices processed automatically' },
        { n: 1020, unit: 'hours', l: 'Saved every year' }
      ],
      challenge: {
        lead: '800 invoices a month, and every one typed into the ERP by hand.',
        p: 'Inapal Metal makes metal components for the automotive industry, with more than 250 people across several group companies and over 150 suppliers. Every invoice was opened, typed into the ERP, checked against purchase orders and goods received, and given its accounts, cost center and VAT by hand.',
        points: [
          'Several hours of manual entry every day',
          'Errors that led to late payments and audit findings',
          'Endless emails between finance, purchasing and warehouse'
        ]
      },
      solution: {
        lead: 'We built AI agents that do the accounting, from the inbox to the ERP.',
        p: 'The agents match every invoice line to purchase orders and goods received, and for invoices without an order they build the journal entries themselves, with accounts, cost centers and VAT. Finance sets the approval rules for each group company directly on the platform, and the agents learn from every correction.',
        steps: [
          ['Invoice inbox', 'Collects invoices from email and uploads, and blocks duplicates and unknown suppliers.'],
          ['Matching with the ERP', 'Checks every line against purchase orders and goods received, price and quantity included.'],
          ['Automatic accounting', 'Builds the journal entries for services, utilities and bank documents, and posts them to the ERP.'],
          ['Approvals and insights', 'Routes exceptions to finance, purchasing or warehouse, and shows where every invoice stands.']
        ]
      },
      results: {
        lead: '86% of invoices processed automatically.',
        p: 'Finance now handles only the exceptions, approvals take hours instead of days, and every step is on record for the auditors.',
        compare: [
          { single: true, l: 'Invoices processed automatically', tag: 'From the inbox to the ERP', a: '86%', al: 'No one types or checks them' },
          { single: true, l: 'Manual work per invoice', tag: 'Only exceptions reach a person', a: '−80%', al: 'Less time typing and checking', bw: 100, aw: 20 }
        ],
        quote: { text: 'Our challenge was not whether we should use AI, but how to implement it in a way that genuinely fitted our processes. Upgraide did not simply deliver a solution: they made sure it was the right solution, and that it was implemented the right way.', who: 'Pedro Roquette', role: 'Board Member, Inapal Metal' }
      }
    },
    {
      id: 'vieira',
      match: 'From waste to precision',
      client: 'Vieira de Castro',
      logo: '/upgraide-case-studies/images/clients/partner-02.svg',
      photo: '/upgraide-case-studies/_case/img/vieira.jpg',
      sector: 'Food manufacturing',
      title: 'Predictive AI for Demand Planning',
      summary: 'AI forecasts the demand for each of Vieira de Castro’s 500 products, so production makes what will actually sell.',
      card: { tag: 'Vieira de Castro', kpis: [['+9 pts', 'Forecast accuracy'], ['2 days', 'Planning cycle']] },
      kpis: [
        { n: 9, unit: 'pts', l: 'Forecast accuracy gained' },
        { n: 500, l: 'Products forecast one by one' },
        { n: 2, unit: 'days', l: 'Planning cycle, down from 5' },
        { n: 12, l: 'Data sources in every forecast' }
      ],
      challenge: {
        lead: 'Forecasts by product family meant stockouts on some products and waste on others.',
        p: 'Vieira de Castro is one of Portugal’s best-known food producers, with more than 250 people and around 500 active products sold across several markets. Demand was forecast by product family and sales manager, then split across each product in disconnected spreadsheets.',
        points: [
          'Stockouts on the products that sold the most',
          'Excess stock and waste on short shelf-life products',
          'Five-day planning cycles, built by hand'
        ]
      },
      solution: {
        lead: 'We built a forecasting engine that predicts demand product by product, straight from the ERP.',
        p: 'Every product is grouped by sales weight and how predictable its demand is, and each group gets the model that forecasts it best. The sales team adds what it knows about customers, promotions and markets directly on the platform, and the forecasts learn from that input over time.',
        steps: [
          ['ERP data pipeline', 'Pulls 31 months of sales from the ERP and keeps them clean and up to date.'],
          ['Product segmentation', 'Groups the 500 products by sales weight and demand pattern.'],
          ['Best model per group', 'Tests ARIMA, TSB, XGBoost and foundation models, and keeps the best for each group.'],
          ['Sales input and planning', 'Sales managers add their input, and planning sees a confidence level on every forecast.']
        ]
      },
      results: {
        lead: 'Production now follows demand.',
        p: 'Fewer stockouts, less waste, and a planning team that spends its time deciding what to produce instead of consolidating spreadsheets.',
        compare: [
          { single: true, l: 'Forecast accuracy', tag: 'Measured against the old method', a: '+9 pts', al: 'More accurate on every product', bw: 68, aw: 77 }
        ]
      }
    },
    {
      id: 'trust',
      match: 'Inbox triage on autopilot',
      client: 'Confidential',
      logo: null,
      photo: '/upgraide-case-studies/_case/img/trust.jpg',
      sector: 'Health insurance',
      title: 'AI for Healthcare Data Operations',
      summary: 'AI agents read, route and close the messages and forms of a health insurance operator, inside its own cloud.',
      card: { tag: 'Confidential', kpis: [['60%', 'Closed automatically'], ['424%', 'ROI']] },
      kpis: [
        { n: 424, suf: '%', l: 'Return on investment' },
        { n: 5, unit: 'months', l: 'Payback' },
        { n: 60, suf: '%', l: 'Of messages closed automatically' },
        { n: 1740, unit: 'hours', l: 'Saved every year' }
      ],
      challenge: {
        lead: 'Hundreds of messages and forms a day, every one read and sorted by hand.',
        p: 'Our client manages health insurance claims for thousands of insured people. Every day, hundreds of messages from clinics and clients, and a steady stream of insurance forms, landed in shared inboxes, and the operations team read, tagged and typed each one by hand.',
        points: [
          'Slow replies to clinics and insured clients',
          'Inconsistent tagging from one person to the next',
          'Hours lost typing form data into internal systems'
        ]
      },
      solution: {
        lead: 'We built AI agents that read, route and close the routine work on their own.',
        p: 'The agents run inside the client’s own cloud, connected to its claims platform. The operations team sets the tags and routing rules directly on the platform, and the agents only pass on the cases that need a person.',
        steps: [
          ['Message triage', 'Reads every message, tags it and routes it by priority, in real time.'],
          ['Auto-close', 'Closes routine requests on its own, with every answer on record.'],
          ['Form extraction', 'Reads insurance forms and structures the data straight into the claims platform.'],
          ['Alerts and insights', 'Flags anomalies and shows volumes, topics and response times in one place.']
        ]
      },
      results: {
        lead: 'Triage in 30 seconds, not 8 minutes.',
        p: 'The operations team now spends its time on the claims that need judgement, and clinics and insured clients get faster, more consistent answers.',
        compare: [
          { l: 'Triage time per message', tag: '16x faster', b: '8 min', a: '30 sec', bl: 'Before', al: 'After', bw: 100, aw: 6.25 },
          { l: 'Routing accuracy', tag: '+25 points', b: '70%', a: '95%', bl: 'Before', al: 'After', bw: 70, aw: 95 }
        ]
      }
    },
    {
      id: 'mydoc',
      client: 'MyDocOnCall',
      logo: null,
      photo: '/upgraide-case-studies/_case/img/mydoc.jpg',
      sector: 'Digital health',
      title: 'AI-Native Healthcare Venture',
      summary: 'AI agents run every admin step between patient and doctor, from the first request to the certified invoice.',
      card: { tag: 'MyDocOnCall', kpis: [['100%', 'Admin automated'], ['<30s', 'Doctor alert']] },
      kpis: [
        { n: 100, suf: '%', l: 'Of admin work automated' },
        { n: 30, pre: '<', unit: 'sec', l: 'From payment to doctor alert' },
        { n: 1, pre: '<€', l: 'Running cost per visit' },
        { n: 500, pre: '+', l: 'Consultations booked' }
      ],
      challenge: {
        lead: 'Every visit needed calls, payments and invoices by hand, the work of three people.',
        p: 'MyDocOnCall is a Portuguese medical services company that sends doctors to patients on demand, at home, at their hotel or by video, for residents and tourists alike. Behind every visit sat a manual admin process, from finding a doctor on shift nearby to issuing the invoice.',
        points: [
          'Phone calls to find a doctor on shift nearby',
          'Bookings, payments, invoices and refunds handled by hand',
          'No way to grow without hiring more staff'
        ]
      },
      solution: {
        lead: 'We built a platform where AI agents run every admin step, from the first request to the invoice.',
        p: 'Patients book and pay online in their own language. Every doctor on shift nearby is alerted on WhatsApp within seconds, the first to accept takes the visit, and AI briefs the doctor before it starts. The client manages doctors, hotels and prices from one back office.',
        steps: [
          ['Booking and payment', 'Online booking for a visit or a video call, paid upfront by card, in five languages.'],
          ['Doctor alert', 'Every doctor on shift nearby gets a WhatsApp alert, and the first to accept takes the visit.'],
          ['AI for doctors', 'AI symptom check before each visit, and clinical notes written from each video consultation.'],
          ['Invoices and insights', 'Certified invoices and refunds issued automatically, and the funnel from request to visit.']
        ]
      },
      results: {
        lead: 'No admin left between patient and doctor.',
        p: 'What took the work of three people now runs on its own, built and live in eight weeks, and the doctors focus only on the patient.',
        compare: [
          { l: 'People needed for admin', tag: '100% automated', b: '3 FTE', a: 'None', bl: 'Before', al: 'After', bw: 100, aw: 0 },
          { single: true, l: 'Time to launch', tag: 'From idea to first patient', a: '8 weeks', al: 'Product, payments, invoicing and back office, all live' }
        ]
      }
    },
    {
      id: 'epoca',
      client: 'EPOCA',
      logo: null,
      photo: '/upgraide-case-studies/_case/img/epoca.jpg',
      sector: 'Hospitality furniture',
      title: 'GenAI for Manufacturing Operations',
      summary: 'AI agents read hotel project files and price every line, for a furniture maker that equips the world’s top hotels.',
      card: { tag: 'EPOCA', kpis: [['10x', 'Faster quotes'], ['+€150k', 'Yearly gains']] },
      kpis: [
        { n: 150, pre: '+€', suf: 'k', l: 'Expected gains per year' },
        { n: 500, pre: '+', l: 'Hotel quotes a year run through AI' },
        { n: 97, suf: '%', l: 'Of client lines read by AI' },
        { n: 10, suf: 'x', l: 'Faster from client files to quote' }
      ],
      challenge: {
        lead: 'Hotel chains send thousands of lines per project, and every one was retyped by hand.',
        p: 'EPOCA, a Portuguese group founded in 1947, makes bespoke furniture for some of the world’s largest hotel chains, from Four Seasons to Ritz-Carlton. Each project arrives as lists, PDFs, images and technical drawings, and the estimating team rebuilt every quote line by line in Excel.',
        points: [
          'Quotes that took weeks to turn around',
          'Prices and suppliers that lived in people’s memory',
          'Hotel projects turned down at peak times'
        ]
      },
      solution: {
        lead: 'We built AI agents that read every drawing and price every line, from the client’s files to the final quote.',
        p: 'The agents read lists, PDFs and technical drawings, match each item to similar parts from past projects, and propose the cost and the supplier. Estimators review and approve instead of retyping, and every approved quote teaches the platform for the next one.',
        steps: [
          ['Drawing reader agent', 'Reads lists, PDFs, images and technical drawings, dimensions included, with no invented lines.'],
          ['Cost memory', 'Finds similar parts across 250+ past projects, with their real costs and suppliers.'],
          ['Pricing agent', 'Proposes the cost, picks the right supplier and drafts the price request, ready to send.'],
          ['Revision agent', 'Spots every change between client revisions and fills in the client’s bill of quantities.']
        ]
      },
      results: {
        lead: 'Twice the quotes, with half the team.',
        p: 'The same volume that needed six estimators now takes three, quotes go out in hours instead of weeks, and EPOCA says yes to every hotel project, even at peak times.',
        compare: [
          { l: 'People needed for estimating', tag: 'Same volume of quotes', b: '6', a: '3', bl: 'Before', al: 'After', bw: 100, aw: 50 },
          { single: true, l: 'Errors in quotes', tag: 'Tested on real projects', a: '−70%', al: 'Fewer mistakes reaching the client', bw: 100, aw: 30 }
        ]
      }
    },
    {
      id: 'proef',
      client: 'Proef',
      logo: '/upgraide-case-studies/_case/logo-proef.png',
      photo: '/upgraide-case-studies/_case/img/proef.jpg',
      sector: 'Energy & telecom infrastructure',
      title: 'Computer Vision for Field Safety',
      summary: 'AI checks the protective equipment of every Proef technician from one photo, before the job starts.',
      card: { tag: 'Proef', kpis: [['99%', 'Helmet accuracy'], ['10 sec', 'Per check']] },
      kpis: [
        { n: 95, suf: '%', l: 'Average detection accuracy' },
        { n: 99, suf: '%', l: 'Accuracy on safety helmets' },
        { n: 10, unit: 'sec', l: 'Per technician check' },
        { n: 10, pre: '+', l: 'Equipment classes detected' }
      ],
      challenge: {
        lead: 'Hundreds of technicians, penalties for every missing item, and every check done by hand.',
        p: 'Proef builds and maintains energy and telecom networks across Portugal, with hundreds of technicians on site every day, and is audited by the operators it works for. Safety checks depended on team leaders, and the detection models of a previous partner stopped at 79% accuracy, mistaking caps for helmets.',
        points: [
          'Checks that could not reach every team and every site',
          'Contract penalties for every missing item of equipment',
          'No proof for audits of who was checked, when, or with what'
        ]
      },
      solution: {
        lead: 'We built a safety check that takes one photo and ten seconds.',
        p: 'The team leader picks the technician in a simple web app, takes a photo, and multimodal AI checks each item against the equipment required for that job. Faces are anonymised, and the Proef safety team sets the rules per type of work and sees every check in one back office.',
        steps: [
          ['One photo', 'Taken on site before the job starts, with no password and nothing to install.'],
          ['AI detection', 'Multimodal AI recognises ten classes of equipment, from helmets to fire-resistant boots.'],
          ['Rules per job', 'Each item is checked against the equipment required for that type of work.'],
          ['Data and audits', 'Every check is stored with its photo, ready for audits and incident reviews.']
        ]
      },
      results: {
        lead: 'Fewer penalties, and proof for every audit.',
        p: 'Missing equipment is now caught before the job starts, not by the operator’s inspector. Every check is stored with its photo, so Proef answers any audit in minutes instead of days.',
        compare: [
          { l: 'Detection accuracy', tag: '+16 points', b: '79%', a: '95%', bl: 'Previous models', al: 'Upgraide AI', bw: 79, aw: 95 },
          { single: true, l: 'Equipment compliance on site', tag: 'Across every team', a: '98%', al: 'Technicians fully equipped before the job starts', bw: 70, aw: 98 }
        ]
      }
    }
  ];

  var ICON = {
    prev: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 2.5 4 7l4.5 4.5"/></svg>',
    next: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 2.5 10 7l-4.5 4.5"/></svg>',
    close: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 8 8M11 3l-8 8"/></svg>',
    arrow: '<svg viewBox="0 0 26 12" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h23M19.5 1.5 24 6l-4.5 4.5"/></svg>',
    small: '<svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h12M9 1l4 4-4 4"/></svg>'
  };

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root, sheet, scroller, article, barTitle, countEl, io, current = 0, lastFocus = null, closeTimer = null;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pref(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, val);
    } catch (e) { /* sem armazenamento: segue com o valor por omissão */ }
    return null;
  }

  function build() {
    root = document.createElement('div');
    root.className = 'ucs';
    root.setAttribute('data-lenis-prevent', '');
    /* Proposta do Sassa (28/11): sem foto e com o Beam. Os interruptores ficam visíveis para o Kiko comparar. */
    root.setAttribute('data-photo', pref('ucs-photo') === 'on' ? 'on' : 'off');
    root.setAttribute('data-amb', ['off', 'pulse', 'beam'].indexOf(pref('ucs-amb')) !== -1 ? pref('ucs-amb') : 'beam');
    root.innerHTML =
      '<div class="ucs-backdrop" data-close></div>' +
      '<div class="ucs-sheet" role="dialog" aria-modal="true" aria-labelledby="ucs-title" tabindex="-1">' +
        '<div class="ucs-bar">' +
          '<div class="ucs-bar-title" aria-hidden="true"></div>' +
          '<div class="ucs-actions">' +
            '<div class="ucs-review" role="group" aria-label="Review only: hero version">' +
              '<button type="button" data-photo-set="off">No photo</button>' +
              '<button type="button" data-photo-set="on">With photo</button>' +
            '</div>' +
            '<div class="ucs-review" role="group" aria-label="Review only: light behind the title">' +
              '<button type="button" data-amb-set="off">Off</button>' +
              '<button type="button" data-amb-set="pulse">Pulse</button>' +
              '<button type="button" data-amb-set="beam">Beam</button>' +
            '</div>' +
            '<span class="ucs-count"></span>' +
            '<button class="ucs-btn" type="button" data-go="-1" aria-label="Previous case study">' + ICON.prev + '</button>' +
            '<button class="ucs-btn" type="button" data-go="1" aria-label="Next case study">' + ICON.next + '</button>' +
            '<button class="ucs-btn is-close" type="button" data-close aria-label="Close">' + ICON.close + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ucs-scroll" data-lenis-prevent><article class="ucs-article"></article></div>' +
      '</div>';
    document.body.appendChild(root);
    sheet = root.querySelector('.ucs-sheet');
    scroller = root.querySelector('.ucs-scroll');
    article = root.querySelector('.ucs-article');
    barTitle = root.querySelector('.ucs-bar-title');
    countEl = root.querySelector('.ucs-count');
    syncPhotoButtons();

    root.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[data-close]')) return close();
      var go = t.closest('[data-go]');
      if (go) return swap(current + Number(go.getAttribute('data-go')));
      var ph = t.closest('[data-photo-set]');
      if (ph) {
        root.setAttribute('data-photo', ph.getAttribute('data-photo-set'));
        pref('ucs-photo', ph.getAttribute('data-photo-set'));
        syncPhotoButtons();
        return;
      }
      var am = t.closest('[data-amb-set]');
      if (am) {
        root.setAttribute('data-amb', am.getAttribute('data-amb-set'));
        pref('ucs-amb', am.getAttribute('data-amb-set'));
        syncPhotoButtons();
        return;
      }
      if (t.closest('[data-cta]')) {
        close();
        var cta = document.getElementById('cta');
        if (cta) setTimeout(function () { cta.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 380);
      }
    });
    scroller.addEventListener('scroll', onScroll, { passive: true });
  }

  function syncPhotoButtons() {
    var on = root.getAttribute('data-photo');
    root.querySelectorAll('[data-photo-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-photo-set') === on));
    });
    var amb = root.getAttribute('data-amb');
    root.querySelectorAll('[data-amb-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-amb-set') === amb));
    });
  }

  function onScroll() {
    var y = scroller.scrollTop;
    root.classList.toggle('is-scrolled', y > 8);
    var title = article.querySelector('.ucs-title');
    root.classList.toggle('is-past-hero', !!title && title.getBoundingClientRect().bottom < sheet.getBoundingClientRect().top + 56);
  }

  function render(c) {
    var nextCase = CASES[(current + 1) % CASES.length];
    var h = '';
    h += '<header class="ucs-hero"><div class="ucs-amb" aria-hidden="true"><b></b><i></i><i></i><i></i><u></u><s></s></div><div class="ucs-hero-grid"><div>';
    h += '<div class="ucs-meta" data-r style="--i:0">' + (c.logo ? '<img class="ucs-logo" data-client="' + c.id + '" src="' + c.logo + '" alt="' + esc(c.client) + '">' : '<span class="ucs-conf">' + esc(c.client) + '</span>') + '<i></i><span class="ucs-sector">' + esc(c.sector) + '</span></div>';
    h += '<h2 class="ucs-title" id="ucs-title" data-r>' + c.title.split(' ').map(function (w, i) { return '<span class="w" style="--w:' + i + '">' + esc(w) + '</span>'; }).join(' ') + '</h2>';
    h += '<p class="ucs-summary" data-r style="--i:2">' + esc(c.summary) + '</p>';
    h += '</div><figure class="ucs-photo" data-r style="--i:2"><img src="' + c.photo + '" alt=""></figure></div>';
    h += '<ul class="ucs-kpis" style="--kn:' + c.kpis.length + '">';
    c.kpis.forEach(function (k, i) {
      h += '<li class="ucs-kpi" data-r style="--i:' + (4 + i) + '"><div class="ucs-kpi-v"><span data-count="' + k.n + '" data-pre="' + (k.pre || '') + '" data-suf="' + (k.suf || '') + '">' + (k.pre || '') + k.n + (k.suf || '') + '</span>' + (k.unit ? '<small>' + esc(k.unit) + '</small>' : '') + '</div><div class="ucs-kpi-l">' + esc(k.l) + '</div></li>';
    });
    h += '</ul></header>';

    h += section('The Challenge', c.challenge, function () {
      return '<ul class="ucs-list" data-r style="--i:2">' + c.challenge.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    });
    h += section('What We Built', c.solution, function () {
      return '<ol class="ucs-list ucs-steps" data-r style="--i:2">' + c.solution.steps.map(function (s, i) {
        return '<li><span class="n">0' + (i + 1) + '</span><span class="t">' + esc(s[0]) + '</span><span class="d">' + esc(s[1]) + '</span></li>';
      }).join('') + '</ol>';
    });
    h += section('The Results', c.results, function () {
      return '<div class="ucs-compare">' + c.results.compare.map(function (m) {
        if (m.single) {
          return '<div class="ucs-cmp" data-r>' +
            '<div class="ucs-cmp-head"><span class="ucs-cmp-l">' + esc(m.l) + '</span><span class="ucs-cmp-tag">' + esc(m.tag) + '</span></div>' +
            '<div class="ucs-cmp-vals"><div class="ucs-cmp-val"><b>' + esc(m.a) + '</b><span>' + esc(m.al) + '</span></div></div>' +
            (m.bw == null ? '' : '<div class="ucs-bars ucs-bars-lbl" aria-hidden="true">' +
              '<div class="ucs-bar-row"><span>Before</span><div class="ucs-bar-line is-before" style="--w:' + m.bw + '%"></div></div>' +
              '<div class="ucs-bar-row"><span>After</span><div class="ucs-bar-line is-after" style="--w:' + m.aw + '%"></div></div>' +
            '</div>') +
          '</div>';
        }
        return '<div class="ucs-cmp" data-r>' +
          '<div class="ucs-cmp-head"><span class="ucs-cmp-l">' + esc(m.l) + '</span><span class="ucs-cmp-tag">' + esc(m.tag) + '</span></div>' +
          '<div class="ucs-cmp-vals">' +
            '<div class="ucs-cmp-val is-before"><b>' + esc(m.b) + '</b><span>' + esc(m.bl) + '</span></div>' +
            '<div class="ucs-cmp-arrow" aria-hidden="true">' + ICON.arrow + '</div>' +
            '<div class="ucs-cmp-val"><b>' + esc(m.a) + '</b><span>' + esc(m.al) + '</span></div>' +
          '</div>' +
          '<div class="ucs-bars" aria-hidden="true"><div class="ucs-bar-line is-before" style="--w:' + m.bw + '%"></div><div class="ucs-bar-line is-after" style="--w:' + m.aw + '%"></div></div>' +
        '</div>';
      }).join('') + '</div>' + (c.results.quote ? '<figure class="ucs-quote" data-r><blockquote>“' + esc(c.results.quote.text) + '”</blockquote><figcaption><b>' + esc(c.results.quote.who) + '</b><span>' + esc(c.results.quote.role) + '</span></figcaption></figure>' : '');
    });

    h += '<footer class="ucs-end" data-r><h3>Have a similar problem?<span>Let’s look at it together.</span></h3>' +
      '<div class="ucs-end-r"><button class="ucs-cta" type="button" data-cta>Book a Call</button>' +
      '<button class="ucs-next" type="button" data-go="1">Next case <b>' + esc(nextCase.title) + '</b>' + ICON.small + '</button></div></footer>';

    article.innerHTML = h;
    barTitle.innerHTML = '<b>' + esc(c.client) + '</b><span>' + esc(c.title) + '</span>';
    countEl.textContent = '0' + (current + 1) + ' / 0' + CASES.length;
    scroller.scrollTop = 0;
    onScroll();
  }

  function section(label, s, extra) {
    return '<section class="ucs-section"><h3 class="ucs-label" data-r>' + label + '</h3><div class="ucs-body">' +
      '<p class="ucs-lead" data-r style="--i:0">' + esc(s.lead) + '</p>' +
      '<p class="ucs-p" data-r style="--i:1">' + esc(s.p) + '</p>' + extra() + '</div></section>';
  }

  function observe() {
    if (io) io.disconnect();
    var els = article.querySelectorAll('[data-r]');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
        var c = en.target.querySelector('[data-count]');
        if (c) countUp(c, Number(getComputedStyle(en.target).getPropertyValue('--i') || 0) * 70);
      });
    }, { root: scroller, rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  function countUp(el, delay) {
    var to = Number(el.getAttribute('data-count')), suf = el.getAttribute('data-suf') || '', pre = el.getAttribute('data-pre') || '';
    var dur = 1300, start = null;
    el.textContent = pre + '0' + suf;
    function tick(t) {
      if (start === null) start = t + delay;
      var p = Math.min(1, Math.max(0, (t - start) / dur));
      var e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = pre + Math.round(to * e).toLocaleString('en-US') + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function open(index, trigger) {
    if (!root) build();
    clearTimeout(closeTimer);
    current = (index + CASES.length) % CASES.length;
    lastFocus = trigger || document.activeElement;
    render(CASES[current]);
    root.classList.add('is-mounted');
    document.documentElement.style.overflow = 'hidden';
    if (window.lenis && window.lenis.stop) window.lenis.stop();
    void sheet.offsetWidth;
    root.classList.add('is-open');
    setTimeout(observe, reduce ? 0 : 220);
    sheet.focus({ preventScroll: true });
    document.addEventListener('keydown', onKey, true);
  }

  function close() {
    if (!root || !root.classList.contains('is-open')) return;
    root.classList.remove('is-open');
    document.removeEventListener('keydown', onKey, true);
    closeTimer = setTimeout(function () {
      root.classList.remove('is-mounted', 'is-scrolled', 'is-past-hero');
      article.innerHTML = '';
      document.documentElement.style.overflow = '';
      if (window.lenis && window.lenis.start) window.lenis.start();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, reduce ? 0 : 440);
  }

  function swap(index) {
    current = (index + CASES.length) % CASES.length;
    article.style.transition = 'opacity .22s ease';
    article.style.opacity = '0';
    setTimeout(function () {
      render(CASES[current]);
      article.style.opacity = '1';
      observe();
    }, reduce ? 0 : 230);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key === 'ArrowRight') return swap(current + 1);
    if (e.key === 'ArrowLeft') return swap(current - 1);
    if (e.key !== 'Tab') return;
    var f = sheet.querySelectorAll('button:not([disabled])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* Liga os cartões do carrossel à folha nova. Os outros cartões ficam com o pop-up original. */
  function caseIndexFor(btn) {
    var id = btn.getAttribute('data-ucs');
    var h3 = btn.querySelector('h3');
    var text = h3 ? h3.textContent : '';
    for (var i = 0; i < CASES.length; i++) {
      if (id === CASES[i].id || (CASES[i].match && text.indexOf(CASES[i].match) !== -1)) return i;
    }
    return -1;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('#case-studies button');
    if (!btn) return;
    var i = caseIndexFor(btn);
    if (i === -1) return;
    e.preventDefault();
    e.stopPropagation();
    open(i, btn);
  }, true);

  /* O caso Proef ainda não existe no site: acrescenta o cartão ao carrossel, copiado de um cartão real. */
  /* Cartões que já existem no site: troca o título antigo pelo da página e os números pelos fechados.
     Clona o cartão (o React não o volta a escrever) e esconde o original. */
  function setCardContent(btn, c) {
    var img = btn.querySelector('img');
    if (img) { img.removeAttribute('srcset'); img.removeAttribute('sizes'); img.src = c.photo; img.alt = c.client + ' case study'; }
    var h3 = btn.querySelector('h3');
    h3.textContent = c.title;
    var vals = h3.nextElementSibling ? h3.nextElementSibling.querySelectorAll('p.text-xl') : [];
    c.card.kpis.forEach(function (k, i) {
      if (!vals[i]) return;
      vals[i].textContent = k[0];
      if (vals[i].nextElementSibling) vals[i].nextElementSibling.textContent = k[1];
    });
    var tag = btn.querySelector('p');
    if (tag && c.logo && tag.textContent.indexOf('Confidential') !== -1) {
      var logo = document.createElement('img');
      logo.src = c.logo; logo.alt = c.client;
      logo.style.cssText = 'height:20px;width:auto;display:block';
      tag.replaceWith(logo);
    }
  }
  function refreshCard(c) {
    var section = document.getElementById('case-studies');
    if (!section || section.querySelector('[data-ucs="' + c.id + '"]')) return;
    var src = null;
    section.querySelectorAll('button h3').forEach(function (h) { if (h.textContent.indexOf(c.match) !== -1 && !h.closest('button').hasAttribute('data-ucs')) src = h.closest('button'); });
    if (!src || !src.parentElement) return;
    var slide = src.parentElement.cloneNode(true);
    slide.removeAttribute('style');
    var btn = slide.querySelector('button');
    btn.setAttribute('data-ucs', c.id);
    btn.setAttribute('aria-label', 'View case study: ' + c.title);
    setCardContent(btn, c);
    src.parentElement.after(slide);
    src.parentElement.style.display = 'none';
  }
  /* Ordem dos cartões no carrossel, decidida pelo Sassa (28/11) */
  var CARD_ORDER = ['transdev', 'dourogas', 'proef', 'trust', 'inapal', 'vieira', 'epoca', 'mydoc'];
  CASES.sort(function (x, y) { return CARD_ORDER.indexOf(x.id) - CARD_ORDER.indexOf(y.id); }); /* as setas da folha seguem a mesma ordem */
  function orderCards() {
    var section = document.getElementById('case-studies');
    if (!section) return;
    var first = section.querySelector('[data-ucs="transdev"]');
    if (!first) return;
    var track = first.parentElement.parentElement;
    CARD_ORDER.forEach(function (id) {
      var b = section.querySelector('[data-ucs="' + id + '"]');
      if (b && b.parentElement.parentElement === track) track.appendChild(b.parentElement);
    });
  }
  function byId(id) { for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i]; }
  function addCard(c) {
    var section = document.getElementById('case-studies');
    if (!section || section.querySelector('[data-ucs="' + c.id + '"]')) return true;
    var src = null;
    section.querySelectorAll('button h3').forEach(function (h) { if (h.textContent.indexOf('Instant answers') !== -1 && !h.closest('button').hasAttribute('data-ucs')) src = h.closest('button'); });
    if (!src || !src.parentElement) return false;
    var anchorSlide = section.querySelector('[data-ucs="transdev"]') ? section.querySelector('[data-ucs="transdev"]').parentElement : src.parentElement;
    var slide = src.parentElement.cloneNode(true);
    slide.removeAttribute('style'); /* o original pode ainda estar a meio da animação de entrada */
    var btn = slide.querySelector('button');
    btn.setAttribute('data-ucs', c.id);
    btn.setAttribute('aria-label', 'View case study: ' + c.title);
    var img = btn.querySelector('img');
    img.removeAttribute('srcset'); img.removeAttribute('sizes');
    img.src = c.photo; img.alt = c.client + ' case study';
    var tag = btn.querySelector('p');
    if (tag && !c.logo) { tag.textContent = c.card.tag; }
    else if (tag) {
      var logo = document.createElement('img');
      logo.src = c.logo; logo.alt = c.client;
      logo.style.cssText = 'height:20px;width:auto;display:block';
      tag.replaceWith(logo);
    }
    setCardContent(btn, c);
    anchorSlide.after(slide);
    return true;
  }
  function hydrated() {
    var b = document.querySelector('#case-studies button');
    return !!b && Object.keys(b).some(function (k) { return k.indexOf('__reactFiber') === 0 || k.indexOf('__reactProps') === 0; });
  }
  var tries = 0;
  (function wait() {
    if (hydrated()) { CASES.forEach(function (c) { if (c.match) refreshCard(c); }); addCard(byId('proef')); addCard(byId('mydoc')); addCard(byId('epoca')); addCard(byId('dourogas')); orderCards(); }
    if (++tries < 80) setTimeout(wait, 250);
  })();

  window.__ucs = { open: open, close: close };
})();
