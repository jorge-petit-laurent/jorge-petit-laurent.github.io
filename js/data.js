/* Content for the interior plates (windows) + the "Archivo" index, in both languages (first person).
   Static sections live in index.html (Spanish) and their English strings in I18N_EN below. */

function li(urn){
  return '<iframe src="https://www.linkedin.com/embed/feed/update/' + urn +
         '?collapsed=1" height="565" width="504" frameborder="0" allowfullscreen="" loading="lazy" title="LinkedIn"></iframe>';
}
function yt(id){
  return '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
         '" style="aspect-ratio:16/9;height:auto" frameborder="0" allow="encrypted-media; picture-in-picture" allowfullscreen="" loading="lazy" title="YouTube"></iframe>';
}
function ig(path){
  return '<iframe src="https://www.instagram.com/' + path +
         '/embed/" height="620" frameborder="0" scrolling="no" loading="lazy" title="Instagram"></iframe>';
}
var LI_ACTIVITY = 'https://www.linkedin.com/in/jorge-petit-laurent/recent-activity/all/';
var LI_CEREMONY = 'https://www.linkedin.com/posts/jorge-petit-laurent_la-semana-pasada-fue-mi-ceremonia-de-titulaci%C3%B3n-ugcPost-7536070027549155328-RMMv';

