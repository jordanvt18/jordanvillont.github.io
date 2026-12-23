---
layout: figma-page
title: "Proyectos"
eyebrow: "Portfolio"
sub: "Explora 16 proyectos por área. Cada tarjeta enlaza al código, y los proyectos con una interfaz pública incluyen acceso directo."
permalink: /projects/
---

<div class="project-filters" id="project-filters" hidden role="group" aria-label="Filtrar proyectos">
  <button type="button" data-filter="all" aria-pressed="true">Todos</button>
  <button type="button" data-filter="ai" aria-pressed="false">IA aplicada</button>
  <button type="button" data-filter="data" aria-pressed="false">Datos y sociedad</button>
  <button type="button" data-filter="engineering" aria-pressed="false">Ingeniería</button>
</div>

<div class="proj-grid project-catalog" id="project-catalog">
  <article class="proj" id="radar-valorizacion-urbana" data-category="ai">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/quito.jpg" alt="Vista real de Quito: ciudad donde opera el Radar de Valorización Urbana" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>LightGBM</i><i>CNN+MLP</i><i>H3</i><i>FastAPI</i></div>
      <h3>Radar de Valorización Urbana</h3>
      <p>Valorización inmobiliaria Quito/Guayaquil con intervalos calibrados y SHAP.</p>
      <div class="metrics"><span>MAE<b>~8.4%</b></span><span>Cobertura<b>91%</b></span></div>
      <div class="proj-actions"><a href="{{ site.baseurl }}/case-studies/#radar">Ver caso →</a><a href="https://github.com/jordanvt18/radar-valorizacion-urbana" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="bioseguridad-camaron-AI" data-category="ai">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/camaronera.jpg" alt="Piscinas camaroneras reales de Ecuador: el dominio de Bioseguridad Camarón AI" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>LSTM</i><i>PPO</i><i>FastAPI</i></div>
      <h3>Bioseguridad Camarón AI</h3>
      <p>Brotes en piscinas con DL+RL y simulador económico.</p>
      <div class="metrics"><span>Alerta<b>7–14 días</b></span><span>Costo simulado<b>−22%</b></span></div>
      <div class="proj-actions"><a href="{{ site.baseurl }}/case-studies/#biosecurity">Ver caso →</a><a href="https://github.com/jordanvt18/bioseguridad-camaron-AI" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="banana-disease-detection" data-category="ai">
    <div class="cover chart"><img src="{{ site.baseurl }}/assets/images/projects/banana-cordana.png" alt="Predicción del modelo en una hoja de banano con enfermedad Cordana" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>ResNet18</i><i>ONNX</i><i>Docker</i></div>
      <h3>Banana Disease Detection</h3>
      <p>Detección de enfermedades del banano por visión por computador.</p>
      <div class="metrics"><span>Validación<b>5-fold CV</b></span><span>Tests<b>24/24</b></span></div>
      <div class="proj-actions"><a href="{{ site.baseurl }}/case-studies/#banana">Ver caso →</a><a href="https://github.com/jordanvt18/banana-disease-detection" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="transparency-index-ecuador" data-category="data">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/transparencia.jpg" alt="Palacio Municipal de Quito: contexto real del Índice de Transparencia" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>Índice compuesto</i><i>FastAPI</i></div>
      <h3>Transparency Index Ecuador</h3>
      <p>Índice de transparencia municipal y comparador de municipios pares.</p>
      <div class="metrics"><span>Cobertura<b>221</b></span><span>Año<b>2025</b></span></div>
      <div class="proj-actions"><a href="{{ site.baseurl }}/case-studies/#transparency">Ver caso →</a><a href="https://github.com/jordanvt18/transparency-index-ecuador" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="perfil-profesionalizacion-partidos-ecuador" data-category="data">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/asamblea.jpg" alt="Pleno real de la Asamblea Nacional del Ecuador" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>ETL</i><i>NLP</i><i>CI/CD</i></div>
      <h3>Perfil Profesionalización Partidos</h3>
      <p>Prototipo de índice electoral reproducible con datos de demostración identificados.</p>
      <div class="metrics"><span>Metodología<b>60/40</b></span></div>
      <div class="proj-actions"><a href="https://jordanvt18.github.io/perfil-profesionalizacion-partidos-ecuador/" target="_blank" rel="noopener">Abrir dashboard ↗</a><a href="https://github.com/jordanvt18/perfil-profesionalizacion-partidos-ecuador" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="python-data-processing-benchmark" data-category="engineering">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/benchmark-chart.svg" alt="Gráfico del benchmark: tiempo relativo vs Pandas" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>Pandas</i><i>Polars</i><i>data.table</i></div>
      <h3>Python Data Processing Benchmark</h3>
      <p>Comparativa reproducible de tiempo y memoria para decidir stack con evidencia.</p>
      <div class="metrics"><span>Protocolo<b>controlado</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/python-data-processing-benchmark" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="bancos-cooperativas-ecuador" data-category="data">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/bancos.jpg" alt="Edificio real del Banco Central del Ecuador" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>JS/HTML</i><i>Pipelines CI</i></div>
      <h3>Bancos &amp; Cooperativas Ecuador</h3>
      <p>Comparador de seguridad financiera: solvencia, morosidad, liquidez, ROA/ROE.</p>
      <div class="metrics"><span>Indicadores<b>7</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/bancos-cooperativas-ecuador" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="smartlife-analyzer" data-category="ai">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/smartlife-dashboard.jpg" alt="Dashboard de salud predictiva SmartLife Analyzer" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>Node.js</i><i>Estático</i></div>
      <h3>SmartLife Analyzer</h3>
      <p>Analítica de salud 100% local con retraining y validación holdout.</p>
      <div class="metrics"><span>Privacidad<b>100% local</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/smartlife-analyzer" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="ecuador-crime-analysis" data-category="data">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/crime-ridgeline.png" alt="Ridgeline real de criminalidad por provincia del Ecuador" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>ARIMA</i><i>Econometría espacial</i><i>Dash</i></div>
      <h3>Ecuador Crime Analysis</h3>
      <p>Analítica espacial y temporal de criminalidad con 43,976 registros oficiales.</p>
      <div class="metrics"><span>Registros<b>43,976</b></span><span>Índices<b>3</b></span></div>
      <div class="proj-actions"><a href="https://jordanvt18.github.io/ecuador-crime-analysis/" target="_blank" rel="noopener">Abrir dashboard ↗</a><a href="https://github.com/jordanvt18/ecuador-crime-analysis" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="cotas-embalses-ecuador" data-category="data">
    <div class="cover chart"><img src="{{ site.baseurl }}/assets/images/projects/reservoir-levels.png" alt="Serie de niveles y umbrales operativos del embalse Mazar" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>CRISP-DM</i><i>Daily ETL</i><i>GitHub Pages</i></div>
      <h3>Monitor de Cotas de Embalses</h3>
      <p>Monitoreo automatizado y verificable de las cotas de la cascada del Paute frente a comunicados oficiales, con datos diarios versionados.</p>
      <div class="metrics"><span>Embalses<b>3</b></span><span>Recolección<b>diaria</b></span></div>
      <div class="proj-actions"><a href="https://jordanvt18.github.io/cotas-embalses-ecuador/" target="_blank" rel="noopener">Abrir dashboard ↗</a><a href="https://github.com/jordanvt18/cotas-embalses-ecuador" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="riesgo-sismico-ecuador" data-category="data">
    <div class="cover chart"><img src="{{ site.baseurl }}/assets/images/projects/seismic-risk-map.png" alt="Mapa de riesgo sísmico de Ecuador por cantón" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>CRISP-DM</i><i>Omori-Utsu</i><i>Spatial index</i></div>
      <h3>Riesgo Sísmico Ecuador</h3>
      <p>Índice de peligro y exposición por cantón (1983–2026) y estimación estadística de tasas de réplicas mediante Omori-Utsu.</p>
      <div class="metrics"><span>Período<b>1983–2026</b></span><span>Validación<b>fuera de muestra</b></span></div>
      <div class="proj-actions"><a href="https://jordanvt18.github.io/riesgo-sismico-ecuador/" target="_blank" rel="noopener">Abrir dashboard ↗</a><a href="https://github.com/jordanvt18/riesgo-sismico-ecuador" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="ec-empleo-crimen" data-category="data">
    <div class="cover chart"><img src="{{ site.baseurl }}/assets/images/projects/employment-crime-evidence.png" alt="Dispersión de subempleo y homicidios por provincia de Ecuador" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>CRISP-DM</i><i>ENEMDU</i><i>Panel</i></div>
      <h3>Empleo &amp; Homicidios</h3>
      <p>Panel provincial que vincula desempleo y criminalidad letal (2018–2026) con microdatos oficiales — asociación rigurosa, no causal.</p>
      <div class="metrics"><span>Provincias<b>24</b></span><span>Período<b>2018–2026</b></span></div>
      <div class="proj-actions"><a href="https://jordanvt18.github.io/ec-empleo-crimen/" target="_blank" rel="noopener">Abrir dashboard ↗</a><a href="https://github.com/jordanvt18/ec-empleo-crimen" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="commercial-causal-evals" data-category="ai">
    <div class="cover"><div class="cov">RD·EVALS</div></div>
    <div class="body">
      <div class="tags"><i>DeepEval</i><i>LangGraph</i><i>Langfuse</i><i>Sharp RD</i></div>
      <h3>Evals de Agente Causal (RD)</h3>
      <p>Arnés de evaluación para un agente de inferencia causal: fidelidad numérica determinista, honestidad metodológica y consistencia.</p>
      <div class="metrics"><span>Métricas<b>4</b></span><span>Verificación<b>texto ↔ tool</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/commercial-causal-evals" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="my-chatbot-agent" data-category="ai">
    <div class="cover"><div class="cov">CHATBOT</div></div>
    <div class="body">
      <div class="tags"><i>Python</i><i>Streamlit</i><i>Live demo</i></div>
      <h3>Agente Conversacional</h3>
      <p>Agente conversacional bilingüe con umbral de confianza del 80% y registro de errores para mejorar el modelo.</p>
      <div class="metrics"><span>Intenciones<b>4</b></span><span>Puerta<b>80%</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/my-chatbot-agent" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="ml-system-design-template" data-category="engineering">
    <div class="cover"><div class="cov">ML·SD</div></div>
    <div class="body">
      <div class="tags"><i>Mypy strict</i><i>Ruff</i><i>Pytest</i></div>
      <h3>Plantilla ML System Design</h3>
      <p>Plantilla de repo ML lista para producción: tipado estricto, testing, linting y validación de drift con PSI de serie.</p>
      <div class="metrics"><span>Módulos<b>3</b></span><span>Puertas de calidad<b>4</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/ml-system-design-template" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
  <article class="proj" id="jordanvillont.github.io" data-category="engineering">
    <div class="cover"><img src="{{ site.baseurl }}/assets/images/projects/portafolio-home.jpg" alt="Este portafolio en producción" loading="lazy" /></div>
    <div class="body">
      <div class="tags"><i>Jekyll</i><i>GitHub Actions</i></div>
      <h3>jordanvillont.github.io</h3>
      <p>Este portafolio: Jekyll + design system propio, deploy automático por GitHub Actions.</p>
      <div class="metrics"><span>Deploy<b>automático</b></span></div>
      <div class="proj-actions"><a href="https://github.com/jordanvt18/jordanvillont.github.io" target="_blank" rel="noopener">Ver código →</a></div>
    </div>
  </article>
</div>

<div class="section" style="padding-top: 0;">
  <div class="container">
    <p><a class="btn btn-primary" href="{{ site.baseurl }}/case-studies/">Ver casos de estudio →</a> &nbsp; <a class="btn btn-ghost" href="{{ site.baseurl }}/legacy/">Portafolio v1 (legacy) →</a></p>
  </div>
</div>

<script>
  (function () {
    'use strict';
    var filters = document.getElementById('project-filters');
    var catalog = document.getElementById('project-catalog');
    if (!filters || !catalog) return;
    var buttons = filters.querySelectorAll('button[data-filter]');
    var cards = catalog.querySelectorAll('article[data-category]');
    filters.hidden = false;
    filters.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-filter]');
      if (!button) return;
      var selected = button.getAttribute('data-filter');
      buttons.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      cards.forEach(function (card) {
        card.hidden = selected !== 'all' && card.getAttribute('data-category') !== selected;
      });
    });
  })();
</script>
