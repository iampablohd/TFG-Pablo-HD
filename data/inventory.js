window.REPOSITORY_DATA = {
  summary: {
    totalFiles: 1917,
    excel: 813,
    png: 795,
    mat: 244,
    fig: 63,
    sourceRoot: "C:/Users/2face/OneDrive - Universidad de Castilla-La Mancha/Escritorio/Codex/TFGPAblo1312/Excel de IndiCom/Repositorio Ensayos"
  },
  blocks: [
    { name: "Repetitividad", count: 457, description: "Figuras y comprobaciones de estabilidad por combustible y modo." },
    { name: "INDICADOS", count: 345, description: "Presion, ROHR, MFB, CA10/50/90 e indicadores termodinamicos." },
    { name: "1. TFG RESULTS", count: 290, description: "Resultados finales preparados para memoria y anexos." },
    { name: "comprobaciones Repetitvidad", count: 227, description: "Verificaciones auxiliares de repetitividad." },
    { name: "CRANK ANGLE OVERLAPING", count: 207, description: "Solapes de curvas en angulo de ciguenal." },
    { name: "CYCLE BASE", count: 206, description: "Hojas base por ciclo y ensayo." },
    { name: "CRANK ANGLE", count: 98, description: "Volumen y variables referenciadas a angulo de ciguenal." },
    { name: "IMEP", count: 71, description: "Presion media efectiva indicada por combustible." },
    { name: "Inca", count: 19, description: "Exportaciones INCA seleccionadas." }
  ],
  gallery: [
    {
      title: "Banco YD22",
      caption: "Motor diesel ligero de automocion acoplado a freno dinamometrico.",
      image: "assets/img/banco-yd22.png"
    },
    {
      title: "Radar frente a diesel",
      caption: "Desviacion porcentual por modo y combustible alternativo.",
      image: "assets/img/radar-desviacion.png"
    },
    {
      title: "INCA diesel",
      caption: "Senal CAO e inyeccion equivalente por modo representativo.",
      image: "assets/img/inca-diesel.png"
    },
    {
      title: "ROHR y MFB",
      caption: "Tasa de liberacion de calor y fraccion de masa quemada.",
      image: "assets/img/mfb-ai-modo-a.png"
    },
    {
      title: "Consumo especifico",
      caption: "Medias y dispersion para comparacion energetica.",
      image: "assets/img/consumo-especifico.png"
    },
    {
      title: "IMEP",
      caption: "Presion media efectiva indicada en los modos ensayados.",
      image: "assets/img/imep-medias.png"
    }
  ],
  datasets: [
    {
      name: "Diesel - modo A",
      fuel: "DIESEL",
      mode: "A",
      block: "CYCLE BASE",
      files: "DIESEL_1000_10nm_25072025_Punto4_A_1/2/3.xlsx",
      description: "Referencia diesel a 1000 rpm y 10 Nm para normalizacion de resultados.",
      route: "CYCLE BASE"
    },
    {
      name: "Diesel - modo C",
      fuel: "DIESEL",
      mode: "C",
      block: "CYCLE BASE",
      files: "DIESEL_2400_10nm_25072025_Punto3_C_*.xlsx",
      description: "Condicion de alta velocidad y baja carga usada en comparativas.",
      route: "CYCLE BASE"
    },
    {
      name: "Diesel - modo E",
      fuel: "DIESEL",
      mode: "E",
      block: "CYCLE BASE",
      files: "DIESEL_1700_60nm_25072025_Punto2_E_*.xlsx",
      description: "Punto intermedio de regimen y par para validacion de indicadores.",
      route: "CYCLE BASE"
    },
    {
      name: "Diesel - modo G",
      fuel: "DIESEL",
      mode: "G",
      block: "CYCLE BASE",
      files: "DIESEL_1000_110nm_25072025_Punto5_G_*.xlsx",
      description: "Baja velocidad y alta carga para estudiar dosado y rendimiento.",
      route: "CYCLE BASE"
    },
    {
      name: "Diesel - modo I",
      fuel: "DIESEL",
      mode: "I",
      block: "INDICADOS",
      files: "Repetitividad_DIESEL_ModoI_TDC289p9_FIG*.png",
      description: "Alta velocidad y alta carga con figuras de repetitividad e indicados.",
      route: "INDICADOS/DIESEL"
    },
    {
      name: "Jet A1 - modo A",
      fuel: "JET_A1",
      mode: "A",
      block: "Repetitividad",
      files: "JET_A1_1000_10nm_11092025_Punto4_A_FIG*.png",
      description: "Repetitividad de Jet A1 frente a la referencia diesel.",
      route: "Repetitividad"
    },
    {
      name: "Jet A1 - modo C",
      fuel: "JET_A1",
      mode: "C",
      block: "Repetitividad",
      files: "JET_A1_2400_10nm_11092025_Punto3_C_FIG*.png",
      description: "Comparacion a 2400 rpm y 10 Nm con curvas de presion y dispersion.",
      route: "Repetitividad"
    },
    {
      name: "Jet A1 - modo I",
      fuel: "JET_A1",
      mode: "I",
      block: "Repetitividad",
      files: "JET_A1_2400_110nm_11092025_punto6_I_FIG*.png",
      description: "Ensayo de carga alta para diagnostico de combustion del queroseno fosil.",
      route: "Repetitividad"
    },
    {
      name: "HVO-Jet A1 NC46 - modo A",
      fuel: "HVO-JETA1_NC46",
      mode: "A",
      block: "INDICADOS",
      files: "HVO-JETA1_NC46_Pruebas_1000_10nm_100925_punto_4_A_*",
      description: "Mezcla NC46 en modo A con datos indicados y repetitividad.",
      route: "INDICADOS/HVO-JETA1_NC46"
    },
    {
      name: "HVO-Jet A1 NC46 - modo I",
      fuel: "HVO-JETA1_NC46",
      mode: "I",
      block: "Repetitividad",
      files: "HVO-JETA1_NC46_Pruebas_2400_110nm_100925_punto_6_I_FIG*.png",
      description: "Alta carga para mezcla NC46.",
      route: "Repetitividad"
    },
    {
      name: "HVO-Jet A1 NC51 - modo C",
      fuel: "HVO-JETA1_NC51",
      mode: "C",
      block: "Repetitividad",
      files: "HVO-JetA1_NC51_2400_10nm_090925_punto3_C_FIG*.png",
      description: "Mezcla NC51 en alta velocidad y baja carga.",
      route: "Repetitividad"
    },
    {
      name: "HVO-Jet A1 NC51 - modo G",
      fuel: "HVO-JETA1_NC51",
      mode: "G",
      block: "Repetitividad",
      files: "HVO-JetA1_NC51_1000_110nm_090925_punto5_G_FIG*.png",
      description: "Mezcla NC51 a carga elevada con control de repetitividad.",
      route: "Repetitividad"
    },
    {
      name: "HVO-Jet A1 NC56 - modo A",
      fuel: "HVO-JETA1_NC56",
      mode: "A",
      block: "Repetitividad",
      files: "HVO-JETA1_NC56_1000_10nm_050925_punto4_A_FIG*.png",
      description: "Mezcla NC56 para comparacion de baja carga.",
      route: "Repetitividad"
    },
    {
      name: "HVO-Jet A1 NC56 - modo I",
      fuel: "HVO-JETA1_NC56",
      mode: "I",
      block: "Repetitividad",
      files: "HVO-JETA1_NC56_2400_110nm_050925_punto6_I_FIG*.png",
      description: "Mezcla NC56 en condicion de maxima potencia del mapa ensayado.",
      route: "Repetitividad"
    },
    {
      name: "INCA - inyeccion y mezcla",
      fuel: "MULTI",
      mode: "Global",
      block: "1. TFG RESULTS",
      files: "Figura_01_magnitudes_inyeccion_ref_diesel.png; INCA_inyeccion_mezcla_valores_representados.xlsx",
      description: "Magnitudes de inyeccion, aire disponible, EGR y relaciones con mezcla.",
      route: "1. TFG RESULTS/INCA/2_INYECCION_Y_FORMACION_MEZCLA"
    },
    {
      name: "Heat release",
      fuel: "MULTI",
      mode: "A-C-E-G-I",
      block: "1. TFG RESULTS",
      files: "ROHR, MFB, CA10, CA50, CA90",
      description: "Resultados de combustion por modo y combustible.",
      route: "1. TFG RESULTS/HEAT RELEASE"
    },
    {
      name: "Radar de desviacion",
      fuel: "MULTI",
      mode: "A-C-E-G-I",
      block: "1. TFG RESULTS",
      files: "Radar_desviacion_vs_diesel_todos_los_modos.png",
      description: "Resumen de desviaciones porcentuales frente a diesel por modo.",
      route: "1. TFG RESULTS/Radar_Charts"
    },
    {
      name: "IMEP por combustible",
      fuel: "MULTI",
      mode: "A-C-E-G-I",
      block: "IMEP",
      files: "IMEP_*.mat",
      description: "Matrices MATLAB agrupadas por combustible para presion media efectiva indicada.",
      route: "IMEP"
    }
  ]
};
