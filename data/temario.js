// Estructura del temario oficial del Cuerpo de Ayudantes IIPP
// Fuente: BOE-A-2024-20599 (Resolución de 2 de octubre de 2024, Subsecretaría)
// Anexo II - Programa que rige el proceso selectivo

window.IIAPP = window.IIAPP || {};

window.IIAPP.TEMARIO = {
  modules: [
    {
      number: 1,
      name: 'Primera parte: Derecho Constitucional, Administrativo y de Personal',
      shortName: 'Org. Estado y Admin.',
      weight: 0.34,
      color: '#0C447C',
      topics: [
        { number: 1, name: 'CE 1978: principios, estructura. Derechos. La Corona. Cortes. Defensor del Pueblo' },
        { number: 2, name: 'Poder Judicial, CGPJ, TC, Ministerio Fiscal' },
        { number: 3, name: 'El Gobierno y la Administración Periférica del Estado' },
        { number: 4, name: 'Organización Territorial. CCAA y competencias en materia penitenciaria' },
        { number: 5, name: 'La Unión Europea: tratados e instituciones' },
        { number: 6, name: 'Estructura del Ministerio del Interior. SGIP. Entidad Pública de Trabajo Penitenciario' },
        { number: 7, name: 'Personal IIPP. Cuerpo de Ayudantes: funciones' },
        { number: 8, name: 'TREBEP. Derechos, deberes, incompatibilidades, responsabilidad disciplinaria' },
        { number: 9, name: 'Acceso al empleo público. Sistemas selectivos. Situaciones administrativas' },
        { number: 10, name: 'Contratos del Sector Público' },
        { number: 11, name: 'Ley 45/2015 de Voluntariado' },
        { number: 12, name: 'Políticas Públicas: igualdad, violencia de género, discapacidad, dependencia, e-Admin.' },
        { number: 13, name: 'Gobierno abierto, transparencia, buen gobierno' },
        { number: 14, name: 'Actividad de las AAPP. Registro, archivos, silencio administrativo' },
        { number: 15, name: 'Fuentes del Derecho Administrativo. Acto administrativo. Recursos' },
        { number: 16, name: 'Régimen Jurídico AAPP. PAC. Procedimiento sancionador' },
        { number: 17, name: 'El Presupuesto. Estabilidad presupuestaria' }
      ]
    },
    {
      number: 2,
      name: 'Segunda parte I: Derecho Penal',
      shortName: 'Derecho Penal',
      weight: 0.20,
      color: '#378ADD',
      topics: [
        { number: 18, name: 'Derecho Penal: concepto, fuentes, garantías. Estructura del CP' },
        { number: 19, name: 'Delitos: concepto, clases, grados, circunstancias modificativas' },
        { number: 20, name: 'Personas responsables. Las penas. Prisión permanente revisable' },
        { number: 21, name: 'Suspensión, sustitución, medidas de seguridad, extinción responsabilidad' },
        { number: 22, name: 'Principales delitos (1): contra personas, patrimonio, libertad, salud pública' },
        { number: 23, name: 'Principales delitos (2): torturas, libertad sexual, honor, falsedades' },
        { number: 24, name: 'Delitos contra la Administración Pública' },
        { number: 25, name: 'Delitos contra la Admon. de Justicia. Funcionarios contra garantías constitucionales' },
        { number: 26, name: 'Jurisdicción penal. Proceso penal. Medidas cautelares' },
        { number: 27, name: 'Procedimiento ordinario, abreviado, Habeas Corpus, recursos' }
      ]
    },
    {
      number: 3,
      name: 'Segunda parte II: Derecho Penitenciario',
      shortName: 'Derecho Penitenciario',
      weight: 0.40,
      color: '#1D9E75',
      topics: [
        { number: 28, name: 'Regulación supranacional. Ley 23/2014 reconocimiento mutuo' },
        { number: 29, name: 'Derecho Penitenciario: concepto y fuentes. Evolución. Art. 25.2 CE' },
        { number: 30, name: 'Relación jurídico-penitenciaria. Derechos y deberes de los internos' },
        { number: 31, name: 'Prestaciones: sanidad, higiene, religión, acción social' },
        { number: 32, name: 'Régimen Penitenciario (1): organización, ingreso, relaciones exterior, conducciones' },
        { number: 33, name: 'Régimen Penitenciario (2): seguridad, medios coercitivos' },
        { number: 34, name: 'Tipos de establecimientos. Régimen ordinario y de preventivos' },
        { number: 35, name: 'Régimen cerrado y régimen abierto' },
        { number: 36, name: 'Tratamiento (1): clasificación grados, individualización científica' },
        { number: 37, name: 'Tratamiento (2): elementos y programas' },
        { number: 38, name: 'Relación laboral penitenciaria. Trabajo Penitenciario y Formación' },
        { number: 39, name: 'Permisos de salida' },
        { number: 40, name: 'Libertad y excarcelación. Libertad condicional. Beneficios penitenciarios' },
        { number: 41, name: 'Formas especiales de ejecución. Prisión permanente revisable. SGPMA' },
        { number: 42, name: 'Régimen disciplinario. Recompensas' },
        { number: 43, name: 'Control del JVP' },
        { number: 44, name: 'Modelo organizativo penitenciario. Órganos colegiados y unipersonales' },
        { number: 45, name: 'Régimen administrativo (1): oficina gestión, expediente personal, liquidación' },
        { number: 46, name: 'Régimen administrativo (2): servicio interior, partes, identificación' },
        { number: 47, name: 'Régimen económico. Peculio. Habilitación' }
      ]
    },
    {
      number: 4,
      name: 'Segunda parte III: Conducta humana',
      shortName: 'Conducta Humana',
      weight: 0.06,
      color: '#BA7517',
      topics: [
        { number: 48, name: 'Elementos de la conducta humana. Técnicas de evaluación' },
        { number: 49, name: 'Organización social de la prisión. Prisionización. Subculturas' },
        { number: 50, name: 'Comportamiento social. Habilidades sociales. Conducta adictiva' }
      ]
    }
  ],

  exam: {
    body: 'Ayudantes IIPP',
    test: { questions: 120, durationMinutes: 105, penalty: 1/3, options: 4 },
    supuestos: { cases: 8, questionsPerCase: 5, durationMinutes: 80 },
    cutOffHistory: { 2024: 7.2, 2023: 6.8, 2022: 7.0, 2021: 6.5, 2020: 6.9 }
  },

  fuente: 'BOE-A-2024-20599 - Resolución de 2 de octubre de 2024, Subsecretaría del Ministerio del Interior'
};
