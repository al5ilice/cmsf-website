// Central language bundle for the CMSF.
//
// Every page that can be shown in more than one language reads its data and its
// UI strings from here, so adding a new adaptation means adding one entry to
// LANGS plus a folder under src/data/ — no page component has to change.

import charDataEN from "../data/characteristics.json";
import locDataEN from "../data/locations.json";
import taskDataEN from "../data/tasks.json";
import customDataEN from "../data/custom.json";
import charTasksEN from "../data/char-tasks.json";
import movementEN from "../data/movement-characteristics.json";
import stimuliEN from "../data/patientStimuli.json";

import charDataES from "../data/es/characteristics.es.json";
import locDataES from "../data/es/locations.es.json";
import taskDataES from "../data/es/tasks.es.json";
import customDataES from "../data/es/custom.es.json";
import charTasksES from "../data/es/char-tasks.es.json";
import movementES from "../data/es/movement-characteristics.es.json";
import stimuliES from "../data/es/patientStimuli.es.json";

export const LANGS = {
  en: {
    code: "en",
    htmlLang: "en",
    label: "English",
    shortLabel: "EN",
    basePath: "",
    data: {
      characteristics: charDataEN,
      locations: locDataEN,
      tasks: taskDataEN,
      custom: customDataEN,
      definitions: charTasksEN,
      movement: movementEN,
      stimuli: stimuliEN,
    },
    // Items where the source instrument asks the clinician to record a side.
    // Keyed "Group|Feature"; the picker only appears once the item is ticked.
    laterality: {
      "OME (Face)|Drooping on entire side of face": ["L", "R"],
      "OME (Face)|Drooping on lower side of face": ["L", "R"],
      "OME (Lips)|Asymmetrical movement": ["L", "R"],
      "OME (Jaw)|Jaw deviation to one side": ["L", "R"],
      "OME (Soft Palate)|Palate asymmetry": ["L", "R"],
      "OME (Tongue)|Deviation to one side on protrusion": ["L", "R"],
      "OME (Tongue)|Weakness": ["Bilateral", "L", "R"],
      "OME (Tongue)|Limited range of motion": ["Bilateral", "L", "R"],
    },

    ui: {
      edition: "Colorado Motor Speech Framework",
      editionSub: "",
      patientName: "Patient Name",
      patientNamePlaceholder: "Enter name...",
      characteristics: "Characteristics",
      yesNo: "PRESENT",
      blindMode: "Blind Mode",
      revealResults: "Reveal Results",
      methodologyTitle: "Clinical Methodology",
      methodologyBody:
        "Administer the assessment tasks, tick every deviant feature you observe, then reveal the diagnostic pattern to compare.",
      quickInstructionsTitle: "Quick Instructions",
      quickInstructionsBody: "Hover over the {i} buttons to see the recommended tasks.",
      privacyNote: "Privacy: All data remains local to your browser.",
      keyTitle: "Diagnostic Indicator Key",
      keyCommon: "Common",
      keyDistinguishing: "Highly Distinguishing",
      keyUnexpected: "Unexpected",
      recommendedTasks: "Recommended Tasks:",
      definition: "Definition:",
      definitionMissing: "Definition currently unavailable.",
      sideLabel: "Side:",
      // Abbreviations for the narrow-screen pattern grid, where full subtype
      // names will not fit across seven columns.
      colAbbrev: {
        "Flaccid": "FLAC",
        "UUMN": "UUMN",
        "Spastic": "SPAS",
        "Hypokinetic": "HYPO",
        "Hyperkinetic": "HYPER",
        "Ataxic": "ATAX",
        "Apraxia of Speech": "AOS",
      },
      mobilePatternTitle: "Your pattern",
      mobilePatternEmpty: "Tick the features you observed and the pattern will appear here.",
      mobileFeaturesTitle: "Features",
      mobileCheckedCount: "selected",
      mobileNetLabel: "Net",
      mobileLegendHint: "Each row shows how that feature maps onto the seven subtypes.",
      mobileIntroTitle: "How this works on a small screen",
      mobileIntroBody: "The full grid doesn't fit on a phone or tablet in portrait, so the tool is split in two: tick the features you observed below, then reveal the diagnostic pattern to see them laid out by subtype. Rotate to landscape, or use a larger screen, for the full side-by-side grid.",
      mobileTasksLabel: "Tasks",
      blindStep: "Step 1 of 2",
      blindTitle: "Rating without cues",
      blindBody: "Diagnostic markers are hidden, so the expected pattern can't influence what you rate.",
      blindAction: "Show diagnostic pattern",
      revealStep: "Step 2 of 2",
      revealTitle: "Comparing against the framework",
      revealBody: "Each feature you ticked now shows whether it is common, highly distinguishing, or unexpected for each diagnosis.",
      revealAction: "Hide pattern and keep rating",
      showAll: "Show All Rows",
      hideUnchecked: "Hide Unchecked Rows",
      generatePdf: "Generate PDF Report",
      observationsPlaceholder: "Clinical Observations...",
      scorecard: "Diagnostic Summary Scorecard",
      differentialScore: "Differential score",
      movementScorecard: "Movement Summary Scorecard",
      movementScore: "Movement Calculated Score",
      movementSubtitle: "Body Movement Observations",
      movementNote:
        "Note: Body movement observations serve as confirmatory signs for a motor speech disorder. Toggle Reveal Results to see diagnostic alignment.",
      summaryTitle: "EPIC Clinical Summary",
      summaryHelp:
        "Please manually revise the ending diagnostic description to include the neural area, motor speech diagnosis, and severity estimate.",
      copySummary: "Copy Smart Phrase",
      copied: "Summary Copied!",
      fitiPrompt:
        "For more in-depth Articulation Testing, Perform Modular FITI Assessment",
      stimuliTitle: "Patient Assessment Stimuli",
      jumpTo: "Jump to Section:",
      printStimuli: "Print Stimuli",
      clinicianNote: "Note for Clinician:",
      endOfAssessment: "End of Assessment",

      // First-visit walkthrough of the scoring tool. Keep each step to one
      // idea — people are reading this with a patient in front of them.
      tour: {
        eyebrow: "Walkthrough",
        stepLabel: "Step {current} of {total}",
        back: "Back",
        next: "Next",
        done: "Start assessing",
        skip: "Skip the walkthrough",
        closeLabel: "Close walkthrough",
        reopenLabel: "Walkthrough",
        reopenTitle: "Reopen the walkthrough",
        // Group and feature names as they appear in characteristics.json.
        // All three are "highly distinguishing" for spastic dysarthria.
        demoFeatures: [
          ["Rate of Speech", "Slow rate of speech"],
          ["Voice Quality and Respiration", "Strained"],
          ["Expression", "Pseudobulbar Affect"],
        ],
        demoSkipped:
          "You already have features ticked, so the example below is described rather than filled in — your ratings are left exactly as they are.",
        steps: [
          {
            title: "Score an evaluation, then compare it",
            body:
              "The CMSF works in two passes. First you rate what you actually heard and saw, with no diagnostic cues on screen. Then you reveal how those features line up against the seven motor speech subtypes.\n\nThis walkthrough takes about a minute. You can reopen it any time from the button in the corner.",
          },
          {
            target: "patient-name",
            title: "Nothing you type leaves this device",
            body:
              "Enter a name at the top if it helps you keep track. Everything stays in your browser — no account, nothing uploaded, nothing stored on a server. Closing the tab clears it.",
          },
          {
            target: "feature-check",
            title: "Tick every deviant feature you observe",
            body:
              "Work down the characteristics and tick the box for each feature you judge to be present. Nothing counts toward the pattern until it is ticked.\n\nOn a phone or tablet the features appear as a scrollable list instead of the full grid.",
          },
          {
            target: "feature-info",
            title: "Open the i for a definition",
            body:
              "Every feature has a small information button beside it. Hover over it on a computer, or tap it on a phone or tablet, to see what the feature means and which tasks are recommended to elicit it.\n\nTry it now — the highlighted control stays usable while the walkthrough is open.",
          },
          {
            target: "mode-card",
            title: "Rate blind first",
            body:
              "The tool opens in blind mode, with the diagnostic markers hidden. This is deliberate: seeing the expected pattern while you rate makes it harder to judge what is actually there.\n\nFinish your ratings before moving on.",
          },
          {
            demo: "fill",
            title: "A worked example: three features",
            body:
              "Three features have been ticked for you, the sort you might hear in a spastic dysarthria: a slow rate of speech, a strained voice, and pseudobulbar affect.\n\nNothing here is saved, and the example is cleared when you close the walkthrough.",
          },
          {
            demo: "reveal",
            target: "mode-card",
            title: "Reveal the diagnostic pattern",
            body:
              "Now show the pattern. Each feature you ticked is marked as common, highly distinguishing, or unexpected for each subtype, and the scorecard totals a differential score across all seven.",
          },
          {
            demo: "hide",
            target: "hide-unchecked",
            title: "Hide the rows you did not tick",
            body:
              "This collapses the grid down to the features you actually marked, so you are reading your own pattern rather than the whole feature list. The diagnostic columns stay where they are.\n\nPress it again to bring every row back. Nothing is erased either way.",
          },
          {
            target: "scorecard",
            title: "What the colours and marks mean",
            body:
              "Each ticked feature is marked for every subtype. xx on green is highly distinguishing — the feature points hard at that diagnosis. x on yellow is common, seen in that diagnosis but in others too. A dash on red is unexpected, and counts against the diagnosis. A blank cell is neutral.\n\nThe scorecard tallies each colour down the columns.",
          },
          {
            target: "scorecard",
            title: "Reading the result",
            body:
              "Watch the differential score: spastic, unilateral UMN and hyperkinetic all come out at 3. The net alone does not separate them.\n\nThe greens do. All three features are highly distinguishing for spastic — the green xx cells — and merely common elsewhere, so spastic is the answer. This is why the colours matter more than the total: count the greens in a column before reading its score.",
          },
          {
            target: "custom-ratings",
            title: "Add your own observations",
            body:
              "Below the grid you can record custom ratings — intelligibility, naturalness, efficiency — and write free-text clinical observations that carry through to the summary and the printed report.",
          },
          {
            target: "documentation",
            title: "Take it into the chart",
            body:
              "The clinical summary assembles your findings into text you can copy straight into the medical record. Revise the closing impression to name the neural area, the diagnosis, and your severity estimate.\n\nGenerate PDF Report prints the whole assessment, grid included.",
          },
        ],
      },

      // Smart-phrase scaffolding
      sp: {
        evaluation: "Evaluation: Colorado Motor Speech Framework (CMSF)",
        ratings: "Clinical Ratings",
        selfRating: "Self-Rating",
        intelligibility: "Intelligibility Estimate",
        naturalness: "Naturalness",
        efficiency: "Efficiency",
        observations: "Observations",
        none: "No deviant features noted.",
        differential: "Differential Summary",
        net: "Net",
        impressions: "Overall Impressions",
        impressionsBody:
          "Speech features observed during this evaluation suggest possible involvement of [Neural Area].\nPrimary motor speech disorder classification: [MSD Type].\nPerceptual severity: [No Impairment / Mild / Moderate / Severe / Profound].",
      },
    },
  },

  es: {
    code: "es",
    htmlLang: "es",
    label: "Español (Chile)",
    shortLabel: "ES",
    basePath: "/es",
    data: {
      characteristics: charDataES,
      locations: locDataES,
      tasks: taskDataES,
      custom: customDataES,
      definitions: charTasksES,
      movement: movementES,
      stimuli: stimuliES,
    },
    laterality: {
      "Aspecto general del rostro|Caída de un lado completo de la cara": ["I", "D"],
      "Aspecto general del rostro|Caída de un lado inferior de la cara": ["I", "D"],
      "Labios|Movimientos asimétricos": ["I", "D"],
      "Mandíbula|Desviación de la mandíbula hacia un lado": ["I", "D"],
      "Paladar blando / Velofaringe|Asimetría de paladar": ["I", "D"],
      "Lengua|Desviación hacia un lado en la protrusión": ["I", "D"],
      "Lengua|Debilidad": ["Bilateral", "I", "D"],
      "Lengua|Rango de movimiento limitado": ["Bilateral", "I", "D"],
    },

    ui: {
      edition: "Colorado Motor Speech Framework",
      editionSub: "Adaptación al español de Chile (SPCh)",
      patientName: "Nombre de la persona",
      patientNamePlaceholder: "Escriba el nombre...",
      characteristics: "Características",
      yesNo: "PRESENTE",
      blindMode: "Modo ciego",
      revealResults: "Mostrar resultados",
      methodologyTitle: "Metodología clínica",
      methodologyBody:
        "Administre las tareas de evaluación y marque las características alteradas que observe. Las casillas sin marcar indican características no observadas. Después de terminar se sugiere mostrar el patrón diagnóstico para comparar.",
      quickInstructionsTitle: "Instrucciones rápidas",
      quickInstructionsBody: "Pase el cursor sobre los botones {i} para ver las tareas recomendadas.",
      privacyNote: "Privacidad: los datos permanecen solo en su navegador.",
      keyTitle: "Clave de indicadores diagnósticos",
      keyCommon: "Común",
      keyDistinguishing: "Altamente distintiva",
      keyUnexpected: "Inesperada",
      recommendedTasks: "Tareas recomendadas:",
      definition: "Definición:",
      definitionMissing: "Definición no disponible por ahora.",
      sideLabel: "Lado:",
      colAbbrev: {
        "Flácida": "FLÁC",
        "MNSU": "MNSU",
        "Espástica": "ESPÁS",
        "Hipocinética": "HIPO",
        "Hipercinética": "HIPER",
        "Atáxica": "ATÁX",
        "Apraxia del Habla": "APR",
      },
      mobilePatternTitle: "Su patrón",
      mobilePatternEmpty: "Marque las características observadas y el patrón aparecerá aquí.",
      mobileFeaturesTitle: "Características",
      mobileCheckedCount: "marcadas",
      mobileNetLabel: "Neto",
      mobileLegendHint: "Cada fila muestra cómo esa característica se relaciona con los siete subtipos.",
      mobileIntroTitle: "Cómo funciona en pantallas pequeñas",
      mobileIntroBody: "La matriz completa no cabe en un teléfono o tablet en vertical, por lo que la herramienta se divide en dos: marque abajo las características observadas y luego muestre el patrón diagnóstico para verlas ordenadas por subtipo. Gire a horizontal, o use una pantalla más grande, para ver la matriz completa.",
      mobileTasksLabel: "Tareas",
      blindStep: "Paso 1 de 2",
      blindTitle: "Evaluación sin claves",
      blindBody: "Los indicadores diagnósticos están ocultos, para que el patrón esperado no influya en su evaluación.",
      blindAction: "Mostrar el patrón diagnóstico",
      revealStep: "Paso 2 de 2",
      revealTitle: "Comparación con el marco",
      revealBody: "Cada característica marcada muestra si es común, altamente distintiva o inesperada para cada diagnóstico.",
      revealAction: "Ocultar el patrón y seguir evaluando",
      showAll: "Mostrar todas las filas",
      hideUnchecked: "Ocultar filas sin marcar",
      generatePdf: "Generar informe en PDF",
      observationsPlaceholder: "Observaciones clínicas...",
      scorecard: "Resumen diagnóstico",
      differentialScore: "Puntaje diferencial",
      movementScorecard: "Resumen de movimiento corporal",
      movementScore: "Puntaje de movimiento",
      movementSubtitle: "Observaciones de movimiento corporal",
      movementNote:
        "Nota: las observaciones de movimiento corporal son signos confirmatorios de un trastorno motor del habla. Active Mostrar resultados para ver la correspondencia diagnóstica.",
      summaryTitle: "Resumen clínico",
      summaryHelp:
        "Revise manualmente la descripción diagnóstica final para incluir el área neural, el diagnóstico motor del habla y la estimación de severidad.",
      copySummary: "Copiar resumen",
      copied: "Resumen copiado.",
      fitiPrompt:
        "Para una evaluación articulatoria más detallada, realice la Evaluación Modular FITI",
      stimuliTitle: "Estímulos para la evaluación",
      jumpTo: "Ir a la sección:",
      printStimuli: "Imprimir estímulos",
      clinicianNote: "Nota para el clínico:",
      endOfAssessment: "Fin de la evaluación",

      // Recorrido guiado de la primera visita. Mantener cada paso en una sola
      // idea: se lee con la persona presente.
      tour: {
        eyebrow: "Recorrido guiado",
        stepLabel: "Paso {current} de {total}",
        back: "Atrás",
        next: "Siguiente",
        done: "Comenzar la evaluación",
        skip: "Omitir el recorrido",
        closeLabel: "Cerrar el recorrido",
        reopenLabel: "Recorrido",
        reopenTitle: "Volver a abrir el recorrido",
        // Nombres tal como aparecen en characteristics.es.json. Los tres son
        // altamente distintivos de la disartria espástica.
        demoFeatures: [
          ["Velocidad del Habla", "Velocidad lenta del habla"],
          ["Calidad Vocal y Respiración", "Tensión"],
          ["Expresión emocional", "Afecto pseudobulbar (labilidad emocional)"],
        ],
        demoSkipped:
          "Usted ya tiene características marcadas, así que el ejemplo se describe en lugar de completarse: sus valoraciones quedan intactas.",
        steps: [
          {
            title: "Evalúe primero, compare después",
            body:
              "El CMSF trabaja en dos etapas. Primero usted valora lo que realmente escuchó y observó, sin claves diagnósticas en pantalla. Luego muestra cómo esas características se relacionan con los siete subtipos de trastornos motores del habla.\n\nEste recorrido toma alrededor de un minuto. Puede volver a abrirlo cuando quiera con el botón de la esquina.",
          },
          {
            target: "patient-name",
            title: "Nada de lo que escriba sale de este dispositivo",
            body:
              "Escriba un nombre arriba si le ayuda a identificar la evaluación. Todo permanece en su navegador: sin cuenta, sin envíos, sin almacenamiento en un servidor. Al cerrar la pestaña se borra.",
          },
          {
            target: "feature-check",
            title: "Marque cada característica alterada que observe",
            body:
              "Recorra las características y marque la casilla de cada una que considere presente. Nada se incorpora al patrón hasta que esté marcada.\n\nEn teléfono o tablet las características aparecen como una lista desplazable en lugar de la matriz completa.",
          },
          {
            target: "feature-info",
            title: "Abra la i para ver la definición",
            body:
              "Cada característica tiene un pequeño botón de información al lado. Pase el cursor sobre él en el computador, o tóquelo en teléfono o tablet, para ver qué significa la característica y qué tareas se recomiendan para elicitarla.\n\nPruébelo ahora: el control resaltado sigue funcionando mientras el recorrido está abierto.",
          },
          {
            target: "mode-card",
            title: "Valore primero en modo ciego",
            body:
              "La herramienta se abre en modo ciego, con los indicadores diagnósticos ocultos. Es intencional: ver el patrón esperado mientras valora dificulta juzgar lo que realmente está presente.\n\nTermine sus valoraciones antes de continuar.",
          },
          {
            demo: "fill",
            title: "Un ejemplo: tres características",
            body:
              "Se marcaron tres características por usted, del tipo que podría escuchar en una disartria espástica: velocidad lenta del habla, voz tensa y afecto pseudobulbar.\n\nNada de esto se guarda, y el ejemplo se borra al cerrar el recorrido.",
          },
          {
            demo: "reveal",
            target: "mode-card",
            title: "Muestre el patrón diagnóstico",
            body:
              "Ahora muestre el patrón. Cada característica marcada aparece como común, altamente distintiva o inesperada para cada subtipo, y el resumen calcula un puntaje diferencial para los siete.",
          },
          {
            demo: "hide",
            target: "hide-unchecked",
            title: "Oculte las filas que no marcó",
            body:
              "Esto reduce la matriz a las características que usted marcó, de modo que lee su propio patrón y no la lista completa. Las columnas diagnósticas se mantienen en su lugar.\n\nPresione de nuevo para volver a mostrar todas las filas. En ningún caso se borra nada.",
          },
          {
            target: "scorecard",
            title: "Qué significan los colores y las marcas",
            body:
              "Cada característica marcada se califica para cada subtipo. xx sobre verde es altamente distintiva: apunta con fuerza a ese diagnóstico. x sobre amarillo es común, presente en ese diagnóstico pero también en otros. Una raya sobre rojo es inesperada y resta. Una celda en blanco es neutra.\n\nEl resumen cuenta cada color por columna.",
          },
          {
            target: "scorecard",
            title: "Cómo leer el resultado",
            body:
              "Observe el puntaje diferencial: espástica, MNS unilateral e hipercinética quedan las tres en 3. El puntaje por sí solo no las separa.\n\nLos verdes sí. Las tres características son altamente distintivas de la espástica —las celdas verdes con xx— y solo comunes en las demás, de modo que la respuesta es espástica. Por eso los colores importan más que el total: cuente los verdes de una columna antes de leer su puntaje.",
          },
          {
            target: "custom-ratings",
            title: "Agregue sus propias observaciones",
            body:
              "Bajo la matriz puede registrar valoraciones propias —inteligibilidad, naturalidad, eficiencia— y escribir observaciones clínicas en texto libre, que pasan al resumen y al informe impreso.",
          },
          {
            target: "documentation",
            title: "Llévelo a la ficha clínica",
            body:
              "El resumen clínico reúne sus hallazgos en un texto que puede copiar directamente a la ficha. Revise la impresión final para indicar el área neural, el diagnóstico y su estimación de severidad.\n\nGenerar informe en PDF imprime la evaluación completa, incluida la matriz.",
          },
        ],
      },

      sp: {
        evaluation:
          "Evaluación: Colorado Motor Speech Framework (CMSF) — adaptación al español de Chile",
        adaptation:
          "Contreras Cubillos, S., Salazar Aguayo, A., y Oyarzún Díaz, P. (2026). Colorado Motor Speech Framework — adaptación al español de Chile (CMSF SPCh). Universidad Santo Tomás, Chile. https://cmsf.info/#/es",
        ratings: "Valoraciones clínicas",
        selfRating: "Autoreporte",
        intelligibility: "Estimación de inteligibilidad",
        naturalness: "Naturalidad",
        efficiency: "Eficiencia",
        observations: "Observaciones",
        none: "No se observaron características desviadas.",
        differential: "Resumen diferencial",
        net: "Neto",
        impressions: "Impresión general",
        impressionsBody:
          "Las características del habla observadas sugieren un posible compromiso de [área neural].\nClasificación principal del trastorno motor del habla: [tipo].\nSeveridad perceptual: [sin compromiso / leve / moderada / severa / profunda].",
      },
    },
  },
};

