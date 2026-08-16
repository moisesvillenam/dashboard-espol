
(function () {
  "use strict";

  var COLOR_MORADO = "#440154";
  var COLOR_VERDE = "#21918C";
  var COLOR_AMBAR = "#b8860b";
  var COLOR_GRIS = "#9a94a0";

  Highcharts.setOptions({
    chart: {
      style: { fontFamily: "Inter, -apple-system, sans-serif" },
      backgroundColor: "transparent",
      spacing: [8, 8, 8, 8]
    },
    title: { text: null },
    credits: { enabled: false },
    colors: [COLOR_MORADO, COLOR_VERDE, COLOR_AMBAR, COLOR_GRIS],
    legend: {
      itemStyle: { fontSize: "12px", fontWeight: "500", color: "#33303a" }
    },
    xAxis: {
      lineColor: "#e2dde2",
      tickColor: "#e2dde2",
      labels: { style: { fontSize: "11.5px", color: "#5a5460" } }
    },
    yAxis: {
      gridLineColor: "#eee8ec",
      labels: { style: { fontSize: "11.5px", color: "#5a5460" } },
      title: { style: { fontSize: "12px", color: "#5a5460" } }
    },
    tooltip: {
      backgroundColor: "#1c1a1f",
      style: { color: "#faf8f6", fontSize: "12px" },
      borderWidth: 0,
      borderRadius: 8
    }
  });

  function cargarJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("No se pudo cargar " + url + " (" + r.status + ")");
      return r.json();
    });
  }

  function marcarError(id, err) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = '<div class="error-carga">No se pudo cargar este gráfico: ' + err.message + "</div>";
    console.error(err);
  }

  function pct(x, decimales) {
    return (x * 100).toFixed(decimales === undefined ? 0 : decimales) + " %";
  }


  function pintarKPIs(pantalla, sedentarismo) {
    document.getElementById("kpi-horas-pantalla").textContent = pantalla.media.toFixed(2) + " h";
    document.getElementById("kpi-sedentarios").textContent = pct(sedentarismo.proporcion_muestral, 0);
    document.getElementById("kpi-prob-8h").textContent = pct(pantalla.prob_mas_8h, 0);
    document.getElementById("kpi-prob-mayoria").textContent = pct(sedentarismo.prob_mayor_50, 0);
  }


  function pintarEDA(eda) {
    Highcharts.chart("g-facultad", {
      chart: { type: "bar" },
      xAxis: { categories: eda.facultad.map(function (d) { return d.categoria; }), title: { text: null } },
      yAxis: { title: { text: "Estudiantes" }, allowDecimals: false },
      legend: { enabled: false },
      plotOptions: { bar: { color: COLOR_MORADO, borderRadius: 3, dataLabels: { enabled: true, style: { fontSize: "11px" } } } },
      series: [{ name: "Estudiantes", data: eda.facultad.map(function (d) { return d.n; }) }],
      tooltip: { pointFormat: "<b>{point.y}</b> estudiantes" }
    });
    Highcharts.chart("g-genero", {
      chart: { type: "column" },
      xAxis: { categories: eda.genero.map(function (d) { return d.categoria; }) },
      yAxis: { title: { text: null }, allowDecimals: false },
      legend: { enabled: false },
      plotOptions: { column: { color: COLOR_VERDE, borderRadius: 3, pointWidth: 46, dataLabels: { enabled: true } } },
      series: [{ name: "Estudiantes", data: eda.genero.map(function (d) { return d.n; }) }],
      tooltip: { pointFormat: "<b>{point.y}</b> estudiantes" }
    });
    Highcharts.chart("g-sedentario", {
      chart: { type: "column" },
      xAxis: { categories: eda.sedentario.map(function (d) { return "Sedentario: " + d.categoria; }) },
      yAxis: { title: { text: null }, allowDecimals: false },
      legend: { enabled: false },
      plotOptions: { column: { color: COLOR_MORADO, borderRadius: 3, pointWidth: 46, dataLabels: { enabled: true } } },
      series: [{ name: "Estudiantes", data: eda.sedentario.map(function (d) { return d.n; }) }],
      tooltip: { pointFormat: "<b>{point.y}</b> estudiantes" }
    });

    var hist = eda.pantalla_hist
      .map(function (d) { return { x: Number(d.categoria), y: d.n }; })
      .sort(function (a, b) { return a.x - b.x; });

    Highcharts.chart("g-pantalla-hist", {
      chart: { type: "column" },
      xAxis: {
        categories: hist.map(function (d) { return String(d.x); }),
        title: { text: "Horas de pantalla al día" }
      },
      yAxis: { title: { text: "Estudiantes" }, allowDecimals: false },
      legend: { enabled: false },
      plotOptions: { column: { color: COLOR_VERDE, groupPadding: 0.05, pointPadding: 0.02, borderRadius: 2 } },
      series: [{ name: "Estudiantes", data: hist.map(function (d) { return d.y; }) }],
      tooltip: { headerFormat: "", pointFormat: "<b>{point.y}</b> estudiantes reportan {point.category} h/día" }
    });
  }

  function pintarPantalla(d) {
    var puntosPosterior = d.posterior.map(function (o) { return [o.mu, o.densidad]; });
    var puntosPredictiva = d.predictiva.map(function (o) { return [o.x, o.densidad]; });

    Highcharts.chart("g-posterior-pantalla", {
      chart: { type: "areaspline" },
      xAxis: {
        title: { text: "Horas promedio de pantalla (\u03BC)" },
        plotLines: [{
          value: d.media,
          color: COLOR_MORADO,
          dashStyle: "Dash",
          width: 2,
          zIndex: 5,
          label: { text: "media = " + d.media.toFixed(2) + " h", style: { fontSize: "11px", color: COLOR_MORADO } }
        }],
        plotBands: [{
          from: d.intervalo_95[0],
          to: d.intervalo_95[1],
          color: "rgba(33,145,140,0.14)",
          label: { text: "IC 95%", style: { fontSize: "10.5px", color: COLOR_VERDE }, y: 14 }
        }]
      },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: false },
      plotOptions: { areaspline: { color: COLOR_MORADO, fillOpacity: 0.18, lineWidth: 2, marker: { enabled: false } } },
      series: [{ name: "Densidad a posteriori", data: puntosPosterior }],
      tooltip: { valueDecimals: 4 }
    });

    var maxX = Math.max.apply(null, puntosPredictiva.map(function (p) { return p[0]; }));
    Highcharts.chart("g-predictiva-pantalla", {
      chart: { type: "areaspline" },
      xAxis: {
        title: { text: "Horas de pantalla de un estudiante" },
        plotBands: [{
          from: d.umbral,
          to: maxX,
          color: "rgba(68,1,84,0.10)",
          label: { text: "P(>8h) = " + pct(d.prob_mas_8h, 0), style: { fontSize: "10.5px", color: COLOR_MORADO }, y: 14 }
        }],
        plotLines: [{ value: d.umbral, color: COLOR_MORADO, dashStyle: "Dot", width: 1.5, zIndex: 5 }]
      },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: false },
      plotOptions: { areaspline: { color: COLOR_VERDE, fillOpacity: 0.18, lineWidth: 2, marker: { enabled: false } } },
      series: [{ name: "Densidad predictiva", data: puntosPredictiva }],
      tooltip: { valueDecimals: 4 }
    });
  }

  function pintarSedentarismo(d) {
    var priori = d.priori.map(function (o) { return [o.p, o.densidad]; });
    var verosimilitud = d.verosimilitud.map(function (o) { return [o.p, o.densidad]; });
    var posterior = d.posterior.map(function (o) { return [o.p, o.densidad]; });
    var posteriorNoInf = d.posterior_no_informativa.map(function (o) { return [o.p, o.densidad]; });

    Highcharts.chart("g-priori-posterior", {
      chart: { type: "line" },
      xAxis: { title: { text: "Proporción de estudiantes sedentarios (p)" }, min: 0.15, max: 0.75 },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: true },
      plotOptions: { series: { marker: { enabled: false }, animation: false } },
      series: [
        { name: "Priori (OMS, 31%)", data: priori, color: COLOR_GRIS, dashStyle: "Dot", lineWidth: 2 },
        { name: "Verosimilitud (datos)", data: verosimilitud, color: COLOR_AMBAR, dashStyle: "Dash", lineWidth: 2 },
        { name: "Posterior", data: posterior, color: COLOR_MORADO, lineWidth: 3.5 }
      ],
      tooltip: { valueDecimals: 4, shared: true }
    });

    Highcharts.chart("g-sensibilidad", {
      chart: { type: "line" },
      xAxis: {
        title: { text: "Proporción de estudiantes sedentarios (p)" },
        min: 0.15, max: 0.75,
        plotLines: [{ value: 0.5, color: "#33303a", dashStyle: "Dash", width: 1.5, zIndex: 5, label: { text: "p = 0.5", style: { fontSize: "11px" } } }]
      },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: true },
      plotOptions: { series: { marker: { enabled: false }, animation: false } },
      series: [
        { name: "Con priori informativa (OMS)", data: posterior, color: COLOR_MORADO, lineWidth: 2.5 },
        { name: "Con priori no informativa", data: posteriorNoInf, color: COLOR_VERDE, lineWidth: 2.5, dashStyle: "ShortDash" }
      ],
      tooltip: { valueDecimals: 4, shared: true }
    });
  }

  function pintarSecuencial(cuadros) {
    var chart = Highcharts.chart("g-secuencial", {
      chart: { type: "areaspline", animation: { duration: 220 } },
      xAxis: {
        title: { text: "Proporción de estudiantes sedentarios (p)" },
        min: 0.15,
        max: 0.75
      },
      yAxis: {
        title: { text: "Densidad" },
        labels: { enabled: false },
        max: 16,
        min: 0
      },
      legend: { enabled: false },
      plotOptions: { areaspline: { color: COLOR_VERDE, fillOpacity: 0.22, lineWidth: 2.5, marker: { enabled: false }, animation: { duration: 220 } } },
      series: [{ name: "Posterior", data: cuadros[0].curva.map(function (o) { return [o.p, o.densidad]; }) }],
      tooltip: { valueDecimals: 4 }
    });

    var slider = document.getElementById("slider-secuencial");
    var contador = document.getElementById("contador-secuencial");
    var btn = document.getElementById("btn-reproducir");
    slider.max = cuadros.length - 1;

    function pintarCuadro(i) {
      var f = cuadros[i];
      chart.series[0].setData(f.curva.map(function (o) { return [o.p, o.densidad]; }), true, false, false);
      contador.innerHTML = "n = <strong>" + f.n + "</strong> &middot; media = <strong>" + pct(f.media, 1) + "</strong>";
    }

    pintarCuadro(0);

    slider.addEventListener("input", function () {
      pintarCuadro(Number(slider.value));
    });

    var reproduciendo = null;
    btn.addEventListener("click", function () {
      if (reproduciendo) {
        clearInterval(reproduciendo);
        reproduciendo = null;
        btn.textContent = "Reproducir";
        return;
      }
      btn.textContent = "Pausar";
      if (Number(slider.value) >= cuadros.length - 1) slider.value = 0;
      reproduciendo = setInterval(function () {
        var siguiente = Number(slider.value) + 1;
        if (siguiente > cuadros.length - 1) {
          clearInterval(reproduciendo);
          reproduciendo = null;
          btn.textContent = "Reproducir";
          return;
        }
        slider.value = siguiente;
        pintarCuadro(siguiente);
      }, 100);
    });
  }

  function pintarPantallaPorSedentario(grupos) {
    var categorias = grupos.map(function (g) { return "Sedentario: " + g.categoria; });
    var medias = grupos.map(function (g) { return g.media; });
    var rangos = grupos.map(function (g) { return [g.media - g.desviacion, g.media + g.desviacion]; });

    Highcharts.chart("g-pantalla-sedentario", {
      chart: { type: "column" },
      xAxis: { categories: categorias },
      yAxis: { title: { text: "Horas de pantalla al día" } },
      legend: { enabled: true },
      series: [
        {
          name: "Media",
          type: "column",
          data: medias,
          color: COLOR_VERDE,
          pointWidth: 70,
          borderRadius: 4,
          dataLabels: { enabled: true, format: "{y:.2f} h" },
          zIndex: 1
        },
        {
          name: "Media ± desviación estándar",
          type: "errorbar",
          data: rangos,
          color: COLOR_MORADO,
          whiskerLength: "40%",
          lineWidth: 2,
          zIndex: 2
        }
      ],
      tooltip: { shared: true, valueDecimals: 2 }
    });
  }

  function pintarGenero(d) {
    var curvaF = d.femenino.curva.map(function (o) { return [o.p, o.densidad]; });
    var curvaM = d.masculino.curva.map(function (o) { return [o.p, o.densidad]; });

    Highcharts.chart("g-genero-curvas", {
      chart: { type: "area" },
      xAxis: { title: { text: "Proporción sedentaria (p)" } },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: true },
      plotOptions: { area: { marker: { enabled: false }, fillOpacity: 0.35, lineWidth: 2 } },
      series: [
        { name: "Femenino (" + pct(d.femenino.media, 1) + ")", data: curvaF, color: COLOR_MORADO },
        { name: "Masculino (" + pct(d.masculino.media, 1) + ")", data: curvaM, color: COLOR_VERDE }
      ],
      tooltip: { valueDecimals: 4, shared: true }
    });

    var diferencia = d.diferencia.map(function (o) { return [o.d, o.densidad]; });
    var maxDensDif = Math.max.apply(null, diferencia.map(function (p) { return p[1]; }));

    Highcharts.chart("g-genero-diferencia", {
      chart: { type: "areaspline" },
      xAxis: {
        title: { text: "Diferencia (masculino − femenino)" },
        plotLines: [{ value: 0, color: "#33303a", dashStyle: "Dash", width: 1.5, zIndex: 5, label: { text: "0", style: { fontSize: "11px" } } }],
        plotBands: [{
          from: d.ic_diferencia[0],
          to: d.ic_diferencia[1],
          color: "rgba(33,145,140,0.14)",
          label: { text: "IC 95%", style: { fontSize: "10.5px", color: COLOR_VERDE }, y: 14 }
        }]
      },
      yAxis: { title: { text: "Densidad" }, labels: { enabled: false } },
      legend: { enabled: false },
      plotOptions: { areaspline: { color: COLOR_AMBAR, fillOpacity: 0.2, lineWidth: 2, marker: { enabled: false } } },
      series: [{ name: "Diferencia", data: diferencia }],
      tooltip: { valueDecimals: 4 }
    });
  }

  function pintarVidaSaludable(niveles) {
    var categorias = niveles.map(function (n) { return "Nivel " + n.nivel; });
    var medias = niveles.map(function (n) { return n.media; });
    var rangos = niveles.map(function (n) { return [n.ic_inferior, n.ic_superior]; });

    Highcharts.chart("g-vida-saludable", {
      chart: { type: "column" },
      xAxis: { categories: categorias },
      yAxis: { title: { text: "Proporción de estudiantes" }, labels: { format: "{value:.0%}" } },
      legend: { enabled: true },
      series: [
        {
          name: "Proporción estimada",
          type: "column",
          data: medias,
          color: COLOR_MORADO,
          pointWidth: 56,
          borderRadius: 4,
          dataLabels: { enabled: true, format: "{y:.1%}" },
          zIndex: 1
        },
        {
          name: "Intervalo de credibilidad 95%",
          type: "errorbar",
          data: rangos,
          color: COLOR_VERDE,
          whiskerLength: "40%",
          lineWidth: 2,
          zIndex: 2
        }
      ],
      tooltip: { shared: true, pointFormat: "<b>{point.y:.1%}</b><br/>" }
    });
  }

  function iniciar() {
    var rutas = window.RUTAS_DATOS;

    Promise.all([
      cargarJSON(rutas.pantalla),
      cargarJSON(rutas.sedentarismo),
      cargarJSON(rutas.secuencial),
      cargarJSON(rutas.genero),
      cargarJSON(rutas.vida_saludable),
      cargarJSON(rutas.eda)
    ]).then(function (resultados) {
      var pantalla = resultados[0];
      var sedentarismo = resultados[1];
      var secuencial = resultados[2];
      var genero = resultados[3];
      var vidaSaludable = resultados[4];
      var eda = resultados[5];

      pintarKPIs(pantalla, sedentarismo);
      pintarEDA(eda);
      pintarPantalla(pantalla);
      pintarSedentarismo(sedentarismo);
      pintarSecuencial(secuencial);
      pintarPantallaPorSedentario(eda.pantalla_por_sedentario);
      pintarGenero(genero);
      pintarVidaSaludable(vidaSaludable);
    }).catch(function (err) {
      console.error(err);
      [
        "g-facultad", "g-genero", "g-sedentario", "g-pantalla-hist",
        "g-posterior-pantalla", "g-predictiva-pantalla",
        "g-priori-posterior", "g-sensibilidad", "g-secuencial",
        "g-pantalla-sedentario", "g-genero-curvas", "g-genero-diferencia",
        "g-vida-saludable"
      ].forEach(function (id) { marcarError(id, err); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
