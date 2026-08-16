<?php
$TITULO_PAGINA = "Hábitos, pantallas y sedentarismo en la ESPOL";
$N_MUESTRA     = 321;

$ARCHIVOS = [
    'pantalla'       => 'datos/posterior_pantalla.json',
    'sedentarismo'   => 'datos/posterior_sedentarismo.json',
    'secuencial'     => 'datos/actualizacion_secuencial.json',
    'genero'         => 'datos/comparacion_genero.json',
    'vida_saludable' => 'datos/vida_saludable_dirichlet.json',
    'eda'            => 'datos/eda_agregados.json',
];
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?php echo htmlspecialchars($TITULO_PAGINA); ?></title>
<meta name="description" content="Análisis bayesiano del tiempo frente a pantallas y el sedentarismo en estudiantes de la ESPOL, PAO I 2026.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="assets/css/style.css?v=1">
<script src="https://code.highcharts.com/highcharts.js"></script>
<script src="https://code.highcharts.com/highcharts-more.js"></script>
<script src="https://code.highcharts.com/modules/accessibility.js"></script>
</head>
<body>

<header class="encabezado">
  <div class="envoltura">
    <div class="eyebrow">ESPOL &middot; PAO I 2026 &middot; Análisis bayesiano</div>
    <h1><?php echo htmlspecialchars($TITULO_PAGINA); ?></h1>
    <p class="subtitulo">
      Cuánto tiempo pasan los estudiantes frente a pantallas, cuántos se
      consideran sedentarios y qué tan segura es cada una de esas
      afirmaciones, estimado con modelos bayesianos conjugados.
    </p>
    <div class="meta-muestra">
      n = <strong><?php echo $N_MUESTRA; ?></strong> estudiantes encuestados
    </div>
  </div>
</header>

