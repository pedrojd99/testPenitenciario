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