var CARD_DATA = {

  /* ---------- Featured (opened from the main sections) ---------- */
  sherpas: {
    es: { tag:'Jul 2025 – presente · remoto', title:'Climate Mitigation & Data Engineer en Sherpas',
      body:'Sherpas es una consultora de mercados de carbono bajo el Artículo 6 del Acuerdo de París. Fundé su área de datos y construí desde cero SEN Energy Data (sen.sherpas.net), la plataforma en la nube (BigQuery, Cloud Run, Neo4j) con la que el equipo trabaja los datos del Coordinador Eléctrico Nacional y que, mediante un servidor MCP, se conecta con el asistente de IA de cada usuario.\n\nSobre ella corre la metodología de reducción de emisiones para baterías (BESS), que simula el despacho hora a hora del SEN y hoy respalda doce proyectos, cerca de 1,3 GW.\n\nEn 2026 Sherpas estructuró la primera autorización mundial de un BESS bajo el Artículo 6.2: 228 MW de baterías de litio en Atacama, junto a Colbún y financiados por la Fundación KliK de Suiza.',
      links:[
        {label:'sherpas.net', url:'https://www.sherpas.net/'},
        {label:'SEN Energy Data (sen.sherpas.net)', url:'https://sen.sherpas.net'},
        {label:'GitHub de Sherpas', url:'https://github.com/sheraspetitlaurent'},
        {label:'Hito: primera autorización mundial de un BESS bajo el Art. 6.2', url:'https://www.linkedin.com/posts/sherpas-net_authorisation-switzerland-chile-activity-7447641698295406592-yilI'},
        {label:'Sherpas en 2025: cultura de equipo', url:'https://www.linkedin.com/posts/sherpas-net_celebrating-2025-by-living-up-to-our-name-activity-7414372535972036609-Sfsd'}
      ] },
    en: { tag:'Jul 2025 – present · remote', title:'Climate Mitigation & Data Engineer at Sherpas',
      body:'Sherpas is a carbon-markets consultancy working under Article 6 of the Paris Agreement. I founded its data area and built SEN Energy Data (sen.sherpas.net) from scratch: the cloud platform (BigQuery, Cloud Run, Neo4j) the team uses to work with data from Chile\'s National Electric Coordinator, which connects to each user\'s own AI assistant through an MCP server.\n\nOn top of it runs the emission-reduction methodology for battery storage (BESS), which simulates dispatch of the national grid hour by hour and now supports twelve projects, about 1.3 GW.\n\nIn 2026 Sherpas structured the world\'s first BESS authorization under Article 6.2: 228 MW of lithium-ion batteries in Atacama, with Colbún and financed by Switzerland\'s KliK Foundation.',
      links:[
        {label:'sherpas.net', url:'https://www.sherpas.net/'},
        {label:'SEN Energy Data (sen.sherpas.net)', url:'https://sen.sherpas.net'},
        {label:'Sherpas GitHub', url:'https://github.com/sheraspetitlaurent'},
        {label:"Milestone: world's first BESS authorization under Art. 6.2", url:'https://www.linkedin.com/posts/sherpas-net_authorisation-switzerland-chile-activity-7447641698295406592-yilI'},
        {label:'Sherpas in 2025: team culture', url:'https://www.linkedin.com/posts/sherpas-net_celebrating-2025-by-living-up-to-our-name-activity-7414372535972036609-Sfsd'}
      ] },
    embed_html: li('urn:li:activity:7447641698295406592') + li('urn:li:activity:7414372535972036609')
  },

  paper: {
    es: { tag:'Int. Journal of Climatology · 2026', title:'El futuro de las olas de calor en Chile',
      body:'"The future of atmospheric heatwaves in Chile projected by a regional climate model", publicado en el International Journal of Climatology. Usé el modelo climático regional CNRM-ALADIN (12,5 km) con temperaturas corregidas por mapeo cuantílico para proyectar duración, intensidad y magnitud de las olas de calor en Chile bajo dos escenarios de altas emisiones. En Santiago, hacia 2080 la temporada cálida se alarga 90 %; a nivel país, el riesgo de eventos extremos crece más en duración y magnitud que en intensidad, con un punto crítico en el valle central.\n\nQué hice: usé el modelo CNRM-ALADIN (12,5 km y 91 niveles verticales) bajo SSP5-8.5 como escenario principal y SSP3-7.0 en el material suplementario. Corregí el sesgo de las temperaturas con mapeo cuantílico no sesgado (UQM) contra CR2MET y analicé las temporadas cálida y fría en La Serena, Santiago y Concepción.\n\nSantiago: hacia 2080 la temporada cálida va de fines de noviembre a comienzos de abril, un 90 % más larga, y el período de olas de calor crece 7,8 días por década. Entre 2050–2080 y 1980–2010 la frecuencia de olas de calor sube 32 %; las más largas superan los 50 días, son hasta 3 °C más intensas y su magnitud es 120 % mayor. La ola más intensa de cada año sería 18 % más intensa y de 2,8 veces la magnitud.\n\nTodo el país (Figura 10): duración y magnitud aumentan más que la intensidad, con un punto crítico en el valle central y riesgo relativo superior a 17 en magnitud y duración. Las olas de calor de 10 días o más serían unas 54, 21 y 12 veces más frecuentes en Concepción, Santiago y La Serena, y olas tan severas como las de las temporadas de incendios de 2012, 2016/17 y 2019, de 3 a 6 veces más frecuentes.\n\nAlcance: es un solo modelo regional forzado por un solo modelo global, así que los resultados sirven como prueba de estrés para escenarios de altas emisiones.',
      links:[{label:'Artículo (DOI 10.1002/joc.70567)', url:'https://doi.org/10.1002/joc.70567'},{label:'Explorador de Olas de Calor (olasdecalor.dataobservatory.net)', url:'https://olasdecalor.dataobservatory.net'},{label:'ORCID', url:'https://orcid.org/0009-0006-2945-610X'}] },
    en: { tag:'Int. Journal of Climatology · 2026', title:'The future of heatwaves in Chile',
      body:'"The future of atmospheric heatwaves in Chile projected by a regional climate model", published in the International Journal of Climatology. I used the CNRM-ALADIN regional climate model (12.5 km) with quantile-mapped temperatures to project heat-wave duration, intensity and magnitude in Chile under two high-emission scenarios. In Santiago, the warm season lengthens by 90 % by 2080; nationwide, the risk of extreme events grows more in duration and magnitude than in intensity, with a hot spot in the central valley.\n\nWhat I did: I used the CNRM-ALADIN model (12.5 km, 91 vertical levels) with SSP5-8.5 as the main scenario and SSP3-7.0 in the supplementary material. I bias-corrected temperatures with unbiased quantile mapping (UQM) against CR2MET and analysed the warm and cold seasons in La Serena, Santiago and Concepción.\n\nSantiago: by 2080 the warm season runs from late November to early April, 90 % longer, and the heat-wave period grows by 7.8 days per decade. Between 2050–2080 and 1980–2010 heat-wave frequency rises 32 %; the longest exceed 50 days, are up to 3 °C more intense and have a magnitude 120 % greater. The most intense heat wave of each year would be 18 % more intense and 2.8 times the magnitude.\n\nNationwide (Figure 10): duration and magnitude rise more than intensity, with a hot spot in the central valley and relative risk above 17 in magnitude and duration. Heat waves of 10 days or more would be about 54, 21 and 12 times more frequent in Concepción, Santiago and La Serena, and heat waves as severe as those of the 2012, 2016/17 and 2019 wildfire seasons 3 to 6 times more frequent.\n\nScope: it is a single regional model driven by a single global model, so the results work as a stress test for high-emission scenarios.',
      links:[{label:'Paper (DOI 10.1002/joc.70567)', url:'https://doi.org/10.1002/joc.70567'},{label:'Heatwave Explorer (olasdecalor.dataobservatory.net)', url:'https://olasdecalor.dataobservatory.net'},{label:'ORCID', url:'https://orcid.org/0009-0006-2945-610X'}] },
    photos:['assets/images/paper-fig10.webp','assets/images/paper-figure.webp']
  },

  eeeic: {
    es: { tag:'Lisboa · 29 de junio de 2026', title:'IEEE EEEIC 2026, Lisboa',
      body:'Presenté oralmente y en persona "Substation-Level Heat-Wave Vulnerability of the Chilean Grid Under Global Warming" en el 26° IEEE EEEIC & I&CPS Europe. Es coautoría con Cristian Martínez-Villalobos (UAI) y Katerina Goubanova (CEAZA), en la sesión SS13 sobre gemelos digitales para sistemas eléctricos resilientes. Es el resultado directo de mi tesis de magíster.',
      links:[{label:'Artículo en IEEE Xplore (DOI)', url:'https://doi.org/10.1109/EEEIC/ICPSEurope69405.2026.11840800'}] },
    en: { tag:'Lisbon · 29 June 2026', title:'IEEE EEEIC 2026, Lisbon',
      body:'I gave an oral, in-person presentation of "Substation-Level Heat-Wave Vulnerability of the Chilean Grid Under Global Warming" at the 26th IEEE EEEIC & I&CPS Europe. It is co-authored with Cristian Martínez-Villalobos (UAI) and Katerina Goubanova (CEAZA), in session SS13 on digital twins for resilient power systems. It is the direct result of my MSc thesis.',
      links:[{label:'Paper on IEEE Xplore (DOI)', url:'https://doi.org/10.1109/EEEIC/ICPSEurope69405.2026.11840800'}] },
    photos:['assets/images/eeeic-photo.webp','assets/images/lisbon-talk.webp','assets/images/lisbon-banner.webp','assets/images/lisbon-group.webp']
  },

  thesis: {
    es: { tag:'Magíster en Ciencia de Datos · UAI', title:'Tesis: olas de calor y demanda eléctrica',
      body:'"Efectos de las olas de calor en la demanda eléctrica en Chile bajo cambio climático". Estimé la sensibilidad de la demanda a las olas de calor en 397 subestaciones del SEN, cruzando proyecciones climáticas horarias (12,5 km) con retiros de energía por barra y cliente entre 2017 y 2025. Ajusté 2.529 modelos aditivos generalizados (R, mgcv) en el clúster HPC de la facultad: la respuesta térmica difiere entre macrozonas y entre clientes regulados y libres, y el impacto se concentra en eventos extremos y en el Norte Grande, algo que un análisis agregado nacional no revela. La defendí en agosto de 2026 con nota 7,0. Fue financiada por el Fondo FEI de la UAI (2025) y la Beca Tesis de Data Observatory (2025–2026), donde presenté avances en la Sesión DO Science de noviembre de 2025.',
      links:[{label:'Explorador de Olas de Calor (olasdecalor.dataobservatory.net)', url:'https://olasdecalor.dataobservatory.net'}] },
    en: { tag:'MSc in Data Science · UAI', title:'Thesis: heatwaves and electricity demand',
      body:'"Effects of heat waves on electricity demand in Chile under climate change". I estimated the sensitivity of demand to heat waves at 397 substations of the national grid, combining hourly climate projections (12.5 km) with energy withdrawals by busbar and customer from 2017 to 2025. I fitted 2,529 generalized additive models (R, mgcv) on the faculty\'s HPC cluster: the thermal response differs across macro-zones and between regulated and free customers, and the impact concentrates in extreme events and in the Norte Grande region, which a national aggregate analysis does not reveal. I defended it in August 2026 with a 7.0. It was funded by UAI\'s FEI Research Grant (2025) and the Data Observatory Thesis Grant (2025–2026), where I presented progress at the DO Science Session in November 2025.',
      links:[{label:'Heatwave Explorer (olasdecalor.dataobservatory.net)', url:'https://olasdecalor.dataobservatory.net'}] },
    embed_html: li('urn:li:ugcPost:7398827399653560320')
  },

  defense: {
    es: { tag:'Ago–Dic 2026 · Universidad Adolfo Ibáñez', title:'Titulación: tres títulos, una tesis y Premio Adolfo Ibáñez Boggiano',
      body:'En agosto de 2026 defendí mi tesis para los títulos de Ingeniería Civil en Energía, Ingeniería Civil Industrial y Magíster en Ciencia de Datos, todos con la nota máxima, 7,0. Las notas finales de las carreras fueron 6,40 en Ingeniería en Energía y 6,51 en el magíster. Estudié con la Beca de Excelencia Académica (2021–2026) y la Beca de Honor Académico (2022–2025).\n\nEn la ceremonia de titulación de diciembre de 2026 recibí el Premio Adolfo Ibáñez Boggiano, que destaca la trayectoria académica y representar los valores de la universidad.',
      links:[{label:'Publicación sobre la ceremonia y el premio (LinkedIn)', url:LI_CEREMONY}] },
    en: { tag:'Aug–Dec 2026 · Universidad Adolfo Ibáñez', title:'Graduation: three degrees, one thesis and Adolfo Ibáñez Boggiano Award',
      body:'In August 2026 I defended my thesis for the degrees of Civil Engineering in Energy, Civil Industrial Engineering and MSc in Data Science, all with the maximum grade, 7.0. Final grades were 6.40 in Energy Engineering and 6.51 in the MSc. I studied on the Academic Excellence Scholarship (2021–2026) and the Academic Honor Scholarship (2022–2025).\n\nAt the December 2026 graduation ceremony I received the Adolfo Ibáñez Boggiano Award, recognizing academic trajectory and embodying the university\'s values.',
      links:[{label:'LinkedIn post on the ceremony and award', url:LI_CEREMONY}] },
    photos:['assets/images/ceremony-award.webp','assets/images/ceremony-group.webp','assets/images/defense-family.webp','assets/images/graduation-photo.webp'],
    embed_html: li('urn:li:ugcPost:7536070027549155328')
  },

  about: {
    es: { tag:'Sobre mí', title:'Del sur rural de Chile a la red eléctrica nacional',
      body:'Crecí en el campo, cerca de Osorno, y de ahí viene mi interés por el medioambiente. Durante Ingeniería en Energía, un taller de investigación dirigida con el profesor Cristian Martínez-Villalobos me acercó a la ciencia del clima y a una afinidad natural por los datos.\n\nEn vez de elegir entre energía y datos, sumé un magíster en Ciencia de Datos a mis títulos de ingeniería para trabajar un mismo problema con mejores herramientas: cómo el cambio climático tensiona la red eléctrica chilena, y qué pueden hacer el almacenamiento y los buenos datos al respecto.',
      links:[{label:'LinkedIn', url:'https://www.linkedin.com/in/jorge-petit-laurent'},{label:'ORCID', url:'https://orcid.org/0009-0006-2945-610X'}] },
    en: { tag:'About me', title:'From rural southern Chile to the national grid',
      body:'I grew up in the countryside near Osorno, and that is where my interest in the environment comes from. During my Energy Engineering degree, a directed-research workshop with Professor Cristian Martínez-Villalobos introduced me to climate science and to a natural affinity for data.\n\nInstead of choosing between energy and data, I added an MSc in Data Science to my engineering degrees to work on one problem with better tools: how climate change stresses the Chilean grid, and what storage and good data can do about it.',
      links:[{label:'LinkedIn', url:'https://www.linkedin.com/in/jorge-petit-laurent'},{label:'ORCID', url:'https://orcid.org/0009-0006-2945-610X'}] }
  },

  /* ---------- Press ---------- */
  press_metro: { year:'2026', cats:'press research', icon:'mic', c1:'#E2574C', c2:'#E8A23D',
    es: { tag:'Nov 2026 · La Metro TV', title:'Olas de calor en "El Poder de Ecoactuar"',
      body:'El 21 de noviembre de 2026 conversé sobre nuestro estudio de olas de calor en "El Poder de Ecoactuar", el programa de La Metro TV conducido por Gianfranco Marcone y Daniela Seguel sobre los desafíos ambientales de Chile. El capítulo se tituló "¿Más calor en Chile?".',
      links:[
        {label:'Ver en YouTube', url:'https://www.youtube.com/watch?v=ROP3i4QKop4'},
        {label:'Leer el artículo', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    en: { tag:'Nov 2026 · La Metro TV', title:'Heat waves on "El Poder de Ecoactuar"',
      body:'On 21 November 2026 I talked about our heat-wave study on "El Poder de Ecoactuar", a La Metro TV programme hosted by Gianfranco Marcone and Daniela Seguel about Chile\'s environmental challenges. The episode was titled "More heat in Chile?" (in Spanish).',
      links:[
        {label:'Watch on YouTube', url:'https://www.youtube.com/watch?v=ROP3i4QKop4'},
        {label:'Read the paper', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    embed_html: yt('ROP3i4QKop4')
  },
  press_uai: { year:'2026', cats:'press research', icon:'press', c1:'#3DAA68', c2:'#E2574C',
    es: { tag:'Nov 2026 · Instagram, Ingeniería UAI', title:'Mi pasantía en Calabria en "Ingeniería y Ciencias por el Mundo"',
      body:'El 18 de noviembre de 2026, la Facultad de Ingeniería y Ciencias de la UAI publicó un reel sobre mi pasantía de investigación en la Università della Calabria, Italia, como ejemplo de las pasantías internacionales de la facultad: una oportunidad para avanzar mi tesis sobre cómo el cambio climático afecta el uso de energía en Chile.',
      links:[{label:'Ver en Instagram', url:'https://www.instagram.com/reel/Df4mr6txDNq/'}] },
    en: { tag:'Nov 2026 · Instagram, UAI Engineering', title:'My Calabria research stay in "Engineering and Science around the World"',
      body:'On 18 November 2026, UAI\'s Faculty of Engineering and Science posted a reel about my research stay at the University of Calabria, Italy, as an example of the faculty\'s international internships: a chance to advance my thesis on how climate change affects energy use in Chile.',
      links:[{label:'View on Instagram', url:'https://www.instagram.com/reel/Df4mr6txDNq/'}] },
    embed_html: ig('reel/Df4mr6txDNq')
  },
  press_sur: { year:'2026', cats:'press research', icon:'press', c1:'#2D5FA8', c2:'#E2574C',
    es: { tag:'Nov 2026 · Diarios locales del sur', title:'El estudio de olas de calor en la red de diarios locales del sur',
      body:'Una red de diarios locales del sur de Chile publicó el 12 de noviembre de 2026 la nota "Estudio predice que las olas de calor en Chile podrían extenderse por más de seis meses al año hacia el 2080", sobre nuestro artículo en el International Journal of Climatology. Apareció en los diarios de Puerto Montt, Valdivia, Panguipulli, Lanco, Paillaco, Río Bueno y San José, con declaraciones mías como autor principal y de Cristian Martínez-Villalobos.',
      links:[
        {label:'Diario de Puerto Montt', url:'https://www.diariodepuertomontt.cl/noticia/actualidad/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Valdivia', url:'https://www.diariodevaldivia.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Panguipulli', url:'https://www.diariodepanguipulli.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Lanco', url:'https://www.diariolanco.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Paillaco', url:'https://www.diariopaillaco.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Río Bueno', url:'https://www.diarioriobueno.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de San José', url:'https://www.diariosanjose.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Leer el artículo', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    en: { tag:'Nov 2026 · Local newspapers, southern Chile', title:'The heat-wave study in a network of southern local newspapers',
      body:'A network of local newspapers in southern Chile published on 12 November 2026 the story "Study predicts heat waves in Chile could last more than six months a year by 2080", about our paper in the International Journal of Climatology. It ran in the papers of Puerto Montt, Valdivia, Panguipulli, Lanco, Paillaco, Río Bueno and San José, with quotes from me as lead author and from Cristian Martínez-Villalobos.',
      links:[
        {label:'Diario de Puerto Montt', url:'https://www.diariodepuertomontt.cl/noticia/actualidad/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Valdivia', url:'https://www.diariodevaldivia.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Panguipulli', url:'https://www.diariodepanguipulli.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Lanco', url:'https://www.diariolanco.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Paillaco', url:'https://www.diariopaillaco.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de Río Bueno', url:'https://www.diarioriobueno.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Diario de San José', url:'https://www.diariosanjose.cl/noticia/yopublicocl/2026/11/estudio-predice-que-las-olas-de-calor-en-chile-podran-extenderse-por-ms-de-seis-meses-al-ao-hacia-el-2080'},
        {label:'Read the paper', url:'https://doi.org/10.1002/joc.70567'}
      ] }
  },
  press_eldia: { year:'2026', cats:'press research', icon:'press', c1:'#2D5FA8', c2:'#E8A23D',
    es: { tag:'Nov 2026 · La Serena y Coquimbo', title:'El estudio de olas de calor en Diario El Día',
      body:'Diario El Día, de La Serena y Coquimbo, publicó en su edición impresa del 12 de noviembre de 2026 una nota sobre nuestro artículo en el International Journal of Climatology, que proyecta cómo cambiarán las olas de calor en Chile durante este siglo, con foco en La Serena, Santiago y Concepción.',
      links:[
        {label:'Edición digital del 12 de noviembre', url:'https://papeldigital.eldia.la/visor/3399'},
        {label:'Leer el artículo', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    en: { tag:'Nov 2026 · La Serena and Coquimbo', title:'The heat-wave study in Diario El Día',
      body:'Diario El Día, the newspaper of La Serena and Coquimbo, ran a story in its 12 November 2026 print edition about our paper in the International Journal of Climatology, which projects how heat waves in Chile will change this century, focusing on La Serena, Santiago and Concepción.',
      links:[
        {label:'Digital edition, 12 November', url:'https://papeldigital.eldia.la/visor/3399'},
        {label:'Read the paper', url:'https://doi.org/10.1002/joc.70567'}
      ] }
  },

  press_do: { year:'2026', cats:'press research', icon:'press', c1:'#5B8DEF', c2:'#E8A23D',
    es: { tag:'Nov 2026 · Instagram, Data Observatory', title:'Data Observatory difunde el estudio de olas de calor',
      body:'El 9 de noviembre de 2026, Data Observatory publicó un post sobre nuestro artículo en el International Journal of Climatology: las olas de calor en Chile podrían durar más hacia fines de siglo y, en Santiago, las que hoy ocurren cerca de una vez por década podrían ser hasta 20 veces más frecuentes. Destacó que la investigación nació de mi tesis de magíster, hecha en colaboración con Data Observatory.',
      links:[
        {label:'Ver en Instagram', url:'https://www.instagram.com/p/DfhmtB7oKfi/'},
        {label:'Leer el artículo', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    en: { tag:'Nov 2026 · Instagram, Data Observatory', title:'Data Observatory shares the heat-wave study',
      body:'On 9 November 2026, Data Observatory posted about our paper in the International Journal of Climatology: heat waves in Chile could last longer by the end of the century and, in Santiago, those that now happen about once a decade could become up to 20 times more frequent. It highlighted that the research grew out of my MSc thesis, done in collaboration with Data Observatory.',
      links:[
        {label:'View on Instagram', url:'https://www.instagram.com/p/DfhmtB7oKfi/'},
        {label:'Read the paper', url:'https://doi.org/10.1002/joc.70567'}
      ] },
    embed_html: ig('p/DfhmtB7oKfi')
  },

  /* ---------- Archive (reverse-chronological) ---------- */
  olasdecalor: { year:'2026', cats:'research data', icon:'heatwave', c1:'#D9534F', c2:'#E8A23D',
    es: { tag:'Plataforma interactiva · Data Observatory · 2026', title:'Explorador de Olas de Calor',
      body:'Motivado por mi tesis de magíster, la Beca Tesis en Data Observatory y el artículo publicado en el International Journal of Climatology, creé y desarrollé junto al equipo de Data Observatory esta plataforma abierta para explorar proyecciones climáticas comuna por comuna en Chile continental. Compara 1980–2010 frente a 2050–2080 (SSP3-7.0 y SSP5-8.5) con simulaciones CNRM-ALADIN (12,5 km) corregidas contra CR2MET v2.5 (UQM), mostrando frecuencia, duración, intensidad, magnitud, estacionalidad y razón de riesgo.\n\nDesarrollada junto a Data Observatory (Alejandro Antilao, Mauricio Leiva y Carol Sepúlveda) y el equipo científico integrado por Cristian Martínez-Villalobos, Katerina Goubanova, Cristián Chadwick y Pierre Nabat.',
      links:[
        {label:'Abrir Explorador de Olas de Calor', url:'https://olasdecalor.dataobservatory.net'},
        {label:'Ir al mapa interactivo (/explorador)', url:'https://olasdecalor.dataobservatory.net/explorador'},
        {label:'Metodología y equipo (/acerca-de)', url:'https://olasdecalor.dataobservatory.net/acerca-de'}
      ] },
    en: { tag:'Interactive platform · Data Observatory · 2026', title:'Heatwave Explorer',
      body:'Motivated by my MSc thesis, the Data Observatory Thesis Grant and the paper published in the International Journal of Climatology, I created and developed this open platform with Data Observatory to explore climate projections commune by commune across continental Chile. It compares 1980–2010 against 2050–2080 (SSP3-7.0 and SSP5-8.5) using 12.5 km CNRM-ALADIN simulations bias-corrected against CR2MET v2.5 (UQM), showing frequency, duration, intensity, magnitude, seasonality and risk ratio.\n\nBuilt with Data Observatory\'s engineering team (Alejandro Antilao, Mauricio Leiva and Carol Sepúlveda) and the scientific team of Cristian Martínez-Villalobos, Katerina Goubanova, Cristián Chadwick and Pierre Nabat.',
      links:[
        {label:'Open Heatwave Explorer', url:'https://olasdecalor.dataobservatory.net'},
        {label:'Go to interactive map (/explorador)', url:'https://olasdecalor.dataobservatory.net/explorador'},
        {label:'Methodology and team (/acerca-de)', url:'https://olasdecalor.dataobservatory.net/acerca-de'}
      ] },
    photos:['assets/images/olasdecalor-explorer.webp']
  },
  premio_aib: { year:'2026', cats:'awards', icon:'graduation', c1:'#1B2A52', c2:'#E8C76B',
    es: { tag:'Dic 2026 · Facultad de Ingeniería y Ciencias UAI', title:'Premio Adolfo Ibáñez Boggiano',
      body:'Recibido en la ceremonia de titulación de diciembre de 2026 en la Universidad Adolfo Ibáñez. La distinción destaca la trayectoria académica y representar los valores de la universidad.\n\nCierra un recorrido iniciado en 2021 con la doble titulación en Ingeniería Civil en Energía e Ingeniería Civil Industrial y el Magíster en Ciencia de Datos, combinando investigación en clima y energía, docencia y trabajo comunitario.',
      links:[{label:'Publicación en LinkedIn', url:LI_CEREMONY}] },
    en: { tag:'Dec 2026 · UAI Faculty of Engineering and Science', title:'Adolfo Ibáñez Boggiano Award',
      body:'Received at the December 2026 graduation ceremony at Universidad Adolfo Ibáñez. The distinction recognizes academic trajectory and embodying the university\'s values.\n\nIt closes a journey that began in 2021 across a dual degree in Civil Engineering in Energy and Civil Industrial Engineering and an MSc in Data Science, combining climate and energy research, teaching and community work.',
      links:[{label:'LinkedIn post', url:LI_CEREMONY}] },
    photos:['assets/images/ceremony-award.webp','assets/images/ceremony-group.webp'],
    embed_html: li('urn:li:ugcPost:7536070027549155328')
  },
  calabria: { year:'2026', cats:'research', icon:'calabria', c1:'#3DAA68', c2:'#E2574C',
    es: { tag:'Ene–Mar 2026 · Italia', title:'Estadía de investigación en la Universidad de Calabria',
      body:'Una beca de movilidad internacional Next Generation EU (proyecto herIT4Future) financió tres meses de investigación en la Universidad de Calabria, Italia, para avanzar mi tesis. Data Observatory publicó una nota sobre la estadía.',
      links:[{label:'Nota de Data Observatory', url:'https://dataobservatory.net/news/alumni-data-observatory-realizo-pasantia-en-la-universidad-de-calabria'}] },
    en: { tag:'Jan–Mar 2026 · Italy', title:'Research stay at the University of Calabria',
      body:'A Next Generation EU international mobility fellowship (herIT4Future project) funded three months of research at the University of Calabria, Italy, to advance my thesis. Data Observatory published a story about the stay.',
      links:[{label:'Data Observatory article', url:'https://dataobservatory.net/news/alumni-data-observatory-realizo-pasantia-en-la-universidad-de-calabria'}] },
    embed_html: li('urn:li:activity:7454601520353906688')
  },
  conference: { year:'2024–25', cats:'research', icon:'conference', c1:'#E8A23D', c2:'#F2D14B',
    es: { tag:'SICyR · CEES · Congreso de Oceanografía Física', title:'Circuito de congresos',
      body:'',
      links:[] },
    en: { tag:'SICyR · CEES · Physical Oceanography Congress', title:'Conference circuit',
      body:'',
      links:[] },
    photos:['assets/images/conference-photo-1.webp','assets/images/conference-photo-2.webp'],
    embed_html: li('urn:li:activity:7263367576288743424')
  },
  ssrn: { year:'2025', cats:'research', icon:'ssrn', c1:'#6E8EA8', c2:'#C7CDD2',
    es: { tag:'Preprint · SSRN 2025', title:'Fotoluminiscencia diurna en paneles solares',
      body:'Coautoría (investigación, metodología, visualización, curación de datos y análisis formal) de "Daylight Photoluminescence Imaging of PV Modules Under Power Curtailment and Background Mismatch", preprint del Centro de Transición Energética de la UAI sobre detección no invasiva de fallas en módulos fotovoltaicos.',
      links:[{label:'Ver preprint en SSRN', url:'https://ssrn.com/abstract=6333508'}] },
    en: { tag:'Preprint · SSRN 2025', title:'Daylight photoluminescence on solar panels',
      body:'Co-author (investigation, methodology, visualization, data curation and formal analysis) of "Daylight Photoluminescence Imaging of PV Modules Under Power Curtailment and Background Mismatch", a preprint from UAI\'s Energy Transition Center on non-invasive fault detection in photovoltaic modules.',
      links:[{label:'View preprint on SSRN', url:'https://ssrn.com/abstract=6333508'}] }
  },
  fellowships: { year:'2022–26', cats:'awards', icon:'hackathon', c1:'#B88E14', c2:'#B3203C',
    es: { tag:'Becas, fondos y premios', title:'Becas y fondos',
      body:'',
      links:[] },
    en: { tag:'Fellowships, grants and awards', title:'Fellowships and grants',
      body:'',
      links:[] }
  },
  naturecomms: { year:'2025', cats:'research', icon:'naturecomms', c1:'#A41E22', c2:'#6E8EA8',
    es: { tag:'Nature Communications · 2025', title:'Revisor de artículos científicos',
      body:'Hice una revisión por pares en 2025 para Nature Communications (Springer Nature), registrada en mi perfil ORCID.',
      links:[{label:'Ver perfil ORCID', url:'https://orcid.org/0009-0006-2945-610X'}] },
    en: { tag:'Nature Communications · 2025', title:'Peer reviewer',
      body:'I completed a peer review in 2025 for Nature Communications (Springer Nature), recorded on my ORCID profile.',
      links:[{label:'View ORCID profile', url:'https://orcid.org/0009-0006-2945-610X'}] }
  },
  uaifeature: { year:'2025', cats:'community', icon:'uaifeature', c1:'#2D5FA8', c2:'#E8A23D',
    es: { tag:'Instagram · Ingeniería UAI', title:'Destacado por la Facultad de Ingeniería',
      body:'El 2 de octubre de 2025, Ingeniería UAI me presentó como ejemplo de la especialidad de Ingeniería Civil en Energía: "Estudia cómo las olas de calor impactan el consumo eléctrico en Chile y, con experiencia internacional, busca garantizar un acceso justo y renovable para todos."',
      links:[] },
    en: { tag:'Instagram · UAI Engineering', title:'Featured by the Faculty of Engineering',
      body:'On 2 October 2025, UAI Engineering featured me as an example of the Energy Engineering specialty: "Studies how heat waves impact electricity consumption in Chile and, with international experience, seeks to guarantee fair, renewable access for everyone."',
      links:[] }
  },
  pvcv: { year:'2023–25', cats:'data research', icon:'pvcv', c1:'#6E8EA8', c2:'#5B8DEF',
    es: { tag:'Centro de Transición Energética · TRL Level Up', title:'Visión computacional en módulos fotovoltaicos',
      body:'Fui asistente de investigación en un proyecto de inspección no invasiva de módulos fotovoltaicos, financiado por AtaMoSTeC (CORFO) y SERC Chile. Participé en campañas de fotoluminiscencia diurna con módulos conectados a un inversor, y desarrollé en Python y OpenCV un pipeline para imágenes de una cámara SWIR de InGaAs: recorte, corrección de perspectiva, filtrado de valores atípicos y normalización para comparar estados de operación píxel a píxel. El análisis mostró que los defectos se detectan incluso con recorte de generación e irradiancia baja.',
      links:[] },
    en: { tag:'Energy Transition Center · TRL Level Up', title:'Computer vision for PV modules',
      body:'I was a research assistant on a non-invasive inspection project for photovoltaic modules, funded by AtaMoSTeC (CORFO) and SERC Chile. I took part in outdoor daylight photoluminescence campaigns with modules connected to an inverter, and built a Python and OpenCV pipeline for images from an InGaAs SWIR camera: cropping, perspective correction, outlier removal and normalization to compare operating states pixel by pixel. The analysis showed that defects can be detected even under curtailment and low irradiance.',
      links:[] },
    photos:['assets/images/pvcv-photo.webp']
  },
  atamostec: { year:'2024', cats:'awards research', icon:'atamostec', c1:'#E8A23D', c2:'#F2D14B',
    es: { tag:'AtaMoSTeC · SERC Chile · Nov 2024', title:'Movilidad "La Ruta del Sol"',
      body:'Del 11 al 13 de noviembre de 2024 participé en la 3ª versión del Programa de Movilidad Estudiantil "La Ruta del Sol: Antofagasta 2024", de AtaMoSTeC y SERC Chile. Quedé entre los estudiantes seleccionados del programa.',
      links:[] },
    en: { tag:'AtaMoSTeC · SERC Chile · Nov 2024', title:'"La Ruta del Sol" mobility programme',
      body:'From 11 to 13 November 2024 I took part in the 3rd edition of the "La Ruta del Sol: Antofagasta 2024" Student Mobility Programme by AtaMoSTeC and SERC Chile. I was selected among the programme\'s top students.',
      links:[] }
  },
  upenn: { year:'2024', cats:'awards', icon:'upenn', c1:'#A41E22', c2:'#D9534F',
    es: { tag:'Santander Open Academy · Pensilvania', title:'Beca Santander en la Universidad de Pensilvania',
      body:'Beca completa de Santander Open Academy para el English Language Program de verano en la Universidad de Pensilvania, con 21 becados de Chile. Banco Santander Chile citó mi testimonio en su sala de prensa.',
      links:[
        {label:'Nota de prensa, Santander Chile', url:'https://saladecomunicacion.santander.cl/noticias/banca-responsable/detalles/postula-a-los-cursos-gratuitos-para-estudiar-ingles-en-estados-unidos-con-santander-open-academy'},
        {label:'Mi publicación en LinkedIn', url:'https://es.linkedin.com/posts/jorge-petit-laurent_santanderopenacademy-elp-upenn-activity-7224809785072758785-A3_B'}
      ] },
    en: { tag:'Santander Open Academy · Pennsylvania', title:'Santander scholarship at the University of Pennsylvania',
      body:'A full Santander Open Academy scholarship for the summer English Language Program at the University of Pennsylvania, with 21 fellows from Chile. Banco Santander Chile quoted my testimonial in its press room.',
      links:[
        {label:'Santander Chile press release', url:'https://saladecomunicacion.santander.cl/noticias/banca-responsable/detalles/postula-a-los-cursos-gratuitos-para-estudiar-ingles-en-estados-unidos-con-santander-open-academy'},
        {label:'My LinkedIn post', url:'https://es.linkedin.com/posts/jorge-petit-laurent_santanderopenacademy-elp-upenn-activity-7224809785072758785-A3_B'}
      ] },
    photos:['assets/images/upenn-photo.webp'],
    embed_html: li('urn:li:activity:7232464704755888128')
  },
  hackathon: { year:'2024', cats:'data awards', icon:'hackathon', c1:'#4285F4', c2:'#FBBC05',
    es: { tag:'Google Cloud · Le Wagon · Kaggle', title:'3er lugar en Data Challenge in the Cloud',
      body:'Tercer lugar en "Data Challenge in the Cloud", hackathon de Google Cloud, Le Wagon Latam y Kaggle, en equipo con Clemente Jara, Renzo Devoto Aspe, Benjamín Saldivia y Pablo Reinoso S.',
      links:[{label:'Publicación de Clemente Jara en LinkedIn', url:'https://www.linkedin.com/posts/clemente-jara_el-jueves-pasado-tuve-la-incre%C3%ADble-oportunidad-ugcPost-7234557571620065280-qFen/'}] },
    en: { tag:'Google Cloud · Le Wagon · Kaggle', title:'3rd place at Data Challenge in the Cloud',
      body:'Third place at "Data Challenge in the Cloud", a hackathon by Google Cloud, Le Wagon Latam and Kaggle, with a team of Clemente Jara, Renzo Devoto Aspe, Benjamín Saldivia and Pablo Reinoso S.',
      links:[{label:"Clemente Jara's LinkedIn post", url:'https://www.linkedin.com/posts/clemente-jara_el-jueves-pasado-tuve-la-incre%C3%ADble-oportunidad-ugcPost-7234557571620065280-qFen/'}] },
    embed_html: li('urn:li:ugcPost:7234557571620065280')
  },
  acciona: { year:'2024', cats:'awards', icon:'acciona', c1:'#3E7C3F', c2:'#9FCB3E',
    es: { tag:'ACCIONA · Enero 2024', title:'Programa Academy de ACCIONA',
      body:'Participé en la 5ª versión del Programa Academy de ACCIONA en Chile, que reunió a 22 estudiantes durante dos semanas intensivas sobre desarrollo de activos de energía renovable y sostenibilidad.',
      links:[] },
    en: { tag:'ACCIONA · January 2024', title:'ACCIONA Academy Program',
      body:'I took part in the 5th edition of ACCIONA\'s Academy Program in Chile, which brought together 22 students for two intensive weeks on renewable energy asset development and sustainability.',
      links:[] },
    photos:['assets/images/acciona-photo.webp']
  },
  tid: { year:'2022–24', cats:'awards research', icon:'tid', c1:'#1B2A52', c2:'#E8C76B',
    es: { tag:'Taller de Investigación Dirigida · UAI', title:'Premio TID y visita a Las Campanas',
      body:'Mi proyecto sobre los efectos del cambio climático en el cultivo de maíz en Chile, guiado por Cristian Martínez-Villalobos, fue uno de los tres mejores proyectos de investigación de pregrado del Taller de Investigación Dirigida de la UAI (2022). Se publicó en la primera edición de la Revista TID, y como premio visité el Observatorio Las Campanas en enero de 2024. Fue mi primer contacto con la ciencia del clima.',
      links:[
        {label:'UAI premia los mejores proyectos del TID', url:'https://www.uai.cl/noticias/ingenieria-y-ciencias/ingenieria-uai-premia-a-los-mejores-proyectos-del-taller-de-investigacion-dirigida'},
        {label:'Visita al Observatorio Las Campanas', url:'https://www.lco.cl/es/estudiantes-de-la-uai-visitaron-lco/'},
        {label:'Mi publicación sobre la investigación TID', url:'https://www.linkedin.com/posts/jorge-petit-laurent_ingenieraedauai-ingenieraedauai-uai-activity-7123286618752331776-tZrV'},
        {label:'Primera edición de la Revista TID', url:'https://www.linkedin.com/posts/jorge-petit-laurent_ingenieraedaycienciasuai-revistatid-investigaciaejnuai-activity-7322712830175031297-0jEk'}
      ] },
    en: { tag:'Directed Research Workshop · UAI', title:'TID Award and the Las Campanas visit',
      body:'My project on the effects of climate change on corn cultivation in Chile, advised by Cristian Martínez-Villalobos, was one of the three best undergraduate research projects in UAI\'s Directed Research Workshop (2022). It was published in the first edition of Revista TID, and as a prize I visited Las Campanas Observatory in January 2024. It was my first contact with climate science.',
      links:[
        {label:'UAI awards the best TID projects', url:'https://www.uai.cl/noticias/ingenieria-y-ciencias/ingenieria-uai-premia-a-los-mejores-proyectos-del-taller-de-investigacion-dirigida'},
        {label:'Las Campanas Observatory visit', url:'https://www.lco.cl/es/estudiantes-de-la-uai-visitaron-lco/'},
        {label:'My post on the TID research', url:'https://www.linkedin.com/posts/jorge-petit-laurent_ingenieraedauai-ingenieraedauai-uai-activity-7123286618752331776-tZrV'},
        {label:'First edition of Revista TID', url:'https://www.linkedin.com/posts/jorge-petit-laurent_ingenieraedaycienciasuai-revistatid-investigaciaejnuai-activity-7322712830175031297-0jEk'}
      ] },
    embed_html: li('urn:li:activity:7156368030741008384')
  },
  docongress: { year:'2023', cats:'research data', icon:'docongress', c1:'#2FA88A', c2:'#1B2A52',
    es: { tag:'Data Observatory · Nov 2023', title:'Póster en el 1er Congreso de Ciencia de Datos',
      body:'Presenté el póster "Análisis de la evolución proyectada de olas de calor en Chile" en el primer Congreso de Ciencia de Datos del Data Observatory.',
      links:[] },
    en: { tag:'Data Observatory · Nov 2023', title:'Poster at the 1st Data Science Congress',
      body:'I presented the poster "Análisis de la evolución proyectada de olas de calor en Chile" (analysis of the projected evolution of heat waves in Chile) at the first Data Observatory Data Science Congress.',
      links:[] },
    photos:['assets/images/do-congress-photo.webp']
  },
  nature: { year:'2023–', cats:'community', icon:'nature', c1:'#3E7C3F', c2:'#7FBF6A',
    es: { tag:'Voluntariado · Vivero Pilmaiquén', title:'Reforestación con bosque nativo y vivero',
      body:'Desde 2023 hago voluntariado independiente en jornadas de plantación y conservación de especies nativas. Antes, en el verano de 2023, dirigí las operaciones diarias del vivero Pilmaiquén, en La Unión, con un equipo de cuatro personas.',
      links:[] },
    en: { tag:'Volunteering · Pilmaiquén nursery', title:'Native forest reforestation and a plant nursery',
      body:'Since 2023 I have volunteered independently on planting and conservation days for native species. Earlier, in the summer of 2023, I ran the daily operations of the Pilmaiquén plant nursery in La Unión, leading a team of four.',
      links:[] }
  },
  teaching: { year:'2022–26', cats:'community', icon:'teaching', c1:'#3E7C3F', c2:'#7FBF6A',
    es: { tag:'Universidad Adolfo Ibáñez', title:'Docencia y mentoría',
      body:'',
      links:[] },
    en: { tag:'Universidad Adolfo Ibáñez', title:'Teaching and mentoring',
      body:'',
      links:[] }
  },
  amigo: { year:'2022–', cats:'community', icon:'amigo', c1:'#2FA88A', c2:'#6FA8DC',
    es: { tag:'Tecnológico de Monterrey · AmiGo Abroad', title:'Intercambio en México y embajada de AmiGo',
      body:'Hice un intercambio de pregrado en el Tecnológico de Monterrey (2022). Esa experiencia me llevó a asumir la embajada local de AmiGo Abroad, a cargo del nodo de Viña del Mar y Valparaíso, y a participar en su podcast sobre vínculos comunitarios e inclusión social.',
      links:[] },
    en: { tag:'Tecnológico de Monterrey · AmiGo Abroad', title:'Exchange in Mexico and AmiGo ambassador',
      body:'I did an undergraduate exchange at Tecnológico de Monterrey (2022). That experience led me to become a local ambassador for AmiGo Abroad, running the Viña del Mar and Valparaíso node, and to appear as a guest on their podcast about community ties and social inclusion.',
      links:[] },
    photos:['assets/images/amigo-photo.webp']
  },
  admission: { year:'2021', cats:'community', icon:'graduation', c1:'#2D5FA8', c2:'#6FA8DC',
    es: { tag:'Marzo de 2021 · Campus Viña del Mar', title:'Ingreso a la UAI',
      body:'Entré a la UAI en 2021 con 771,7 puntos PSU, desde el Colegio San Mateo de Osorno. La campaña "Yo elegí la UAI" citó lo que dije entonces: "Elegí la UAI porque quiero crear innovaciones que vuelvan al planeta más verde, más inteligente, o simplemente más humano."',
      links:[] },
    en: { tag:'March 2021 · Viña del Mar campus', title:'Starting at UAI',
      body:'I entered UAI in 2021 with a 771.7 PSU score, from Colegio San Mateo in Osorno. The "I chose UAI" campaign quoted what I said then: "I chose UAI because I want to create innovations that make the planet greener, smarter, or simply more human."',
      links:[] },
    photos:['assets/images/graduation-photo.webp']
  }
};

/* ---------- Relevancia de cada logro ----------
   De 1 a 5: decide las flores de su ventana (flora.js). 5: solo las más vistosas y grandes; 4: flores con algo de follaje; 3: mitad y mitad;
   2: hojas con unas pocas flores sencillas; 1: solo helechos y hojas.
   La letra es el autor de las láminas: G Gay, P Poeppig, H Hooker. Las ventanas con ejemplar rotulado llevan G, porque el ejemplar es de Gay. */
var RELEVANCIA = {
  sherpas:[5,'G'], paper:[5,'P'], thesis:[5,'G'], defense:[5,'G'], premio_aib:[5,'P'],
  eeeic:[4,'P'], calabria:[4,'P'], olasdecalor:[4,'G'], fellowships:[4,'G'], about:[4,'G'],
  conference:[3,'G'], ssrn:[3,'H'], naturecomms:[3,'P'], pvcv:[3,'G'], hackathon:[3,'P'], upenn:[3,'H'], tid:[3,'G'], teaching:[3,'G'], press_metro:[3,'G'],
  press_sur:[2,'H'], press_eldia:[2,'G'], press_do:[2,'P'], press_uai:[2,'H'], uaifeature:[2,'P'], atamostec:[2,'H'], acciona:[2,'G'], docongress:[2,'P'], nature:[2,'H'],
  amigo:[1,'H'], admission:[1,'H']
};

/* ---------- Diagramas de las láminas interiores ----------
   Un ejemplar del Atlas de Claudio Gay con sus partes rotuladas (lo dibuja laminas.js).
   planta: archivo de assets/lam. modo: dónde van los rótulos. a: parte que señala cada rótulo, en fracción de la imagen [x, y, xTeléfono, yTeléfono].
   t: título del diagrama, b: bajada, n: rótulos [título, texto], alt: descripción de la imagen. */
CARD_DATA.sherpas.lam = { planta:'f21', modo:'lado', a:[[.62,.2,.74,.2],[.5,.52],[.2,.755,.72,.745],[.36,.905,.62,.9]],
  es:{ t:'82 fuentes del sistema eléctrico, una sola plataforma', b:'La planta se lee desde la raíz: de las fuentes a la respuesta.', alt:'Lámina botánica de una planta con raíces, tallo, hojas y flores amarillas, usada como esquema de la plataforma.',
    n:[['Respuestas que muestran su fuente','Un servidor MCP en Cloud Run responde desde el asistente de cada persona. Cada cifra llega con su método, su fuente y su cobertura.'],
       ['Una sola topología física','Unidad, central, barra y subestación. Los nombres que no calzan entre fuentes se concilian con embeddings y LLMs.'],
       ['45 indicadores conciliados','Contrastados con cifras oficiales. El vertimiento solar y eólico de 2024 difiere solo 0,15 %.'],
       ['Más de 2.000 millones de registros','De 82 fuentes del Coordinador Eléctrico Nacional, la Comisión Nacional de Energía y la Dirección General de Aguas.']] },
  en:{ t:'82 power-system data sources, one platform', b:'Read the plant from the roots up: from the sources to the answer.', alt:'Botanical plate of a plant with roots, stem, leaves and yellow flowers, used as a diagram of the platform.',
    n:[['Answers that show their source','An MCP server on Cloud Run answers inside each person\'s assistant. Every figure carries its method, source and coverage.'],
       ['One physical topology','Unit, plant, busbar and substation. Names that do not match across sources are reconciled with embeddings and LLMs.'],
       ['45 reconciled indicators','Checked against official figures. Solar and wind curtailment in 2024 differs by only 0.15%.'],
       ['Over 2 billion records','From 82 sources of the grid operator (Coordinador Eléctrico Nacional), the National Energy Commission and the water authority.']] } };

/* días de ola de calor en Santiago por temporada, 1980 a 2100: los de la Figura 5b del artículo, iguales día por día a la temperatura máxima original del modelo
   (un bit por día, del 9 de agosto al 6 de junio). El 1 de enero viene bajo en la fuente, porque es el primer día de cada archivo: se completa si el día antes y el día después son de calor */
CARD_DATA.paper.lam = { serie: { desde:1980, temporadas:120, dias:302, ini:[105.6,38.0], fin:[214.9,265.6], bits:'AAAAAAAAAAAAAAAAAAJBvP///+8Atvz7wD8AABAAAAAAAAAAAAAAAAAAAAAAAIAAAIA8gAEAgBH/f4B/LCAAMAIEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAABgMitiDGwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMCPHo7DBwAEBggAAxQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEIuEABYBnFvjP/xfgMGAAAABAAAAAAAAAAAAAAAAAAAAAAAAABgHgDgGIA4AEfAPQAA4AAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAj4AHMABxgFhAAEAgQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwD+ACDcwDsBww+cBAAEAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAgAAQ/nkcB88FC0vBgAlCAAIAAAAAAAAAAAAAAAAAAAAAAABgQDCAMTAAAD7AfyzAERBZAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQwAG8dIOAA8MIHATD8ARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAALCDgOHioQcAHAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAABiEcAAEDw8PhAABgAFAAAEAAAAAAAAAAAAAAAAAAAAAAAAABAAAAgABBB8FAQAIAYDAggAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAABgDfwAPAAgDOUQYMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAA6AAAQJwBwAc8AwAIYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+IEHgB9xKDAECAAAACAAAAAAAAAAAAAAAAAAAAAAAACAAQDYrwcwBXmeASADGAgAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAICFAAQAxM8Nzr4OoIYPAhAAAAAAAAAAAAAAAAAAAAAAAAACAEAAAAAAAAQABD38hcMxgDkAAAgGAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAIAYBQH/hB8QADMIcAQAIAAAAAAAAAAAAAAAAAAAAAAAAAAABwOAAQAPzBAB5MGAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAgAEAAABw4AAY/gmHnOHBQTAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkHyAwz2P4P34DGIAAAAAAAAAAAAAAAAAAAAAAgAQAAAAAAAHAxEA+HPoACAFYAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAQFAAPDTwA/OQaDHgcwAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAwGCgD/l/D/z+8HgMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAILHH+f/+MvFDzCcoQJg7AAAAAAAAAAAAAAAAAAAAAAAAAAACAIAAACA+xmJ4xGGAYMB8AIEAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAEAGgsMRYxjPIgACAACAAAAAAAAAAAAAAAAAAAAAAAAc4A/4fwMIkB8YB4Yv3+OF54EmAgIAAAAAAAAAAAAAAAAAAAAAAED4AYAPrMP/X8MPAAbcfxwAAAACAAAAAAAAAAAAAAAAAIAAAAAABAB4nQEgAnjwBOBPOAH4MAIIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg8EfgkBgAwweIBDgAAAEAAAAAAAAAAAAAAAAAAgAAAAAAcAiAACAfEiwHgY0AHYAECAAAAAAAAAAAAAAAAAAAAAAAAACAAEP4BECAwAPDHs8PEgMCAYARAgAEAAAAAAAAAAAAAAAAAAAAAAAAAAOAgAQHPD+4L/J8DAAAEGDAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAED89QZNCGhADACcIAAAAAAAAAAAAAAAAAAAAAQAAAAMAAAQAAAEfXD8j+/HDdAQACAAAAAAAAAAAAAAAAAABAAQAgAAEAB+HP6DwPD/Z+YAcPCcDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAj8OBwBwOf9/w/8f4MB4EwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAIAAA4zyaOcJA9AH+G4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQg3OHBweI5QYHTgwAHCCAAAAAAAAAAAAAAAAAAAAAAAAAAAAIwAZsRnbkxRsEEAADAEcGBgAAAAAAAAAAAAAAAAAAAAgAwAEgAADuABgY5EAg/PcQz553HhM0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcwDBz4Pz/ggfuDZAFgAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAACBZ+/j3jAL0BCnzMAABAAQAAAAAAAAAAAAAAAAAAAAAABAAAPgCI3xwOkjFwRkjxAWAAACAAAAAAAAAAAAAAAAAAAAAAACAAwIOFggT4XwC+AwAAeAgAAwQAAAAAAAAAAAAAAAAAAAAAAAAAAAgACGCAhA8AQM4D4P6wPg8AaIGAAAAgAAAAAAAAgAAAAAAAAACYCABcw/kBwX8I8jiGjfv/Nwg+AwAAAAAAAAAAAAAAAAABAAAAAADx8P/A6QD8g/wD4DYM93iAgAEAAAAAAAAAAAAAAAAAAAAAABAAOEbj4AD88/n9//8dA3SfHwYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG5CDZ/4fPhkAAAAYhDjcAQAAAAAAAAAAAAAAAAAAAAAAAAAAAMIOAADAPP0Hw/wb/p8DADgAAAYAAAAAAAAAAAAAAAAAAAIAAAAAAAAAiL0H/oFz/wzg+72XAAAAJgMAAAAAAAAAAAAAAAAAAAAAAAAACgs4ms/398QB4P/MDgDAAAIACAAAAAAAAAAAAAAAAAAAAAACfg4YHoeAb0S/7fsB3wngTwQAABAAAAAAAAAAAAAAAAAAAAAAAGEYIADgObOfX/j////vh/8B4ACcAQAAAAAAAAAAAAAAAAAAAAAA4AABoLP9//899v/Jp378w//jggAAAAAAAAAAAAAAAAAAAAAAAAIAnv6/T/x//4BHvOc/38cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQA8n/YOTgc3h8+fPwdH6CfE/4BAAAAAAAAAAAAAAAAAAAAACAWMPBO5v//D/7/Mf///P//AQD4AQAAAAAAAAAAAAAAAAAAAAQAAADgBVw4ADj/oKf/T/f/5f/9R2YCAAAAAAAAAAAAAAAAAAAAAAAAXgGABwEI+Pz/ij9Gh3P4AIChAAAAAAAAAAAAAAAAAAAAAEAAAIjw54MPET//fcKPf9tDAOPJGAAiGAAAAAAAAAAAAAAAAAQAAAAAAAA/QncYf/99Zv/H/v7j+Tnn3yAIAEAAAAAAAAAAAAAAAACAgP/+/4mLHABfH1Lmz8Pz/cMPOwYAAAAAAAAAAAAAAAAAAAAAAACw4caz/jxAPvwP9gD62YN/fJghgm8AAAAIAAAAAAAAAAAAAAAAgDEAAEADwBCC/9//n/f4/z8/mDIOHgAEAAAAAAAAAAAAAAAAAAAAAEAeQP4fXP7+YN7QA/9/zOcO+P0HAAAAAAAAAAAAAAAAAAAAAAAAAL7/mzvwD/7//v8h/g/C/yfGGwAAAAAAAAAAAAAAAOABgAAAAAafk2/tAAPE749/6j//AwMAEOAwBAAAAAAAAAAAAAAAAAAAAAAAQcA/GP/z+D/8//7/7w/f4zkBgAQAAAAAAAAAAAAAAAAAAAAMDzwfACE2sN8B///////7/f//PxAgAAAAAAAAAAAAAAAAAAAAAIBfcGMfEQDnR3/x5/4/5/9/8DvfPwYAAAAAAAAAAAAAAAAAAAAAAIAAAMD9AJief/+D//+/zH/2P/77p8ECAAAAAAAAAAAAAAAAAAAAAAgA4PF8AOD/f+Dbxf9//P///x8AHgAAAAAAAAAAAAAAAAAAAAAQAOAH/t1b9P+n+/v/f//+/+cPDAEAAAAAAAAAAAAAAAADAAAAAECAD346CEL6///z////5d///20ADgAAAAAAAAAAAAAAQAMAAMDHOrob/388n///v/////+//7//Dw6CAQAAAAAAAAAAAAAAAAAAAEAA+PD15gP///93/P/17//zx589ADAAAAAAAAAAAAAAAAAAAwAAgEXC/w3AJHf3X/4//v//j5///4FjAAAAAAAAAAAAAAAAgEAAAHgEhvfn5sP38P9//////3E8fO8HHAAAgAAAAAAAAAAABgAAAAAAAuD//zh2AP/v////x78///f/f0AACgAAIAAAAAAAAAAAAAABAAgAAAC0kRD/AP7///jj////////x/EGCCAAAAAAAAAAQAAAAAAAAACA9wAgAP/kj38e/v///7kf7vmFCQAAAAAAAAAAAAAAAAAAAIAjgIkIZP//gP//+f///f9///O/+CMADgAAAAAAAAAAAAAAAAAAAGAAHPwALHf+///f////v+97/ycAwI8BAAAAAAAAAAAAAAAABEAAgJAvG86B/n88///w////+///5zOhIAAAAAAAAAAAAAAAYAAgAAAAA8H+/3F9/f//f/7D3////+///3c8AMAfAAAAAAAAAAAAAAIAABA+4f9/Ho/3//t//vn//////fAAPEAOHwAAAAAAAAAAAAEAeIAAAAj/l/ff/////f/+/////t//AJDjAAAAAAAAAAAAAAAAACAAcA8w+O9/3h////f//5//f879/wB+DAAAAAAAAAAAAAAAAAAAAAAAwH/CPwR83sH//////P3////8f/J/BADAuAEAAAAAAAAAAAAAABAA0P/nBsD7D/79///v//8gTjsMAIgDAAAAAAAAAAAAAAAAAAAAAAAweJ7//eD/////////////mw/xAQbGBgAAAAAAAABGAEAABvgDAQAAfxt/////////H/+/8/8PACgeAAAAAAAAAAAAAAAA8BgDAJaB//n3P/////////////9/Tv7hfwGaAAUAAAAAAAAAAABAADgH+D98Pv/h1+3//+///////Xv2/x8AAAAAAAAAAAAAAAAAAQAIfIHgXf+fAvjr/////////z/f///78XwAAAAAAAAAAAAgADgBAAAwAAz2//8/5vr////5////P3z/H/9hOgQAAAAAAAAAAAAAAADAAQBAn/3+//P+////////f//O+X9/5ANYkAAAAAAAAAAAACAAAAAAOIrh+I/v++P///////////////3nDwL2AUAAAAAAAAAAAAAAAIAA+Mn/7v/v/f///v///////eH//+Ngj2WADAAAAAAAAAAAAAAAQIABgf88/MP//////////////w9AADAAAAAAAAAAAABAAAIEAMQfBO/3///Y39v///////8//v/f9zkABBzBIAAAAAAAAAAAAAAAAPMAPPv5f/+//f//////////P/8DzBwQeAYAAAAAAAAAwAAAAgBE8P0f//+H+e/3////////j//5AYDxAAAAAAAAAAAAAAAAACAAwMAfeP///7/3///////////5//8CzscBoAAAAAAAAAAAAAAAAgAAOKnx//////7//////////////x9/HEcMAAAAAAAMAAAAAAAAAAAQAADAH//9/////9n/////v//w377xCQEIAgAAAAAAwAAAAMj/CzgAuP//88P////////////+339/o/4DAAAOAAAAAAAA/AAAAAAAfEyQsf//v///////////////9///HAAAAAAAAAAAAAAAQAAAwHBhAMDfH//f/8f///////+f//8PeAAAAAcAAAAAAOAAAACAgAAA+Hj3/v//8///////////7//f5x/g/+89AAAAAMAAAAAAgAMA8AX///75////////////////////Pw/m7QeAAAgAAAAAAPAAAACAeAD65//n/+8////7+v//f///+///H9wDAxQAAAAAAAAAAASAPQAAAASDD//+/v//////8f7/////sP3/hgImAAAAAAAAAAAADwAAAPgB98//////////////////f/7//P9/ABADAAAA' },
  es:{ t:'En Santiago, la temporada de olas de calor pasaría los seis meses en 2080', b:'Cada barra es una ola de calor: mientras más larga, más días seguidos. En rojo, las de diez días o más.', hoy:'hoy',
    alt:'Serie de 1980 a 2100 con una barra por cada ola de calor en Santiago. Al comienzo caen entre noviembre y marzo y duran pocos días; hacia 2080 van de septiembre a abril y las de diez días o más llenan casi todo el verano.',
    n:[['1980: de noviembre a marzo','Menos de cuatro meses.'],['2080: de septiembre a abril','Más de seis meses.']], f:'Modelo climático CNRM-ALADIN, escenario de altas emisiones (SSP5-8.5). Datos de la Figura 5 del artículo.' },
  en:{ t:'In Santiago, the heatwave season would pass six months by 2080', b:'Each bar is a heatwave: the longer the bar, the more days in a row. In red, those of ten days or more.', hoy:'today',
    alt:'Series from 1980 to 2100 with one bar for each heatwave in Santiago. At first they fall between November and March and last a few days; by 2080 they run from September to April and those of ten days or more fill most of the summer.',
    n:[['1980: November to March','Under four months.'],['2080: September to April','Over six months.']], f:'CNRM-ALADIN climate model, high-emission scenario (SSP5-8.5). Data from Figure 5 of the paper.' } };

CARD_DATA.defense.lam = { planta:'f11', modo:'arriba', a:[[.14,.05],[.4,.13],[.86,.04],[.3,.93]],
  es:{ alt:'Lámina botánica de una planta con tres tallos floridos que salen de una misma raíz.',
    n:[['Ingeniería Civil en Energía','2021 a 2025, nota final 6,40'],['Ingeniería Civil Industrial','Doble titulación con Energía'],['Magíster en Ciencia de Datos','2025 a 2026, nota final 6,51'],['Una sola tesis para los tres','Defendida en agosto de 2026 con nota 7,0 en las tres carreras']] },
  en:{ alt:'Botanical plate of a plant with three flowering stems that grow from one root.',
    n:[['Energy Engineering','2021 to 2025, final grade 6.40'],['Industrial Engineering','Dual degree with Energy'],['MSc in Data Science','2025 to 2026, final grade 6.51'],['One thesis for all three','Defended in August 2026 with a 7.0 for each degree']] } };

CARD_DATA.thesis.lam = { planta:'f25', base:.6, modo:'arriba', a:[[.14,.15],[.38,.28],[.61,.18],[.9,.22],[.512,.78]],
  es:{ t:'El promedio nacional esconde el efecto', b:'Cada rama es una macrozona, de norte a sur, con las subestaciones que analicé: 397 en total.', alt:'Lámina botánica de una planta con un solo tallo que se abre en cuatro ramas con flores rosadas.',
    n:[['Norte Grande','60',' subestaciones'],['Norte Chico','31',' subestaciones'],['Centro','255',' subestaciones'],['Sur','51',' subestaciones'],['Todo el país, un solo promedio','Mezcla respuestas distintas y no muestra que el impacto se concentra en el Norte Grande.']] },
  en:{ t:'The national average hides the effect', b:'Each branch is a macro-zone, from north to south, with the substations I analysed: 397 in all.', alt:'Botanical plate of a plant with a single stem that opens into four branches with pink flowers.',
    n:[['Norte Grande','60',' substations'],['Norte Chico','31',' substations'],['Central','255',' substations'],['South','51',' substations'],['The whole country, one average','It blends different responses and does not show that the impact concentrates in the Norte Grande.']] } };

CARD_DATA.about.lam = { planta:'f42', base:.69, modo:'arriba', a:[[.15,.1],[.32,.24],[.62,.065],[.88,.19],[.5,.875]],
  es:{ alt:'Lámina botánica de una planta de bulbo con raíces y varias flores amarillas que salen de él.',
    n:[['Ingeniería en Energía'],['Ciencia del clima'],['Ciencia de Datos'],['La red eléctrica nacional'],['El campo, cerca de Osorno']] },
  en:{ alt:'Botanical plate of a bulb plant with roots and several yellow flowers growing from it.',
    n:[['Energy Engineering'],['Climate science'],['Data Science'],['The national grid'],['The countryside near Osorno']] } };

CARD_DATA.fellowships.lam = { planta:'f20', modo:'ambos', largo:2.5, a:[[.72,.1,.72,.1],[.33,.17,.74,.15],[.75,.31,.75,.23],[.27,.36,.75,.32],[.72,.465,.72,.42],[.25,.55,.7,.475],[.72,.69,.72,.69],[.5,.79,.56,.8,'i'],[.6,.93,.6,.93]],
  es:{ b:'Se lee desde el tallo: de la primera beca, en 2021, a la última flor, en 2026.', alt:'Lámina botánica de un tallo con flores amarillas a ambos lados, usada como línea de tiempo.',
    n:[['Premio Adolfo Ibáñez Boggiano, 2026','A la trayectoria académica y valores universitarios.'],
       ['Universidad de Calabria, 2026','Beca de movilidad internacional, Next Generation EU.'],
       ['Beca Tesis de Data Observatory','2025 a 2026.'],
       ['Fondo de Investigación FEI, 2025','UAI, para el proyecto "El futuro de las olas de calor en Chile bajo cambio climático".'],
       ['La Ruta del Sol, 2024','Programa de movilidad de AtaMoSTeC y SERC Chile.'],
       ['Santander Open Academy, 2023','Beca completa.'],
       ['Premio y Beca TID, 2022','Uno de los tres mejores proyectos de investigación de pregrado de la UAI.'],
       ['Beca de Honor Académico','2022 a 2025.'],
       ['Beca de Excelencia Académica','2021 a 2026.']] },
  en:{ b:'Read it from the stem up: from the first scholarship, in 2021, to the last flower, in 2026.', alt:'Botanical plate of a stem with yellow flowers on both sides, used as a timeline.',
    n:[['Adolfo Ibáñez Boggiano Award, 2026','For academic trajectory and university values.'],
       ['University of Calabria, 2026','International mobility fellowship, Next Generation EU.'],
       ['Data Observatory Thesis Grant','2025 to 2026.'],
       ['FEI Research Grant, 2025','UAI, for the project "The future of heatwaves in Chile under climate change".'],
       ['La Ruta del Sol, 2024','Mobility programme by AtaMoSTeC and SERC Chile.'],
       ['Santander Open Academy, 2023','Full scholarship.'],
       ['TID Award and Scholarship, 2022','One of the top three undergraduate research projects at UAI.'],
       ['Academic Honor Scholarship','2022 to 2025.'],
       ['Academic Excellence Scholarship','2021 to 2026.']] } };

CARD_DATA.teaching.lam = { planta:'f34', modo:'ambos', largo:1.15, a:[[.19,.09,.66,.065],[.13,.28,.85,.214],[.58,.07,.735,.223],[.79,.21,.655,.7]],
  es:{ alt:'Lámina botánica de una planta con cuatro flores rosadas sobre tallos separados.',
    n:[['Ayudante en siete cursos','Tres años y más de 300 estudiantes, en Programación, Cálculo Integral e Introducción a la Ingeniería, entre otros. Dirigí tutorías, revisé código y corregí evaluaciones.'],
       ['Tutorías académicas','Tutor de múltiples cursos, como Álgebra, Cálculo y Mercados Energéticos, centrado en dar apoyo personalizado a los alumnos con más dificultades en la materia.'],
       ['Visionarios','Fui parte de esta organización estudiantil, que dio talleres de liderazgo a escolares del sur de Chile.'],
       ['Cubo Educativo','Enseñé programación a niños de preescolar (2022).']] },
  en:{ alt:'Botanical plate of a plant with four pink flowers on separate stems.',
    n:[['Teaching assistant in seven courses','Three years and more than 300 students, in Programming, Integral Calculus and Introduction to Engineering, among others. I led tutorials, reviewed code and graded.'],
       ['Academic tutoring','Tutor in several courses, such as Algebra, Calculus and Energy Markets, focused on personalized support for the students who struggled most with the subject.'],
       ['Visionarios','I was part of this student organization, which ran leadership workshops for school students in southern Chile.'],
       ['Cubo Educativo','I taught programming to preschool children (2022).']] } };

CARD_DATA.conference.lam = { planta:'f33', modo:'lado', largo:1.25, a:[[.27,.05,.79,.065],[.52,.27,.62,.28],[.42,.52,.6,.56]],
  es:{ alt:'Lámina botánica de una planta con tres ramilletes de flores que salen de una misma raíz.',
    n:[['SICyR, noviembre de 2025','2º Simposio Internacional de Clima y Resiliencia. Presentación oral, "El futuro de las olas de calor en Chile".'],
       ['CEES, noviembre de 2025','5ª Conferencia de Energía, Eficiencia y Sostenibilidad Ambiental. Presentación oral, "Efectos de las olas de calor en la demanda eléctrica en Chile bajo cambio climático".'],
       ['Oceanografía Física, noviembre de 2024','7º Congreso de Oceanografía Física, Meteorología y Clima del Pacífico Sudeste. Póster.']] },
  en:{ alt:'Botanical plate of a plant with three clusters of flowers growing from one root.',
    n:[['SICyR, November 2025','2nd International Symposium on Climate and Resilience. Oral presentation, "The future of heatwaves in Chile".'],
       ['CEES, November 2025','5th Conference on Energy, Efficiency and Environmental Sustainability. Oral presentation, "Effects of heatwaves on electricity demand in Chile under climate change".'],
       ['Physical Oceanography, November 2024','7th Congress of Physical Oceanography, Meteorology and Climate of the Southeast Pacific. Poster.']] } };

CARD_DATA.pvcv.lam = { planta:'f19', modo:'lado', a:[[.3,.1,.72,.08],[.6,.29],[.66,.44],[.64,.59],[.43,.78],[.14,.95]],
  es:{ b:'El procesamiento de cada imagen, desde la base del tallo.', alt:'Lámina botánica de un tallo largo que termina en un ramillete de flores amarillas, usada como esquema del procesamiento.',
    n:[['Comparación píxel a píxel'],['Normalización'],['Filtrado de valores atípicos'],['Corrección de perspectiva'],['Recorte'],['Imagen de la cámara SWIR']] },
  en:{ b:'How each image is processed, from the base of the stem.', alt:'Botanical plate of a long stem ending in a cluster of yellow flowers, used as a diagram of the processing steps.',
    n:[['Pixel-by-pixel comparison'],['Normalization'],['Outlier removal'],['Perspective correction'],['Cropping'],['Image from the SWIR camera']] } };

/* medidas de las fotos de las láminas: reservan su lugar antes de cargar */
var PHOTO_SIZE = {
  'acciona-photo.webp':[1000,750],
  'amigo-photo.webp':[1000,752],
  'ceremony-award.webp':[1000,1333],
  'ceremony-group.webp':[1200,674],
  'conference-photo-1.webp':[1000,1329],
  'conference-photo-2.webp':[1000,564],
  'defense-family.webp':[1000,1333],
  'do-congress-photo.webp':[1000,667],
  'eeeic-photo.webp':[1000,749],
  'graduation-photo.webp':[1000,715],
  'lisbon-banner.webp':[1000,1000],
  'lisbon-group.webp':[1000,750],
  'lisbon-talk.webp':[1000,748],
  'olasdecalor-explorer.webp':[1280,800],
  'paper-fig10.webp':[1400,1297],
  'paper-figure.webp':[1000,1033],
  'pvcv-photo.webp':[1000,751],
  'upenn-photo.webp':[1000,1333]
};

var ARCHIVE_ORDER = ['premio_aib','olasdecalor','press_metro','press_uai','press_sur','press_eldia','press_do','calabria','conference','ssrn','fellowships','naturecomms','uaifeature','pvcv','atamostec','upenn','hackathon','acciona','tid','docongress','nature','teaching','amigo','admission'];

/* English strings for static sections (Spanish lives in index.html so the page reads with no JS). */
var I18N_EN = {
  "skip":"Skip to content",
  "nav.now":"Work",
  "nav.research":"Research",
  "nav.degrees":"Degrees",
  "nav.pubs":"Publications",
  "nav.route":"Route",
  "nav.archive":"Archive",
  "nav.contact":"Contact",
  "lang":"English",
  "theme":"Toggle theme",
  "hero.role":"Climate Mitigation &amp; Data Engineer",
  "hero.lede":"I model how extreme heat and battery storage reshape Chile's power grid.",
  "hero.l1":"At Sherpas, climate mitigation and data for carbon markets",
  "hero.l2":"MSc in Data Science, thesis graded 7.0",
  "hero.l3":"Published in the International Journal of Climatology, 2026",
  "now.h":"I founded the data area of a carbon-markets consultancy. Its models now support twelve battery projects in Chile, about 1.3 GW.",
  "now.meta":"Sherpas Group SpA · Climate Mitigation &amp; Data Engineer · July 2025 to present · remote",
  "now.more":"See details and milestones",
  "now.i1.h":"Emission-reduction methodology for batteries (Article 6.2)",
  "now.i1.p":"Designed and coded it in Python and SQL, in ex-ante and ex-post versions. The model quantifies how much fossil generation each battery displaces: it simulates the economic dispatch of the national grid hour by hour, unit by unit, on the actual merit order, including the nodal marginal cost at each busbar and charging from renewable curtailment.",
  "now.i2.h":"From a manual Excel process to an audited pipeline",
  "now.i2.p":"Turned a slow, error-prone process into an automated, reproducible one with Git and automated tests. It now supports the ex-ante and ex-post evaluation of twelve battery projects, about 1.3 GW and 5.7 GWh.",
  "now.i3.h":"Validation before verifiers and regulators",
  "now.i3.p":"Defended the technical integrity of the model before independent verifiers, the Swiss KliK/FOEN programme and the Chilean environmental authorities, through data-architecture reports, responses to findings and emission-factor technical annexes. As part of that work I audited the emission factors of 1,549 generating units.",
  "now.i4.h":"SEN Energy Data, a FAIR data platform for the Chilean grid",
  "now.i4.p":"I built <a href=\"https://sen.sherpas.net\" target=\"_blank\" rel=\"noopener noreferrer\">SEN Energy Data</a>, Sherpas' data platform for the Chilean power system. It integrates 82 sources from the National Electric Coordinator (SIP, Infotécnica, PLABACOM), the National Energy Commission and the Water Directorate, with more than 2 billion records, into a single physical topology of unit, plant, busbar and substation. Asset names are reconciled with fuzzy matching, embeddings and LLMs, and certified indicators for curtailment, battery arbitrage, transmission congestion and ancillary services sit on top. I reconciled 45 of them with official figures: 2024 solar and wind curtailment is within 0.15% of the Coordinator's published value.",
  "now.i4.p2":"A Model Context Protocol (MCP) server on Google Cloud Run connects this data to the AI assistant each person already uses and answers with certified metrics that cite their source. The team uses it on client projects, for example to calculate the grid emission factor for a wind farm, and it is now open as an invitation-only alpha.",
  "now.i6.h":"MRV and crediting-period renewal of a wind farm",
  "now.i6.p":"Since September 2026 I have been responsible for the MRV and the renewal of the crediting period of a 33 MW wind farm under the Cercarbono standard, methodology ACM0002 and TOOL07. I validated the Coordinator's generation series, reconciled the plant's metering with the Coordinator's hour by hour, and advise on the technical side before the verifier. I also built dashboards in Looker, Colab Enterprise and Firebase for validators, authorities and clients.",
  "res.h":"Heat waves and the Chilean power grid",
  "res.p":"I research how heat waves in Chile will change and how electricity demand responds, substation by substation.",
  "res.paper.k":"Published · 2026",
  "res.paper.t":"The future of atmospheric heatwaves in Chile projected by a regional climate model",
  "res.paper.a":"Petit-Laurent, J., Martínez-Villalobos, C., Goubanova, K., Chadwick, C. and Nabat, P.",
  "res.paper.v":"International Journal of Climatology",
  "res.paper.p":"Using a 12.5 km regional climate model, the paper quantifies how the duration, intensity and magnitude of heat waves change in Chile. The most extreme grow far more than the moderate ones, especially in the north and the central valley.",
  "res.paper.cta":"Read the paper",
  "res.paper.cta2":"Extended abstract",
  "res.exp.k":"Open interactive platform · Data Observatory · 2026",
  "res.exp.t":"Heatwave Explorer",
  "res.exp.p":"Commune-by-commune projections of heat and cold waves across continental Chile, which I created and developed with the Data Observatory team.",
  "res.exp.cta":"Open explorer",
  "res.exp.cta2":"Details and team",
  "res.lis.k":"Oral presentation · Lisbon, 29 June 2026",
  "res.lis.t":"Substation-level heat-wave vulnerability of the Chilean grid under global warming",
  "res.lis.p":"Presented at the 26th IEEE EEEIC & I&CPS Europe, with Cristian Martínez-Villalobos and Katerina Goubanova (CEAZA).",
  "res.lis.cta":"See photos and paper",
  "res.th.k":"MSc thesis · defended August 2026 · grade 7.0",
  "res.th.t":"Effects of heat waves on electricity demand in Chile under climate change",
  "res.th.p":"Heat sensitivity of demand at 397 substations of the Chilean grid, with 2,529 generalized additive models fitted in R.",
  "res.th.cta":"See method and results",
  "res.cal.k":"Jan to Mar 2026 · Italy",
  "res.cal.t":"Research stay at the University of Calabria",
  "res.cal.cta":"Read more",
  "deg.h":"Three degrees, one thesis, all graded 7.0",
  "deg.p":"In August 2026 I defended a single thesis for three degrees at Universidad Adolfo Ibáñez.",
  "deg.1.h":"Civil Engineering in Energy",
  "deg.1.m":"2021 to 2025 · final grade 6.40 / 7.0",
  "deg.2.h":"Civil Industrial Engineering",
  "deg.2.m":"Dual degree with Energy Engineering",
  "deg.3.h":"MSc in Data Science",
  "deg.3.m":"2025 to 2026 · final grade 6.51 / 7.0",
  "deg.award":"At the December 2026 graduation ceremony I received the Adolfo Ibáñez Boggiano Award, a faculty distinction recognizing academic trajectory and embodying the university's values.",
  "deg.cta":"Photos and details",
  "deg.cap1":"With my thesis advisor and family after the defense.",
  "pubs.h":"Publications and talks",
  "pubs.papers":"Papers and platforms",
  "pubs.talks":"Talks and posters",
  "pubs.oral":"Oral",
  "pubs.poster":"Poster",
  "pubs.preprint":"Preprint",
  "pubs.article":"Article",
  "pubs.conf":"Conference paper",
  "pubs.platform":"Platform",
  "pubs.t1":"The future of atmospheric heatwaves in Chile projected by a regional climate model",
  "pubs.t2":"Substation-level heat-wave vulnerability of the Chilean grid under global warming",
  "pubs.t3":"Daylight photoluminescence imaging of PV modules under power curtailment and background mismatch",
  "pubs.t3v":"SSRN preprint, co-author",
  "pubs.t4":"Heatwave Explorer: heatwave projections in Chile",
  "pubs.t4v":"Data Observatory · <span class=\"mono\">olasdecalor.dataobservatory.net</span>",
  "pubs.c1":"26th IEEE EEEIC & I&CPS Europe · Lisbon, Portugal",
  "pubs.c2":"2nd International Symposium on Climate and Resilience, SICyR · \"The future of heatwaves in Chile\"",
  "pubs.c3":"5th Conference on Energy, Efficiency and Environmental Sustainability, CEES · \"Effects of heatwaves on electricity demand in Chile under climate change\"",
  "pubs.c4":"7th Congress of Physical Oceanography, Meteorology and Climate of the Southeast Pacific · \"A projection of the future of atmospheric heatwaves in Chile\"",
  "pubs.c5":"1st Data Observatory Data Science Congress",
  "li.h":"Recent activity on LinkedIn",
  "li.p":"Where I share milestones as they happen.",
  "li.1.t":"Adolfo Ibáñez Boggiano Award",
  "li.1.p":"Graduation ceremony for three degrees and recognition for academic trajectory and UAI values.",
  "li.2.t":"The paper is out",
  "li.2.p":"Shared the publication in the International Journal of Climatology with my research group.",
  "li.3.t":"Presenting in Lisbon",
  "li.3.p":"The EEEIC conference, in photos.",
  "li.cta":"Open my LinkedIn activity",
  "route.h":"The route",
  "route.p":"Five years, from starting at UAI to the thesis. Altitude is illustrative.",
  "arch.h":"Archive",
  "arch.p":"Everything else, most recent first. Open an item for photos, links and the original posts.",
  "f.all":"All",
  "f.research":"Research",
  "f.data":"Data and AI",
  "f.awards":"Grants and awards",
  "f.press":"Press and social media",
  "f.community":"Community and nature",
  "tools.h":"Tools",
  "tools.p":"Python, SQL, R (mgcv), Git, Google BigQuery, Cloud Run, Neo4j, Model Context Protocol, OpenCV, Looker, Colab Enterprise, Firebase, embeddings and LLMs.",
  "tools.l":"Spanish native · English B2 · IEEE member",
  "c.h":"Let's talk",
  "c.p":"Open to conversations about power-system resilience, climate risk, carbon markets and data infrastructure.",
  "c.updated":"Updated December 2026",
  "m.close":"Close",
  "m.prev":"Previous photo",
  "m.next":"Next photo",
  "nav.about":"About me",
  "hero.about":"About me",
  "now.gh":"Sherpas GitHub",
  "res.paper.fig":"Figure 10 of the paper: how many times more frequent the once-a-year heat wave of the past becomes (2050–2080 versus 1980–2010).",
};
