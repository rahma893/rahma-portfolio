/**
 * Bespoke animated technical architecture visuals for each specific project.
 * No repeated placeholder illustrations and no fabricated screenshots.
 */
function projectVisualSvg(kind, prefix) {
  var p = prefix || "card-";
  if (kind === "pipeline") {
    return (
      '<svg viewBox="0 0 460 250" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + p + 'frGrad" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#173a58"/><stop offset="100%" stop-color="#0d2236"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<!-- Docker Compose Container Frame -->' +
        '<rect x="10" y="14" width="440" height="222" rx="16" fill="rgba(7,19,34,0.45)" stroke="#35c8dc" stroke-opacity="0.34" stroke-dasharray="6 5"/>' +
        '<text x="24" y="34" fill="#5be2f2" font-family="monospace" font-size="10" letter-spacing="1.2">DOCKER COMPOSE · REAL-TIME STREAMING STACK</text>' +

        '<!-- Connectors -->' +
        '<path id="' + p + 'fr-p1" class="proj-flow-line" d="M 104 92 H 134" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="5 5"/>' +
        '<path id="' + p + 'fr-p2" class="proj-flow-line" d="M 222 92 H 252" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="5 5"/>' +
        '<path id="' + p + 'fr-p3" class="proj-flow-line" d="M 340 92 H 366 Q 376 92 376 102 V 144 Q 376 154 366 154 H 344" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="5 5"/>' +
        '<path id="' + p + 'fr-p4" class="proj-flow-line" d="M 244 178 H 188" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="5 5"/>' +

        '<!-- Animated Packets -->' +
        '<circle class="proj-packet" r="3.5" fill="#8cf0fc"><animateMotion dur="1.7s" repeatCount="indefinite"><mpath href="#' + p + 'fr-p1"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3.5" fill="#8cf0fc"><animateMotion dur="1.7s" begin="0.4s" repeatCount="indefinite"><mpath href="#' + p + 'fr-p2"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3.5" fill="#5be2f2"><animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite"><mpath href="#' + p + 'fr-p3"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3.5" fill="#8cf0fc"><animateMotion dur="1.9s" begin="1.1s" repeatCount="indefinite"><mpath href="#' + p + 'fr-p4"/></animateMotion></circle>' +

        '<!-- Node 1: Python Faker -->' +
        '<rect x="24" y="56" width="80" height="72" rx="12" fill="url(#' + p + 'frGrad)" stroke="#48d6e8" stroke-opacity="0.55"/>' +
        '<circle cx="38" cy="70" r="3" fill="#5be2f2" class="proj-pulse"/>' +
        '<text x="34" y="96" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Python</text>' +
        '<text x="34" y="112" fill="#9eb1c6" font-family="monospace" font-size="9">Faker Events</text>' +

        '<!-- Node 2: Apache Kafka -->' +
        '<rect x="134" y="56" width="88" height="72" rx="12" fill="url(#' + p + 'frGrad)" stroke="#48d6e8" stroke-opacity="0.65"/>' +
        '<circle cx="148" cy="70" r="3" fill="#5be2f2" class="proj-pulse"/>' +
        '<text x="144" y="96" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Kafka</text>' +
        '<text x="144" y="112" fill="#9eb1c6" font-family="monospace" font-size="9">Event Topic</text>' +

        '<!-- Node 3: Spark Streaming -->' +
        '<rect x="252" y="56" width="88" height="72" rx="12" fill="url(#' + p + 'frGrad)" stroke="#7be9f7" stroke-opacity="0.7"/>' +
        '<circle cx="266" cy="70" r="3" fill="#8cf0fc" class="proj-pulse"/>' +
        '<text x="262" y="96" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Spark</text>' +
        '<text x="262" y="112" fill="#9eb1c6" font-family="monospace" font-size="9">Streaming</text>' +

        '<!-- Node 4: PostgreSQL -->' +
        '<rect x="244" y="146" width="100" height="70" rx="12" fill="url(#' + p + 'frGrad)" stroke="#48d6e8" stroke-opacity="0.6"/>' +
        '<ellipse cx="268" cy="170" rx="12" ry="4" fill="#1a4e6b" stroke="#5be2f2"/>' +
        '<path d="M256 170v16a12 4 0 0 0 24 0v-16" fill="#102c44" stroke="#35c8dc"/>' +
        '<text x="288" y="177" fill="#f1f5f9" font-family="sans-serif" font-size="10.5" font-weight="600">Postgres</text>' +
        '<text x="288" y="192" fill="#9eb1c6" font-family="monospace" font-size="8.5">Storage</text>' +

        '<!-- Node 5: Streamlit Dashboard -->' +
        '<rect x="24" y="146" width="164" height="70" rx="12" fill="url(#' + p + 'frGrad)" stroke="#7be9f7" stroke-opacity="0.72"/>' +
        '<text x="38" y="169" fill="#5be2f2" font-family="monospace" font-size="9.5">STREAMLIT DASHBOARD</text>' +
        '<rect x="38" y="182" width="14" height="22" rx="3" fill="#236a84"/>' +
        '<rect x="58" y="174" width="14" height="30" rx="3" fill="#35c8dc"/>' +
        '<rect x="78" y="186" width="14" height="18" rx="3" fill="#2b8ea8"/>' +
        '<rect x="98" y="168" width="14" height="36" rx="3" fill="#8cf0fc"/>' +
        '<text x="122" y="188" fill="#f1f5f9" font-family="sans-serif" font-size="10" font-weight="600">Live</text>' +
        '<text x="122" y="201" fill="#9eb1c6" font-family="monospace" font-size="8.5">Telemetry</text>' +
      '</svg>'
    );
  }

  if (kind === "dag") {
    return (
      '<svg viewBox="0 0 360 175" aria-hidden="true">' +
        '<text x="16" y="24" fill="#5be2f2" font-family="monospace" font-size="9.5" letter-spacing="1.1">APACHE AIRFLOW · DAG GRAPH</text>' +
        '<path id="' + p + 'dag-p1" class="proj-flow-line" d="M 106 94 H 134" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="4 4"/>' +
        '<path id="' + p + 'dag-p2" class="proj-flow-line" d="M 226 94 H 254" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="4 4"/>' +
        '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="1.8s" repeatCount="indefinite"><mpath href="#' + p + 'dag-p1"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="1.8s" begin="0.7s" repeatCount="indefinite"><mpath href="#' + p + 'dag-p2"/></animateMotion></circle>' +

        '<!-- Task 1 -->' +
        '<rect x="14" y="58" width="92" height="72" rx="12" fill="#0f2840" stroke="#48d6e8" stroke-opacity="0.65"/>' +
        '<rect x="14" y="58" width="92" height="6" rx="3" fill="#34d399"/>' +
        '<text x="24" y="84" fill="#5be2f2" font-family="monospace" font-size="8.5">BashOperator</text>' +
        '<text x="24" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">print_date</text>' +
        '<text x="24" y="118" fill="#9eb1c6" font-family="monospace" font-size="8">Task 01</text>' +

        '<!-- Task 2 -->' +
        '<rect x="134" y="58" width="92" height="72" rx="12" fill="#0f2840" stroke="#48d6e8" stroke-opacity="0.65"/>' +
        '<rect x="134" y="58" width="92" height="6" rx="3" fill="#34d399"/>' +
        '<text x="144" y="84" fill="#5be2f2" font-family="monospace" font-size="8.5">PythonOp</text>' +
        '<text x="144" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">welcome_msg</text>' +
        '<text x="144" y="118" fill="#9eb1c6" font-family="monospace" font-size="8">Task 02</text>' +

        '<!-- Task 3 -->' +
        '<rect x="254" y="58" width="92" height="72" rx="12" fill="#0f2840" stroke="#7be9f7" stroke-opacity="0.75"/>' +
        '<rect x="254" y="58" width="92" height="6" rx="3" fill="#5be2f2"/>' +
        '<text x="264" y="84" fill="#5be2f2" font-family="monospace" font-size="8.5">PythonOp</text>' +
        '<text x="264" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">random_txt</text>' +
        '<text x="264" y="118" fill="#9eb1c6" font-family="monospace" font-size="8">Task 03</text>' +

        '<text x="16" y="156" fill="#9eb1c6" font-family="monospace" font-size="8.5">t1 &gt;&gt; t2 &gt;&gt; t3 · Scheduled Dependencies</text>' +
      '</svg>'
    );
  }

  if (kind === "spark") {
    return (
      '<svg viewBox="0 0 360 175" aria-hidden="true">' +
        '<text x="16" y="24" fill="#5be2f2" font-family="monospace" font-size="9.5" letter-spacing="1.1">PYSPARK · DISTRIBUTED ENGINE</text>' +
        '<path id="' + p + 'sp-p1" class="proj-flow-line" d="M 96 90 L 138 64" fill="none" stroke="#48d6e8" stroke-width="1.6" stroke-dasharray="4 4"/>' +
        '<path id="' + p + 'sp-p2" class="proj-flow-line" d="M 96 90 L 138 118" fill="none" stroke="#48d6e8" stroke-width="1.6" stroke-dasharray="4 4"/>' +
        '<path id="' + p + 'sp-p3" class="proj-flow-line" d="M 226 64 L 260 90" fill="none" stroke="#48d6e8" stroke-width="1.6" stroke-dasharray="4 4"/>' +
        '<path id="' + p + 'sp-p4" class="proj-flow-line" d="M 226 118 L 260 90" fill="none" stroke="#48d6e8" stroke-width="1.6" stroke-dasharray="4 4"/>' +

        '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#' + p + 'sp-p1"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="2s" begin="0.5s" repeatCount="indefinite"><mpath href="#' + p + 'sp-p2"/></animateMotion></circle>' +
        '<circle class="proj-packet" r="3" fill="#5be2f2"><animateMotion dur="2s" begin="0.9s" repeatCount="indefinite"><mpath href="#' + p + 'sp-p3"/></animateMotion></circle>' +

        '<!-- Input -->' +
        '<rect x="14" y="60" width="82" height="60" rx="12" fill="#0f2840" stroke="#48d6e8" stroke-opacity="0.6"/>' +
        '<text x="24" y="86" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Spark</text>' +
        '<text x="24" y="103" fill="#9eb1c6" font-family="monospace" font-size="8.5">CSV / RDDs</text>' +

        '<!-- Branch 1: RDD -->' +
        '<rect x="138" y="42" width="88" height="44" rx="10" fill="#112e49" stroke="#35c8dc" stroke-opacity="0.7"/>' +
        '<text x="148" y="61" fill="#5be2f2" font-family="monospace" font-size="8.5">map · filter</text>' +
        '<text x="148" y="76" fill="#cbd5e1" font-family="monospace" font-size="8">reduceByKey</text>' +

        '<!-- Branch 2: DataFrames -->' +
        '<rect x="138" y="96" width="88" height="44" rx="10" fill="#112e49" stroke="#35c8dc" stroke-opacity="0.7"/>' +
        '<text x="148" y="115" fill="#5be2f2" font-family="monospace" font-size="8.5">DataFrames</text>' +
        '<text x="148" y="130" fill="#cbd5e1" font-family="monospace" font-size="8">groupBy · agg</text>' +

        '<!-- Output -->' +
        '<rect x="260" y="60" width="86" height="60" rx="12" fill="#0f2840" stroke="#7be9f7" stroke-opacity="0.75"/>' +
        '<text x="270" y="86" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Output</text>' +
        '<text x="270" y="103" fill="#5be2f2" font-family="monospace" font-size="8.5">Aggregated</text>' +

        '<text x="16" y="160" fill="#9eb1c6" font-family="monospace" font-size="8.5">SparkSession · Parallel Partition Processing</text>' +
      '</svg>'
    );
  }

  return (
    '<svg viewBox="0 0 360 175" aria-hidden="true">' +
      '<text x="16" y="24" fill="#5be2f2" font-family="monospace" font-size="9.5" letter-spacing="1.1">SSIS &amp; SQL SERVER · ETL FLOW</text>' +
      '<path id="' + p + 'etl-p1" class="proj-flow-line" d="M 106 94 H 134" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="4 4"/>' +
      '<path id="' + p + 'etl-p2" class="proj-flow-line" d="M 226 94 H 254" fill="none" stroke="#48d6e8" stroke-width="1.8" stroke-dasharray="4 4"/>' +
      '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="1.9s" repeatCount="indefinite"><mpath href="#' + p + 'etl-p1"/></animateMotion></circle>' +
      '<circle class="proj-packet" r="3" fill="#8cf0fc"><animateMotion dur="1.9s" begin="0.75s" repeatCount="indefinite"><mpath href="#' + p + 'etl-p2"/></animateMotion></circle>' +

      '<!-- Extract -->' +
      '<rect x="14" y="58" width="92" height="72" rx="12" fill="#0f2840" stroke="#48d6e8" stroke-opacity="0.6"/>' +
      '<text x="24" y="82" fill="#5be2f2" font-family="monospace" font-size="8.5">01 · EXTRACT</text>' +
      '<text x="24" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">Telecom</text>' +
      '<text x="24" y="117" fill="#9eb1c6" font-family="monospace" font-size="8.5">Source Data</text>' +

      '<!-- Transform -->' +
      '<rect x="134" y="58" width="92" height="72" rx="12" fill="#112e49" stroke="#7be9f7" stroke-opacity="0.7"/>' +
      '<text x="144" y="82" fill="#5be2f2" font-family="monospace" font-size="8.5">02 · TRANSFORM</text>' +
      '<text x="144" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">SSIS Flow</text>' +
      '<text x="144" y="117" fill="#9eb1c6" font-family="monospace" font-size="8.5">Integration</text>' +

      '<!-- Load -->' +
      '<rect x="254" y="58" width="92" height="72" rx="12" fill="#0f2840" stroke="#48d6e8" stroke-opacity="0.65"/>' +
      '<text x="264" y="82" fill="#5be2f2" font-family="monospace" font-size="8.5">03 · LOAD</text>' +
      '<text x="264" y="102" fill="#f1f5f9" font-family="sans-serif" font-size="11" font-weight="600">SQL Server</text>' +
      '<text x="264" y="117" fill="#9eb1c6" font-family="monospace" font-size="8.5">Destination</text>' +

      '<text x="16" y="156" fill="#9eb1c6" font-family="monospace" font-size="8.5">Control Flow · Data Flow Package</text>' +
    '</svg>'
  );
}