<div class="envoltura">
  <section class="kpis" id="kpis" aria-label="Indicadores clave">
    <div class="kpi">
      <div class="kpi-etiqueta">Horas de pantalla al día (promedio estimado)</div>
      <div class="kpi-valor" id="kpi-horas-pantalla">&mdash;</div>
    </div>
    <div class="kpi">
      <div class="kpi-etiqueta">Se consideran sedentarios</div>
      <div class="kpi-valor" id="kpi-sedentarios">&mdash;</div>
    </div>
    <div class="kpi es-posterior">
      <div class="kpi-etiqueta">Probabilidad de superar 8&nbsp;h/día de pantalla</div>
      <div class="kpi-valor" id="kpi-prob-8h">&mdash;</div>
      <span class="kpi-tag">Probabilidad a posteriori</span>
    </div>
    <div class="kpi es-posterior">
      <div class="kpi-etiqueta">Probabilidad de que la mayoría sea sedentaria</div>
      <div class="kpi-valor" id="kpi-prob-mayoria">&mdash;</div>
      <span class="kpi-tag">Probabilidad a posteriori</span>
    </div>
  </section>
  <section class="seccion" id="seccion-1">
    <div class="seccion-cabeza">
      <div class="seccion-numero">Sección 01</div>
      <h2>Quiénes respondieron</h2>
      <p>Composición de la muestra: facultad, género, condición de sedentarismo
        autopercibida y cuántas horas de pantalla reportó cada quien.</p>
    </div>

    <div class="rejilla-2" style="margin-bottom: 18px;">
      <div class="panel">
        <div class="panel-titulo">Encuestados por facultad</div>
        <div class="panel-nota">7 facultades de la ESPOL</div>
        <div class="grafico alto" id="g-facultad"><div class="cargando">Cargando…</div></div>
      </div>
      <div class="panel">
        <div class="panel-titulo">Género y sedentarismo autopercibido</div>
        <div class="panel-nota">Distribución de la muestra</div>
        <div class="grafico bajo" id="g-genero"><div class="cargando">Cargando…</div></div>
        <div class="grafico bajo" id="g-sedentario"><div class="cargando">Cargando…</div></div>
      </div>
    </div>

    <div class="panel" style="margin-bottom: 18px;">
      <div class="panel-titulo">Horas diarias de pantalla reportadas (histograma)</div>
      <div class="panel-nota">Cada barra es un valor entero de horas</div>
      <div class="grafico" id="g-pantalla-hist"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard" id="texto-seccion-1">
      <p>Se encuestó a 321 estudiantes de pregrado de las siete facultades de la ESPOL
      durante el PAO I 2026, con una edad promedio de 21.3 años y una composición
      equilibrada por género: 164 mujeres y 157 hombres. La muestra se obtuvo por
      conveniencia, de modo que describe a quienes respondieron y no necesariamente
      al conjunto de la universidad.</p>
    </div>
  </section>
  <section class="seccion" id="seccion-2">
    <div class="seccion-cabeza">
      <div class="seccion-numero">Sección 02</div>
      <h2>Cuánto tiempo pasan frente a pantallas</h2>
      <p>Dos preguntas distintas requieren dos curvas distintas: dónde está el
        promedio de la población frente a qué esperar de un estudiante cualquiera.</p>
    </div>

    <div class="rejilla-2">
      <div class="panel">
        <div class="panel-titulo">2A &middot; Dónde está el promedio</div>
        <div class="panel-nota">Distribución a posteriori de &mu; (media poblacional)</div>
        <div class="grafico alto" id="g-posterior-pantalla"><div class="cargando">Cargando…</div></div>
      </div>
      <div class="panel">
        <div class="panel-titulo">2B &middot; Qué esperar de un estudiante</div>
        <div class="panel-nota">Distribución predictiva a posteriori</div>
        <div class="grafico alto" id="g-predictiva-pantalla"><div class="cargando">Cargando…</div></div>
      </div>
    </div>

    <div class="texto-dashboard">
      <p>Un estudiante de la ESPOL pasa en promedio 7.17 horas diarias frente a
      pantallas fuera del horario de clases. El intervalo de credibilidad al 95 % va
      de 6.88 a 7.46 horas: eso significa que hay un 95 % de probabilidad de que el
      promedio real de la población esté dentro de ese rango, una afirmación que el
      enfoque clásico no permite hacer.</p>
      <p>Las dos curvas responden preguntas distintas. La de la izquierda muestra dónde
      está el promedio de la población, y es angosta porque con 321 respuestas eso ya
      se sabe con bastante precisión. La de la derecha muestra qué esperar de un
      estudiante tomado al azar, y es mucho más ancha porque las personas difieren
      entre sí. De hecho, la probabilidad de que un estudiante cualquiera supere las
      ocho horas diarias es del 38 %.</p>
    </div>
  </section>
  <section class="seccion" id="seccion-3">
    <div class="seccion-cabeza">
      <div class="seccion-numero">Sección 03</div>
      <h2>Sedentarismo: cuántos y cómo lo supimos</h2>
      <p>De la creencia previa a la evidencia recogida, la sensibilidad de esa
        conclusión y, cuadro a cuadro, cómo se fue construyendo la certeza.</p>
    </div>

    <div class="panel" style="margin-bottom: 18px;">
      <div class="panel-titulo">3A &middot; De la creencia previa a la evidencia</div>
      <div class="panel-nota">Priori (OMS, 31&nbsp;%) &middot; verosimilitud de los datos &middot; posterior combinada</div>
      <div class="grafico alto" id="g-priori-posterior"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard" style="margin-bottom: 18px;">
      <p>El análisis parte de una creencia previa tomada de la OMS, que reporta un 31 %
      de inactividad física en adultos a nivel mundial. Esa creencia es la curva
      punteada: ancha, porque se le dio poco peso a propósito. La curva discontinua
      es lo que dicen los datos recogidos, y la sólida combina ambas. Como se ve, con
      321 respuestas la evidencia domina y la conclusión final queda prácticamente
      donde la ponen los datos.</p>
      <p>La proporción estimada de estudiantes que se consideran sedentarios es del
      45 %, con un rango del 95 % entre 39.8 % y 50.3 %. La probabilidad de que el
      fenómeno alcance a más de la mitad de la población es de apenas 3 %: está muy
      extendido, pero la evidencia no alcanza para decir que sea mayoritario.</p>
    </div>

    <div class="panel" style="margin-bottom: 18px;">
      <div class="panel-titulo">3B &middot; Sensibilidad a la creencia inicial</div>
      <div class="panel-nota">Posterior con priori informativa vs. posterior con priori no informativa</div>
      <div class="grafico" id="g-sensibilidad"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard" style="margin-bottom: 18px;">
      <p>Una objeción razonable sería que la creencia inicial inclinó el resultado. Para
      descartarlo se repitió todo partiendo de la ignorancia total. La estimación
      pasa de 45.0 % a 46.1 % y la probabilidad de que la mayoría sea sedentaria, de
      3.2 % a 8.2 %. El cambio existe, pero la conclusión se sostiene con las dos
      versiones: en ambos casos esa probabilidad queda por debajo del 10 %.</p>
    </div>

    <div class="panel panel-animacion" style="margin-bottom: 18px;">
      <div class="panel-titulo">3C &middot; Cómo se fue construyendo la certeza</div>
      <div class="panel-nota">Actualización secuencial, respuesta a respuesta (41 cuadros)</div>

      <div class="controles-animacion">
        <button type="button" class="btn-reproducir" id="btn-reproducir">Reproducir</button>
        <div class="slider-fila">
          <input type="range" id="slider-secuencial" min="0" max="40" value="0" step="1" aria-label="Cuadro de la actualización secuencial">
        </div>
        <div class="contador-animacion" id="contador-secuencial">n = 0 &middot; media = &mdash;</div>
      </div>

      <div class="grafico alto" id="g-secuencial"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard">
      <p>Una propiedad útil del modelo es que las respuestas se pueden procesar una por
      una: cada nueva respuesta actualiza la creencia anterior, y el resultado final
      no depende del orden en que entren. El deslizador recorre ese proceso. Al
      inicio solo existe la creencia previa, ancha y centrada en 31 %. Las primeras
      decenas de respuestas ya mueven el centro y estrechan la curva de forma
      notoria; hacia las 160 la forma final está casi definida, y las restantes solo
      la afinan. La precisión mejora siempre, pero cada vez menos: duplicar la
      muestra no duplica lo que se aprende.</p>
    </div>
  </section>
  <section class="seccion" id="seccion-4">
    <div class="seccion-cabeza">
      <div class="seccion-numero">Sección 04</div>
      <h2>Comparaciones entre grupos</h2>
      <p>¿Quiénes reportan más horas de pantalla, quienes se consideran sedentarios o
        quienes no? ¿Y hay diferencia real de sedentarismo entre géneros?</p>
    </div>

    <div class="panel" style="margin-bottom: 18px;">
      <div class="panel-titulo">4A &middot; Pantalla según autopercepción de sedentarismo</div>
      <div class="panel-nota">Media de horas diarias por grupo, con desviación estándar</div>
      <div class="grafico" id="g-pantalla-sedentario"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard" style="margin-bottom: 18px;">
      <p>Quienes se consideran sedentarios reportan 1.18 horas diarias más frente a
      pantallas que quienes no. El intervalo de credibilidad de esa diferencia va de
      0.60 a 1.75 horas y no toca el cero en ningún punto, de modo que la
      probabilidad de que la brecha sea real supera el 99.99 %. Conviene aclarar que
      se trata de una asociación y no de una relación de causa y efecto: el estudio
      es de corte transversal y ambas respuestas son autorreportadas.</p>
    </div>

    <div class="rejilla-2">
      <div class="panel">
        <div class="panel-titulo">4B &middot; Sedentarismo por género</div>
        <div class="panel-nota">Distribución a posteriori de la proporción, por género</div>
        <div class="grafico alto" id="g-genero-curvas"><div class="cargando">Cargando…</div></div>
      </div>
      <div class="panel">
        <div class="panel-titulo">4B &middot; Diferencia (masculino − femenino)</div>
        <div class="panel-nota">Intervalo de credibilidad de la diferencia</div>
        <div class="grafico alto" id="g-genero-diferencia"><div class="cargando">Cargando…</div></div>
      </div>
    </div>

    <div class="texto-dashboard">
      <p>En la muestra, el 43.3 % de las mujeres y el 49.0 % de los hombres se declaran
      sedentarios. La brecha estimada es de 4.9 puntos porcentuales, pero su
      intervalo de credibilidad incluye al cero, así que no puede darse por
      establecida. Lo que sí se puede afirmar es que hay un 83 % de probabilidad de
      que el sedentarismo autopercibido sea más frecuente entre los hombres. Un
      análisis clásico solo habría dicho que la diferencia no es significativa; este
      permite cuantificar exactamente cuánto se inclina la balanza.</p>
    </div>
  </section>
  <section class="seccion" id="seccion-5">
    <div class="seccion-cabeza">
      <div class="seccion-numero">Sección 05</div>
      <h2>Estilo de vida</h2>
      <p>Autoevaluación del estilo de vida en una escala de 1 (muy malo) a 5 (muy
        bueno), modelada como proporciones con un modelo Dirichlet.</p>
    </div>

    <div class="panel" style="margin-bottom: 18px;">
      <div class="panel-titulo">Proporción de estudiantes por nivel autopercibido</div>
      <div class="panel-nota">Barras: proporción estimada &middot; líneas: intervalo de credibilidad al 95 %</div>
      <div class="grafico" id="g-vida-saludable"><div class="cargando">Cargando…</div></div>
    </div>

    <div class="texto-dashboard">
      <p>Los estudiantes califican su propio estilo de vida en una escala de 1 a 5, y el
      resultado es una población que se evalúa sin entusiasmo. Los niveles
      intermedios concentran la mayor parte y sus intervalos se solapan casi por
      completo, así que no hay evidencia para decir que uno sea más frecuente que el
      otro. Los extremos quedan en minoría: solo el 7.7 % llega al nivel más alto.
      Sumando los dos niveles inferiores, el 39.3 % se ubica por debajo del punto
      medio de la escala.</p>
    </div>
  </section>

</div>

<footer class="pie">
  <div class="envoltura">
    <div class="marca">ESPOL &middot; PAO I 2026</div>
    <p>Datos recogidos mediante formulario propio aplicado a 321 estudiantes de
    pregrado de la ESPOL durante el PAO I 2026. Análisis realizado en R con
    modelos bayesianos conjugados. Los intervalos reportados son intervalos de
    credibilidad al 95 %.</p>
  </div>
</footer>

<script>
  window.RUTAS_DATOS = <?php echo json_encode($ARCHIVOS, JSON_UNESCAPED_SLASHES); ?>;
</script>
<script src="assets/js/main.js?v=1"></script>
</body>
</html>
