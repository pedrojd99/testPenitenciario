// Banco de preguntas IIPP - Ayudantes
// Cada pregunta es una entidad autocontenida con explicación, IA-fallo y referencia al temario.
// Para añadir más, copia el formato y respeta los campos.

window.IIAPP = window.IIAPP || {};

window.IIAPP.QUESTIONS = [

  // ============= MÓDULO 1 - ORGANIZACIÓN DEL ESTADO =============

  {
    id: 'q-001',
    module: 3, topic: 29,
    text: 'Según el artículo 25.2 de la Constitución Española, las penas privativas de libertad y las medidas de seguridad estarán orientadas hacia:',
    options: [
      { letter: 'A', text: 'La retribución y la prevención general' },
      { letter: 'B', text: 'La protección de la sociedad únicamente' },
      { letter: 'C', text: 'La reeducación y reinserción social' },
      { letter: 'D', text: 'La rehabilitación moral del condenado' }
    ],
    correct: 'C',
    explanation: 'El artículo 25.2 CE establece como finalidad constitucional de las penas privativas de libertad y de las medidas de seguridad la <b>reeducación y reinserción social</b>. La CE rechaza el modelo retributivo puro.',
    iaFallo: {
      A: 'Marcaste A pensando en el modelo retributivo clásico. La CE española se aleja de ese modelo: el art. 25.2 es el fundamento del sistema penitenciario reeducativo.',
      B: 'La protección de la sociedad es una consecuencia, no la finalidad constitucional. La diferencia es importante en preguntas de principios.',
      D: '"Rehabilitación moral" no es un concepto del art. 25.2. La CE habla de reeducación (técnica) y reinserción (social), no moral.'
    },
    temarioText: 'Las penas privativas de libertad y las medidas de seguridad estarán orientadas hacia la reeducación y reinserción social y no podrán consistir en trabajos forzados.',
    temarioHighlight: 'reeducación y reinserción social',
    temarioSource: 'Art. 25.2 CE · Tema 29 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-002',
    module: 1, topic: 1,
    text: '¿Por quién es elegido el Defensor del Pueblo según la Constitución?',
    options: [
      { letter: 'A', text: 'El Rey, a propuesta del Gobierno' },
      { letter: 'B', text: 'El Tribunal Constitucional' },
      { letter: 'C', text: 'Las Cortes Generales por mayoría de 3/5' },
      { letter: 'D', text: 'El Consejo General del Poder Judicial' }
    ],
    correct: 'C',
    explanation: 'El Defensor del Pueblo es elegido por <b>las Cortes Generales</b> conforme al art. 54 CE, requiriéndose mayoría reforzada de tres quintos en cada cámara para garantizar consenso.',
    iaFallo: {
      A: 'Confundiste con cargos de nombramiento real. El Defensor del Pueblo se aparta de ese modelo precisamente para garantizar su independencia parlamentaria.',
      B: 'El TC es el órgano constitucional al que el Defensor puede dirigirse vía recurso, pero no lo elige.',
      D: 'El CGPJ tiene su propio sistema de elección distinto. No tiene competencia sobre el Defensor.'
    },
    temarioText: 'El Defensor del Pueblo, designado por las Cortes Generales, es un alto comisionado de éstas para la defensa de los derechos fundamentales.',
    temarioHighlight: 'designado por las Cortes Generales',
    temarioSource: 'Art. 54 CE · LO 3/1981 · Tema 1 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-003',
    module: 1, topic: 1,
    text: 'El número mínimo de Diputados que deben formar el Congreso, según el artículo 68 CE, es:',
    options: [
      { letter: 'A', text: '250' },
      { letter: 'B', text: '300' },
      { letter: 'C', text: '350' },
      { letter: 'D', text: '400' }
    ],
    correct: 'B',
    explanation: 'El art. 68.1 CE fija el número mínimo de Diputados en <b>300</b> y el máximo en <b>400</b>. Pregunta capciosa: el número actual de 350 es la cifra real, pero la Constitución solo establece límites mín/máx.',
    iaFallo: {
      A: '250 no aparece en la CE como mínimo del Congreso. Quizá lo confundes con otra cámara o cifra histórica.',
      C: 'Confundes el número actual (350 escaños asignados) con el mínimo constitucional (300). La CE solo fija mínimo y máximo.',
      D: '400 es el máximo, no el mínimo. Lee con atención: la pregunta pide el mínimo.'
    },
    temarioText: 'El Congreso se compone de un mínimo de 300 y un máximo de 400 Diputados, elegidos por sufragio universal, libre, igual, directo y secreto.',
    temarioHighlight: 'mínimo de 300 y un máximo de 400 Diputados',
    temarioSource: 'Art. 68.1 CE · Tema 1 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-004',
    module: 1, topic: 2,
    text: '¿Cuántos magistrados componen el Tribunal Constitucional?',
    options: [
      { letter: 'A', text: '9 magistrados' },
      { letter: 'B', text: '12 magistrados' },
      { letter: 'C', text: '15 magistrados' },
      { letter: 'D', text: '20 magistrados' }
    ],
    correct: 'B',
    explanation: 'El art. 159.1 CE establece que el Tribunal Constitucional se compone de <b>12 miembros</b> nombrados por el Rey: 4 propuestos por el Congreso, 4 por el Senado, 2 por el Gobierno y 2 por el CGPJ.',
    iaFallo: {
      A: '9 magistrados es la composición del Tribunal Supremo de los EEUU, no del TC español.',
      C: 'Confundiste con el Tribunal Supremo o con otra institución. El TC tiene siempre 12.',
      D: '20 no se corresponde con ningún órgano constitucional español relevante.'
    },
    temarioText: 'El Tribunal Constitucional se compone de 12 miembros nombrados por el Rey; de ellos, cuatro a propuesta del Congreso por mayoría de tres quintos de sus miembros.',
    temarioHighlight: 'compone de 12 miembros nombrados por el Rey',
    temarioSource: 'Art. 159.1 CE · Tema 2 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-005',
    module: 1, topic: 8,
    text: 'Según el TREBEP, ¿cuántos grupos profesionales clasifican al personal funcionario de carrera?',
    options: [
      { letter: 'A', text: 'Tres grupos: A, B y C' },
      { letter: 'B', text: 'Cuatro grupos: A, B, C y D' },
      { letter: 'C', text: 'Cinco grupos: A1, A2, B, C1 y C2' },
      { letter: 'D', text: 'Seis grupos: A1, A2, B, C1, C2 y E' }
    ],
    correct: 'C',
    explanation: 'El art. 76 TREBEP clasifica los grupos profesionales en <b>A1, A2, B, C1 y C2</b>. La antigua agrupación profesional (E) se mantiene transitoriamente pero NO es un grupo del art. 76.',
    iaFallo: {
      A: 'Confundes con la antigua clasificación pre-TREBEP. La actual es A1/A2/B/C1/C2.',
      B: 'Antigua clasificación. El TREBEP de 2007 reformó esta estructura.',
      D: 'La AP (agrupación profesional) es transitoria, no un grupo profesional del art. 76 TREBEP.'
    },
    temarioText: 'Los cuerpos y escalas se clasifican, de acuerdo con la titulación exigida para el acceso a los mismos, en los siguientes grupos: Grupo A (subgrupos A1 y A2), Grupo B, Grupo C (subgrupos C1 y C2).',
    temarioHighlight: 'Grupo A (subgrupos A1 y A2), Grupo B, Grupo C (subgrupos C1 y C2)',
    temarioSource: 'Art. 76 TREBEP · Tema 8 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-006',
    module: 1, topic: 3,
    text: 'El Presidente del Gobierno es propuesto por:',
    options: [
      { letter: 'A', text: 'El Rey, tras consultar con los representantes de los grupos políticos del Congreso' },
      { letter: 'B', text: 'Las Cortes Generales conjuntamente' },
      { letter: 'C', text: 'El partido más votado en las elecciones' },
      { letter: 'D', text: 'El Presidente del Congreso' }
    ],
    correct: 'A',
    explanation: 'Conforme al art. 99 CE, <b>el Rey</b>, previa consulta con los representantes de los grupos políticos con representación parlamentaria, propone un candidato a la Presidencia a través del Presidente del Congreso.',
    iaFallo: {
      B: 'Las Cortes no proponen, votan la investidura. La propuesta es regia.',
      C: 'No hay ninguna automaticidad constitucional vinculada al partido más votado. La propuesta es regia y discrecional dentro del marco constitucional.',
      D: 'El Presidente del Congreso refrenda el acto pero no propone al candidato.'
    },
    temarioText: 'El Rey, previa consulta con los representantes designados por los Grupos políticos con representación parlamentaria, y a través del Presidente del Congreso, propondrá un candidato a la Presidencia del Gobierno.',
    temarioHighlight: 'El Rey, previa consulta con los representantes',
    temarioSource: 'Art. 99.1 CE · Tema 3 · Bloque 1',
    difficulty: 2
  },

  // ============= MÓDULO 2 - DERECHO PENAL =============

  {
    id: 'q-007',
    module: 2, topic: 20,
    text: 'Según el artículo 19 del Código Penal, los menores de dieciocho años no serán responsables criminalmente con arreglo al CP, pero podrán responder según:',
    options: [
      { letter: 'A', text: 'Las normas civiles de responsabilidad' },
      { letter: 'B', text: 'La Ley Orgánica reguladora de la responsabilidad penal del menor' },
      { letter: 'C', text: 'Las disposiciones del CP con penas atenuadas' },
      { letter: 'D', text: 'Las medidas educativas del Ministerio competente' }
    ],
    correct: 'B',
    explanation: 'El art. 19 CP remite expresamente a <b>la Ley Orgánica reguladora de la responsabilidad penal del menor</b> (LO 5/2000). Los menores no responden por el CP general ni por normas civiles, sino por una jurisdicción especializada.',
    iaFallo: {
      A: 'La responsabilidad civil existe pero no es la respuesta del art. 19. Estás mezclando jurisdicciones.',
      C: 'El CP general no se aplica a menores de 18 años, ni siquiera con atenuación. Es un sistema completamente distinto.',
      D: 'Las medidas educativas existen dentro de la LORPM, pero la respuesta correcta es la propia ley, no las medidas que contiene.'
    },
    temarioText: 'Los menores de dieciocho años no serán responsables criminalmente con arreglo a este Código. Cuando un menor de dicha edad cometa un hecho delictivo podrá ser responsable con arreglo a lo dispuesto en la ley que regule la responsabilidad penal del menor.',
    temarioHighlight: 'la ley que regule la responsabilidad penal del menor',
    temarioSource: 'Art. 19 CP · LO 5/2000 · Tema 20 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-008',
    module: 2, topic: 20,
    text: 'Las penas privativas de libertad según el Código Penal vigente son:',
    options: [
      { letter: 'A', text: 'Solo prisión y localización permanente' },
      { letter: 'B', text: 'Prisión, localización permanente y responsabilidad personal subsidiaria' },
      { letter: 'C', text: 'Prisión, arresto domiciliario y responsabilidad personal' },
      { letter: 'D', text: 'Solo la pena de prisión en sus distintas modalidades' }
    ],
    correct: 'B',
    explanation: 'El art. 35 CP enumera las penas privativas de libertad: <b>la prisión, la localización permanente y la responsabilidad personal subsidiaria por impago de multa</b>.',
    iaFallo: {
      A: 'Incompleta. Falta la responsabilidad personal subsidiaria, que también es privativa de libertad cuando se cumple en régimen cerrado.',
      C: 'El "arresto domiciliario" como tal no es una pena privativa de libertad del CP actual. La localización permanente sí lo es.',
      D: 'Es errónea. Las penas privativas de libertad incluyen tres modalidades, no solo prisión.'
    },
    temarioText: 'Son penas privativas de libertad la prisión, la localización permanente y la responsabilidad personal subsidiaria por impago de multa.',
    temarioHighlight: 'la prisión, la localización permanente y la responsabilidad personal subsidiaria',
    temarioSource: 'Art. 35 CP · Tema 20 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-009',
    module: 2, topic: 20,
    text: 'La duración mínima de la pena de prisión, conforme al art. 36 CP, es de:',
    options: [
      { letter: 'A', text: '1 mes' },
      { letter: 'B', text: '3 meses' },
      { letter: 'C', text: '6 meses' },
      { letter: 'D', text: '1 año' }
    ],
    correct: 'B',
    explanation: 'El art. 36.1 CP fija la duración mínima de la pena de prisión en <b>tres meses</b>. La duración máxima general es de 20 años, ampliable por circunstancias específicas.',
    iaFallo: {
      A: '1 mes es duración mínima de penas como localización permanente, no de la prisión.',
      C: '6 meses no es el mínimo legal del CP. Confusión frecuente con la suspensión de pena.',
      D: '1 año es muy superior al mínimo. Este distractor lleva a quien no recuerda el plazo exacto.'
    },
    temarioText: 'La pena de prisión tendrá una duración mínima de tres meses y máxima de 20 años, salvo lo que excepcionalmente dispongan otros preceptos del presente Código.',
    temarioHighlight: 'duración mínima de tres meses',
    temarioSource: 'Art. 36.1 CP · Tema 20 · Bloque 2',
    difficulty: 2
  },

  // ============= MÓDULO 3 - DERECHO PENITENCIARIO =============

  {
    id: 'q-010',
    module: 3, topic: 42,
    text: 'De acuerdo con el artículo 42 LOGP, el aislamiento en celda como sanción disciplinaria no podrá exceder de:',
    options: [
      { letter: 'A', text: '7 días' },
      { letter: 'B', text: '10 días' },
      { letter: 'C', text: '14 días' },
      { letter: 'D', text: '21 días' }
    ],
    correct: 'C',
    explanation: 'El art. 42.4 LOGP fija el límite máximo de la sanción de aislamiento en celda en <b>14 días</b> por una única falta. Cuando la sanción de aislamiento exceda de catorce días por acumulación, su cumplimiento requiere la previa aprobación del Juez de Vigilancia Penitenciaria conforme al art. 76.2.d) LOGP.',
    iaFallo: {
      A: 'Fallaste por confundir con otro plazo. El aislamiento en celda nunca tiene un máximo de 7 días.',
      B: '10 días no es el plazo máximo del art. 42.4 LOGP. Confusión con plazos del régimen cerrado u otros.',
      D: '21 días puede ser el resultado en supuestos de acumulación, no para una única sanción de aislamiento.'
    },
    temarioText: 'No se podrán imponer las sanciones de aislamiento en celda por más de catorce días. La sanción de aislamiento en celda que exceda de catorce días por acumulación de varias faltas requerirá la previa aprobación del Juez de Vigilancia.',
    temarioHighlight: 'aislamiento en celda por más de catorce días',
    temarioSource: 'Art. 42.4 LOGP · Art. 76.2.d LOGP · Tema 42 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-011',
    module: 3, topic: 39,
    text: 'Los permisos ordinarios de salida no podrán exceder, según el Reglamento Penitenciario, de:',
    options: [
      { letter: 'A', text: '5 días por trimestre' },
      { letter: 'B', text: '7 días por trimestre' },
      { letter: 'C', text: '36 días al año' },
      { letter: 'D', text: '7 días por permiso individual y 36 días al año en total' }
    ],
    correct: 'D',
    explanation: 'El art. 154 RP establece dos límites combinados: cada permiso ordinario no podrá exceder de <b>siete días</b> y la suma anual no podrá superar los <b>treinta y seis días</b>.',
    iaFallo: {
      A: '5 días no aparece como límite del permiso ordinario. Lo confundes con el permiso extraordinario por motivos urgentes.',
      B: 'Has acertado el plazo de cada permiso pero falta el límite anual. Las preguntas que dan plazos parciales suelen ser distractores.',
      C: 'Solo el límite anual. Falta el límite de cada permiso individual. Atención a las preguntas que combinan dos plazos.'
    },
    temarioText: 'Los permisos ordinarios podrán ser concedidos hasta un máximo de siete días cada uno, no pudiendo exceder la suma total de los permisos al año de treinta y seis días.',
    temarioHighlight: 'siete días cada uno, no pudiendo exceder la suma total de los permisos al año de treinta y seis días',
    temarioSource: 'Art. 154 RP · Tema 39 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-012',
    module: 3, topic: 36,
    text: 'El sistema de individualización científica establecido por la LOGP se basa en:',
    options: [
      { letter: 'A', text: 'Un sistema progresivo cerrado de cuatro grados' },
      { letter: 'B', text: 'La separación absoluta de los internos por edad' },
      { letter: 'C', text: 'La clasificación en grados sin necesidad de pasar por todos' },
      { letter: 'D', text: 'Un sistema mixto entre el progresivo y el regresivo' }
    ],
    correct: 'C',
    explanation: 'La LOGP introduce el <b>sistema de individualización científica</b> (art. 72): el penado puede ser clasificado inicialmente en cualquier grado según el estudio individual, sin necesidad de pasar progresivamente por todos.',
    iaFallo: {
      A: 'El sistema progresivo cerrado fue abolido por la LOGP precisamente por su rigidez. La individualización científica es lo opuesto.',
      B: 'La separación por edad existe, pero no define el sistema de individualización. Confundes principios penitenciarios.',
      D: 'No es "mixto" en el sentido tradicional. El propio nombre lo indica: es individualización científica.'
    },
    temarioText: 'Las penas privativas de libertad se ejecutarán según el sistema de individualización científica, separado en grados, el último de los cuales será el de libertad condicional.',
    temarioHighlight: 'sistema de individualización científica',
    temarioSource: 'Art. 72.1 LOGP · Tema 36 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-013',
    module: 3, topic: 36,
    text: '¿Cuál es el grado de tratamiento que NO requiere clasificación expresa porque se aplica por defecto al ingreso?',
    options: [
      { letter: 'A', text: 'Primer grado (régimen cerrado)' },
      { letter: 'B', text: 'Segundo grado (régimen ordinario)' },
      { letter: 'C', text: 'Tercer grado (régimen abierto)' },
      { letter: 'D', text: 'Ningún grado se aplica por defecto' }
    ],
    correct: 'B',
    explanation: 'El <b>segundo grado</b> (régimen ordinario) se aplica por defecto al ingreso del penado, salvo que el estudio inicial recomiende otro grado. Es el grado base del sistema penitenciario.',
    iaFallo: {
      A: 'El primer grado requiere acuerdo motivado y se aplica solo a internos peligrosos o de inadaptación. Nunca por defecto.',
      C: 'El tercer grado requiere clasificación expresa motivada y solo procede cuando el penado está preparado para vida en semi-libertad.',
      D: 'Es incorrecta: el segundo grado SÍ se aplica por defecto. Esta es una pregunta-trampa típica.'
    },
    temarioText: 'Los penados ingresarán en establecimientos preventivos siendo clasificados en segundo grado salvo que las características de su personalidad o del delito requieran otra clasificación.',
    temarioHighlight: 'clasificados en segundo grado salvo que las características',
    temarioSource: 'Art. 100 RP · Tema 36 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-014',
    module: 3, topic: 40,
    text: 'Para acceder a la libertad condicional ordinaria, el penado debe haber cumplido, como mínimo:',
    options: [
      { letter: 'A', text: '1/2 de la condena' },
      { letter: 'B', text: '2/3 de la condena' },
      { letter: 'C', text: '3/4 de la condena' },
      { letter: 'D', text: 'La totalidad de la condena' }
    ],
    correct: 'C',
    explanation: 'El art. 90 CP establece que la libertad condicional ordinaria requiere haber extinguido <b>tres cuartas partes</b> de la condena impuesta, además de buena conducta y un pronóstico favorable de reinserción.',
    iaFallo: {
      A: '1/2 corresponde al adelantamiento extraordinario (no a la libertad condicional ordinaria). Atención a los matices.',
      B: '2/3 corresponde al adelantamiento de la libertad condicional, no al supuesto ordinario. Pregunta clásica de distracción.',
      D: 'Si tuviera que cumplir toda la condena no habría libertad condicional. La pregunta lo deja claro: estás confundido con la extinción de pena.'
    },
    temarioText: 'El juez de vigilancia penitenciaria acordará la suspensión de la ejecución del resto de la pena de prisión y concederá la libertad condicional al penado que cumpla los siguientes requisitos: que haya extinguido las tres cuartas partes de la pena impuesta.',
    temarioHighlight: 'tres cuartas partes de la pena impuesta',
    temarioSource: 'Art. 90.1 CP · Tema 40 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-015',
    module: 3, topic: 29,
    text: 'La LOGP fue aprobada en el año:',
    options: [
      { letter: 'A', text: '1976' },
      { letter: 'B', text: '1978' },
      { letter: 'C', text: '1979' },
      { letter: 'D', text: '1981' }
    ],
    correct: 'C',
    explanation: 'La Ley Orgánica General Penitenciaria es la <b>LO 1/1979, de 26 de septiembre</b>. Es de hecho la primera Ley Orgánica aprobada tras la Constitución de 1978.',
    iaFallo: {
      A: '1976 es preconstitucional. La LOGP responde al marco constitucional de 1978.',
      B: '1978 es la fecha de la Constitución. La LOGP es ligeramente posterior porque desarrolla precisamente el art. 25.2 CE.',
      D: '1981 es la fecha del Tribunal Constitucional y otros desarrollos, no de la LOGP.'
    },
    temarioText: 'Ley Orgánica 1/1979, de 26 de septiembre, General Penitenciaria — primera Ley Orgánica aprobada tras la Constitución de 1978, que desarrolla el mandato constitucional del art. 25.2.',
    temarioHighlight: 'Ley Orgánica 1/1979, de 26 de septiembre',
    temarioSource: 'LO 1/1979 · Tema 29 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-016',
    module: 3, topic: 32,
    text: 'Las comunicaciones íntimas en establecimientos penitenciarios tendrán una frecuencia mínima, según el Reglamento Penitenciario, de:',
    options: [
      { letter: 'A', text: 'Una al mes' },
      { letter: 'B', text: 'Dos al mes' },
      { letter: 'C', text: 'Una semanal' },
      { letter: 'D', text: 'Cuando el director del centro lo autorice' }
    ],
    correct: 'A',
    explanation: 'El art. 45.4 RP fija la frecuencia mínima de comunicaciones íntimas en <b>una al mes</b>, con duración entre una y tres horas. No pueden denegarse salvo razones de seguridad.',
    iaFallo: {
      B: 'Dos al mes es una frecuencia superior a la mínima exigida. Estás añadiendo lo que no dice la norma.',
      C: 'Confundes con las comunicaciones ordinarias (que sí son al menos semanales).',
      D: 'No es discrecional del director. La norma reglamentaria lo establece como derecho con frecuencia mínima.'
    },
    temarioText: 'Las comunicaciones íntimas se concederán al menos una vez al mes, con una duración no superior a tres horas ni inferior a una.',
    temarioHighlight: 'al menos una vez al mes',
    temarioSource: 'Art. 45.4 RP · Tema 32 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-017',
    module: 3, topic: 43,
    text: '¿Quién es el órgano judicial competente para resolver los recursos del interno frente a sanciones disciplinarias?',
    options: [
      { letter: 'A', text: 'El Tribunal Superior de Justicia' },
      { letter: 'B', text: 'El Juzgado de Instrucción' },
      { letter: 'C', text: 'El Juez de Vigilancia Penitenciaria' },
      { letter: 'D', text: 'El Director del centro penitenciario' }
    ],
    correct: 'C',
    explanation: 'El <b>Juez de Vigilancia Penitenciaria</b> (art. 76 LOGP) es el órgano judicial competente para conocer de los recursos contra sanciones disciplinarias y, en general, para salvaguardar los derechos de los internos.',
    iaFallo: {
      A: 'El TSJ resuelve casaciones y recursos de apelación contra resoluciones del JVP, no en primera instancia.',
      B: 'El Juzgado de Instrucción no tiene esta competencia. Confundes jurisdicciones.',
      D: 'El Director del centro impone la sanción originaria — no resuelve el recurso (sería juez y parte).'
    },
    temarioText: 'El Juez de Vigilancia tendrá atribuciones para hacer cumplir la pena impuesta, resolver los recursos referentes a las modificaciones que pueda experimentar con arreglo a lo prescrito en las leyes y reglamentos, salvaguardar los derechos de los internos y corregir los abusos y desviaciones que puedan producirse.',
    temarioHighlight: 'salvaguardar los derechos de los internos',
    temarioSource: 'Art. 76 LOGP · Tema 43 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-018',
    module: 1, topic: 6,
    text: 'La Secretaría General de Instituciones Penitenciarias depende orgánicamente, en la actualidad, de:',
    options: [
      { letter: 'A', text: 'El Ministerio de Justicia' },
      { letter: 'B', text: 'El Ministerio del Interior' },
      { letter: 'C', text: 'El Ministerio de Sanidad' },
      { letter: 'D', text: 'La Presidencia del Gobierno' }
    ],
    correct: 'B',
    explanation: 'La Secretaría General de Instituciones Penitenciarias depende del <b>Ministerio del Interior</b>, salvo en Cataluña, donde la competencia está transferida a la Generalitat.',
    iaFallo: {
      A: 'Históricamente Justicia tuvo competencias penitenciarias, pero actualmente dependen de Interior. Salvo Cataluña, transferida.',
      C: 'Sanidad gestiona la sanidad penitenciaria parcialmente, pero la Secretaría General orgánicamente es de Interior.',
      D: 'La Presidencia del Gobierno no tiene competencia directa sobre IIPP. Distractor.'
    },
    temarioText: 'La Secretaría General de Instituciones Penitenciarias es el órgano directivo, dependiente del Ministerio del Interior, encargado de la gestión del sistema penitenciario.',
    temarioHighlight: 'dependiente del Ministerio del Interior',
    temarioSource: 'RD estructura orgánica MIR · Tema 6 · Bloque 1',
    difficulty: 1
  },

  // ============= MÓDULO 4 - CONDUCTA HUMANA =============

  {
    id: 'q-019',
    module: 4, topic: 48,
    text: 'En psicología, el concepto de "personalidad antisocial" se caracteriza principalmente por:',
    options: [
      { letter: 'A', text: 'Aislamiento social y miedo a la interacción' },
      { letter: 'B', text: 'Patrón de violación de los derechos de los demás y falta de empatía' },
      { letter: 'C', text: 'Ansiedad generalizada en situaciones sociales' },
      { letter: 'D', text: 'Episodios de euforia alternados con depresión' }
    ],
    correct: 'B',
    explanation: 'El trastorno antisocial de la personalidad (DSM-5) se caracteriza por un patrón generalizado de <b>violación de los derechos de los demás, falta de remordimiento y empatía</b>, junto con conducta impulsiva e irresponsable.',
    iaFallo: {
      A: 'Confundes con la personalidad evitativa. Antisocial NO es lo mismo que asocial.',
      C: 'Es la descripción del trastorno de ansiedad social, no antisocial. Confusión léxica frecuente.',
      D: 'Describes el trastorno bipolar. La personalidad antisocial es un patrón estable, no episódico.'
    },
    temarioText: 'El trastorno antisocial de la personalidad se caracteriza por un patrón general de desprecio y violación de los derechos de los demás que se presenta desde la edad de 15 años, junto con falta de remordimiento.',
    temarioHighlight: 'violación de los derechos de los demás',
    temarioSource: 'DSM-5 · Tema 48 · Bloque 4',
    difficulty: 2
  },

  {
    id: 'q-020',
    module: 4, topic: 50,
    text: 'En la comunicación con internos, la "escucha activa" implica fundamentalmente:',
    options: [
      { letter: 'A', text: 'Interrumpir cuando el discurso es incoherente' },
      { letter: 'B', text: 'Atender, parafrasear y verificar comprensión sin juzgar' },
      { letter: 'C', text: 'Tomar notas detalladas de todo lo que dice' },
      { letter: 'D', text: 'Aceptar sin matices todo lo que el interno expone' }
    ],
    correct: 'B',
    explanation: 'La <b>escucha activa</b> implica atención plena, parafraseo para verificar comprensión, ausencia de juicios y reflejo emocional. Es una habilidad técnica, no una mera receptividad pasiva.',
    iaFallo: {
      A: 'Las interrupciones rompen la escucha activa. La técnica busca lo opuesto: dar espacio al interlocutor.',
      C: 'Tomar notas puede ayudar, pero no es la esencia de la escucha activa. Confundes técnica con su soporte instrumental.',
      D: 'La escucha activa NO implica aceptar sin matices. Implica comprender sin juzgar, que es distinto.'
    },
    temarioText: 'La escucha activa es una habilidad de comunicación que consiste en atender plenamente al emisor, parafrasear para verificar la comprensión y reflejar las emociones expresadas, suspendiendo el juicio.',
    temarioHighlight: 'atender plenamente al emisor, parafrasear para verificar la comprensión',
    temarioSource: 'Tema 50 · Bloque 4',
    difficulty: 2
  },

  // ============= EXTRA - PREGUNTAS DE INTEGRACIÓN =============

  {
    id: 'q-021',
    module: 1, topic: 4,
    text: '¿Qué Comunidades Autónomas tienen transferidas las competencias en materia de ejecución de la legislación penitenciaria?',
    options: [
      { letter: 'A', text: 'Cataluña y País Vasco' },
      { letter: 'B', text: 'Únicamente Cataluña' },
      { letter: 'C', text: 'Cataluña, País Vasco y Andalucía' },
      { letter: 'D', text: 'Ninguna: la competencia es exclusiva del Estado en todo el territorio' }
    ],
    correct: 'A',
    explanation: 'En la actualidad tienen transferida la ejecución de la legislación penitenciaria <b>Cataluña y el País Vasco</b>. Cataluña la asumió mediante el Real Decreto 3482/1983 y el País Vasco mediante el Real Decreto 474/2021, cuyo traspaso efectivo se materializó el 1 de octubre de 2021.',
    iaFallo: {
      B: 'Cataluña ya no es la única. El traspaso al País Vasco se hizo efectivo el 1 de octubre de 2021 (RD 474/2021), por lo que la respuesta se ha quedado desactualizada.',
      C: 'Andalucía NO tiene transferida esta competencia. Solo Cataluña y País Vasco la ostentan.',
      D: 'Falsa: la competencia estatal es la regla general, pero Cataluña y País Vasco la tienen transferida en sus territorios.'
    },
    temarioText: 'La ejecución de la legislación penitenciaria está transferida a la Comunidad Autónoma de Cataluña (Real Decreto 3482/1983) y a la Comunidad Autónoma del País Vasco (Real Decreto 474/2021, con efectividad desde el 1 de octubre de 2021). En el resto del territorio la competencia corresponde a la Administración General del Estado.',
    temarioHighlight: 'transferida a la Comunidad Autónoma de Cataluña',
    temarioSource: 'RD 3482/1983 · RD 474/2021 · Tema 4 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-022',
    module: 3, topic: 35,
    text: 'En el régimen abierto, los internos:',
    options: [
      { letter: 'A', text: 'No pueden salir del centro penitenciario' },
      { letter: 'B', text: 'Pueden salir para trabajar y volver al centro' },
      { letter: 'C', text: 'Cumplen la pena íntegramente fuera del centro' },
      { letter: 'D', text: 'Solo pueden salir un día a la semana' }
    ],
    correct: 'B',
    explanation: 'El régimen abierto (tercer grado) permite al interno <b>salir del centro para trabajar o realizar actividades formativas</b> y volver al centro a pernoctar. Es el último escalón antes de la libertad condicional.',
    iaFallo: {
      A: 'Es justo lo contrario. La característica del régimen abierto es precisamente la posibilidad de salir.',
      C: 'No es libertad total. Conserva el internamiento aunque sea en horario nocturno o ciertos días.',
      D: 'No hay limitación a un día semanal. Las salidas son habituales (laborables) según planificación individual.'
    },
    temarioText: 'El régimen abierto se aplicará a los penados clasificados en tercer grado, los cuales podrán continuar su tratamiento en régimen de semi-libertad. Los internos saldrán a sus actividades laborales o formativas regresando al centro al término de las mismas.',
    temarioHighlight: 'régimen de semi-libertad',
    temarioSource: 'Art. 80 RP · Tema 35 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-023',
    module: 3, topic: 40,
    text: 'La redención de penas por el trabajo, conforme al CP de 1995:',
    options: [
      { letter: 'A', text: 'Sigue plenamente vigente como en el código anterior' },
      { letter: 'B', text: 'Fue suprimida con régimen transitorio para condenas anteriores' },
      { letter: 'C', text: 'Solo se aplica a delitos de terrorismo' },
      { letter: 'D', text: 'Se sustituyó por la libertad vigilada' }
    ],
    correct: 'B',
    explanation: 'El CP de 1995 <b>suprimió la redención de penas por el trabajo</b>. Solo se aplica residualmente a quienes fueron condenados bajo el CP anterior (1973), por aplicación de la norma más favorable.',
    iaFallo: {
      A: 'Está derogada para delitos cometidos tras 1995. Solo subsiste residualmente.',
      C: 'No tiene relación con terrorismo en su régimen general. Confusión sin base normativa.',
      D: 'La libertad vigilada es una medida posterior, distinta y no sustitutiva.'
    },
    temarioText: 'El Código Penal de 1995 suprimió el beneficio de redención de penas por el trabajo, manteniéndose únicamente para los penados conforme al Código Penal anterior por aplicación retroactiva de la norma más favorable.',
    temarioHighlight: 'suprimió el beneficio de redención de penas por el trabajo',
    temarioSource: 'DT 1ª CP 1995 · Tema 40 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-024',
    module: 3, topic: 32,
    text: 'Al ingreso de un detenido o preso en un establecimiento penitenciario, lo primero que debe realizarse es:',
    options: [
      { letter: 'A', text: 'Asignarle inmediatamente un módulo' },
      { letter: 'B', text: 'Identificarle, registrarle y abrir expediente personal' },
      { letter: 'C', text: 'Realizar el reconocimiento médico inicial' },
      { letter: 'D', text: 'Comunicarle sus derechos y deberes' }
    ],
    correct: 'B',
    explanation: 'El procedimiento de ingreso comienza con <b>identificación, registro y apertura de expediente personal</b>. Posteriormente se procede a reconocimiento médico, comunicación de derechos y deberes, y asignación de módulo.',
    iaFallo: {
      A: 'La asignación de módulo es uno de los últimos pasos del ingreso, no el primero.',
      C: 'El reconocimiento médico es importante y obligatorio, pero se realiza tras la identificación inicial.',
      D: 'La comunicación de derechos también es obligatoria, pero se hace después del registro y apertura de expediente.'
    },
    temarioText: 'El ingreso conlleva el cumplimiento de las siguientes formalidades: identificación del recluso y verificación de su situación procesal, registro de pertenencias, apertura del expediente personal y protocolo de reconocimiento médico.',
    temarioHighlight: 'identificación del recluso y verificación de su situación procesal, registro',
    temarioSource: 'Art. 18 RP · Tema 32 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-025',
    module: 1, topic: 12,
    text: 'La LOPDGDD (Ley Orgánica 3/2018) tiene por finalidad principal:',
    options: [
      { letter: 'A', text: 'Regular únicamente los derechos digitales' },
      { letter: 'B', text: 'Sustituir al RGPD europeo en España' },
      { letter: 'C', text: 'Adaptar el RGPD al ordenamiento español y reconocer derechos digitales' },
      { letter: 'D', text: 'Regular las telecomunicaciones' }
    ],
    correct: 'C',
    explanation: 'La LO 3/2018 (LOPDGDD) tiene doble finalidad: <b>adaptar el RGPD al derecho español</b> (que es directamente aplicable) y <b>regular específicamente los derechos digitales</b> (capítulo X).',
    iaFallo: {
      A: 'Incompleta. La LOPDGDD también adapta el RGPD, no solo regula derechos digitales.',
      B: 'No sustituye al RGPD: el RGPD es aplicable directamente. La LOPDGDD lo complementa y desarrolla.',
      D: 'No regula telecomunicaciones. Confundes con otra normativa.'
    },
    temarioText: 'La presente ley orgánica tiene por objeto adaptar el ordenamiento jurídico español al Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, completando sus disposiciones, y garantizar los derechos digitales de la ciudadanía conforme al mandato del artículo 18.4 de la Constitución.',
    temarioHighlight: 'adaptar el ordenamiento jurídico español al Reglamento (UE) 2016/679',
    temarioSource: 'Art. 1 LO 3/2018 · Tema 12 · Bloque 1',
    difficulty: 2
  },

  // ============= AMPLIACIÓN — MÓDULO 1 =============

  {
    id: 'q-026',
    module: 1, topic: 1,
    text: 'La forma política del Estado español, según el artículo 1.3 de la Constitución, es:',
    options: [
      { letter: 'A', text: 'La República parlamentaria' },
      { letter: 'B', text: 'La Monarquía parlamentaria' },
      { letter: 'C', text: 'La Monarquía constitucional' },
      { letter: 'D', text: 'El Estado federal' }
    ],
    correct: 'B',
    explanation: 'El art. 1.3 CE define la forma política del Estado como <b>Monarquía parlamentaria</b>. No es "constitucional" (ese concepto es histórico) ni federal: España es un Estado autonómico.',
    iaFallo: {
      A: 'España no es una República. La CE de 1978 instauró la Monarquía como forma política.',
      C: '"Monarquía constitucional" es un término del s. XIX que implica ejecutivo del Rey. La CE establece "parlamentaria": el Rey reina pero no gobierna.',
      D: 'El Estado autonómico no es federal. Aunque comparte rasgos, su construcción jurídica es distinta.'
    },
    temarioText: 'La forma política del Estado español es la Monarquía parlamentaria.',
    temarioHighlight: 'la Monarquía parlamentaria',
    temarioSource: 'Art. 1.3 CE · Tema 1 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-027',
    module: 1, topic: 1,
    text: 'El derecho a la libertad ideológica y religiosa, recogido en el art. 16 CE, tiene como única limitación expresa para su manifestación:',
    options: [
      { letter: 'A', text: 'El respeto a la legalidad penal' },
      { letter: 'B', text: 'El mantenimiento del orden público protegido por la ley' },
      { letter: 'C', text: 'El interés general de la nación' },
      { letter: 'D', text: 'La autorización previa de la autoridad competente' }
    ],
    correct: 'B',
    explanation: 'El art. 16.1 CE establece como única limitación a la manifestación de la libertad ideológica y religiosa <b>el mantenimiento del orden público protegido por la ley</b>. No requiere autorización previa.',
    iaFallo: {
      A: 'La legalidad penal es marco general, pero la CE recoge específicamente "orden público protegido por la ley" como limitación expresa.',
      C: 'El "interés general" no es la fórmula del art. 16.1 CE. Esa expresión se usa en otros artículos (33 propiedad, p.ej.).',
      D: 'La autorización previa contradice la propia naturaleza del derecho fundamental. No se puede exigir autorización.'
    },
    temarioText: 'Se garantiza la libertad ideológica, religiosa y de culto de los individuos y las comunidades sin más limitación, en sus manifestaciones, que la necesaria para el mantenimiento del orden público protegido por la ley.',
    temarioHighlight: 'mantenimiento del orden público protegido por la ley',
    temarioSource: 'Art. 16.1 CE · Tema 1 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-028',
    module: 1, topic: 1,
    text: 'En relación con la composición del Senado, ¿cuál es la regla general para la elección de senadores en cada provincia peninsular?',
    options: [
      { letter: 'A', text: 'Dos senadores por provincia' },
      { letter: 'B', text: 'Tres senadores por provincia' },
      { letter: 'C', text: 'Cuatro senadores por provincia' },
      { letter: 'D', text: 'Un senador por cada 200.000 habitantes' }
    ],
    correct: 'C',
    explanation: 'El art. 69.2 CE establece que en cada provincia peninsular se elegirán <b>cuatro Senadores</b> por sufragio universal. Las provincias insulares y Ceuta y Melilla siguen reglas distintas.',
    iaFallo: {
      A: '2 senadores corresponde a las islas mayores (Mallorca, Gran Canaria, Tenerife). Confusión clásica.',
      B: '3 senadores no corresponde a ningún supuesto del art. 69 CE.',
      D: 'El criterio poblacional se aplica a designados autonómicos (art. 69.5), no a la elección directa peninsular.'
    },
    temarioText: 'En cada provincia se elegirán cuatro Senadores por sufragio universal, libre, igual, directo y secreto por los votantes de cada una de ellas.',
    temarioHighlight: 'cuatro Senadores por sufragio universal',
    temarioSource: 'Art. 69.2 CE · Tema 1 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-029',
    module: 1, topic: 3,
    text: 'Conforme a la Ley 40/2015, de Régimen Jurídico del Sector Público, los principios generales que deben regir la actuación de la Administración Pública incluyen, entre otros:',
    options: [
      { letter: 'A', text: 'Eficacia, jerarquía, descentralización, desconcentración y coordinación' },
      { letter: 'B', text: 'Centralización, jerarquía y unidad' },
      { letter: 'C', text: 'Iniciativa privada y libertad económica' },
      { letter: 'D', text: 'Solo eficacia y eficiencia' }
    ],
    correct: 'A',
    explanation: 'El art. 103.1 CE y la Ley 40/2015 enumeran como principios de actuación: <b>eficacia, jerarquía, descentralización, desconcentración y coordinación</b>, con sometimiento pleno a la ley y al Derecho.',
    iaFallo: {
      B: 'Justo lo contrario en parte: la CE habla de descentralización y desconcentración, no de centralización.',
      C: 'Esos son principios económicos del art. 38 CE, no de la actuación administrativa.',
      D: 'Incompleta. Faltan los demás principios constitucionales de organización administrativa.'
    },
    temarioText: 'La Administración Pública sirve con objetividad los intereses generales y actúa de acuerdo con los principios de eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho.',
    temarioHighlight: 'eficacia, jerarquía, descentralización, desconcentración y coordinación',
    temarioSource: 'Art. 103.1 CE · Ley 40/2015 · Tema 3 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-030',
    module: 1, topic: 9,
    text: 'Conforme al TREBEP, los funcionarios interinos se nombran:',
    options: [
      { letter: 'A', text: 'Por concurso-oposición indefinido' },
      { letter: 'B', text: 'Por razones expresamente justificadas de necesidad y urgencia, para el desempeño de funciones propias de funcionarios de carrera' },
      { letter: 'C', text: 'Mediante contrato laboral temporal' },
      { letter: 'D', text: 'Por libre designación sin requisitos' }
    ],
    correct: 'B',
    explanation: 'El art. 10 TREBEP define a los funcionarios interinos como aquellos nombrados <b>por razones expresamente justificadas de necesidad y urgencia</b> para desempeñar funciones propias de funcionarios de carrera, en supuestos tasados (vacantes, sustituciones, exceso de trabajo, programas temporales).',
    iaFallo: {
      A: 'El concurso-oposición es para funcionarios de carrera, no interinos. Confusión grave.',
      C: 'El interino es funcionario, no laboral. Tiene relación estatutaria, no contractual.',
      D: 'Sí hay requisitos (mismas pruebas selectivas adaptadas, titulación). Y debe haber razones tasadas.'
    },
    temarioText: 'Son funcionarios interinos los que, por razones expresamente justificadas de necesidad y urgencia, son nombrados como tales para el desempeño de funciones propias de funcionarios de carrera.',
    temarioHighlight: 'razones expresamente justificadas de necesidad y urgencia',
    temarioSource: 'Art. 10 TREBEP · Tema 9 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-031',
    module: 1, topic: 12,
    text: 'La Ley Orgánica 3/2007 para la igualdad efectiva de mujeres y hombres establece que en las pruebas de acceso a la función pública debe garantizarse:',
    options: [
      { letter: 'A', text: 'Cuotas obligatorias del 50% para mujeres en todos los cuerpos' },
      { letter: 'B', text: 'La ausencia de discriminación directa o indirecta por razón de sexo y la promoción de la presencia equilibrada' },
      { letter: 'C', text: 'Solo formación específica en igualdad' },
      { letter: 'D', text: 'Reserva exclusiva del 40% para hombres en cuerpos feminizados' }
    ],
    correct: 'B',
    explanation: 'La LO 3/2007 (igualdad) busca <b>eliminar discriminaciones directas e indirectas por razón de sexo</b> y promover la "presencia equilibrada" (art. 53), no establecer cuotas rígidas.',
    iaFallo: {
      A: 'No es cuota fija del 50%. La ley habla de presencia equilibrada (40-60%), no paridad estricta.',
      C: 'La formación es complementaria, no la finalidad principal de la ley en relación con el acceso.',
      D: 'No existe esa reserva en el texto legal. Distractor con dato inventado.'
    },
    temarioText: 'En el ámbito de la Administración General del Estado y de los organismos públicos vinculados o dependientes de ella, las pruebas de acceso al empleo público se garantizarán con sujeción a los principios de igualdad, mérito y capacidad, así como la presencia equilibrada de mujeres y hombres.',
    temarioHighlight: 'presencia equilibrada de mujeres y hombres',
    temarioSource: 'Art. 53 y 55 LO 3/2007 · Tema 12 · Bloque 1',
    difficulty: 2
  },

  // ============= AMPLIACIÓN — MÓDULO 2 =============

  {
    id: 'q-032',
    module: 2, topic: 18,
    text: 'En relación con la aplicación temporal de la ley penal, conforme al art. 2 CP:',
    options: [
      { letter: 'A', text: 'Las leyes penales son siempre irretroactivas' },
      { letter: 'B', text: 'Tendrán efecto retroactivo aquellas leyes penales que favorezcan al reo' },
      { letter: 'C', text: 'La retroactividad solo procede en delitos contra la Administración' },
      { letter: 'D', text: 'La retroactividad la decide el juez caso a caso sin reglas' }
    ],
    correct: 'B',
    explanation: 'El art. 2.2 CP recoge el principio general: <b>tendrán efecto retroactivo aquellas leyes penales que favorezcan al reo</b>, aunque al entrar en vigor hubiera recaído sentencia firme. Es el principio de retroactividad de la norma más favorable.',
    iaFallo: {
      A: 'Falsa: la retroactividad de la norma más favorable es expresa en la CE (art. 9.3) y el CP (art. 2.2).',
      C: 'No hay limitación por tipo de delito. Aplica con carácter general.',
      D: 'No es discrecional. Es un mandato legal que el juez DEBE aplicar.'
    },
    temarioText: 'No será castigado ningún delito con pena que no se halle prevista por ley anterior a su perpetración. Tendrán, no obstante, efecto retroactivo aquellas leyes penales que favorezcan al reo, aunque al entrar en vigor hubiera recaído sentencia firme.',
    temarioHighlight: 'efecto retroactivo aquellas leyes penales que favorezcan al reo',
    temarioSource: 'Art. 2 CP · Art. 9.3 CE · Tema 18 · Bloque 2',
    difficulty: 1
  },

  {
    id: 'q-033',
    module: 2, topic: 19,
    text: 'Para que exista delito doloso, el sujeto debe:',
    options: [
      { letter: 'A', text: 'Conocer y querer la realización del tipo penal' },
      { letter: 'B', text: 'Conocer pero no necesariamente querer el resultado' },
      { letter: 'C', text: 'Actuar con simple imprudencia grave' },
      { letter: 'D', text: 'Tener antecedentes penales previos' }
    ],
    correct: 'A',
    explanation: 'El dolo exige los dos elementos clásicos: <b>conocimiento (elemento intelectivo) + voluntad (elemento volitivo)</b> de realizar el tipo penal. Si falta el querer, podría haber imprudencia, no dolo.',
    iaFallo: {
      B: 'Confunde dolo con culpa con representación. El dolo exige querer (al menos eventualmente) el resultado.',
      C: 'Justo la imprudencia es el opuesto del dolo: hay infracción del deber de cuidado, no voluntad de causar el resultado.',
      D: 'Los antecedentes son irrelevantes para definir el dolo. Confusión grave entre tipicidad y agravantes.'
    },
    temarioText: 'El dolo se compone de dos elementos: el elemento intelectivo (conocimiento de los elementos objetivos del tipo) y el elemento volitivo (voluntad de realizar el tipo). Sin alguno de ellos no hay dolo, sino, en su caso, imprudencia.',
    temarioHighlight: 'conocimiento de los elementos objetivos del tipo',
    temarioSource: 'Art. 5 y 10 CP · Doctrina · Tema 19 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-034',
    module: 2, topic: 20,
    text: 'La pena de inhabilitación absoluta produce, conforme al art. 41 CP:',
    options: [
      { letter: 'A', text: 'Solo la pérdida del empleo público actual' },
      { letter: 'B', text: 'Privación definitiva de todos los honores, empleos y cargos públicos del penado, e incapacidad para obtenerlos durante la condena' },
      { letter: 'C', text: 'Suspensión temporal del derecho de sufragio' },
      { letter: 'D', text: 'Inhabilitación únicamente para profesiones reguladas' }
    ],
    correct: 'B',
    explanation: 'La inhabilitación absoluta (art. 41 CP) implica <b>privación definitiva de todos los honores, empleos y cargos públicos</b> que tenga el penado, aunque sean electivos, e incapacidad para obtener los mismos u otros durante el tiempo de la condena.',
    iaFallo: {
      A: 'Es más amplio: alcanza a todos los cargos públicos, honores y la futura capacidad para obtenerlos.',
      C: 'La privación del derecho de sufragio es otra pena distinta (art. 44 CP), no la inhabilitación absoluta.',
      D: 'La inhabilitación profesional es otra pena distinta (art. 45 CP), de alcance específico.'
    },
    temarioText: 'La pena de inhabilitación absoluta produce la privación definitiva de todos los honores, empleos y cargos públicos que tenga el penado, aunque sean electivos. Produce, además, la incapacidad para obtener los mismos o cualesquiera otros honores, cargos o empleos públicos, y la de ser elegido para cargo público durante el tiempo de la condena.',
    temarioHighlight: 'privación definitiva de todos los honores, empleos y cargos públicos',
    temarioSource: 'Art. 41 CP · Tema 20 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-035',
    module: 2, topic: 21,
    text: 'La extinción de la responsabilidad criminal por prescripción del delito comienza a contar, según el art. 132 CP, desde:',
    options: [
      { letter: 'A', text: 'El día en que se inicia el procedimiento penal' },
      { letter: 'B', text: 'El día en que se haya cometido la infracción punible' },
      { letter: 'C', text: 'El día en que el autor cumple los 18 años' },
      { letter: 'D', text: 'La fecha de la sentencia firme' }
    ],
    correct: 'B',
    explanation: 'El art. 132.1 CP fija el dies a quo de la prescripción: <b>desde el día en que se haya cometido la infracción punible</b>. En delitos continuados o permanentes, desde el último acto o desde que cesó la situación.',
    iaFallo: {
      A: 'El inicio del procedimiento es uno de los actos que interrumpen la prescripción, no el momento desde el que se cuenta.',
      C: 'La edad del autor es irrelevante para el inicio del cómputo (que es desde la comisión, no desde la culpabilidad).',
      D: 'La sentencia firme no inicia la prescripción del delito, sino la prescripción de la pena, distinta.'
    },
    temarioText: 'Los términos previstos en el artículo precedente se computarán desde el día en que se haya cometido la infracción punible. En los casos de delito continuado, delito permanente, así como en las infracciones que exijan habitualidad, tales términos se computarán desde el día en que se realizó la última infracción.',
    temarioHighlight: 'desde el día en que se haya cometido la infracción punible',
    temarioSource: 'Art. 132.1 CP · Tema 21 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-036',
    module: 2, topic: 23,
    text: 'El delito de torturas, regulado en el art. 174 CP, exige que el sujeto activo sea:',
    options: [
      { letter: 'A', text: 'Cualquier persona, sin requisito subjetivo' },
      { letter: 'B', text: 'Una autoridad o funcionario público' },
      { letter: 'C', text: 'Personal sanitario exclusivamente' },
      { letter: 'D', text: 'Únicamente militares en zona de conflicto' }
    ],
    correct: 'B',
    explanation: 'El delito de torturas del art. 174 CP es un <b>delito especial propio</b>: solo puede cometerlo una <b>autoridad o funcionario público</b> abusando de su cargo y con fin de obtener confesión, información, castigo o por discriminación.',
    iaFallo: {
      A: 'Si lo comete un particular, sería otro tipo penal (lesiones, coacciones, delitos contra la integridad moral del art. 173) pero no el del art. 174.',
      C: 'No requiere ser sanitario. Confunde con el sujeto pasivo de algunas modalidades agravadas.',
      D: 'No es delito exclusivamente militar. Aplica a cualquier autoridad o funcionario, incluido el ámbito penitenciario.'
    },
    temarioText: 'Comete tortura la autoridad o funcionario público que, abusando de su cargo y con el fin de obtener una confesión o información de cualquier persona o de castigarla por cualquier hecho que haya cometido o se sospeche que ha cometido, o por cualquier razón basada en algún tipo de discriminación, la sometiere a condiciones o procedimientos que por su naturaleza, duración u otras circunstancias, le supongan sufrimientos físicos o mentales.',
    temarioHighlight: 'la autoridad o funcionario público que, abusando de su cargo',
    temarioSource: 'Art. 174 CP · Tema 23 · Bloque 2',
    difficulty: 2
  },

  // ============= AMPLIACIÓN — MÓDULO 3 =============

  {
    id: 'q-037',
    module: 3, topic: 29,
    text: 'El principio de legalidad penitenciaria implica fundamentalmente que:',
    options: [
      { letter: 'A', text: 'Las decisiones de la Administración Penitenciaria son discrecionales' },
      { letter: 'B', text: 'La actividad penitenciaria debe sujetarse a la ley y al reglamento, sin más restricciones que las previstas legalmente' },
      { letter: 'C', text: 'Solo el director del centro puede limitar derechos' },
      { letter: 'D', text: 'No existen recursos contra resoluciones penitenciarias' }
    ],
    correct: 'B',
    explanation: 'El principio de legalidad (art. 2 LOGP, art. 25.2 CE) implica que <b>la actividad penitenciaria está sujeta a la ley y al reglamento</b>, sin más restricciones de derechos que las expresamente previstas y necesarias para los fines de la pena.',
    iaFallo: {
      A: 'Justo lo contrario: la actividad está reglada, no es discrecional.',
      C: 'El director ejerce potestades regladas, no es facultad personal arbitraria.',
      D: 'Existe el JVP precisamente como garantía judicial de control. Esta opción es manifiestamente errónea.'
    },
    temarioText: 'La actividad penitenciaria se desarrollará con las garantías y dentro de los límites establecidos por la Ley, los reglamentos y las sentencias judiciales.',
    temarioHighlight: 'dentro de los límites establecidos por la Ley, los reglamentos',
    temarioSource: 'Art. 2 LOGP · Art. 25.2 CE · Tema 29 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-038',
    module: 3, topic: 30,
    text: 'La relación jurídica penitenciaria entre el interno y la Administración se caracteriza por ser:',
    options: [
      { letter: 'A', text: 'Una relación contractual de carácter privado' },
      { letter: 'B', text: 'Una relación de sujeción especial sometida a la legalidad y al control judicial' },
      { letter: 'C', text: 'Una relación laboral funcional' },
      { letter: 'D', text: 'Una relación de subordinación absoluta sin derechos' }
    ],
    correct: 'B',
    explanation: 'La doctrina del Tribunal Constitucional (STC 2/1987 y otras) configura la relación interno-Administración como <b>relación de sujeción especial</b>: el interno conserva todos los derechos fundamentales no afectados por la condena, sometida a control judicial del JVP.',
    iaFallo: {
      A: 'No es contractual: es relación de Derecho público, derivada de la condena.',
      C: 'No es laboral. Confunde con el trabajo penitenciario, que sí tiene cierta naturaleza laboral, pero NO la relación general.',
      D: 'Falsa: el interno conserva los derechos fundamentales no afectados por la condena (art. 25.2 CE).'
    },
    temarioText: 'La relación entre el interno y la Administración Penitenciaria se configura como una relación de sujeción especial, en la que el interno conserva todos los derechos fundamentales reconocidos a los ciudadanos, salvo los expresamente limitados por el contenido del fallo condenatorio, el sentido de la pena o la ley penitenciaria.',
    temarioHighlight: 'relación de sujeción especial',
    temarioSource: 'Art. 25.2 CE · Doctrina TC · Tema 30 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-039',
    module: 3, topic: 32,
    text: 'Conforme al art. 16 LOGP sobre separación interior, los internos serán separados, en todo caso:',
    options: [
      { letter: 'A', text: 'Los hombres de las mujeres' },
      { letter: 'B', text: 'Los jóvenes de los adultos, según criterios pedagógicos' },
      { letter: 'C', text: 'Los preventivos de los penados' },
      { letter: 'D', text: 'Todas las anteriores son criterios de separación del art. 16' }
    ],
    correct: 'D',
    explanation: 'El art. 16 LOGP establece varios criterios de separación: <b>hombres/mujeres, jóvenes/adultos, preventivos/penados, primarios/reincidentes, sanos/enfermos</b>. Todos los criterios mencionados están recogidos.',
    iaFallo: {
      A: 'Es un criterio correcto pero hay otros también recogidos en el art. 16.',
      B: 'Correcto pero parcial. Hay más criterios.',
      C: 'Correcto pero parcial. La pregunta busca el conjunto.'
    },
    temarioText: 'Cualquiera que sea el centro en el que tenga lugar el ingreso, se procederá a una completa separación, teniendo en cuenta el sexo, emotividad, edad, antecedentes, estado físico y mental y las exigencias del tratamiento.',
    temarioHighlight: 'separación, teniendo en cuenta el sexo, emotividad, edad, antecedentes',
    temarioSource: 'Art. 16 LOGP · Tema 32 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-040',
    module: 3, topic: 37,
    text: 'El tratamiento penitenciario, conforme al art. 59 LOGP, consiste en:',
    options: [
      { letter: 'A', text: 'Las medidas disciplinarias para mantener el orden interno' },
      { letter: 'B', text: 'El conjunto de actividades directamente dirigidas a la reeducación y reinserción social del penado' },
      { letter: 'C', text: 'La asistencia médica y psicológica del interno' },
      { letter: 'D', text: 'La custodia y vigilancia del recluso' }
    ],
    correct: 'B',
    explanation: 'El art. 59.1 LOGP define el tratamiento penitenciario como <b>el conjunto de actividades directamente dirigidas a la consecución de la reeducación y reinserción social</b> de los penados. Es voluntario para el interno.',
    iaFallo: {
      A: 'La disciplina es necesaria pero no es tratamiento. Confunde régimen y tratamiento.',
      C: 'La asistencia sanitaria es un derecho pero no constituye el tratamiento penitenciario en sentido propio.',
      D: 'Custodia y vigilancia son actividades del régimen, no del tratamiento.'
    },
    temarioText: 'El tratamiento penitenciario consiste en el conjunto de actividades directamente dirigidas a la consecución de la reeducación y reinserción social de los penados.',
    temarioHighlight: 'reeducación y reinserción social de los penados',
    temarioSource: 'Art. 59.1 LOGP · Tema 37 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-041',
    module: 3, topic: 38,
    text: 'En relación con el trabajo penitenciario, conforme al art. 26 LOGP:',
    options: [
      { letter: 'A', text: 'Es un deber para todos los internos sin excepciones' },
      { letter: 'B', text: 'Es un derecho y un deber del interno, sin que tenga carácter aflictivo' },
      { letter: 'C', text: 'Está prohibido en los centros penitenciarios' },
      { letter: 'D', text: 'Solo se permite en régimen abierto' }
    ],
    correct: 'B',
    explanation: 'El art. 26 LOGP define el trabajo como <b>derecho y deber</b> del interno y como elemento fundamental del tratamiento. Sus características son: no aflictivo, no atentatorio a la dignidad, formativo, productivo, remunerado y proveedor de protección de Seguridad Social.',
    iaFallo: {
      A: 'No es deber absoluto: hay excepciones (incapacidad, edad, etc.) y es también un derecho.',
      C: 'Falsa. El trabajo es elemento fundamental del tratamiento penitenciario.',
      D: 'Existe trabajo penitenciario en todos los grados, no solo en régimen abierto.'
    },
    temarioText: 'El trabajo será considerado como un derecho y como un deber del interno, siendo un elemento fundamental del tratamiento. No tendrá carácter aflictivo ni será aplicado como medida de corrección. No atentará a la dignidad del interno. Tendrá carácter formativo, creador o conservador de hábitos laborales, productivo o terapéutico.',
    temarioHighlight: 'derecho y como un deber del interno, siendo un elemento fundamental',
    temarioSource: 'Art. 26 LOGP · Tema 38 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-042',
    module: 3, topic: 31,
    text: 'En los establecimientos penitenciarios, las internas embarazadas o madres con hijos menores podrán mantener consigo a sus hijos:',
    options: [
      { letter: 'A', text: 'Hasta los 6 meses de edad' },
      { letter: 'B', text: 'Hasta los 3 años de edad, salvo informe contrario' },
      { letter: 'C', text: 'Hasta los 6 años de edad' },
      { letter: 'D', text: 'No pueden mantener a sus hijos en el centro' }
    ],
    correct: 'B',
    explanation: 'El art. 38.2 LOGP y art. 17 RP permiten a las internas mantener a sus hijos con ellas <b>hasta los 3 años de edad</b>, en módulos o unidades de madres especialmente adaptadas, salvo que informe del Ministerio Fiscal o Juzgado lo desaconsejen.',
    iaFallo: {
      A: '6 meses es muy reducido. La normativa amplía hasta los 3 años precisamente por el vínculo materno-filial.',
      C: 'Excede el plazo legal. A los 3 años el menor pasa a custodia familiar o servicios sociales.',
      D: 'Falsa. Existen unidades de madres específicamente para estos casos.'
    },
    temarioText: 'Las internas podrán tener en su compañía a los hijos que no hayan alcanzado los tres años de edad, siempre que acrediten debidamente su filiación. En aquellos centros que dispongan de las dependencias adecuadas, las internas embarazadas serán objeto de especial atención.',
    temarioHighlight: 'hijos que no hayan alcanzado los tres años de edad',
    temarioSource: 'Art. 38.2 LOGP · Art. 17 RP · Tema 31 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-043',
    module: 1, topic: 7,
    text: 'El Cuerpo de Ayudantes de Instituciones Penitenciarias se encuadra dentro del:',
    options: [
      { letter: 'A', text: 'Grupo A1 del TREBEP' },
      { letter: 'B', text: 'Grupo A2 del TREBEP' },
      { letter: 'C', text: 'Grupo C1 del TREBEP' },
      { letter: 'D', text: 'Grupo C2 del TREBEP' }
    ],
    correct: 'C',
    explanation: 'El Cuerpo de Ayudantes de IIPP es un cuerpo del <b>Grupo C1</b> del TREBEP (titulación: Bachiller, Técnico o equivalente). El Cuerpo Especial (subinspectores y técnicos superiores) está en A2/A1.',
    iaFallo: {
      A: 'A1 corresponde a Cuerpo Superior de Técnicos (titulación universitaria de grado superior).',
      B: 'A2 corresponde a Cuerpo Especial (titulación universitaria de grado).',
      D: 'C2 sería el antiguo personal subalterno (graduado escolar). El Ayudante exige Bachiller (C1).'
    },
    temarioText: 'El Cuerpo de Ayudantes de Instituciones Penitenciarias se clasifica en el Grupo C, Subgrupo C1, conforme al artículo 76 del TREBEP, exigiéndose para el acceso el título de Bachiller o equivalente.',
    temarioHighlight: 'Grupo C, Subgrupo C1',
    temarioSource: 'Art. 76 TREBEP · RD 2/2006 · Tema 7 · Bloque 1',
    difficulty: 1
  },

  // ============= AMPLIACIÓN — MÓDULO 4 =============

  {
    id: 'q-044',
    module: 4, topic: 49,
    text: 'En la dinámica de grupos aplicada al ámbito penitenciario, el "rol de chivo expiatorio" suele desempeñarlo:',
    options: [
      { letter: 'A', text: 'El líder formal del grupo' },
      { letter: 'B', text: 'Un miembro al que el grupo proyecta sus tensiones y frustraciones' },
      { letter: 'C', text: 'El miembro más antiguo del grupo' },
      { letter: 'D', text: 'El profesional que dirige la sesión' }
    ],
    correct: 'B',
    explanation: 'El "chivo expiatorio" es un fenómeno de proyección grupal: el grupo concentra en <b>un miembro vulnerable las tensiones y frustraciones que no puede manejar abiertamente</b>. Es una dinámica defensiva colectiva, no una característica del individuo.',
    iaFallo: {
      A: 'El líder formal canaliza, no recibe la proyección. Otra cosa es que pueda haber liderazgos negativos, pero no es lo mismo.',
      C: 'La antigüedad puede dar estatus. El chivo expiatorio suele ser, por el contrario, un miembro percibido como débil.',
      D: 'El profesional debe estar fuera del rol grupal y precisamente reconocer este fenómeno para intervenir.'
    },
    temarioText: 'El rol de chivo expiatorio es un fenómeno grupal en el que el grupo proyecta sobre un miembro vulnerable las tensiones, frustraciones y conflictos no resueltos, evitando así enfrentar el problema colectivo. Su identificación temprana es clave en la intervención.',
    temarioHighlight: 'el grupo proyecta sobre un miembro vulnerable',
    temarioSource: 'Tema 49 · Bloque 4 · Dinámica de grupos',
    difficulty: 3
  },

  {
    id: 'q-045',
    module: 4, topic: 48,
    text: 'La "indefensión aprendida", concepto desarrollado por Seligman, describe:',
    options: [
      { letter: 'A', text: 'La incapacidad biológica para defenderse físicamente' },
      { letter: 'B', text: 'La pasividad adquirida tras experiencias repetidas de imposibilidad de control sobre situaciones aversivas' },
      { letter: 'C', text: 'Un trastorno de ansiedad provocado por traumas militares' },
      { letter: 'D', text: 'Una técnica de autodefensa psicológica voluntaria' }
    ],
    correct: 'B',
    explanation: 'La <b>indefensión aprendida</b> (Seligman, 1967) describe el estado de pasividad y resignación que aparece cuando un sujeto, tras experiencias repetidas en las que no puede modificar resultados aversivos, generaliza la creencia de que no tiene control. Tiene relevancia en internos con largas trayectorias institucionales.',
    iaFallo: {
      A: 'No es biológica sino aprendida (de ahí el nombre). Es una respuesta cognitivo-conductual.',
      C: 'No es trastorno militar específico, aunque guarda relación con el TEPT. El concepto es más amplio.',
      D: 'Justo lo contrario: es involuntaria, una respuesta pasiva, no una técnica voluntaria.'
    },
    temarioText: 'La indefensión aprendida es un estado psicológico que se produce tras la exposición repetida a situaciones aversivas no controlables. El sujeto generaliza la expectativa de incontrolabilidad y desarrolla pasividad, déficits motivacionales, cognitivos y emocionales.',
    temarioHighlight: 'expectativa de incontrolabilidad',
    temarioSource: 'Seligman 1967 · Tema 48 · Bloque 4',
    difficulty: 3
  },
  // ============= PREGUNTAS GENERADAS v2 (temas antes sin cobertura) =============

  {
    id: 'q-046',
    module: 1, topic: 5,
    text: '¿Según el artículo 93 de la Constitución Española, mediante qué tipo de norma se podrá autorizar la celebración de tratados por los que se atribuya a una organización o institución internacional el ejercicio de competencias derivadas de la Constitución?',
    options: [
      { letter: 'A', text: 'Mediante ley ordinaria aprobada por las Cortes Generales.' },
      { letter: 'B', text: 'Mediante ley orgánica.' },
      { letter: 'C', text: 'Mediante Real Decreto-ley aprobado por el Gobierno.' },
      { letter: 'D', text: 'Mediante reforma constitucional por el procedimiento del artículo 167.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 93 CE</b> exige <b>ley orgánica</b> para autorizar tratados que atribuyan a una organización o institución internacional el ejercicio de competencias derivadas de la Constitución. Fue la vía utilizada para la adhesión de España a las Comunidades Europeas.',
    iaFallo: {
      A: 'Es tentador pensar en una ley ordinaria porque la autorización de otros tratados (art. 94 CE) no exige ley orgánica; pero el art. 93 reserva expresamente esta autorización a la ley orgánica.',
      C: 'El Real Decreto-ley es una norma del Gobierno para casos de extraordinaria y urgente necesidad; nunca puede autorizar la celebración de este tipo de tratados.',
      D: 'La cesión de competencias del art. 93 no requiere reforma constitucional: la propia Constitución habilita la vía de la ley orgánica.'
    },
    temarioText: 'Mediante ley orgánica se podrá autorizar la celebración de tratados por los que se atribuya a una organización o institución internacional el ejercicio de competencias derivadas de la Constitución',
    temarioHighlight: 'Mediante ley orgánica',
    temarioSource: 'Art. 93 CE · Tema 5 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-047',
    module: 1, topic: 5,
    text: '¿Según el artículo 96.1 de la Constitución Española, en qué momento forman parte del ordenamiento interno los tratados internacionales válidamente celebrados?',
    options: [
      { letter: 'A', text: 'Desde el momento de su firma por el Estado español.' },
      { letter: 'B', text: 'Desde su ratificación por las Cortes Generales.' },
      { letter: 'C', text: 'Tras el dictamen favorable del Consejo de Estado.' },
      { letter: 'D', text: 'Una vez publicados oficialmente en España.' }
    ],
    correct: 'D',
    explanation: 'Conforme al <b>artículo 96.1 CE</b>, los tratados internacionales válidamente celebrados forman parte del ordenamiento interno <b>una vez publicados oficialmente en España</b>.',
    iaFallo: {
      A: 'La firma es solo una fase de la celebración del tratado; el art. 96.1 condiciona la integración en el ordenamiento interno a la publicación oficial.',
      B: 'La autorización o ratificación es un paso previo, pero el texto constitucional exige además la publicación oficial en España para que el tratado forme parte del ordenamiento.',
      C: 'El dictamen del Consejo de Estado no aparece en el art. 96 CE como condición de integración del tratado en el ordenamiento interno.'
    },
    temarioText: 'Los tratados internacionales válidamente celebrados, una vez publicados oficialmente en España, formarán parte del ordenamiento interno.',
    temarioHighlight: 'una vez publicados oficialmente en España',
    temarioSource: 'Art. 96 CE · Tema 5 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-048',
    module: 1, topic: 5,
    text: '¿Qué institución de la Unión Europea tiene el monopolio de la iniciativa legislativa y es conocida como «guardiana de los Tratados»?',
    options: [
      { letter: 'A', text: 'La Comisión Europea.' },
      { letter: 'B', text: 'El Consejo Europeo.' },
      { letter: 'C', text: 'El Parlamento Europeo.' },
      { letter: 'D', text: 'El Consejo de la Unión Europea.' }
    ],
    correct: 'A',
    explanation: 'La <b>Comisión Europea</b> es el órgano ejecutivo que representa el interés general de la UE: tiene el <b>monopolio de la iniciativa legislativa</b>, vela por el cumplimiento de los Tratados («guardiana de los Tratados») y ejecuta el presupuesto.',
    iaFallo: {
      B: 'El Consejo Europeo reúne a los Jefes de Estado o de Gobierno y define las orientaciones políticas generales, pero no ejerce función legislativa ni tiene iniciativa legislativa.',
      C: 'El Parlamento Europeo ejerce la función legislativa en codecisión con el Consejo, pero carece de la iniciativa legislativa, que corresponde en monopolio a la Comisión.',
      D: 'El Consejo de la UE legisla junto al Parlamento, pero no propone la legislación ni actúa como guardián de los Tratados.'
    },
    temarioText: 'Comisión Europea: órgano ejecutivo que representa el interés general de la UE;   tiene el monopolio de la iniciativa legislativa, vela por el cumplimiento de   los Tratados («guardiana de los Tratados») y ejecuta el presupuesto.',
    temarioHighlight: 'monopolio de la iniciativa legislativa',
    temarioSource: 'Art. 13 TUE (desarrollo) · Tema 5 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-049',
    module: 1, topic: 10,
    text: '¿Según el artículo 16 de la Ley 9/2017, de Contratos del Sector Público, cómo se califican los contratos de adquisición de programas de ordenador desarrollados a medida?',
    options: [
      { letter: 'A', text: 'Como contratos de suministro.' },
      { letter: 'B', text: 'Como contratos mixtos de suministro y servicios.' },
      { letter: 'C', text: 'Como contratos de servicios.' },
      { letter: 'D', text: 'Como contratos administrativos especiales.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 16.3.b) LCSP</b> considera contratos de suministro los de adquisición de equipos y programas, <b>a excepción de los programas de ordenador desarrollados a medida, que se considerarán contratos de servicios</b>.',
    iaFallo: {
      A: 'Es la trampa clásica: la adquisición de programas "de mercado" sí es suministro, pero la propia LCSP excluye expresamente los programas desarrollados a medida y los califica de servicios.',
      B: 'La figura del contrato mixto (art. 18 LCSP) existe, pero la Ley no califica así los programas a medida: los remite directamente al contrato de servicios.',
      D: 'El contrato administrativo especial es una categoría residual del art. 25 LCSP; la calificación de los programas a medida está resuelta expresamente en el art. 16.'
    },
    temarioText: 'a excepción de los contratos de adquisición de programas de ordenador desarrollados a medida, que se considerarán contratos de servicios.',
    temarioHighlight: 'que se considerarán contratos de servicios',
    temarioSource: 'Art. 16 Ley 9/2017 (LCSP) · Tema 10 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-050',
    module: 1, topic: 10,
    text: '¿Según el artículo 17 de la Ley 9/2017, de Contratos del Sector Público, qué no podrá ser objeto de los contratos de servicios?',
    options: [
      { letter: 'A', text: 'Las prestaciones de hacer ejecutadas de forma sucesiva y por precio unitario.' },
      { letter: 'B', text: 'Los servicios que impliquen ejercicio de la autoridad inherente a los poderes públicos.' },
      { letter: 'C', text: 'Los servicios complementarios de otros contratos de obras.' },
      { letter: 'D', text: 'Las actividades dirigidas a la obtención de un resultado distinto de una obra o suministro.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 17 LCSP</b>, tras definir el contrato de servicios, dispone que <b>no podrán ser objeto de estos contratos los servicios que impliquen ejercicio de la autoridad inherente a los poderes públicos</b>.',
    iaFallo: {
      A: 'Justo lo contrario: el propio art. 17 incluye expresamente en la definición los contratos en que el adjudicatario se obliga a ejecutar el servicio de forma sucesiva y por precio unitario.',
      C: 'Los servicios complementarios de contratos de obras o de suministro están permitidos y regulados en el art. 29.7 LCSP.',
      D: 'Esa es precisamente la definición positiva del contrato de servicios del art. 17, no una prohibición.'
    },
    temarioText: 'No podrán ser objeto de estos contratos los servicios que impliquen ejercicio de la autoridad inherente a los poderes públicos.',
    temarioHighlight: 'ejercicio de la autoridad inherente a los poderes públicos',
    temarioSource: 'Art. 17 Ley 9/2017 (LCSP) · Tema 10 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-051',
    module: 1, topic: 10,
    text: '¿Según el artículo 29.8 de la Ley 9/2017, de Contratos del Sector Público, cuál es el régimen de duración de los contratos menores definidos en el artículo 118?',
    options: [
      { letter: 'A', text: 'No podrán superar los dos años, prorrogables por uno más.' },
      { letter: 'B', text: 'No podrán superar el año, aunque podrán prorrogarse por otro año como máximo.' },
      { letter: 'C', text: 'No podrán superar los seis meses en ningún caso.' },
      { letter: 'D', text: 'No podrán tener una duración superior a un año ni ser objeto de prórroga.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 29.8 LCSP</b> establece que los contratos menores <b>no podrán tener una duración superior a un año ni ser objeto de prórroga</b>.',
    iaFallo: {
      A: 'El plazo de dos años no aparece en el precepto; además, los contratos menores tienen expresamente vetada la prórroga.',
      B: 'Acierta en el plazo de un año, pero falla en lo esencial: la Ley prohíbe expresamente la prórroga de los contratos menores.',
      C: 'El límite legal es de un año, no de seis meses; la cifra corta es un distractor habitual.'
    },
    temarioText: 'Los contratos menores definidos en el apartado primero del artículo 118 no podrán tener una duración superior a un año ni ser objeto de prórroga.',
    temarioHighlight: 'duración superior a un año ni ser objeto de prórroga',
    temarioSource: 'Art. 29 Ley 9/2017 (LCSP) · Tema 10 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-052',
    module: 1, topic: 11,
    text: '¿Según el artículo 8.2 de la Ley 45/2015, de Voluntariado, qué requisito deben cumplir los mayores de 16 y menores de 18 años para tener la condición de voluntarios?',
    options: [
      { letter: 'A', text: 'Contar con el consentimiento de sus progenitores, tutores o representantes legales.' },
      { letter: 'B', text: 'Contar con una autorización expresa en la que se valore si la actividad perjudica su desarrollo y formación integral.' },
      { letter: 'C', text: 'Obtener una autorización previa de la entidad de voluntariado y de la Administración competente.' },
      { letter: 'D', text: 'Ninguno, porque los menores de 18 años no pueden ser voluntarios.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 8.2.a) de la Ley 45/2015</b> exige a los mayores de 16 y menores de 18 años <b>el consentimiento de sus progenitores, tutores o representantes legales</b>. La autorización expresa con valoración del desarrollo se reserva a los menores de 16 y mayores de 12 (letra b).',
    iaFallo: {
      B: 'Es la confusión típica: la autorización expresa con valoración de si la actividad perjudica su desarrollo corresponde a los menores de 16 y mayores de 12 años (art. 8.2.b), no al tramo 16-18.',
      C: 'La Ley no exige autorización administrativa ni de la entidad: basta el consentimiento de progenitores, tutores o representantes legales.',
      D: 'Los menores sí pueden ser voluntarios desde los 12 años cumpliendo los requisitos del art. 8.2; la prohibición absoluta es falsa.'
    },
    temarioText: 'Los mayores de 16 y menores de 18 años deberán contar con el consentimiento de sus progenitores, tutores o representantes legales.',
    temarioHighlight: 'consentimiento de sus progenitores, tutores o representantes legales',
    temarioSource: 'Art. 8 Ley 45/2015 · Tema 11 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-053',
    module: 1, topic: 11,
    text: '¿Según el artículo 4 de la Ley 45/2015, de Voluntariado, qué establece la Ley respecto de la relación entre la acción voluntaria y las Administraciones públicas?',
    options: [
      { letter: 'A', text: 'El voluntariado podrá sustituir a las Administraciones públicas cuando exista convenio de colaboración.' },
      { letter: 'B', text: 'El voluntariado podrá sustituir a las Administraciones públicas en situaciones de emergencia declarada.' },
      { letter: 'C', text: 'El voluntariado no podrá sustituir a las Administraciones públicas en el desarrollo de funciones o en la prestación de servicios públicos a los que están obligadas por ley.' },
      { letter: 'D', text: 'El voluntariado complementará en todo caso los servicios públicos, asumiendo su prestación cuando la Administración lo requiera.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 4.2 de la Ley 45/2015</b> fija un límite claro: la realización de actividades de voluntariado <b>no podrá sustituir a las Administraciones públicas</b> en las funciones o servicios públicos a los que están obligadas por ley.',
    iaFallo: {
      A: 'Ningún convenio permite la sustitución: el art. 4.2 la prohíbe sin excepciones.',
      B: 'La Ley no contempla excepción alguna por emergencia; el límite del art. 4.2 es absoluto.',
      D: 'La complementariedad es un principio de la acción voluntaria (art. 5), pero nunca implica asumir la prestación de servicios públicos obligatorios en sustitución de la Administración.'
    },
    temarioText: 'La realización de actividades de voluntariado tampoco podrá sustituir a las Administraciones públicas en el desarrollo de funciones o en la prestación de servicios públicos a los que están obligadas por ley.',
    temarioHighlight: 'tampoco podrá sustituir a las Administraciones públicas',
    temarioSource: 'Art. 4 Ley 45/2015 · Tema 11 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-054',
    module: 1, topic: 11,
    text: '¿Según el artículo 8.4 de la Ley 45/2015, cómo se acredita el requisito de no haber sido condenado por sentencia firme por delitos contra la libertad e indemnidad sexual, trata y explotación de menores, para ser voluntario en programas que conlleven contacto habitual con menores?',
    options: [
      { letter: 'A', text: 'Mediante una declaración responsable de no tener antecedentes penales por estos delitos.' },
      { letter: 'B', text: 'Mediante la aportación de una certificación negativa del Registro Central de Penados por estos delitos.' },
      { letter: 'C', text: 'Mediante un informe favorable emitido por la entidad de voluntariado.' },
      { letter: 'D', text: 'Mediante certificado de antecedentes expedido por la Administración autonómica competente.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 8.4 de la Ley 45/2015</b> exige acreditar esta circunstancia mediante <b>certificación negativa del Registro Central de Penados</b>. La declaración responsable se reserva para los supuestos del art. 8.5 (violencia doméstica o de género, terrorismo, etc.).',
    iaFallo: {
      A: 'Es la trampa habitual: la declaración responsable es el medio de acreditación del apartado 5 del art. 8 (otros delitos), no del apartado 4, que exige certificación negativa del Registro Central de Penados.',
      C: 'La entidad de voluntariado no certifica antecedentes penales; la acreditación proviene del Registro Central de Penados.',
      D: 'La certificación la expide el Registro Central de Penados, órgano estatal, no la Administración autonómica.'
    },
    temarioText: 'el contacto habitual con menores, no haber sido condenadas por sentencia firme por delitos contra la libertad e indemnidad sexual, trata y explotación de menores. A tal efecto, deberán acreditar esta circunstancia mediante la aportación de una certificación negativa del Registro Central de Penados',
    temarioHighlight: 'certificación negativa del Registro Central de Penados',
    temarioSource: 'Art. 8 Ley 45/2015 · Tema 11 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-055',
    module: 1, topic: 13,
    text: '¿Según el artículo 10 de la Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno, de qué órgano depende el Portal de la Transparencia que desarrollará la Administración General del Estado?',
    options: [
      { letter: 'A', text: 'Del Ministerio de Hacienda y Función Pública.' },
      { letter: 'B', text: 'Del Consejo de Transparencia y Buen Gobierno.' },
      { letter: 'C', text: 'Del Ministerio de Política Territorial.' },
      { letter: 'D', text: 'Del Ministerio de la Presidencia.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 10.1 de la Ley 19/2013</b> dispone que la AGE desarrollará un Portal de la Transparencia <b>dependiente del Ministerio de la Presidencia</b>.',
    iaFallo: {
      A: 'Aunque Función Pública ha asumido competencias en materia de administración pública, la Ley atribuye la dependencia del Portal al Ministerio de la Presidencia.',
      B: 'El Consejo de Transparencia y Buen Gobierno es el organismo que resuelve las reclamaciones y fomenta la transparencia (arts. 33 y ss.), pero no gestiona el Portal.',
      C: 'El Ministerio de Política Territorial no aparece en el art. 10; el texto legal señala expresamente al Ministerio de la Presidencia.'
    },
    temarioText: 'La Administración General del Estado desarrollará un Portal de la Transparencia, dependiente del Ministerio de la Presidencia, que facilitará el acceso de los ciudadanos a toda la información a la que se refieren los artículos anteriores',
    temarioHighlight: 'dependiente del Ministerio de la Presidencia',
    temarioSource: 'Art. 10 Ley 19/2013 · Tema 13 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-056',
    module: 1, topic: 13,
    text: '¿Según el artículo 20.1 de la Ley 19/2013, en qué plazo máximo debe notificarse la resolución en la que se conceda o deniegue el acceso a la información pública?',
    options: [
      { letter: 'A', text: 'Un mes desde la recepción de la solicitud por el órgano competente para resolver, ampliable por otro mes si el volumen o la complejidad de la información lo hacen necesario.' },
      { letter: 'B', text: 'Diez días desde la presentación de la solicitud, ampliables por otros diez.' },
      { letter: 'C', text: 'Tres meses desde la recepción de la solicitud, sin posibilidad de ampliación.' },
      { letter: 'D', text: 'Quince días desde la recepción de la solicitud por el órgano competente, ampliables por un mes.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 20.1 de la Ley 19/2013</b> fija un plazo máximo de <b>un mes</b> desde la recepción de la solicitud por el órgano competente, ampliable por <b>otro mes</b> cuando el volumen o la complejidad de la información lo hagan necesario, previa notificación al solicitante.',
    iaFallo: {
      B: 'El plazo de diez días es el que se concede al solicitante para concretar su solicitud (art. 19.2), no el plazo de resolución.',
      C: 'Tres meses es el plazo del Consejo de Transparencia para resolver la reclamación del art. 24.4, no el de la resolución de acceso.',
      D: 'El plazo de quince días es el de alegaciones de terceros afectados (art. 19.3); la resolución debe notificarse en un mes.'
    },
    temarioText: 'La resolución en la que se conceda o deniegue el acceso deberá notificarse al solicitante y a los terceros afectados que así lo hayan solicitado en el plazo máximo de un mes desde la recepción de la solicitud por el órgano competente para resolver.',
    temarioHighlight: 'plazo máximo de un mes',
    temarioSource: 'Art. 20 Ley 19/2013 · Tema 13 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-057',
    module: 1, topic: 13,
    text: '¿Según el artículo 24.1 de la Ley 19/2013, qué carácter tiene la reclamación ante el Consejo de Transparencia y Buen Gobierno frente a las resoluciones expresas o presuntas en materia de acceso?',
    options: [
      { letter: 'A', text: 'Obligatorio y previo a la impugnación en vía contencioso-administrativa.' },
      { letter: 'B', text: 'Sustitutivo del recurso contencioso-administrativo, que queda excluido.' },
      { letter: 'C', text: 'Potestativo y previo a su impugnación en vía contencioso-administrativa.' },
      { letter: 'D', text: 'Potestativo y posterior a la resolución del recurso de reposición.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 24.1 de la Ley 19/2013</b> configura la reclamación ante el Consejo de Transparencia y Buen Gobierno <b>con carácter potestativo y previo</b> a la impugnación en vía contencioso-administrativa.',
    iaFallo: {
      A: 'Es tentador porque la reclamación sustituye a los recursos administrativos (art. 23.1), pero no es obligatoria: el interesado puede acudir directamente a la vía contenciosa.',
      B: 'La reclamación sustituye a los recursos administrativos, no al contencioso-administrativo, que siempre queda abierto.',
      D: 'La reclamación es previa —no posterior— a la vía contenciosa, y no se articula sobre un recurso de reposición.'
    },
    temarioText: 'Frente a toda resolución expresa o presunta en materia de acceso podrá interponerse una reclamación ante el Consejo de Transparencia y Buen Gobierno, con carácter potestativo y previo a su impugnación en vía contencioso-administrativa.',
    temarioHighlight: 'con carácter potestativo y previo a su impugnación en vía contencioso-administrativa',
    temarioSource: 'Art. 24 Ley 19/2013 · Tema 13 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-058',
    module: 1, topic: 14,
    text: '¿Según el artículo 21.3 de la Ley 39/2015, del Procedimiento Administrativo Común, cuál es el plazo máximo para notificar la resolución expresa cuando las normas reguladoras de los procedimientos no fijen plazo máximo?',
    options: [
      { letter: 'A', text: 'Seis meses.' },
      { letter: 'B', text: 'Tres meses.' },
      { letter: 'C', text: 'Un mes.' },
      { letter: 'D', text: 'Diez días.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 21.3 de la Ley 39/2015</b> establece que, cuando las normas reguladoras no fijen el plazo máximo, éste será de <b>tres meses</b>. El límite de seis meses del art. 21.2 opera cuando la norma reguladora sí fija plazo.',
    iaFallo: {
      A: 'Seis meses es el tope que no puede exceder el plazo fijado por la norma reguladora del procedimiento (art. 21.2), salvo norma con rango de ley o Derecho de la UE; no es el plazo supletorio.',
      C: 'Un mes no aparece en el art. 21; es un distractor tomado de otros plazos de la normativa administrativa.',
      D: 'Diez días es el plazo para remitir al interesado la comunicación informativa del art. 21.4, no el plazo para resolver.'
    },
    temarioText: 'Cuando las normas reguladoras de los procedimientos no fijen el plazo máximo, éste será de tres meses. Este plazo y los previstos en el apartado anterior se contarán:',
    temarioHighlight: 'éste será de tres meses',
    temarioSource: 'Art. 21 Ley 39/2015 · Tema 14 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-059',
    module: 1, topic: 14,
    text: '¿Según el artículo 24.1 de la Ley 39/2015, en cuál de los siguientes procedimientos iniciados a solicitud del interesado tendrá el silencio efecto desestimatorio?',
    options: [
      { letter: 'A', text: 'En los procedimientos que tengan por objeto el acceso a actividades o su ejercicio.' },
      { letter: 'B', text: 'En todos los procedimientos iniciados a solicitud del interesado, como regla general.' },
      { letter: 'C', text: 'En los procedimientos de concesión de subvenciones públicas.' },
      { letter: 'D', text: 'En los procedimientos relativos al ejercicio del derecho de petición del artículo 29 de la Constitución.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 24.1 de la Ley 39/2015</b> enumera como supuestos de silencio desestimatorio, entre otros, los procedimientos relativos al <b>ejercicio del derecho de petición</b> (art. 29 CE), los que transfieran facultades sobre el dominio público o el servicio público, los que dañen el medio ambiente y los de responsabilidad patrimonial.',
    iaFallo: {
      A: 'Al contrario: cuando el procedimiento tenga por objeto el acceso a actividades o su ejercicio, la ley que disponga el silencio desestimatorio debe fundarse en razones imperiosas de interés general; la regla favorece aquí el silencio estimatorio.',
      B: 'La regla general en los procedimientos iniciados a solicitud del interesado es justamente la contraria: el silencio es estimatorio salvo excepción con rango de ley o de Derecho de la UE.',
      C: 'Las subvenciones no figuran en la enumeración del art. 24.1; es un distractor plausible por su tratamiento en normativa sectorial.'
    },
    temarioText: 'El silencio tendrá efecto desestimatorio en los procedimientos relativos al ejercicio del derecho de petición, a que se refiere el artículo 29 de la Constitución , aquellos cuya estimación tuviera como consecuencia que se transfirieran al solicitante o a terceros facultades relativas al dominio público o al servicio público',
    temarioHighlight: 'ejercicio del derecho de petición',
    temarioSource: 'Art. 24 Ley 39/2015 · Tema 14 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-060',
    module: 1, topic: 14,
    text: '¿Según el artículo 16.1 de la Ley 39/2015, de qué dispondrá cada Administración para el asiento de todo documento que sea presentado o que se reciba en cualquier órgano administrativo?',
    options: [
      { letter: 'A', text: 'De un Registro Electrónico General.' },
      { letter: 'B', text: 'De un archivo electrónico único.' },
      { letter: 'C', text: 'De un registro presencial en cada oficina de asistencia en materia de registros.' },
      { letter: 'D', text: 'De un Portal de Transparencia interconectado con el resto de Administraciones.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 16.1 de la Ley 39/2015</b> dispone que cada Administración contará con un <b>Registro Electrónico General</b> donde se asienta todo documento presentado o recibido en cualquier órgano administrativo, Organismo público o Entidad vinculado o dependiente.',
    iaFallo: {
      B: 'El archivo electrónico único es la figura del art. 17, destinada a los documentos de procedimientos finalizados, no al asiento de entrada y salida de documentos.',
      C: 'Las oficinas de asistencia en materia de registros son lugares de presentación (art. 16.4.d), pero el asiento se practica en el Registro Electrónico General.',
      D: 'El Portal de la Transparencia pertenece a la Ley 19/2013 y no tiene función registral.'
    },
    temarioText: 'Cada Administración dispondrá de un Registro Electrónico General, en el que se hará el correspondiente asiento de todo documento que sea presentado o que se reciba en cualquier órgano administrativo, Organismo público o Entidad vinculado o dependiente a éstos.',
    temarioHighlight: 'Registro Electrónico General',
    temarioSource: 'Art. 16 Ley 39/2015 · Tema 14 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-061',
    module: 1, topic: 15,
    text: '¿Según el artículo 47.1 de la Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas, cuál de los siguientes actos de las Administraciones Públicas es nulo de pleno derecho?',
    options: [
      { letter: 'A', text: 'Los que incurran en desviación de poder.' },
      { letter: 'B', text: 'Los dictados por órgano manifiestamente incompetente por razón de la jerarquía.' },
      { letter: 'C', text: 'Los dictados prescindiendo total y absolutamente del procedimiento legalmente establecido.' },
      { letter: 'D', text: 'Los que incurran en defecto de forma que dé lugar a la indefensión de los interesados.' }
    ],
    correct: 'C',
    explanation: 'El artículo 47.1.e) de la Ley 39/2015 declara <b>nulos de pleno derecho</b> los actos dictados <b>prescindiendo total y absolutamente del procedimiento legalmente establecido</b>. La desviación de poder y el defecto de forma son causas de anulabilidad (art. 48), y la incompetencia solo genera nulidad cuando es manifiesta por razón de la materia o del territorio, no de la jerarquía.',
    iaFallo: {
      A: 'La desviación de poder suena muy grave, pero el artículo 48.1 la sitúa expresamente entre las causas de anulabilidad, no de nulidad de pleno derecho.',
      B: 'El artículo 47.1.b) exige incompetencia manifiesta por razón de la materia o del territorio; la incompetencia jerárquica no provoca nulidad radical y de hecho es convalidable por el superior (art. 52.3).',
      D: 'El defecto de forma que causa indefensión es el supuesto típico de anulabilidad del artículo 48.2, no de nulidad de pleno derecho.'
    },
    temarioText: 'e) Los dictados prescindiendo total y absolutamente del procedimiento legalmente establecido o de las normas que contienen las reglas esenciales para la formación de la voluntad de los órganos colegiados.',
    temarioHighlight: 'prescindiendo total y absolutamente del procedimiento legalmente establecido',
    temarioSource: 'Art. 47 Ley 39/2015 · Tema 15 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-062',
    module: 1, topic: 15,
    text: '¿Según el artículo 122.2 de la Ley 39/2015, de 1 de octubre, cuál es el plazo máximo para dictar y notificar la resolución del recurso de alzada?',
    options: [
      { letter: 'A', text: 'Un mes.' },
      { letter: 'B', text: 'Tres meses.' },
      { letter: 'C', text: 'Seis meses.' },
      { letter: 'D', text: 'Diez días.' }
    ],
    correct: 'B',
    explanation: 'El artículo 122.2 de la Ley 39/2015 fija en <b>tres meses</b> el plazo máximo para dictar y notificar la resolución del recurso de alzada; transcurrido sin resolución, se podrá entender desestimado, salvo el supuesto del artículo 24.1, tercer párrafo.',
    iaFallo: {
      A: 'Un mes es el plazo para interponer el recurso de alzada contra acto expreso y también el plazo para resolver el recurso de reposición (art. 124.2); es la confusión clásica entre ambos recursos.',
      C: 'Seis meses no aparece en el artículo 122; es el plazo general supletorio de otros procedimientos, no el de resolución de la alzada.',
      D: 'Diez días es el plazo en que el órgano que dictó el acto debe remitir el recurso al competente con su informe y copia del expediente (art. 121.2), no el plazo para resolver.'
    },
    temarioText: '2. El plazo máximo para dictar y notificar la resolución será de tres meses. Transcurrido este plazo sin que recaiga resolución, se podrá entender desestimado el recurso, salvo en el supuesto previsto en el artículo 24.1, tercer párrafo.',
    temarioHighlight: 'El plazo máximo para dictar y notificar la resolución será de tres meses',
    temarioSource: 'Art. 122 Ley 39/2015 · Tema 15 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-063',
    module: 1, topic: 15,
    text: '¿Según el artículo 125.2 de la Ley 39/2015, cuando el recurso extraordinario de revisión se funde en que al dictar el acto se hubiera incurrido en error de hecho que resulte de los propios documentos incorporados al expediente, en qué plazo se interpondrá?',
    options: [
      { letter: 'A', text: 'Dentro de los tres meses siguientes a la notificación de la resolución impugnada.' },
      { letter: 'B', text: 'Dentro del año siguiente a la fecha de la notificación de la resolución impugnada.' },
      { letter: 'C', text: 'Dentro de los cinco años siguientes a la fecha de la notificación de la resolución impugnada.' },
      { letter: 'D', text: 'Dentro del plazo de cuatro años siguientes a la fecha de la notificación de la resolución impugnada.' }
    ],
    correct: 'D',
    explanation: 'El artículo 125.2 de la Ley 39/2015 distingue dos plazos: para la causa a) —error de hecho que resulte de los documentos del expediente— el recurso se interpone en el plazo de <b>cuatro años</b> desde la notificación; para las demás causas, el plazo es de tres meses.',
    iaFallo: {
      A: 'Tres meses es el plazo previsto para las demás causas del artículo 125.1 (letras b, c y d), no para el error de hecho de la causa a).',
      B: 'El plazo de un año no figura en el artículo 125.2; es un distractor construido sobre plazos de prescripción de otras normas.',
      C: 'Cinco años recuerda a plazos civiles y de responsabilidad contable, pero el precepto fija exactamente cuatro años para la causa a).'
    },
    temarioText: '2. El recurso extraordinario de revisión se interpondrá, cuando se trate de la causa a) del apartado anterior, dentro del plazo de cuatro años siguientes a la fecha de la notificación de la resolución impugnada.',
    temarioHighlight: 'dentro del plazo de cuatro años siguientes a la fecha de la notificación de la resolución impugnada',
    temarioSource: 'Art. 125 Ley 39/2015 · Tema 15 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-064',
    module: 1, topic: 16,
    text: '¿Según el artículo 30.1 de la Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público, si las leyes no fijan plazos de prescripción, las infracciones leves prescribirán:',
    options: [
      { letter: 'A', text: 'A los seis meses.' },
      { letter: 'B', text: 'Al año.' },
      { letter: 'C', text: 'A los dos años.' },
      { letter: 'D', text: 'A los tres meses.' }
    ],
    correct: 'A',
    explanation: 'Conforme al artículo 30.1 de la Ley 40/2015, en defecto de plazo legal específico, las infracciones muy graves prescriben a los tres años, las graves a los dos años y las <b>leves a los seis meses</b>. Ojo: las sanciones por faltas leves prescriben al año.',
    iaFallo: {
      B: 'Al año prescriben las sanciones impuestas por faltas leves, no las infracciones leves; es la confusión infracción/sanción que el precepto invita a cometer.',
      C: 'Dos años es el plazo de prescripción de las infracciones graves (y de las sanciones por faltas graves), no de las leves.',
      D: 'Tres meses no aparece en el artículo 30.1; es un distractor por proximidad con los seis meses correctos.'
    },
    temarioText: 'Si éstas no fijan plazos de prescripción, las infracciones muy graves prescribirán a los tres años, las graves a los dos años y las leves a los seis meses; las sanciones impuestas por faltas muy graves prescribirán a los tres años, las impuestas por faltas graves a los dos años y las impuestas por faltas leves al año.',
    temarioHighlight: 'las leves a los seis meses',
    temarioSource: 'Art. 30 Ley 40/2015 · Tema 16 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-065',
    module: 1, topic: 16,
    text: '¿Según el artículo 29.1 de la Ley 40/2015, de 1 de octubre, las sanciones administrativas, sean o no de naturaleza pecuniaria:',
    options: [
      { letter: 'A', text: 'Podrán implicar subsidiariamente privación de libertad en caso de impago de la sanción pecuniaria.' },
      { letter: 'B', text: 'Podrán implicar privación de libertad únicamente cuando así lo prevea una ley orgánica.' },
      { letter: 'C', text: 'En ningún caso podrán implicar, directa o subsidiariamente, privación de libertad.' },
      { letter: 'D', text: 'Solo podrán implicar privación de libertad cuando las imponga la Administración penitenciaria.' }
    ],
    correct: 'C',
    explanation: 'El artículo 29.1 de la Ley 40/2015 consagra el principio de proporcionalidad: las sanciones administrativas <b>en ningún caso</b> podrán implicar, <b>directa o subsidiariamente, privación de libertad</b>. Es reflejo del artículo 25.3 de la Constitución.',
    iaFallo: {
      A: 'La responsabilidad personal subsidiaria por impago existe en el ámbito penal (multa penal), pero está vedada a la Administración: la ley excluye la privación de libertad incluso con carácter subsidiario.',
      B: 'No hay excepción por ley orgánica: la prohibición del artículo 29.1 es absoluta para la Administración civil, en línea con el artículo 25.3 CE.',
      D: 'La Administración penitenciaria ejecuta penas impuestas por los tribunales, pero sus sanciones administrativas tampoco pueden consistir en privación de libertad en el sentido del precepto, que no contempla excepción alguna.'
    },
    temarioText: '1. Las sanciones administrativas, sean o no de naturaleza pecuniaria, en ningún caso podrán implicar, directa o subsidiariamente, privación de libertad.',
    temarioHighlight: 'en ningún caso podrán implicar, directa o subsidiariamente, privación de libertad',
    temarioSource: 'Art. 29 Ley 40/2015 · Tema 16 · Bloque 1',
    difficulty: 1
  },

  {
    id: 'q-066',
    module: 1, topic: 16,
    text: '¿Según el artículo 27.4 de la Ley 40/2015, de 1 de octubre, las normas definidoras de infracciones y sanciones:',
    options: [
      { letter: 'A', text: 'Serán susceptibles de aplicación analógica únicamente en lo que favorezca al presunto infractor.' },
      { letter: 'B', text: 'No serán susceptibles de aplicación analógica.' },
      { letter: 'C', text: 'Podrán aplicarse analógicamente cuando exista identidad de razón entre los supuestos.' },
      { letter: 'D', text: 'Serán susceptibles de aplicación analógica si así lo prevé el reglamento de desarrollo.' }
    ],
    correct: 'B',
    explanation: 'El artículo 27.4 de la Ley 40/2015, dentro del principio de tipicidad, establece de forma tajante que las normas definidoras de infracciones y sanciones <b>no serán susceptibles de aplicación analógica</b>, sin admitir excepciones.',
    iaFallo: {
      A: 'La analogía in bonam partem se admite doctrinalmente en Derecho Penal, pero el artículo 27.4 no recoge esa matización: la prohibición es incondicionada.',
      C: 'La identidad de razón es el requisito general de la analogía del artículo 4.1 del Código Civil, precisamente lo que el artículo 27.4 excluye en materia sancionadora.',
      D: 'Un reglamento no puede habilitar la analogía: el propio artículo 27.3 solo permite a los reglamentos introducir especificaciones o graduaciones sin crear nuevas infracciones o sanciones.'
    },
    temarioText: '4. Las normas definidoras de infracciones y sanciones no serán susceptibles de aplicación analógica.',
    temarioHighlight: 'no serán susceptibles de aplicación analógica',
    temarioSource: 'Art. 27 Ley 40/2015 · Tema 16 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-067',
    module: 1, topic: 17,
    text: '¿Según el artículo 11.2 de la Ley Orgánica 2/2012, de 27 de abril, de Estabilidad Presupuestaria y Sostenibilidad Financiera, en caso de reformas estructurales con efectos presupuestarios a largo plazo, qué déficit estructural podrá alcanzarse en el conjunto de Administraciones Públicas?',
    options: [
      { letter: 'A', text: 'El 0,5 por ciento del Producto Interior Bruto nacional expresado en términos nominales.' },
      { letter: 'B', text: 'El 1 por ciento del Producto Interior Bruto nacional expresado en términos nominales.' },
      { letter: 'C', text: 'El 3 por ciento del Producto Interior Bruto nacional expresado en términos nominales.' },
      { letter: 'D', text: 'El 0,4 por ciento del Producto Interior Bruto nacional expresado en términos nominales.' }
    ],
    correct: 'D',
    explanation: 'El artículo 11.2 de la LO 2/2012 prohíbe con carácter general el déficit estructural, pero permite, en caso de reformas estructurales con efectos presupuestarios a largo plazo, alcanzar un déficit estructural del <b>0,4 por ciento del PIB</b> nacional en términos nominales, o el establecido en la normativa europea si fuera inferior.',
    iaFallo: {
      A: 'El 0,5 por ciento es una cifra próxima que aparece en la normativa europea (TECG) como límite de déficit estructural, pero la LO 2/2012 fija expresamente el 0,4 por ciento.',
      B: 'El 1 por ciento no figura en el artículo 11; es un redondeo tentador sin apoyo en el texto legal.',
      C: 'El 3 por ciento es el límite de déficit público total del Protocolo de déficit excesivo de la UE, no el déficit estructural admisible del artículo 11.2.'
    },
    temarioText: 'en caso de reformas estructurales con efectos presupuestarios a largo plazo, de acuerdo con la normativa europea, podrá alcanzarse en el conjunto de Administraciones Públicas un déficit estructural del 0,4 por ciento del Producto Interior Bruto nacional',
    temarioHighlight: 'un déficit estructural del 0,4 por ciento del Producto Interior Bruto nacional',
    temarioSource: 'Art. 11 LO 2/2012 · Tema 17 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-068',
    module: 1, topic: 17,
    text: '¿Según el artículo 13.1 de la Ley Orgánica 2/2012, de 27 de abril, en la distribución del límite de deuda pública del 60 por ciento del PIB entre Administraciones, qué porcentaje corresponde a la Administración central?',
    options: [
      { letter: 'A', text: 'El 44 por ciento del Producto Interior Bruto nacional.' },
      { letter: 'B', text: 'El 40 por ciento del Producto Interior Bruto nacional.' },
      { letter: 'C', text: 'El 47 por ciento del Producto Interior Bruto nacional.' },
      { letter: 'D', text: 'El 13 por ciento del Producto Interior Bruto nacional.' }
    ],
    correct: 'A',
    explanation: 'El artículo 13.1 de la LO 2/2012 distribuye el límite del 60 por ciento del PIB así: <b>44 por ciento para la Administración central</b>, 13 por ciento para el conjunto de Comunidades Autónomas y 3 por ciento para el conjunto de Corporaciones Locales.',
    iaFallo: {
      B: 'El 40 por ciento es un redondeo plausible del 44 por ciento, pero el precepto fija exactamente 44; con 40 la suma con 13 y 3 no alcanzaría el 60 por ciento.',
      C: 'El 47 por ciento resultaría de restar solo el 13 de las CCAA al 60 total, olvidando el 3 por ciento de las Corporaciones Locales.',
      D: 'El 13 por ciento es el porcentaje asignado al conjunto de Comunidades Autónomas (y el límite individual de cada Comunidad sobre su PIB regional), no a la Administración central.'
    },
    temarioText: 'Este límite se distribuirá de acuerdo con los siguientes porcentajes, expresados en términos nominales del Producto Interior Bruto nacional: 44 por ciento para la Administración central, 13 por ciento para el conjunto de Comunidades Autónomas y 3 por ciento para el conjunto de Corporaciones Locales.',
    temarioHighlight: '44 por ciento para la Administración central',
    temarioSource: 'Art. 13 LO 2/2012 · Tema 17 · Bloque 1',
    difficulty: 3
  },

  {
    id: 'q-069',
    module: 1, topic: 17,
    text: '¿Según el artículo 11.3 de la Ley Orgánica 2/2012, de 27 de abril, las situaciones excepcionales que permiten al Estado y a las Comunidades Autónomas incurrir en déficit estructural (catástrofes naturales, recesión económica grave o emergencia extraordinaria) deben ser apreciadas por:',
    options: [
      { letter: 'A', text: 'El Gobierno, previo informe del Consejo de Política Fiscal y Financiera.' },
      { letter: 'B', text: 'La mayoría absoluta de los miembros del Congreso de los Diputados.' },
      { letter: 'C', text: 'La mayoría simple del Congreso de los Diputados.' },
      { letter: 'D', text: 'La mayoría absoluta de los miembros de ambas Cámaras de las Cortes Generales.' }
    ],
    correct: 'B',
    explanation: 'El artículo 11.3 de la LO 2/2012 exige que esas circunstancias excepcionales sean <b>apreciadas por la mayoría absoluta de los miembros del Congreso de los Diputados</b>; además deberá aprobarse un plan de reequilibrio.',
    iaFallo: {
      A: 'El Gobierno elabora y propone, pero la apreciación de la circunstancia excepcional corresponde al Congreso por mayoría absoluta, no al Ejecutivo.',
      C: 'No basta la mayoría simple: el precepto exige expresamente mayoría absoluta de los miembros del Congreso.',
      D: 'El Senado no interviene en esta apreciación; la ley la reserva en exclusiva al Congreso de los Diputados, igual que hace el artículo 135.4 de la Constitución.'
    },
    temarioText: 'situaciones de emergencia extraordinaria que escapen al control de las Administraciones Públicas y perjudiquen considerablemente su situación financiera o su sostenibilidad económica o social, apreciadas por la mayoría absoluta de los miembros del Congreso de los Diputados.',
    temarioHighlight: 'apreciadas por la mayoría absoluta de los miembros del Congreso de los Diputados',
    temarioSource: 'Art. 11 LO 2/2012 · Tema 17 · Bloque 1',
    difficulty: 2
  },

  {
    id: 'q-070',
    module: 2, topic: 22,
    text: '¿Según el artículo 138.1 del Código Penal, el que matare a otro será castigado, como reo de homicidio, con la pena de prisión de:',
    options: [
      { letter: 'A', text: 'Quince a veinticinco años.' },
      { letter: 'B', text: 'Ocho a doce años.' },
      { letter: 'C', text: 'Diez a quince años.' },
      { letter: 'D', text: 'Doce a veinte años.' }
    ],
    correct: 'C',
    explanation: 'El artículo 138.1 del Código Penal castiga el homicidio con pena de <b>prisión de diez a quince años</b>. La pena de quince a veinticinco años corresponde al asesinato (art. 139.1).',
    iaFallo: {
      A: 'Quince a veinticinco años es la pena del asesinato del artículo 139.1, cuando concurre alevosía, precio, ensañamiento o la finalidad de facilitar u ocultar otro delito.',
      B: 'Ocho a doce años no es el marco del homicidio doloso consumado; es un rango inferior sin apoyo en el artículo 138.',
      D: 'Doce a veinte años es un rango intermedio inventado entre homicidio y asesinato; el Código fija diez a quince años.'
    },
    temarioText: '1. El que matare a otro será castigado, como reo de homicidio, con la pena de prisión de diez a quince años.',
    temarioHighlight: 'prisión de diez a quince años',
    temarioSource: 'Art. 138 Código Penal · Tema 22 · Bloque 2',
    difficulty: 1
  },

  {
    id: 'q-071',
    module: 2, topic: 22,
    text: '¿Según el artículo 163.2 del Código Penal, qué consecuencia penal tiene que el culpable de una detención ilegal diera libertad al encerrado o detenido dentro de los tres primeros días de su detención, sin haber logrado el objeto que se había propuesto?',
    options: [
      { letter: 'A', text: 'Quedará exento de responsabilidad criminal.' },
      { letter: 'B', text: 'Se le impondrá la pena en su mitad inferior.' },
      { letter: 'C', text: 'Se le impondrá la pena inferior en dos grados.' },
      { letter: 'D', text: 'Se le impondrá la pena inferior en grado.' }
    ],
    correct: 'D',
    explanation: 'El artículo 163.2 del Código Penal prevé un tipo atenuado: si el culpable da libertad al detenido <b>dentro de los tres primeros días</b> sin haber logrado su objeto, se impone la <b>pena inferior en grado</b> respecto de la prisión de cuatro a seis años del tipo básico.',
    iaFallo: {
      A: 'La liberación temprana atenúa la pena pero no exime de responsabilidad: el delito de detención ilegal ya se ha consumado.',
      B: 'La mitad inferior es una regla de individualización distinta; el precepto ordena bajar un grado completo la pena, no moverse dentro del mismo marco.',
      C: 'La rebaja es de un solo grado; la pena inferior en dos grados no está prevista en el artículo 163.2.'
    },
    temarioText: '2. Si el culpable diera libertad al encerrado o detenido dentro de los tres primeros días de su detención, sin haber logrado el objeto que se había propuesto, se impondrá la pena inferior en grado.',
    temarioHighlight: 'se impondrá la pena inferior en grado',
    temarioSource: 'Art. 163 Código Penal · Tema 22 · Bloque 2',
    difficulty: 3
  },

  {
    id: 'q-072',
    module: 2, topic: 22,
    text: '¿Según el artículo 368 del Código Penal, qué pena corresponde a quienes ejecuten actos de cultivo, elaboración o tráfico de drogas tóxicas, estupefacientes o sustancias psicotrópicas, si se tratare de sustancias que causen grave daño a la salud?',
    options: [
      { letter: 'A', text: 'Prisión de tres a seis años y multa del tanto al triplo del valor de la droga objeto del delito.' },
      { letter: 'B', text: 'Prisión de uno a tres años y multa del tanto al duplo del valor de la droga objeto del delito.' },
      { letter: 'C', text: 'Prisión de tres a seis años y multa del tanto al duplo del valor de la droga objeto del delito.' },
      { letter: 'D', text: 'Prisión de seis a nueve años y multa del duplo al cuádruplo del valor de la droga objeto del delito.' }
    ],
    correct: 'A',
    explanation: 'El artículo 368 del Código Penal castiga el tráfico de drogas con <b>prisión de tres a seis años y multa del tanto al triplo</b> del valor de la droga si se trata de sustancias que causan grave daño a la salud, y con prisión de uno a tres años y multa del tanto al duplo en los demás casos.',
    iaFallo: {
      B: 'Prisión de uno a tres años y multa del tanto al duplo es la pena prevista para las sustancias que no causan grave daño a la salud, el otro inciso del mismo artículo.',
      C: 'Mezcla los dos incisos del precepto: la prisión de tres a seis años es correcta, pero la multa para sustancias que causan grave daño es del tanto al triplo, no al duplo.',
      D: 'Prisión de seis a nueve años corresponde a los subtipos agravados del artículo 369 (pena superior en grado), no al tipo básico del 368.'
    },
    temarioText: 'serán castigados con las penas de prisión de tres a seis años y multa del tanto al triplo del valor de la droga objeto del delito si se tratare de sustancias o productos que causen grave daño a la salud, y de prisión de uno a tres años y multa del tanto al duplo en los demás casos.',
    temarioHighlight: 'prisión de tres a seis años y multa del tanto al triplo del valor de la droga',
    temarioSource: 'Art. 368 Código Penal · Tema 22 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-073',
    module: 2, topic: 24,
    text: '¿Según el artículo 404 del Código Penal, qué pena se impone a la autoridad o funcionario público que, a sabiendas de su injusticia, dictare una resolución arbitraria en un asunto administrativo?',
    options: [
      { letter: 'A', text: 'Prisión de tres a seis años y multa de doce a veinticuatro meses.' },
      { letter: 'B', text: 'Inhabilitación especial para empleo o cargo público y para el ejercicio del derecho de sufragio pasivo por tiempo de cinco a nueve años.' },
      { letter: 'C', text: 'Inhabilitación especial para empleo o cargo público y para el ejercicio del derecho de sufragio pasivo por tiempo de nueve a quince años.' },
      { letter: 'D', text: 'Inhabilitación absoluta para empleo o cargo público por tiempo de seis a diez años.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 404 CP</b> castiga la prevaricación administrativa exclusivamente con inhabilitación especial para empleo o cargo público y para el sufragio pasivo por tiempo de <b>nueve a quince años</b>, sin pena de prisión.',
    iaFallo: {
      A: 'Es tentadora porque asocia todo delito de funcionario con prisión, pero la prisión de tres a seis años y multa es la pena del cohecho del artículo 419, no de la prevaricación.',
      B: 'El tramo de cinco a nueve años corresponde a la inhabilitación del cohecho impropio del artículo 420; la prevaricación llega a quince años.',
      D: 'Confunde la clase de pena: el artículo 404 impone inhabilitación especial, no absoluta, y el tramo de seis a diez años pertenece a otros tipos como el abandono de destino del artículo 407.'
    },
    temarioText: 'A la autoridad o funcionario público que, a sabiendas de su injusticia, dictare una resolución arbitraria en un asunto administrativo se le castigará con la pena de inhabilitación especial para empleo o cargo público y para el ejercicio del derecho de sufragio pasivo por tiempo de nueve a quince años.',
    temarioHighlight: 'inhabilitación especial para empleo o cargo público y para el ejercicio del derecho de sufragio pasivo por tiempo de nueve a quince años',
    temarioSource: 'Art. 404 CP · Tema 24 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-074',
    module: 2, topic: 24,
    text: '¿Según el artículo 419 del Código Penal, qué pena de prisión corresponde a la autoridad o funcionario público que solicitare dádiva para realizar en el ejercicio de su cargo un acto contrario a los deberes inherentes al mismo?',
    options: [
      { letter: 'A', text: 'Prisión de tres a seis años.' },
      { letter: 'B', text: 'Prisión de dos a cuatro años.' },
      { letter: 'C', text: 'Prisión de seis meses a un año.' },
      { letter: 'D', text: 'Prisión de uno a tres años.' }
    ],
    correct: 'A',
    explanation: 'El cohecho propio del <b>artículo 419 CP</b> (acto contrario a los deberes del cargo, o no realizar o retrasar el que debiera practicar) se castiga con <b>prisión de tres a seis años</b>, multa de doce a veinticuatro meses e inhabilitación especial de nueve a doce años.',
    iaFallo: {
      B: 'La prisión de dos a cuatro años es la del artículo 420, cohecho para realizar un acto propio del cargo; aquí el acto es contrario a los deberes, modalidad más grave.',
      C: 'La prisión de seis meses a un año corresponde al artículo 422, admisión de dádiva ofrecida en consideración al cargo o función, la modalidad más leve de cohecho.',
      D: 'Es un tramo inventado a partir de otros tipos del Título; ningún artículo del cohecho de funcionario fija prisión de uno a tres años para esta conducta.'
    },
    temarioText: 'para realizar en el ejercicio de su cargo un acto contrario a los deberes inherentes al mismo o para no realizar o retrasar injustificadamente el que debiera practicar, incurrirá en la pena de prisión de tres a seis años, multa de doce a veinticuatro meses',
    temarioHighlight: 'la pena de prisión de tres a seis años',
    temarioSource: 'Art. 419 CP · Tema 24 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-075',
    module: 2, topic: 24,
    text: '¿Según el artículo 426 del Código Penal, qué plazo máximo desde la fecha de los hechos tiene el particular que accedió ocasionalmente a la solicitud de dádiva para denunciar el hecho y quedar exento de pena por el delito de cohecho?',
    options: [
      { letter: 'A', text: 'Un mes.' },
      { letter: 'B', text: 'Dos meses.' },
      { letter: 'C', text: 'Seis meses.' },
      { letter: 'D', text: 'Diez días.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 426 CP</b> exime de pena al particular que denuncia el hecho ante la autoridad que deba averiguarlo antes de la apertura del procedimiento, siempre que no hayan transcurrido más de <b>dos meses</b> desde la fecha de los hechos.',
    iaFallo: {
      A: 'Un mes parece un plazo razonable de reacción inmediata, pero el legislador fijó el doble: dos meses.',
      C: 'Seis meses recuerda a plazos procesales habituales (por ejemplo, ciertas prórrogas), pero el artículo 426 exige no superar los dos meses.',
      D: 'Diez días evoca plazos breves como el reintegro del artículo 432 bis (diez días desde la incoación del proceso), que nada tiene que ver con esta excusa absolutoria.'
    },
    temarioText: 'denunciare el hecho a la autoridad que tenga el deber de proceder a su averiguación antes de la apertura del procedimiento, siempre que no haya transcurrido más de dos meses desde la fecha de los hechos.',
    temarioHighlight: 'no haya transcurrido más de dos meses desde la fecha de los hechos',
    temarioSource: 'Art. 426 CP · Tema 24 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-076',
    module: 2, topic: 25,
    text: '¿Según el artículo 469 del Código Penal, qué pena se impone a los sentenciados o presos que se fugaren del lugar en que estén recluidos haciendo uso de violencia o intimidación en las personas, fuerza en las cosas o tomando parte en motín?',
    options: [
      { letter: 'A', text: 'Prisión de seis meses a un año.' },
      { letter: 'B', text: 'Multa de doce a veinticuatro meses.' },
      { letter: 'C', text: 'Prisión de uno a cuatro años.' },
      { letter: 'D', text: 'Prisión de seis meses a cuatro años.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 469 CP</b> castiga el quebrantamiento cualificado (fuga con violencia, intimidación, fuerza en las cosas o motín) con <b>prisión de seis meses a cuatro años</b>.',
    iaFallo: {
      A: 'La prisión de seis meses a un año es la pena del quebrantamiento simple del artículo 468.1 para quien está privado de libertad; la fuga violenta del 469 eleva el límite máximo a cuatro años.',
      B: 'La multa de doce a veinticuatro meses es la pena del artículo 468.1 para quien quebranta sin estar privado de libertad, supuesto distinto de la fuga violenta.',
      C: 'El tramo de uno a cuatro años no corresponde a este tipo: el mínimo del artículo 469 es de seis meses, no de un año.'
    },
    temarioText: 'Los sentenciados o presos que se fugaren del lugar en que estén recluidos, haciendo uso de violencia o intimidación en las personas o fuerza en las cosas o tomando parte en motín, serán castigados con la pena de prisión de seis meses a cuatro años.',
    temarioHighlight: 'prisión de seis meses a cuatro años',
    temarioSource: 'Art. 469 CP · Tema 25 · Bloque 2',
    difficulty: 1
  },

  {
    id: 'q-077',
    module: 2, topic: 25,
    text: '¿Según el artículo 533 del Código Penal, qué pena se impone al funcionario penitenciario que impusiere a los reclusos sanciones o privaciones indebidas, o usare con ellos de un rigor innecesario?',
    options: [
      { letter: 'A', text: 'Inhabilitación especial para empleo o cargo público por tiempo de cuatro a ocho años.' },
      { letter: 'B', text: 'Inhabilitación especial para empleo o cargo público por tiempo de dos a seis años.' },
      { letter: 'C', text: 'Suspensión de empleo o cargo público por tiempo de seis meses a dos años.' },
      { letter: 'D', text: 'Prisión de seis meses a un año e inhabilitación absoluta de seis a doce años.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 533 CP</b> castiga al funcionario penitenciario o de centros de protección o corrección de menores que imponga sanciones o privaciones indebidas o use un rigor innecesario con <b>inhabilitación especial para empleo o cargo público de dos a seis años</b>.',
    iaFallo: {
      A: 'El tramo de cuatro a ocho años es el del artículo 530 (privación de libertad con violación de plazos o garantías), delito distinto del rigor innecesario.',
      C: 'La suspensión de seis meses a dos años es la pena del artículo 532 para la comisión por imprudencia grave de los artículos 530 y 531, no la del tipo doloso del 533.',
      D: 'Mezcla penas de otro precepto: la prisión de uno a cuatro años con inhabilitación absoluta de seis a doce años aparece en la solicitud sexual del artículo 443.2, no en el 533.'
    },
    temarioText: 'El funcionario penitenciario o de centros de protección o corrección de menores que impusiere a los reclusos o internos sanciones o privaciones indebidas, o usare con ellos de un rigor innecesario, será castigado con la pena de inhabilitación especial para empleo o cargo público por tiempo de dos a seis años.',
    temarioHighlight: 'inhabilitación especial para empleo o cargo público por tiempo de dos a seis años',
    temarioSource: 'Art. 533 CP · Tema 25 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-078',
    module: 2, topic: 25,
    text: '¿Según el artículo 468.1 del Código Penal, qué pena corresponde a los que quebrantaren su condena, medida de seguridad, prisión, medida cautelar, conducción o custodia si estuvieran privados de libertad?',
    options: [
      { letter: 'A', text: 'Prisión de seis meses a un año.' },
      { letter: 'B', text: 'Multa de doce a veinticuatro meses.' },
      { letter: 'C', text: 'Prisión de seis meses a cuatro años.' },
      { letter: 'D', text: 'Prisión de uno a cuatro años.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 468.1 CP</b> distingue: <b>prisión de seis meses a un año</b> si el que quebranta está privado de libertad, y multa de doce a veinticuatro meses en los demás casos.',
    iaFallo: {
      B: 'La multa de doce a veinticuatro meses es la pena prevista para los demás casos, es decir, cuando el sujeto no está privado de libertad.',
      C: 'La prisión de seis meses a cuatro años es la del artículo 469, que exige fuga con violencia, intimidación, fuerza en las cosas o motín.',
      D: 'El tramo de uno a cuatro años no figura en el artículo 468; el máximo del quebrantamiento simple estando privado de libertad es de un año.'
    },
    temarioText: 'Los que quebrantaren su condena, medida de seguridad, prisión, medida cautelar, conducción o custodia serán castigados con la pena de prisión de seis meses a un año si estuvieran privados de libertad, y con la pena de multa de doce a veinticuatro meses en los demás casos.',
    temarioHighlight: 'prisión de seis meses a un año si estuvieran privados de libertad',
    temarioSource: 'Art. 468.1 CP · Tema 25 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-079',
    module: 2, topic: 26,
    text: '¿Según el artículo 496 de la Ley de Enjuiciamiento Criminal, en qué plazo debe el particular, Autoridad o agente de Policía judicial que detuviere a una persona ponerla en libertad o entregarla al Juez más próximo al lugar de la detención?',
    options: [
      { letter: 'A', text: 'Dentro de las setenta y dos horas siguientes al acto de la detención.' },
      { letter: 'B', text: 'Dentro de las cuarenta y ocho horas siguientes al acto de la detención.' },
      { letter: 'C', text: 'Dentro de las veinticuatro horas siguientes al acto de la detención.' },
      { letter: 'D', text: 'Dentro de las doce horas siguientes al acto de la detención.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 496 LECrim</b> obliga a poner en libertad al detenido o entregarlo al Juez más próximo dentro de las <b>veinticuatro horas</b> siguientes a la detención, incurriendo en responsabilidad penal si la dilación excede de ese plazo.',
    iaFallo: {
      A: 'Las setenta y dos horas son el plazo máximo de la detención preventiva del artículo 520 para la puesta a disposición judicial; el 496 fija veinticuatro horas para la entrega al Juez más próximo.',
      B: 'Cuarenta y ocho horas es el plazo de la prórroga de la detención en los supuestos del artículo 520 bis, no el del artículo 496.',
      D: 'Doce horas no es plazo previsto en la LECrim para esta entrega; es un distractor por reducción del plazo real de veinticuatro horas.'
    },
    temarioText: 'El particular, Autoridad o agente de Policía judicial que detuviere a una persona en virtud de lo dispuesto en los precedentes artículos, deberá ponerla en libertad o entregarla al Juez más próximo al lugar en que hubiere hecho la detención dentro de las veinticuatro horas siguientes al acto de la misma.',
    temarioHighlight: 'dentro de las veinticuatro horas siguientes al acto de la misma',
    temarioSource: 'Art. 496 LECrim · Tema 26 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-080',
    module: 2, topic: 26,
    text: '¿Según el artículo 503 de la Ley de Enjuiciamiento Criminal, qué pena máxima debe tener señalada, como regla general, el delito para que pueda decretarse la prisión provisional?',
    options: [
      { letter: 'A', text: 'Pena cuyo máximo sea igual o superior a dos años de prisión.' },
      { letter: 'B', text: 'Pena cuyo máximo sea igual o superior a tres años de prisión.' },
      { letter: 'C', text: 'Pena cuyo máximo sea igual o superior a cinco años de prisión.' },
      { letter: 'D', text: 'Pena cuyo máximo sea igual o superior a un año de prisión.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 503.1.1.º LECrim</b> exige que conste un hecho con caracteres de delito sancionado con pena cuyo máximo sea <b>igual o superior a dos años de prisión</b>, o inferior si el investigado tiene antecedentes penales no cancelados por delito doloso.',
    iaFallo: {
      B: 'Tres años es el umbral que usa el artículo 504 para fijar la duración máxima de la prisión provisional (uno o dos años), no el requisito para decretarla.',
      C: 'Cinco años es el límite del enjuiciamiento por el Juez de lo Penal y del juicio rápido, no el umbral de la prisión provisional.',
      D: 'Un año rebaja el listón legal: solo cabe pena inferior a dos años cuando existen antecedentes penales no cancelados derivados de condena por delito doloso.'
    },
    temarioText: 'la existencia de uno o varios hechos que presenten caracteres de delito sancionado con pena cuyo máximo sea igual o superior a dos años de prisión, o bien con pena privativa de libertad de duración inferior si el investigado o encausado tuviere antecedentes penales no cancelados',
    temarioHighlight: 'pena cuyo máximo sea igual o superior a dos años de prisión',
    temarioSource: 'Art. 503 LECrim · Tema 26 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-081',
    module: 2, topic: 26,
    text: '¿Según el artículo 509 de la Ley de Enjuiciamiento Criminal, cuál es la duración máxima de la incomunicación del detenido o preso y su posible prórroga?',
    options: [
      { letter: 'A', text: 'Setenta y dos horas, prorrogables por otras setenta y dos.' },
      { letter: 'B', text: 'Diez días improrrogables en todo caso.' },
      { letter: 'C', text: 'Tres días, prorrogables por otros tres en causas por terrorismo.' },
      { letter: 'D', text: 'Cinco días, prorrogables por otro plazo no superior a cinco días en las causas del artículo 384 bis o delitos cometidos concertadamente y de forma organizada por dos o más personas.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 509.2 LECrim</b> dispone que la incomunicación no podrá extenderse más allá de <b>cinco días</b>, prorrogables por otro plazo no superior a cinco días en causas del artículo 384 bis o por delitos cometidos concertadamente y de forma organizada por dos o más personas.',
    iaFallo: {
      A: 'Las setenta y dos horas son el plazo máximo de la detención del artículo 520, no de la incomunicación, que se mide en días.',
      B: 'Diez días solo se alcanzan sumando la prórroga (cinco más cinco); el plazo base es de cinco días y la prórroga no procede en todo caso, sino en supuestos tasados.',
      C: 'Tres días no es el plazo legal: el artículo 509.2 fija cinco días como límite inicial.'
    },
    temarioText: 'La incomunicación no podrá extenderse más allá de cinco días. En los casos en que la prisión se acuerde en causa por alguno de los delitos a que se refiere el artículo 384 bis u otros delitos cometidos concertadamente y de forma organizada por dos o más personas, la incomunicación podrá prorrogarse por otro plazo no superior a cinco días.',
    temarioHighlight: 'La incomunicación no podrá extenderse más allá de cinco días',
    temarioSource: 'Art. 509 LECrim · Tema 26 · Bloque 2',
    difficulty: 3
  },

  {
    id: 'q-082',
    module: 2, topic: 27,
    text: '¿Según el artículo 757 de la Ley de Enjuiciamiento Criminal, el procedimiento abreviado se aplicará al enjuiciamiento de los delitos castigados con pena privativa de libertad...?',
    options: [
      { letter: 'A', text: 'No superior a cinco años.' },
      { letter: 'B', text: 'No superior a nueve años.' },
      { letter: 'C', text: 'No superior a diez años.' },
      { letter: 'D', text: 'No superior a seis años.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 757 LECrim</b> reserva el procedimiento abreviado a los delitos castigados con pena privativa de libertad <b>no superior a nueve años</b>, o con cualesquiera otras penas de distinta naturaleza, cualquiera que sea su cuantía o duración.',
    iaFallo: {
      A: 'Cinco años es el límite del enjuiciamiento rápido del artículo 795 y de la competencia del Juez de lo Penal, no el ámbito del abreviado.',
      C: 'Diez años es el límite que el artículo 795 fija para las penas de distinta naturaleza en el juicio rápido; el abreviado se define por los nueve años de pena privativa de libertad.',
      D: 'Seis años no es umbral procesal en la LECrim; es un distractor intermedio entre los cinco del juicio rápido y los nueve del abreviado.'
    },
    temarioText: 'el procedimiento regulado en este Título se aplicará al enjuiciamiento de los delitos castigados con pena privativa de libertad no superior a nueve años, o bien con cualesquiera otras penas de distinta naturaleza bien sean únicas, conjuntas o alternativas, cualquiera que sea su cuantía o duración.',
    temarioHighlight: 'pena privativa de libertad no superior a nueve años',
    temarioSource: 'Art. 757 LECrim · Tema 27 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-083',
    module: 2, topic: 27,
    text: '¿Según el artículo 795 de la Ley de Enjuiciamiento Criminal, el procedimiento para el enjuiciamiento rápido se aplica a delitos castigados con pena privativa de libertad que no exceda de...?',
    options: [
      { letter: 'A', text: 'Nueve años.' },
      { letter: 'B', text: 'Tres años.' },
      { letter: 'C', text: 'Seis años.' },
      { letter: 'D', text: 'Cinco años.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 795.1 LECrim</b> aplica el juicio rápido a delitos con pena privativa de libertad que no exceda de <b>cinco años</b>, o con otras penas cuya duración no exceda de diez años, siempre que el proceso se incoe en virtud de atestado policial y concurra alguna de las circunstancias tasadas.',
    iaFallo: {
      A: 'Nueve años es el ámbito del procedimiento abreviado del artículo 757; el juicio rápido es más restrictivo.',
      B: 'Tres años no es el umbral del artículo 795; puede confundirse con los límites de la prisión provisional del artículo 504.',
      C: 'Seis años no aparece en el artículo 795; el límite para la pena privativa de libertad es de cinco años.'
    },
    temarioText: 'se aplicará a la instrucción y al enjuiciamiento de delitos castigados con pena privativa de libertad que no exceda de cinco años, o con cualesquiera otras penas, bien sean únicas, conjuntas o alternativas, cuya duración no exceda de diez años, cualquiera que sea su cuantía, siempre que el proceso penal se incoe en virtud de un atestado policial',
    temarioHighlight: 'pena privativa de libertad que no exceda de cinco años',
    temarioSource: 'Art. 795 LECrim · Tema 27 · Bloque 2',
    difficulty: 2
  },

  {
    id: 'q-084',
    module: 2, topic: 27,
    text: '¿Según el artículo 520 bis de la Ley de Enjuiciamiento Criminal, cuánto puede prolongarse la detención de una persona detenida como presunto partícipe de alguno de los delitos a que se refiere el artículo 384 bis, más allá de las setenta y dos horas?',
    options: [
      { letter: 'A', text: 'Hasta un límite máximo de otras veinticuatro horas, autorizada por el Juez.' },
      { letter: 'B', text: 'Hasta un límite máximo de otras setenta y dos horas, autorizada por el Ministerio Fiscal.' },
      { letter: 'C', text: 'Hasta un límite máximo de otras cuarenta y ocho horas, siempre que la prórroga se solicite dentro de las primeras cuarenta y ocho horas y sea autorizada por el Juez en las veinticuatro horas siguientes.' },
      { letter: 'D', text: 'Hasta cinco días, previa resolución motivada del Juez.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 520 bis.1 LECrim</b> permite prolongar la detención hasta un máximo de <b>otras cuarenta y ocho horas</b>, si la prórroga se solicita mediante comunicación motivada dentro de las primeras cuarenta y ocho horas desde la detención y el Juez la autoriza en las veinticuatro horas siguientes.',
    iaFallo: {
      A: 'Las veinticuatro horas son el plazo del que dispone el Juez para autorizar o denegar la prórroga, no la duración de la prolongación, que es de cuarenta y ocho horas.',
      B: 'La prórroga la autoriza el Juez, no el Ministerio Fiscal, y su límite es de cuarenta y ocho horas, no de setenta y dos.',
      D: 'Cinco días es el plazo máximo de la incomunicación del artículo 509, no el de la prórroga de la detención del artículo 520 bis.'
    },
    temarioText: 'podrá prolongarse la detención el tiempo necesario para los fines investigadores, hasta un límite máximo de otras cuarenta y ocho horas, siempre que, solicitada tal prórroga mediante comunicación motivada dentro de las primeras cuarenta y ocho horas desde la detención, sea autorizada por el Juez en las veinticuatro horas siguientes.',
    temarioHighlight: 'hasta un límite máximo de otras cuarenta y ocho horas',
    temarioSource: 'Art. 520 bis LECrim · Tema 27 · Bloque 2',
    difficulty: 3
  },

  {
    id: 'q-085',
    module: 3, topic: 28,
    text: '¿Según el artículo 6 de la Ley 23/2014, de reconocimiento mutuo de resoluciones penales en la Unión Europea, qué órgano es la Autoridad Central a la que corresponde la función de auxilio a las autoridades judiciales?',
    options: [
      { letter: 'A', text: 'El Ministerio de Justicia.' },
      { letter: 'B', text: 'La Fiscalía General del Estado.' },
      { letter: 'C', text: 'El Consejo General del Poder Judicial.' },
      { letter: 'D', text: 'El Ministerio del Interior.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 6.3 de la Ley 23/2014</b> designa al <b>Ministerio de Justicia</b> como Autoridad Central con la función de auxilio a las autoridades judiciales.',
    iaFallo: {
      B: 'La Fiscalía General del Estado solo remite semestralmente al Ministerio de Justicia el listado de instrumentos emitidos o ejecutados por el Ministerio Público; no es la Autoridad Central.',
      C: 'El CGPJ es el órgano de gobierno de los jueces, pero la ley no le atribuye la condición de Autoridad Central en el reconocimiento mutuo.',
      D: 'El Ministerio del Interior gestiona centros penitenciarios y fuerzas de seguridad, pero la Autoridad Central de la Ley 23/2014 es el Ministerio de Justicia.'
    },
    temarioText: 'El Ministerio de Justicia será la Autoridad Central a la que corresponde la función de auxilio a las autoridades judiciales.',
    temarioHighlight: 'El Ministerio de Justicia será la Autoridad Central',
    temarioSource: 'Art. 6 Ley 23/2014 · Tema 28 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-086',
    module: 3, topic: 28,
    text: '¿Según el artículo 20 de la Ley 23/2014, qué instrumento de reconocimiento mutuo se reconocerá y ejecutará siempre con control de la doble tipificación?',
    options: [
      { letter: 'A', text: 'La orden europea de detención y entrega.' },
      { letter: 'B', text: 'La resolución de decomiso.' },
      { letter: 'C', text: 'La orden europea de protección.' },
      { letter: 'D', text: 'La orden europea de investigación.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 20.3 de la Ley 23/2014</b> establece que el reconocimiento mutuo y la ejecución de las <b>órdenes europeas de protección</b> se efectuará siempre con control de la doble tipificación, a diferencia del régimen general de la lista de 32 categorías delictivas exentas de ese control.',
    iaFallo: {
      A: 'La orden europea de detención y entrega es el instrumento más conocido y por eso resulta tentadora, pero se beneficia de la exención de doble tipificación para los delitos de la lista del artículo 20.1.',
      B: 'La resolución de decomiso sigue el régimen general del artículo 20.1 y 20.4; la ley no le impone el control de doble tipificación en todo caso.',
      D: 'La orden europea de investigación tampoco está sometida siempre a doble tipificación; el precepto solo lo exige en todo caso para las órdenes europeas de protección.'
    },
    temarioText: 'El reconocimiento mutuo y ejecución de las órdenes europeas de protección se efectuará siempre con control de la doble tipificación.',
    temarioHighlight: 'órdenes europeas de protección se efectuará siempre con control de la doble tipificación',
    temarioSource: 'Art. 20.3 Ley 23/2014 · Tema 28 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-087',
    module: 3, topic: 28,
    text: '¿Según el artículo 27 de la Ley 23/2014, en el tránsito aéreo sin escalas por territorio español no se requerirá solicitud de tránsito, salvo en caso de aterrizaje forzoso, en cuyo caso el Ministerio de Justicia dará su autorización en el plazo de...?',
    options: [
      { letter: 'A', text: '24 horas.' },
      { letter: 'B', text: '72 horas.' },
      { letter: 'C', text: '48 horas.' },
      { letter: 'D', text: 'Una semana.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 27.4 de la Ley 23/2014</b> exime de solicitud de tránsito el tránsito aéreo sin escalas, salvo aterrizaje forzoso, supuesto en el que el Ministerio de Justicia dará su autorización en el plazo de <b>72 horas</b>.',
    iaFallo: {
      A: '24 horas es un plazo breve típico de otras comunicaciones procesales, pero el precepto concede 72 horas para autorizar el tránsito tras un aterrizaje forzoso.',
      C: '48 horas recuerda a la prórroga de la detención del artículo 520 bis LECrim, pero no es el plazo de esta autorización.',
      D: 'Una semana es el plazo máximo del artículo 27.3 para comunicar la decisión sobre la solicitud de tránsito ordinaria, no el del aterrizaje forzoso.'
    },
    temarioText: 'No se requerirá solicitud de tránsito en los supuestos de tránsito aéreo sin escalas, salvo en caso de aterrizaje forzoso, en cuyo caso el Ministerio de Justicia dará su autorización en el plazo de 72 horas.',
    temarioHighlight: 'el Ministerio de Justicia dará su autorización en el plazo de 72 horas',
    temarioSource: 'Art. 27.4 Ley 23/2014 · Tema 28 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-088',
    module: 3, topic: 33,
    text: 'Según el artículo 72.1 del Reglamento Penitenciario, son medios coercitivos, a los efectos del artículo 45.1 de la Ley Orgánica General Penitenciaria:',
    options: [
      { letter: 'A', text: 'El aislamiento provisional, la fuerza física personal, las defensas de goma, los grilletes y las esposas.' },
      { letter: 'B', text: 'El aislamiento en celda, la fuerza física personal, las defensas eléctricas, los aerosoles y las esposas.' },
      { letter: 'C', text: 'El aislamiento provisional, la fuerza física personal, las defensas de goma, los aerosoles de acción adecuada y las esposas.' },
      { letter: 'D', text: 'El aislamiento provisional, la fuerza física personal, las defensas de goma, los aerosoles de acción adecuada, las esposas y las armas de fuego.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 72.1 RP</b> enumera taxativamente los cinco medios coercitivos: aislamiento provisional, fuerza física personal, defensas de goma, aerosoles de acción adecuada y esposas.',
    iaFallo: {
      A: 'Suena completa porque los grilletes evocan la sujeción del interno, pero el RP habla de esposas, no de grilletes: la lista es cerrada y no los incluye.',
      B: 'Mezcla términos parecidos pero incorrectos: el RP dice aislamiento provisional (no en celda), defensas de goma (no eléctricas) y aerosoles de acción adecuada.',
      D: 'Añade las armas de fuego, que nunca son medio coercitivo: el artículo 45.4 LOGP prohíbe expresamente su uso a los funcionarios en funciones de vigilancia.'
    },
    temarioText: 'Son medios coercitivos, a los efectos del artículo 45.1 de la Ley Orgánica General Penitenciaria, el aislamiento provisional, la fuerza física personal, las defensas de goma, los aerosoles de acción adecuada y las esposas.',
    temarioHighlight: 'el aislamiento provisional, la fuerza física personal, las defensas de goma, los aerosoles de acción adecuada y las esposas',
    temarioSource: 'Art. 72.1 RP · Tema 33 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-089',
    module: 3, topic: 33,
    text: 'Según el artículo 68.2 del Reglamento Penitenciario, el cacheo con desnudo integral de un interno, cuando existan razones individuales y contrastadas, se podrá realizar con autorización de:',
    options: [
      { letter: 'A', text: 'El Director del establecimiento.' },
      { letter: 'B', text: 'El Jefe de Servicios.' },
      { letter: 'C', text: 'El Juez de Vigilancia Penitenciaria.' },
      { letter: 'D', text: 'El Consejo de Dirección.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 68.2 RP</b> atribuye la autorización del cacheo con desnudo integral al <b>Jefe de Servicios</b>, por motivos de seguridad concretos y específicos.',
    iaFallo: {
      A: 'Es tentador pensar en el Director como máxima autoridad, pero su papel llega después: si el cacheo resulta infructuoso y persiste la sospecha, es él quien solicita a la autoridad judicial otros medios de control (art. 68.4 RP).',
      C: 'La autoridad judicial solo interviene en un segundo momento, para autorizar otros medios de control cuando el cacheo fue infructuoso; el cacheo en sí no requiere autorización judicial.',
      D: 'El Consejo de Dirección es un órgano colegiado sin competencias operativas en registros y cacheos concretos.'
    },
    temarioText: 'que hagan pensar que el interno oculta en su cuerpo algún objeto peligroso o sustancia susceptible de causar daño a la salud o integridad física de las personas o de alterar la seguridad o convivencia ordenada del Establecimiento, se podrá realizar cacheo con desnudo integral con autorización del Jefe de Servicios.',
    temarioHighlight: 'cacheo con desnudo integral con autorización del Jefe de Servicios',
    temarioSource: 'Art. 68.2 RP · Tema 33 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-090',
    module: 3, topic: 33,
    text: 'Conforme al artículo 45 de la LOGP, cuando ante la urgencia de la situación se tuviera que hacer uso de medios coercitivos sin autorización previa, ¿cómo se procederá?',
    options: [
      { letter: 'A', text: 'Se comunicará al Juez de Vigilancia en el plazo de veinticuatro horas.' },
      { letter: 'B', text: 'Se comunicará inmediatamente al Centro Directivo, que lo pondrá en conocimiento del Juez de Vigilancia.' },
      { letter: 'C', text: 'Se dará cuenta al Jefe de Servicios, que lo reflejará en el parte correspondiente.' },
      { letter: 'D', text: 'Se comunicará inmediatamente al director, el cual lo pondrá en conocimiento del Juez de Vigilancia.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 45.2 LOGP</b> establece que en caso de urgencia se comunicará <b>inmediatamente al director</b>, quien lo pondrá en conocimiento del <b>Juez de Vigilancia</b>.',
    iaFallo: {
      A: 'Introduce un plazo de 24 horas que la LOGP no fija: la comunicación al director es inmediata y no hay plazo tasado; además omite el paso intermedio del director.',
      B: 'Confunde el destinatario: la comunicación inmediata es al director del establecimiento, no al Centro Directivo.',
      C: 'El Jefe de Servicios no es el destinatario que fija la LOGP para el uso urgente de medios coercitivos: el artículo 45.2 señala al director, que a su vez informa al Juez de Vigilancia.'
    },
    temarioText: 'Dos. Cuando, ante la urgencia de la situación, se tuviere que hacer uso de tales medios se comunicará inmediatamente al director, el cual lo pondrá en conocimiento del Juez de Vigilancia.',
    temarioHighlight: 'se comunicará inmediatamente al director, el cual lo pondrá en conocimiento del Juez de Vigilancia',
    temarioSource: 'Art. 45.2 LOGP · Tema 33 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-091',
    module: 3, topic: 34,
    text: 'Según el artículo 8 de la LOGP, en los establecimientos de preventivos podrán cumplirse penas y medidas penales privativas de libertad:',
    options: [
      { letter: 'A', text: 'Cuando el internamiento efectivo pendiente no exceda de seis meses.' },
      { letter: 'B', text: 'En ningún caso, pues están destinados exclusivamente a la retención y custodia de detenidos y presos.' },
      { letter: 'C', text: 'Cuando la pena impuesta no exceda de un año.' },
      { letter: 'D', text: 'Cuando el internamiento efectivo pendiente no exceda de tres meses.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 8.1 LOGP</b> permite cumplir penas y medidas penales privativas de libertad en establecimientos de preventivos cuando el <b>internamiento efectivo pendiente no exceda de seis meses</b>.',
    iaFallo: {
      B: 'Es tentadora porque la función principal de estos centros es la retención y custodia de detenidos y presos, pero la propia LOGP admite la excepción de los seis meses.',
      C: 'Confunde el criterio: la LOGP no atiende a la pena impuesta sino al internamiento efectivo pendiente, y el límite es de seis meses, no de un año.',
      D: 'Reduce el plazo real: el límite legal es de seis meses de internamiento efectivo pendiente, no tres.'
    },
    temarioText: 'Uno. Los establecimientos de preventivos son centros destinados a la retención y custodia de detenidos y presos. También podrán cumplirse penas y medidas penales privativas de libertad cuando el internamiento efectivo pendiente no exceda de seis meses.',
    temarioHighlight: 'cuando el internamiento efectivo pendiente no exceda de seis meses',
    temarioSource: 'Art. 8.1 LOGP · Tema 34 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-092',
    module: 3, topic: 34,
    text: 'De acuerdo con el artículo 12 de la LOGP, los establecimientos penitenciarios no deberán acoger más de:',
    options: [
      { letter: 'A', text: 'Doscientos cincuenta internos por unidad.' },
      { letter: 'B', text: 'Quinientos internos por unidad.' },
      { letter: 'C', text: 'Trescientos internos por unidad.' },
      { letter: 'D', text: 'Trescientos cincuenta internos por unidad.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 12.2 LOGP</b> fija el límite en <b>trescientos cincuenta internos por unidad</b>.',
    iaFallo: {
      A: 'Cifra redonda inventada que suele colarse por aproximación; la LOGP dice trescientos cincuenta.',
      B: 'Quinientos es un distractor habitual por ser cifra redonda, pero no aparece en el artículo 12 LOGP.',
      C: 'Se queda corto: la cifra legal es trescientos cincuenta, no trescientos.'
    },
    temarioText: 'Dos. Los establecimientos penitenciarios no deberán acoger más de trescientos cincuenta internos por unidad.',
    temarioHighlight: 'no deberán acoger más de trescientos cincuenta internos por unidad',
    temarioSource: 'Art. 12.2 LOGP · Tema 34 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-093',
    module: 3, topic: 34,
    text: 'A los efectos del artículo 9 de la LOGP, se entiende por jóvenes las personas de uno u otro sexo:',
    options: [
      { letter: 'A', text: 'Que no hayan cumplido los dieciocho años.' },
      { letter: 'B', text: 'Que no hayan cumplido los veintiún años, pudiendo permanecer excepcionalmente en centros de jóvenes quienes no hayan alcanzado los veinticinco.' },
      { letter: 'C', text: 'Que no hayan cumplido los veinticinco años en todo caso.' },
      { letter: 'D', text: 'Que no hayan cumplido los veintitrés años, pudiendo permanecer excepcionalmente hasta los veinticinco.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 9.2 LOGP</b> define como jóvenes a quienes <b>no hayan cumplido los veintiún años</b> y permite excepcionalmente, atendiendo a la personalidad del interno, permanecer en centros de jóvenes hasta no alcanzar los veinticinco.',
    iaFallo: {
      A: 'Confunde la mayoría de edad penal con el concepto penitenciario de joven: la LOGP fija el límite en veintiún años, no en dieciocho.',
      C: 'Los veinticinco años son solo el tope de la permanencia excepcional, no la definición general de joven.',
      D: 'El límite de veintitrés años no existe en la LOGP; la definición es hasta los veintiuno con excepción hasta los veinticinco.'
    },
    temarioText: 'A los efectos de esta Ley, se entiende por jóvenes las personas de uno u otro sexo que no hayan cumplido los veintiún años. Excepcionalmente, y teniendo en cuenta la personalidad del interno, podrán permanecer en centros destinados a jóvenes quienes, habiendo cumplido veintiún años, no hayan alcanzado los veinticinco.',
    temarioHighlight: 'que no hayan cumplido los veintiún años',
    temarioSource: 'Art. 9.2 LOGP · Tema 34 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-094',
    module: 3, topic: 41,
    text: 'Según el artículo 36 del Código Penal, el condenado a prisión permanente revisable por un delito no relacionado con el terrorismo no podrá disfrutar de permisos de salida hasta que haya cumplido un mínimo de:',
    options: [
      { letter: 'A', text: 'Doce años de prisión.' },
      { letter: 'B', text: 'Quince años de prisión.' },
      { letter: 'C', text: 'Ocho años de prisión.' },
      { letter: 'D', text: 'Diez años de prisión.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 36.1 CP</b> exige un mínimo de <b>ocho años</b> de prisión para permisos de salida en la prisión permanente revisable en el supuesto general (letra b); los doce años se reservan para delitos de terrorismo (letra a).',
    iaFallo: {
      A: 'Los doce años corresponden al supuesto de la letra a), delitos del Capítulo VII del Título XXII (terrorismo), no al régimen general.',
      B: 'Quince años es el mínimo para acceder al tercer grado en el supuesto general, no para disfrutar de permisos de salida.',
      D: 'Diez años no figura en el artículo 36 CP: los mínimos para permisos son doce (terrorismo) y ocho (resto de casos).'
    },
    temarioText: 'En estos supuestos, el penado no podrá disfrutar de permisos de salida hasta que haya cumplido un mínimo de doce años de prisión, en el caso previsto en la letra a), y ocho años de prisión, en el previsto en la letra b).',
    temarioHighlight: 'ocho años de prisión, en el previsto en la letra b)',
    temarioSource: 'Art. 36.1 CP · Tema 41 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-095',
    module: 3, topic: 41,
    text: 'Conforme al artículo 78 bis del Código Penal, cuando el penado lo haya sido por varios delitos, uno de ellos castigado con pena de prisión permanente revisable y el resto de las penas impuestas sumen un total que exceda de cinco años, la progresión a tercer grado requerirá el cumplimiento de un mínimo de:',
    options: [
      { letter: 'A', text: 'Quince años de prisión.' },
      { letter: 'B', text: 'Dieciocho años de prisión.' },
      { letter: 'C', text: 'Veinte años de prisión.' },
      { letter: 'D', text: 'Veintidós años de prisión.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 78 bis.1.a) CP</b> exige un mínimo de <b>dieciocho años</b> cuando concurre una prisión permanente revisable y el resto de penas excede de cinco años.',
    iaFallo: {
      A: 'Quince años es el mínimo del artículo 36 CP para el tercer grado en una prisión permanente revisable aislada, no en concurrencia con otras penas del 78 bis.',
      C: 'Veinte años corresponde a la letra b) del 78 bis.1: cuando el resto de penas excede de quince años, no de cinco.',
      D: 'Veintidós años corresponde a la letra c): dos o más prisiones permanentes revisables, o una con resto de penas de veinticinco años o más.'
    },
    temarioText: 'a) de un mínimo de dieciocho años de prisión, cuando el penado lo haya sido por varios delitos, uno de ellos esté castigado con pena de prisión permanente revisable y el resto de las penas impuestas sumen un total que exceda de cinco años.',
    temarioHighlight: 'un mínimo de dieciocho años de prisión',
    temarioSource: 'Art. 78 bis CP · Tema 41 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-096',
    module: 3, topic: 41,
    text: 'Según el artículo 37 del Código Penal, la pena de localización permanente tendrá una duración de:',
    options: [
      { letter: 'A', text: 'Hasta seis meses.' },
      { letter: 'B', text: 'Hasta tres meses.' },
      { letter: 'C', text: 'Hasta un año.' },
      { letter: 'D', text: 'De tres meses a un año.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 37.1 CP</b> fija la duración de la localización permanente en <b>hasta seis meses</b>, obligando al penado a permanecer en su domicilio o lugar fijado por el Juez.',
    iaFallo: {
      B: 'Confunde con la duración mínima de la pena de prisión (tres meses, art. 36.2 CP); la localización permanente llega hasta seis meses.',
      C: 'Un año es la duración máxima de los trabajos en beneficio de la comunidad (art. 40.4 CP), no de la localización permanente.',
      D: 'El artículo 37 CP no establece un mínimo de tres meses: solo fija un máximo de seis meses.'
    },
    temarioText: '1. La localización permanente tendrá una duración de hasta seis meses. Su cumplimiento obliga al penado a permanecer en su domicilio o en lugar determinado fijado por el Juez en sentencia o posteriormente en auto motivado.',
    temarioHighlight: 'tendrá una duración de hasta seis meses',
    temarioSource: 'Art. 37.1 CP · Tema 41 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-097',
    module: 3, topic: 44,
    text: 'Según el artículo 270.2 del Reglamento Penitenciario, como Secretario del Consejo de Dirección actuará:',
    options: [
      { letter: 'A', text: 'El Subdirector de Régimen, con voz y voto.' },
      { letter: 'B', text: 'Con voz pero sin voto, el funcionario que designe el Director entre los destinados en el Establecimiento.' },
      { letter: 'C', text: 'El Administrador del centro, con voz pero sin voto.' },
      { letter: 'D', text: 'Un funcionario designado por el Centro Directivo, con voz y voto.' }
    ],
    correct: 'B',
    explanation: 'Conforme al <b>artículo 270.2 RP</b>, el Secretario del Consejo de Dirección es un funcionario designado por el <b>Director</b>, y actúa <b>con voz pero sin voto</b>.',
    iaFallo: {
      A: 'El Subdirector de Régimen es vocal del Consejo de Dirección con voz y voto, pero no su Secretario.',
      C: 'El Administrador también es miembro del Consejo de Dirección como vocal, no ejerce la secretaría.',
      D: 'La designación corresponde al Director del centro, no al Centro Directivo, y el Secretario carece de voto.'
    },
    temarioText: '2. Como Secretario del Consejo de Dirección actuará, con voz pero sin voto, el funcionario que designe el Director entre los funcionarios destinados en el Establecimiento.',
    temarioHighlight: 'con voz pero sin voto, el funcionario que designe el Director',
    temarioSource: 'Art. 270.2 RP · Tema 44 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-098',
    module: 3, topic: 44,
    text: 'De acuerdo con el artículo 276 del Reglamento Penitenciario, el Jefe de Servicios y el funcionario de la plantilla que forman parte de la Comisión Disciplinaria:',
    options: [
      { letter: 'A', text: 'Son designados libremente por el Director del centro.' },
      { letter: 'B', text: 'Son designados por el Centro Directivo por períodos de dos años.' },
      { letter: 'C', text: 'Son designados por el Consejo de Dirección entre los funcionarios del centro.' },
      { letter: 'D', text: 'Se eligen anualmente por los empleados públicos del centro penitenciario.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 276.2 RP</b> dispone que estos dos miembros <b>se elegirán anualmente por los empleados públicos</b> del centro, en la forma que determine el centro directivo.',
    iaFallo: {
      A: 'El Director preside la Comisión y designa a su Secretario, pero no elige a estos dos vocales: son electivos.',
      B: 'El centro directivo solo fija la forma de la elección por resolución; la elección es anual y corresponde a los empleados públicos.',
      C: 'El Consejo de Dirección no interviene en la composición de la Comisión Disciplinaria; se trata de una elección entre los propios empleados públicos.'
    },
    temarioText: '2. Los miembros de los párrafos d) y e) se elegirán anualmente por los empleados públicos del centro penitenciario, en la forma que se determine por resolución del centro directivo.',
    temarioHighlight: 'se elegirán anualmente por los empleados públicos del centro penitenciario',
    temarioSource: 'Art. 276.2 RP · Tema 44 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-099',
    module: 3, topic: 44,
    text: 'Según el artículo 278.3 del Reglamento Penitenciario, el sustituto del Director en la presidencia de la Junta Económico-Administrativa será:',
    options: [
      { letter: 'A', text: 'El Administrador del centro penitenciario.' },
      { letter: 'B', text: 'El Subdirector de Régimen.' },
      { letter: 'C', text: 'El miembro del órgano colegiado de mayor jerarquía, antigüedad y edad, por este orden.' },
      { letter: 'D', text: 'El Subdirector Médico o Jefe de los Servicios Médicos.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 278.3 RP</b> establece una regla especial: en la Junta Económico-Administrativa el sustituto del Director en la presidencia es el <b>Administrador</b>.',
    iaFallo: {
      B: 'El Subdirector de Régimen ni siquiera forma parte de la Junta Económico-Administrativa; es miembro del Consejo de Dirección y de la Comisión Disciplinaria.',
      C: 'Es la regla general de sustitución del Presidente de los órganos colegiados (art. 269 RP), pero la Junta Económico-Administrativa tiene regla especial expresa a favor del Administrador.',
      D: 'El Subdirector Médico es vocal de la Junta, pero la sustitución en la presidencia está atribuida expresamente al Administrador.'
    },
    temarioText: '3. El sustituto del Director en la presidencia de la Junta Económico-Administrativa será el Administrador del centro penitenciario.',
    temarioHighlight: 'será el Administrador del centro penitenciario',
    temarioSource: 'Art. 278.3 RP · Tema 44 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-100',
    module: 3, topic: 45,
    text: 'Según el artículo 16 del Reglamento Penitenciario, en los casos de presentación voluntaria en un centro penitenciario, si transcurrido cierto plazo desde el ingreso no se hubiese recibido la documentación que lo legalice, se procederá a la excarcelación del ingresado. Dicho plazo es de:',
    options: [
      { letter: 'A', text: 'Veinticuatro horas.' },
      { letter: 'B', text: 'Cuarenta y ocho horas.' },
      { letter: 'C', text: 'Setenta y dos horas.' },
      { letter: 'D', text: 'Cinco días.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 16.4 RP</b> ordena la excarcelación si en las <b>setenta y dos horas</b> siguientes al ingreso voluntario no se recibe la documentación que lo legalice.',
    iaFallo: {
      A: 'Las veinticuatro horas son el plazo en que el Director debe recabar del Juez o Tribunal el mandamiento (art. 16.3 RP), no el plazo de excarcelación.',
      B: 'Cuarenta y ocho horas no aparece en el artículo 16 RP; es un distractor intermedio entre los plazos reales de 24 y 72 horas.',
      D: 'Cinco días es el plazo máximo de estancia en el departamento de ingresos (art. 20.3 RP), no el de legalización del ingreso voluntario.'
    },
    temarioText: '4. Si, transcurrido el plazo de las setenta y dos horas siguientes al ingreso, no se hubiese recibido en el centro la documentación que legalice el mismo, se procederá a la excarcelación del ingresado.',
    temarioHighlight: 'setenta y dos horas siguientes al ingreso',
    temarioSource: 'Art. 16.4 RP · Tema 45 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-101',
    module: 3, topic: 45,
    text: 'Conforme al artículo 24 del Reglamento Penitenciario, si quince días antes de la fecha propuesta para la libertad definitiva no se hubiese recibido respuesta del Tribunal sentenciador, el Director del establecimiento:',
    options: [
      { letter: 'A', text: 'Retendrá al penado hasta recibir orden expresa del Tribunal sentenciador.' },
      { letter: 'B', text: 'Reiterará la propuesta al Tribunal sentenciador, significándole que, de no recibirse orden expresa en contrario, se procederá a liberar al recluso en la fecha propuesta.' },
      { letter: 'C', text: 'Pondrá en libertad al penado de forma inmediata, comunicándolo al Juez de Vigilancia.' },
      { letter: 'D', text: 'Solicitará autorización al Centro Directivo para proceder a la excarcelación.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 24.3 RP</b> prevé que el Director <b>reitere la propuesta</b> advirtiendo de que, salvo orden expresa en contrario, liberará al recluso en la fecha propuesta.',
    iaFallo: {
      A: 'La retención sin más contradice el sistema del artículo 24 RP: el silencio del Tribunal no impide la liberación en la fecha propuesta tras la reiteración.',
      C: 'No procede la libertad inmediata: hay que reiterar la propuesta y esperar a la fecha propuesta, no adelantar la excarcelación.',
      D: 'El Centro Directivo no interviene en la libertad definitiva; la relación se establece entre el Director y el Tribunal sentenciador.'
    },
    temarioText: '3. Si quince días antes de la fecha propuesta para la libertad definitiva no se hubiese recibido respuesta, el Director del establecimiento reiterará la propuesta al Tribunal sentenciador, significándole que, de no recibirse orden expresa en contrario, se procederá a liberar al recluso en la fecha propuesta.',
    temarioHighlight: 'reiterará la propuesta al Tribunal sentenciador',
    temarioSource: 'Art. 24.3 RP · Tema 45 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-102',
    module: 3, topic: 45,
    text: 'Según el artículo 18 del Reglamento Penitenciario, admitido en el establecimiento un recluso, se procederá a verificar su identidad personal efectuando:',
    options: [
      { letter: 'A', text: 'La reseña alfabética, dactilar y fotográfica, así como la inscripción en el libro de ingresos y la apertura de un expediente personal.' },
      { letter: 'B', text: 'Únicamente la reseña dactilar y la inscripción en el libro de ingresos.' },
      { letter: 'C', text: 'La reseña alfabética y fotográfica, abriendo el protocolo de personalidad correspondiente.' },
      { letter: 'D', text: 'La reseña dactilar y fotográfica, previa autorización del Juez de Vigilancia.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 18.1 RP</b> exige la triple reseña (<b>alfabética, dactilar y fotográfica</b>), la inscripción en el libro de ingresos y la apertura del expediente personal del interno.',
    iaFallo: {
      B: 'Omite la reseña alfabética y fotográfica y la apertura del expediente personal, que también son preceptivas.',
      C: 'Confunde el expediente personal (situación procesal y penitenciaria) con el protocolo (documentación de tratamiento), y omite la reseña dactilar.',
      D: 'La identificación al ingreso es actuación administrativa ordinaria que no requiere autorización del Juez de Vigilancia.'
    },
    temarioText: '1. Admitido en el establecimiento un recluso, se procederá a verificar su identidad personal, efectuando la reseña alfabética, dactilar y fotográfica, así como a la inscripción en el libro de ingresos y la apertura de un expediente personal relativo a su situación procesal y penitenciaria de la que tendrá derecho a ser informado.',
    temarioHighlight: 'la reseña alfabética, dactilar y fotográfica',
    temarioSource: 'Art. 18.1 RP · Tema 45 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-103',
    module: 3, topic: 46,
    text: 'Según el artículo 42 del Reglamento Penitenciario, el horario destinado a las comunicaciones orales será suficiente para permitir una comunicación de:',
    options: [
      { letter: 'A', text: 'Veinte minutos de duración como mínimo, no pudiendo comunicar más de cuatro personas simultáneamente con el mismo interno.' },
      { letter: 'B', text: 'Treinta minutos de duración como mínimo, no pudiendo comunicar más de cuatro personas simultáneamente.' },
      { letter: 'C', text: 'Veinte minutos de duración como máximo, con un límite de dos personas por interno.' },
      { letter: 'D', text: 'Quince minutos de duración como mínimo, no pudiendo comunicar más de seis personas simultáneamente.' }
    ],
    correct: 'A',
    explanation: 'La norma 2.ª del <b>artículo 42 RP</b> garantiza comunicaciones orales de <b>veinte minutos como mínimo</b> y limita a <b>cuatro</b> las personas que pueden comunicar simultáneamente con el mismo interno.',
    iaFallo: {
      B: 'Acierta en el límite de cuatro personas pero infla la duración: el mínimo reglamentario es de veinte minutos, no treinta.',
      C: 'Invierte el sentido del precepto: los veinte minutos son duración mínima garantizada, no máxima, y el límite es de cuatro personas.',
      D: 'Ni la duración ni el número de comunicantes son correctos: son veinte minutos y cuatro personas.'
    },
    temarioText: '2.ª El horario destinado a este servicio será suficiente para permitir una comunicación de veinte minutos de duración como mínimo, no pudiendo comunicar más de cuatro personas simultáneamente con el mismo interno.',
    temarioHighlight: 'veinte minutos de duración como mínimo, no pudiendo comunicar más de cuatro personas simultáneamente',
    temarioSource: 'Art. 42 RP · Tema 46 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-104',
    module: 3, topic: 46,
    text: 'Conforme al artículo 44 del Reglamento Penitenciario, ordenada por el Jefe de Servicios la suspensión de una comunicación oral, si el Director ratifica la medida en resolución motivada deberá dar cuenta al Juez de Vigilancia:',
    options: [
      { letter: 'A', text: 'En el plazo de setenta y dos horas.' },
      { letter: 'B', text: 'En el plazo de cinco días.' },
      { letter: 'C', text: 'En el mismo día o al día siguiente.' },
      { letter: 'D', text: 'Inmediatamente, y en todo caso dentro de las veinticuatro horas.' }
    ],
    correct: 'C',
    explanation: 'El <b>artículo 44.2 RP</b> obliga al Director, si ratifica la suspensión, a dar cuenta al Juez de Vigilancia <b>en el mismo día o al día siguiente</b>.',
    iaFallo: {
      A: 'Las setenta y dos horas evocan los plazos de excarcelación (arts. 16 y 23 RP), pero no rigen para la suspensión de comunicaciones.',
      B: 'El plazo de cinco días recuerda a la remisión mensual de actas u otros trámites, pero el artículo 44.2 RP es más exigente: el mismo día o el siguiente.',
      D: 'Parece correcta por su tono garantista, pero la literalidad del precepto no habla de veinticuatro horas sino de dar cuenta en el mismo día o al día siguiente.'
    },
    temarioText: '2. El Jefe de Servicios dará cuenta inmediata de la suspensión al Director del centro y éste, a su vez, si ratifica la medida en resolución motivada, deberá dar cuenta al Juez de Vigilancia en el mismo día o al día siguiente.',
    temarioHighlight: 'en el mismo día o al día siguiente',
    temarioSource: 'Art. 44.2 RP · Tema 46 · Bloque 3',
    difficulty: 3
  },

  {
    id: 'q-105',
    module: 3, topic: 46,
    text: 'Según el artículo 67 del Reglamento Penitenciario, los recuentos extraordinarios de la población reclusa se ordenarán por:',
    options: [
      { letter: 'A', text: 'El Director del establecimiento, comunicándolo al Centro Directivo.' },
      { letter: 'B', text: 'El Consejo de Dirección, que los fijará en el horario del Centro.' },
      { letter: 'C', text: 'El funcionario encargado del servicio, dando cuenta al Jefe de Servicios.' },
      { letter: 'D', text: 'El Jefe de Servicios, comunicándolo a la Dirección.' }
    ],
    correct: 'D',
    explanation: 'El <b>artículo 67.2 RP</b> atribuye al <b>Jefe de Servicios</b> la orden de los recuentos extraordinarios, comunicándolo a la Dirección.',
    iaFallo: {
      A: 'Invierte los papeles: es el Jefe de Servicios quien ordena y comunica a la Dirección, no el Director al Centro Directivo.',
      B: 'El Consejo de Dirección aprueba el horario en que se fijan los recuentos ordinarios (art. 67.1 RP), pero no ordena los extraordinarios.',
      C: 'Los funcionarios practican los recuentos y suscriben el parte dirigido al Jefe de Servicios, pero no los ordenan.'
    },
    temarioText: '2. También se efectuarán los recuentos extraordinarios que se ordenen por el Jefe de Servicios, comunicándolo a la Dirección, teniendo en cuenta la situación existente en el Centro o departamento en que se haya de practicar la medida, así como el comportamiento de los reclusos afectados por la misma.',
    temarioHighlight: 'los recuentos extraordinarios que se ordenen por el Jefe de Servicios',
    temarioSource: 'Art. 67.2 RP · Tema 46 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-106',
    module: 3, topic: 47,
    text: 'Según el artículo 303 del Reglamento Penitenciario, en el economato de los establecimientos penitenciarios no podrán venderse en ningún caso:',
    options: [
      { letter: 'A', text: 'Tabaco ni comestibles que precisen ser cocinados.' },
      { letter: 'B', text: 'Bebidas alcohólicas ni productos farmacéuticos.' },
      { letter: 'C', text: 'Ropa de uso exterior ni productos de aseo personal.' },
      { letter: 'D', text: 'Productos no incluidos en la lista aprobada por el Consejo de Dirección.' }
    ],
    correct: 'B',
    explanation: 'El <b>artículo 303.2 RP</b> prohíbe de forma absoluta la venta en el economato de <b>bebidas alcohólicas y productos farmacéuticos</b>.',
    iaFallo: {
      A: 'El tabaco sí es producto expresamente autorizado (art. 303.1.b RP); lo que se autoriza son los comestibles que no precisen ser cocinados, pero la prohibición absoluta del apartado 2 es otra.',
      C: 'Tanto la ropa de uso interior y exterior como los productos de aseo personal figuran entre los productos autorizados del artículo 303.1 RP.',
      D: 'La lista de productos y precios se expone junto a la ventanilla, pero la prohibición absoluta del precepto se refiere a alcohol y fármacos, no a una lista del Consejo de Dirección.'
    },
    temarioText: '2. En ningún caso podrán venderse en el economato ningún tipo de bebidas alcohólicas ni de productos farmacéuticos.',
    temarioHighlight: 'ningún tipo de bebidas alcohólicas ni de productos farmacéuticos',
    temarioSource: 'Art. 303.2 RP · Tema 47 · Bloque 3',
    difficulty: 1
  },

  {
    id: 'q-107',
    module: 3, topic: 47,
    text: 'Según el artículo 317 del Reglamento Penitenciario, los objetos de valor y el dinero intervenidos a los internos al ingresar serán custodiados, respectivamente, por:',
    options: [
      { letter: 'A', text: 'El Administrador los objetos de valor y el Subdirector de Seguridad el dinero.' },
      { letter: 'B', text: 'El Director ambos, en la caja del Establecimiento.' },
      { letter: 'C', text: 'El Jefe de Servicios los objetos de valor y el Administrador el dinero.' },
      { letter: 'D', text: 'El Subdirector de Seguridad los objetos de valor y el Administrador el dinero.' }
    ],
    correct: 'D',
    explanation: 'Conforme a la norma 1.ª del <b>artículo 317 RP</b>, los objetos de valor los custodia el <b>Subdirector de Seguridad</b> y el dinero el <b>Administrador</b>, entregándose al interno la hoja de cuenta de peculio.',
    iaFallo: {
      A: 'Invierte los custodios: el Administrador custodia el dinero (lo que enlaza con su gestión del peculio) y el Subdirector de Seguridad los objetos de valor.',
      B: 'El Director supervisa pagos y fondos, pero el RP asigna la custodia material a Subdirector de Seguridad y Administrador.',
      C: 'El Jefe de Servicios coordina el área de vigilancia y no tiene atribuida la custodia de objetos de valor.'
    },
    temarioText: 'Los objetos de valor se custodiarán por el Subdirector de Seguridad en la caja del Establecimiento o en lugar seguro y el dinero será custodiado por el Administrador. Al interno se le entregará una hoja individual de cuenta de peculio',
    temarioHighlight: 'Los objetos de valor se custodiarán por el Subdirector de Seguridad en la caja del Establecimiento o en lugar seguro y el dinero será custodiado por el Administrador',
    temarioSource: 'Art. 317 RP · Tema 47 · Bloque 3',
    difficulty: 2
  },

  {
    id: 'q-108',
    module: 3, topic: 47,
    text: 'Conforme al artículo 318 del Reglamento Penitenciario, cuando un interno sea trasladado a otro establecimiento penitenciario tendrá derecho a que la Administración realice el traslado de sus pertenencias personales por un peso que nunca podrá ser superior a:',
    options: [
      { letter: 'A', text: '25 kilogramos, siendo con cargo al interno el traslado del material que exceda de ese peso.' },
      { letter: 'B', text: '20 kilogramos, siendo con cargo al interno el exceso.' },
      { letter: 'C', text: '30 kilogramos, sin posibilidad de traslado del material que exceda.' },
      { letter: 'D', text: '15 kilogramos, salvo autorización de la Junta Económico-Administrativa.' }
    ],
    correct: 'A',
    explanation: 'El <b>artículo 318.1 RP</b> fija el límite en <b>25 kilogramos</b>; el traslado del material que exceda corre a cargo del interno.',
    iaFallo: {
      B: 'Los 20 kilogramos son un distractor por proximidad; la cifra reglamentaria es 25.',
      C: 'Además de errar la cifra, el exceso sí puede trasladarse, aunque con cargo al interno.',
      D: 'La Junta Económico-Administrativa solo interviene para estudiar medidas en casos excepcionales de internos sin medios económicos (art. 318.2 RP), y el límite es de 25 kilogramos.'
    },
    temarioText: '1. Todo interno que sea trasladado a otro Establecimiento penitenciario tendrá derecho a que la Administración penitenciaria realice el traslado de sus pertenencias personales por un peso que nunca podrá ser superior a los 25 kilogramos, siendo con cargo al interno el traslado de todo aquel material que exceda del peso indicado.',
    temarioHighlight: 'un peso que nunca podrá ser superior a los 25 kilogramos',
    temarioSource: 'Art. 318.1 RP · Tema 47 · Bloque 3',
    difficulty: 2
  }

];

// Helper de inicialización
window.IIAPP.QUESTIONS_BY_MODULE = window.IIAPP.QUESTIONS.reduce((acc, q) => {
  if (!acc[q.module]) acc[q.module] = [];
  acc[q.module].push(q);
  return acc;
}, {});

window.IIAPP.QUESTION_BY_ID = window.IIAPP.QUESTIONS.reduce((acc, q) => {
  acc[q.id] = q;
  return acc;
}, {});