export const DEFAULT_LANG = "en";

export function getLang(code) {
  return LANGS[code] || LANGS[DEFAULT_LANG];
}

// Rows are keyed by "Group|Feature" rather than by feature name alone.
// Two sections legitimately share a feature name (e.g. "Limited range of
// motion" appears under both Lips and Jaw), and keying on the name alone made
// ticking one silently tick the other and double-count the score.
export const rowKey = (group, name) => `${group}|${name}`;

// Definitions are looked up by the namespaced key first, then by bare name so
// the existing English definition file keeps working unchanged.
export function lookupDefinition(definitions, group, name) {
  // An asterisk on a feature name used to flag "record a side". That convention
  // was removed from both editions in October 2026 — it was never explained to
  // the user anywhere, and ticking the box reveals the side picker by itself.
  // The strip-trailing-asterisk fallback stays as a safety net for any data
  // still carrying one.
  const bare = name.replace(/\*+$/, "").trim();
  return (
    definitions[rowKey(group, name)] ||
    definitions[rowKey(group, bare)] ||
    definitions[name] ||
    definitions[bare] ||
    null
  );
}

// Returns the side options for a feature, or null if it isn't a lateralised item.
export function lookupLaterality(lang, group, name) {
  return (lang.laterality || {})[rowKey(group, name)] || null;
}