function projectVisualLabel(kind) {
  var labels = {
    pipeline: "Streaming Architecture",
    dag: "Workflow DAG",
    spark: "Distributed Notebook",
    etl: "SSIS Data Flow"
  };
  return labels[kind] || "Architecture";
}

function projectVisual(kind) {
  return (
    '<div class="project-visual" aria-hidden="true">' +
      '<span class="project-visual__label">' + escapeHtml(projectVisualLabel(kind)) + "</span>" +
      '<div class="project-visual__inner">' + projectVisualSvg(kind) + "</div>" +
    "</div>"
  );
}

function projectModal(project) {
  var html = "";
  html += '<p class="modal-kicker">' + (project.featured ? "Featured Project" : "Project Overview") + "</p>";
  html += '<h2 id="modal-title">' + escapeHtml(project.title) + "</h2>";
  if (project.subtitle) html += '<p class="modal-sub">' + escapeHtml(project.subtitle) + "</p>";
  html += '<div class="modal-diagram" aria-hidden="true">' + projectVisualSvg(project.visual, "modal-") + "</div>";
  if (project.honestLabel) html += '<p class="callout">' + escapeHtml(project.honestLabel) + "</p>";
  if (project.overview) {
    html += "<h3>Overview</h3><p>" + escapeHtml(project.overview) + "</p>";
  }
  if (project.workflow && project.workflow.length) {
    html += "<h3>" + escapeHtml(project.workflowTitle || "Workflow") + "</h3><ol>";
    project.workflow.forEach(function (step) {
      html += "<li>" + escapeHtml(step) + "</li>";
    });
    html += "</ol>";
  }
  if (project.topics && project.topics.length) {
    html += "<h3>" + escapeHtml(project.topicsTitle || "Topics covered") + '</h3><ul class="plain">';
    project.topics.forEach(function (topic) {
      html += "<li>" + escapeHtml(topic) + "</li>";
    });
    html += "</ul>";
  }
  if (project.technologies && project.technologies.length) {
    html += '<h3>Technologies</h3><ul class="chips">';
    project.technologies.forEach(function (tech) {
      html += '<li class="chip">' + escapeHtml(tech) + "</li>";
    });
    html += "</ul>";
  }
  if (project.categoryNote) html += '<p class="callout">' + escapeHtml(project.categoryNote) + "</p>";
  if (project.note) html += '<p class="callout">' + escapeHtml(project.note) + "</p>";
  html += '<div class="card-actions" style="margin-top:1.25rem">' + externalLink(project.github, "View on GitHub") + "</div>";
  return html;
}

function projectCard(project, index, isFilterChange) {
  var featured = project.featured ? " project-card--featured" : "";
  var animClass = isFilterChange ? " is-filtered-in" : " reveal";
  var pills = (project.categories || []).map(function (id) {
    return '<span class="badge">' + escapeHtml(categoryLabel(id)) + "</span>";
  }).join("");
  var chips = (project.technologies || []).map(function (tech) {
    return '<li class="chip">' + escapeHtml(tech) + "</li>";
  }).join("");

  var stagesHtml = "";
  if (project.featured) {
    stagesHtml =
      '<div class="project-stages" aria-label="Pipeline flow">' +
        '<span>Faker</span><span class="stage-arrow">→</span>' +
        '<span>Kafka</span><span class="stage-arrow">→</span>' +
        '<span>Spark</span><span class="stage-arrow">→</span>' +
        '<span>PostgreSQL</span><span class="stage-arrow">→</span>' +
        '<span>Streamlit</span>' +
      "</div>";
  }

  return (
    '<article class="project-card' + featured + animClass + '" style="--stagger:' + index + '" data-categories="' + escapeHtml((project.categories || []).join(" ")) + '">' +
      projectVisual(project.visual) +
      '<div class="project-body">' +
        '<div class="stack-meta">' +
          (project.featured ? '<span class="badge badge--featured"><span class="pulse-dot" aria-hidden="true"></span>Featured Project</span>' : "") +
          pills +
        "</div>" +
        "<h3>" + escapeHtml(project.title) + "</h3>" +
        (project.subtitle ? '<p class="subtitle">' + escapeHtml(project.subtitle) + "</p>" : "") +
        (project.honestLabel ? '<p class="honest-pill">' + escapeHtml(project.honestLabel) + "</p>" : "") +
        "<p>" + escapeHtml(project.description) + "</p>" +
        stagesHtml +
        '<ul class="chips">' + chips + "</ul>" +
        '<div class="card-actions">' +
          externalLink(project.github, "GitHub") +
          '<button class="btn btn--primary btn--small btn--sheen" type="button" data-project="' + escapeHtml(project.id) + '">View Details</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function initProjects() {
  var root = document.getElementById("projects-root");
  var filters = document.getElementById("project-filters");
  var count = document.getElementById("project-count");
  var current = "all";
  var hasRenderedOnce = false;

  filters.innerHTML = PORTFOLIO.projectFilters.map(function (filter, index) {
    return '<button class="filter" type="button" data-filter="' + filter.id + '" aria-pressed="' + (index === 0 ? "true" : "false") + '">' + escapeHtml(filter.label) + "</button>";
  }).join("");

  function render(filterId) {
    current = filterId;
    var list = PORTFOLIO.projects.filter(function (project) {
      if (filterId === "all") return true;
      return (project.categories || []).indexOf(filterId) !== -1;
    });
    if (!list.length) {
      root.innerHTML = '<p class="empty-state">No projects in this category yet. Published work so far is listed under the categories it belongs to.</p>';
    } else {
      root.innerHTML = list.map(function (project, idx) {
        return projectCard(project, idx, hasRenderedOnce);
      }).join("");
    }
    var noun = list.length === 1 ? "project" : "projects";
    count.textContent = "Showing " + list.length + " " + noun;
    Array.prototype.forEach.call(filters.querySelectorAll(".filter"), function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === filterId ? "true" : "false");
    });

    if (typeof observeReveals === "function") observeReveals(root);
    if (typeof bindProjectTilt === "function") bindProjectTilt(root);
    hasRenderedOnce = true;
  }

  filters.addEventListener("click", function (event) {
    var button = event.target.closest("[data-filter]");
    if (!button) return;
    render(button.getAttribute("data-filter"));
  });

  filters.addEventListener("keydown", function (event) {
    var buttons = Array.prototype.slice.call(filters.querySelectorAll("button"));
    var index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      var next = event.key === "ArrowRight" ? (index + 1) % buttons.length : (index - 1 + buttons.length) % buttons.length;
      buttons[next].focus();
    }
  });

  root.addEventListener("click", function (event) {
    var button = event.target.closest("[data-project]");
    if (!button) return;
    var project = PORTFOLIO.projects.filter(function (item) {
      return item.id === button.getAttribute("data-project");
    })[0];
    if (project) openModal(projectModal(project));
  });

  render(current);
}
