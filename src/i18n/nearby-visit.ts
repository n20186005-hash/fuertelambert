import type { NearbyLanguage } from './nearby';

type Trilingual = readonly [string, string, string];
type VisitProfile = readonly [Trilingual, Trilingual, Trilingual, Trilingual];
type VisitOverride = readonly [Trilingual | null, Trilingual | null, readonly [string, string]];

const languageIndex = { es: 0, en: 1, zh: 2 } as const;

const profiles: Record<string, VisitProfile> = {
  "district": [
    [
      "Espacio urbano patrimonial",
      "Historic public space",
      "历史公共空间"
    ],
    [
      "Recorre las calles y plazas durante el día para ver las fachadas con buena luz.",
      "Walk the streets and squares in daylight for a better view of the façades.",
      "白天走街巷和广场，便于观察建筑立面。"
    ],
    [
      "El recorrido por la vía pública es gratuito; cada recinto interior publica sus propias tarifas.",
      "The public-street walk is free; indoor venues set their own admission.",
      "公共街巷步行免费，各室内场馆票价分别查询。"
    ],
    [
      "Elige alojamiento céntrico si vas a enlazar varias visitas a pie.",
      "Stay in the city centre if you plan to link several stops on foot.",
      "计划步行串联多站，可住在市中心。"
    ]
  ],
  "church": [
    [
      "Templo e inmueble patrimonial",
      "Church and heritage building",
      "教堂与历史建筑"
    ],
    [
      "La visita interior se organiza alrededor de los oficios. Consulta el aviso en la puerta para el horario del día.",
      "Interior visits are arranged around services. Use the entrance notice for that day’s hours.",
      "入内参观避开礼拜，以门口公告的当日时段为准。"
    ],
    [
      "La fachada se contempla desde el espacio público. Las visitas especiales se consultan con el templo.",
      "View the exterior from public space. Ask the church about any special tours.",
      "可从公共空间免费欣赏外观，特别参观安排向教堂咨询。"
    ],
    [
      "Para combinar templos y museos, toma como base el centro histórico de la ciudad.",
      "Use the historic centre as a base for a circuit of churches and museums.",
      "计划连游教堂和博物馆，可住在历史城区。"
    ]
  ],
  "event": [
    [
      "Recinto de eventos",
      "Event venue",
      "活动场地"
    ],
    [
      "El horario de puertas se publica con cada evento.",
      "Gate opening times are published for each event.",
      "开放入口与进场时段以单场活动公告为准。"
    ],
    [
      "Compra entradas a través del organizador de la fecha y revisa qué acceso corresponde a tu sector.",
      "Buy through the event organiser and check which gate serves your section.",
      "通过当场主办方购票，注意自己的区域对应哪个入口。"
    ],
    [
      "Si vuelves después de la función, elige alojamiento sobre tu ruta de regreso y acuerda el traslado al salir.",
      "For a late event, stay on your return route and arrange transport for the trip back.",
      "参加晚间活动可住在返程线上，提前安排散场后的交通。"
    ]
  ],
  "venue": [
    [
      "Recinto cultural o mirador",
      "Cultural venue or viewpoint",
      "文化场馆或观景点"
    ],
    [
      "Consulta el horario del día y la última entrada en la cartelera o boletería del recinto.",
      "Check the venue notice or ticket desk for that day’s hours and last admission.",
      "在场馆公告或售票处查看当日开放时段及最晚入场时间。"
    ],
    [
      "Consulta la tarifa de la actividad o espacio que vas a visitar en la boletería del recinto.",
      "Check the ticket desk for the admission price of the activity or space you plan to visit.",
      "按要参加的活动或参观区域，在场馆售票处查看对应票价。"
    ],
    [
      "Una base céntrica facilita combinar esta visita con otras paradas culturales de la ciudad.",
      "A central base makes it easy to pair this visit with other cultural stops in town.",
      "住在市中心，方便与城内其他文化景点串联。"
    ]
  ],
  "beach": [
    [
      "Playa y paseo litoral",
      "Beach and coastal walk",
      "海滩与滨海步道"
    ],
    [
      "Organiza la caminata con luz de día. Para bañarte, sigue las banderas y la habilitación de la Autoridad Marítima.",
      "Plan the walk in daylight. For swimming, follow the flags and the Maritime Authority’s current designations.",
      "白天安排沿岸步行。下水前看现场旗帜和海事部门公布的开放范围。"
    ],
    [
      "El acceso por la vía pública es gratuito. Estacionamientos, campings y otros servicios privados tienen tarifas propias.",
      "Public beach access is free. Private parking, campsites and other services set their own fees.",
      "从公共通道进入海滩免费，停车场、营地和私人服务分别收费。"
    ],
    [
      "Si vas a pasar la noche frente al mar, elige alojamiento formal con acceso y estacionamiento acordes a tu traslado.",
      "For an overnight coastal stay, choose established accommodation with access and parking that suit your transport.",
      "想在海边过夜，可选有明确进出路线和停车安排的正规住宿。"
    ]
  ],
  "park": [
    [
      "Parque o jardín",
      "Park or garden",
      "公园或庭园"
    ],
    [
      "Lee el cartel de la entrada y reserva tiempo para terminar el circuito antes del cierre.",
      "Read the entrance sign and leave time to finish the loop before closing.",
      "留意入口告示，给闭园前走完步道留足时间。"
    ],
    [
      "Consulta en el acceso las condiciones de ingreso y los servicios que se cobran por separado.",
      "Check entry conditions and separately priced services at the entrance.",
      "从入口公告了解入园安排和单独收费的服务。"
    ],
    [
      "Una base céntrica facilita volver a pie después del paseo.",
      "Staying centrally makes it easier to walk back after visiting.",
      "住在中心区，园林散步后方便步行返回。"
    ]
  ],
  "market": [
    [
      "Mercado cubierto",
      "Covered market",
      "室内市场"
    ],
    [
      "Organiza la visita en la mañana comercial. Cada puesto atiende según su propio horario.",
      "Plan for a trading morning. Individual stalls keep their own hours.",
      "可在市场营业的上午前往，各摊位营业时段有所不同。"
    ],
    [
      "Paga directamente a los locatarios por las compras o comidas que elijas.",
      "Pay stallholders directly for purchases or food.",
      "购物及用餐直接向经营摊位付费。"
    ],
    [
      "Desde el centro histórico puedes llegar a pie sin depender de estacionamiento junto al mercado.",
      "Stay in the historic centre to walk to the market without needing nearby parking.",
      "住老城可步行去市场，省去在市场入口附近找车位。"
    ]
  ],
  "exterior": [
    [
      "Casona histórica",
      "Historic house",
      "历史宅邸"
    ],
    [
      "Haz la parada exterior con luz de día. Para actividades dentro del inmueble, sigue los avisos del recinto.",
      "Make the exterior stop in daylight. For activities inside, follow venue notices.",
      "白天看宅邸外观，馆内活动安排以场地公告为准。"
    ],
    [
      "La observación desde la vereda pública es gratuita. Consulta al recinto antes de planear una visita interior.",
      "Viewing from the public pavement is free. Contact the venue before planning an interior visit.",
      "从公共人行道欣赏外观免费，计划入内请先向场地方询问。"
    ],
    [
      "El casco histórico es una base práctica para unir varias fachadas patrimoniales en una caminata.",
      "The old town is a practical base for a walking route through several heritage façades.",
      "住在老城便于把几处历史建筑连成一条步行线。"
    ]
  ],
  "cemetery": [
    [
      "Cementerio histórico en uso",
      "Active historic cemetery",
      "仍在使用的历史公墓"
    ],
    [
      "Coordina el acceso con el cementerio y deja las visitas patrimoniales fuera de ceremonias o servicios funerarios.",
      "Arrange entry with cemetery staff and visit outside ceremonies or funeral services.",
      "入内前向公墓查询参观安排，避开仪式和殡葬服务时段。"
    ],
    [
      "Para recorridos organizados, consulta reserva y tarifa con la administración.",
      "For organised tours, ask the cemetery administration about booking and charges.",
      "如需参加组织参观，请向公墓管理方查询预约与费用。"
    ],
    [
      "Guayacán se recorre bien desde una base en Coquimbo centro o La Herradura.",
      "Central Coquimbo or La Herradura are practical bases for a visit to Guayacán.",
      "住在科金博市中心或拉埃拉杜拉，方便安排瓜亚坎一线。"
    ]
  ]
};

const overrides: Record<string, VisitOverride> = {
  "jardin-japones-kokoro-no-niwa": [
    [
      "Martes a domingo, 10:00–18:30.",
      "Tuesday–Sunday, 10:00–18:30.",
      "周二至周日 10:00–18:30。"
    ],
    [
      "CMP publica CLP 3.000 para público general mayor de 5 años y CLP 2.000 para mayores de 60.",
      "CMP lists CLP 3,000 for general visitors over age five and CLP 2,000 for visitors over 60.",
      "运营方 CMP 公布，5 岁以上普通游客 3,000 智利比索，60 岁以上游客 2,000 智利比索。"
    ],
    [
      "Compañía Minera del Pacífico",
      "https://www.cmp.cl/jardin-japones/"
    ]
  ],
  "museo-arqueologico-de-la-serena": [
    [
      "SERNATUR publicó en junio de 2026: martes a viernes 09:30–17:30 y sábado 10:30–17:30. Revisa los avisos del museo para cierres especiales.",
      "SERNATUR’s June 2026 schedule lists Tuesday–Friday 09:30–17:30 and Saturday 10:30–17:30. See museum notices for special closures.",
      "SERNATUR 2026 年 6 月刊列为周二至周五 09:30–17:30、周六 10:30–17:30。临时闭馆以馆方公告为准。"
    ],
    [
      "El museo ofrece entrada gratuita a todos sus visitantes.",
      "Museum admission is free for all visitors.",
      "博物馆对所有访客免费开放。"
    ],
    [
      "Museo Arqueológico de La Serena",
      "https://www.museoarqueologicolaserena.gob.cl/planifica-tu-visita"
    ]
  ],
  "faro-monumental-de-la-serena": [
    [
      "El reporte de junio de 2026 publica 11:00–14:00 y 15:00–18:00 para la visita interior. Antes de subir, consulta los avisos del faro.",
      "The June 2026 report lists interior visits at 11:00–14:00 and 15:00–18:00. Check the lighthouse notices before going up.",
      "2026 年 6 月旅游报告列出的室内参观时段为 11:00–14:00、15:00–18:00。登塔前查看场馆公告。"
    ],
    [
      "SERNATUR registra la visita como gratuita en su informe de junio de 2026.",
      "SERNATUR’s June 2026 report lists free admission.",
      "SERNATUR 2026 年 6 月旅游报告列为免费参观。"
    ],
    [
      "SERNATUR · junio de 2026",
      "https://turismoregiondecoquimbo.cl/wp-content/uploads/2026/06/REPORTE-VIAJERO-2026-Junio_compressed.pdf#page=15"
    ]
  ],
  "cruz-del-tercer-milenio": [
    [
      "El museo abre todos los días de 09:00 a 17:00, salvo el 1 de enero, el 1 de mayo y el 25 de diciembre.",
      "The museum opens daily 09:00–17:00, except 1 January, 1 May and 25 December.",
      "馆内每日 09:00–17:00 开放，1 月 1 日、5 月 1 日和 12 月 25 日闭馆。"
    ],
    [
      "El reporte de junio de 2026 indica CLP 2.500 para adultos, CLP 1.000 para niños y CLP 1.500 para personas mayores.",
      "The June 2026 report lists CLP 2,500 for adults, CLP 1,000 for children and CLP 1,500 for older visitors.",
      "2026 年 6 月旅游报告列出成人 2,500、儿童 1,000、长者 1,500 智利比索。"
    ],
    [
      "Registro de Museos de Chile",
      "https://www.registromuseoschile.cl/663/w3-article-116499.html"
    ]
  ],
  "centro-cultural-islamico-mohammed-vi": [
    [
      "El reporte de junio de 2026 indica lunes a viernes, 09:00–17:45. La recepción organiza el acceso a las salas.",
      "The June 2026 report lists Monday–Friday, 09:00–17:45. Reception directs visitors to the rooms open that day.",
      "2026 年 6 月旅游报告列为周一至周五 09:00–17:45，由接待处指引当日开放空间。"
    ],
    [
      "SERNATUR registra el acceso como gratuito en su informe de junio de 2026.",
      "SERNATUR’s June 2026 report lists free admission.",
      "SERNATUR 2026 年 6 月旅游报告列为免费入场。"
    ],
    [
      "SERNATUR · junio de 2026",
      "https://turismoregiondecoquimbo.cl/wp-content/uploads/2026/06/REPORTE-VIAJERO-2026-Junio_compressed.pdf#page=15"
    ]
  ],
  "centro-cultural-palace": [
    null,
    [
      "La cartelera identifica las actividades gratuitas y las que requieren reserva o entrada. Usa el anuncio de cada función.",
      "The programme identifies free activities and those that require booking or a ticket. Use the individual event listing.",
      "活动日历标明免费、预约和售票活动，按具体场次的公告办理。"
    ],
    [
      "Noche de Museos",
      "https://nochedemuseos.cl/espacios/436-centro-cultural-palace"
    ]
  ]
};

const itineraries: Record<string, readonly [string, ...Trilingual]> = {
  "barrio-ingles-coquimbo": [
    "district",
    "Empieza con luz de día en la plaza Vicuña Mackenna y reserva el Palace para una segunda parada.",
    "Start in daylight at Plaza Vicuña Mackenna and save the Palace for a second stop.",
    "白天从比库尼亚·麦肯纳广场出发，把 Palace 文化中心安排为第二站。"
  ],
  "iglesia-san-pedro-de-coquimbo": [
    "church",
    "Combina la fachada con el Domo Las Ánimas, junto a la misma plaza, y deja el interior del templo para cuando termine el culto.",
    "Pair the façade with the Las Ánimas Dome by the same square and save the church interior for after worship.",
    "教堂外观可以和同一广场附近的拉斯阿尼马斯文化遗址馆连游。若正逢礼拜，结束后再安排入内。"
  ],
  "la-pampilla-coquimbo": [
    "event",
    "En días de fiesta, guarda el plano del recinto y elige la salida antes de entrar a las fondas.",
    "On festival days, save the site map and pick an exit before entering the food and entertainment area.",
    "节庆日先保存场地图，在逛餐饮和演出区前认清返程出口。"
  ],
  "centro-cultural-islamico-mohammed-vi": [
    "venue",
    "Observa primero el minarete desde la calle y pregunta en recepción por la visita cultural y la sala de oración.",
    "Start with the minaret from the street and ask reception about the cultural tour and prayer hall.",
    "先从街上看宣礼塔，再向接待处询问文化参观和礼拜空间的进入方式。"
  ],
  "playa-la-herradura": [
    "beach",
    "Usa la curva de la bahía como paseo de ida y vuelta; deja la visita a Guayacán para después de la playa.",
    "Use the curve of the bay for an out-and-back walk and visit Guayacán after the beach.",
    "沿海湾弧线走一趟往返，沙滩散步后再去瓜亚坎。"
  ],
  "playa-penuelas-coquimbo": [
    "beach",
    "Empieza por el paseo pavimentado y elige al llegar si bajas a la arena o continúas hacia La Serena.",
    "Start on the paved promenade and decide on arrival whether to go down to the sand or continue towards La Serena.",
    "先走铺装海滨步道，到现场再决定下沙滩，还是沿岸继续往拉塞雷纳。"
  ],
  "playa-totoralillo": [
    "beach",
    "Mira las dos orillas desde la unión de arena antes de escoger el tramo para instalarte.",
    "Look at both shores from the sandy neck before picking a spot.",
    "先在连接半岛的沙颈看两侧海湾，再选适合停留的一侧。"
  ],
  "playa-blanca-de-tongoy": [
    "beach",
    "Antes de tomar el desvío, decide si harás una caminata de playa o si usarás los servicios de un recinto privado.",
    "Before taking the turnoff, decide whether you want a beach walk or the services of a private property.",
    "转入海滩支路前，先决定是单纯走沙滩，还是需要使用沿岸经营场地的设施。"
  ],
  "playa-guanaqueros": [
    "beach",
    "Pasea desde la costanera del pueblo hacia el arco de arena y vuelve al sector urbano para comer.",
    "Walk from the town waterfront around the sandy arc and return to town for a meal.",
    "从镇上滨海步道走向弧形沙滩，散步后回到镇里吃饭。"
  ],
  "faro-monumental-de-la-serena": [
    "venue",
    "Llega por Francisco de Aguirre para ver el faro de frente y deja el paseo de Avenida del Mar para después.",
    "Arrive along Francisco de Aguirre for a head-on view of the lighthouse, then continue along Avenida del Mar.",
    "沿阿吉雷大道正面接近灯塔，之后再接上海滨大道散步。"
  ],
  "jardin-japones-kokoro-no-niwa": [
    "park",
    "Recorre primero el borde del estanque y deja el jardín seco y la casa de té para el tramo final.",
    "Walk around the pond first and save the dry garden and tea house area for the end.",
    "先沿池塘绕行，把枯山水和茶室一带留到最后。"
  ],
  "la-recova": [
    "market",
    "Da una vuelta completa antes de comprar. Compara formatos de conservas y pregunta por el transporte de alimentos.",
    "Make a full circuit before buying. Compare preserve sizes and ask how to transport food products.",
    "先绕市场一圈再买，比较果酱和蜜饯的规格，顺便问清食品怎么携带。"
  ],
  "museo-arqueologico-de-la-serena": [
    "venue",
    "Lee primero el portal de piedra y recorre después la exposición permanente para ordenar la cronología regional.",
    "Look closely at the stone doorway first, then use the permanent exhibition to follow the region’s chronology.",
    "先看入口石门，再沿常设展梳理当地考古年代。"
  ],
  "iglesia-de-santo-domingo-de-la-serena": [
    "church",
    "Desde la plaza principal, haz esta parada a pie y aléjate unos pasos para comparar la nave con el campanario.",
    "Walk here from the main square and step back to compare the nave with the bell tower.",
    "从武器广场步行过来，到门前退几步，对照中殿和钟塔。"
  ],
  "parque-pedro-de-valdivia": [
    "park",
    "Haz una pausa entre el casco histórico y el Jardín Japonés; escoge un trayecto corto si vas a seguir hacia el centro.",
    "Use the park as a break between the old town and the Japanese Garden, and take a short loop if you are continuing into town.",
    "把公园安排在老城与日本庭园之间当作休息站，之后要回市区的话可走一个短环线。"
  ],
  "catedral-de-la-serena": [
    "church",
    "Compara la fachada desde la fuente de la Plaza de Armas y acércate después al pórtico por Los Carrera.",
    "Look across from the Plaza de Armas fountain, then approach the portico from Los Carrera.",
    "先从武器广场喷泉旁看正立面，再从 Los Carrera 街走近门廊。"
  ],
  "plaza-de-armas-de-la-serena": [
    "district",
    "Usa la plaza como punto de encuentro y deja una vuelta por sus cuatro bordes antes de entrar a la catedral.",
    "Use the square as a meeting point and walk its four edges before entering the cathedral.",
    "把广场当作集合点，进主教座堂前先沿四边走一圈。"
  ],
  "estadio-francisco-sanchez-rumoroso": [
    "event",
    "En partido, guarda el número de puerta de tu entrada y acuerda un punto de encuentro fuera de las filas.",
    "On match day, save the gate number from your ticket and agree on a meeting spot away from queues.",
    "比赛日先记下票面入口编号，再约一个避开排队区的会合地点。"
  ],
  "avenida-francisco-de-aguirre": [
    "district",
    "Escoge un tramo entre cruces señalizados y sigue hacia el oeste si quieres terminar frente al faro.",
    "Choose a segment between marked crossings and walk west to finish at the lighthouse.",
    "选两处有标识的过街点之间的一段步道，想以灯塔收尾就朝西走。"
  ],
  "iglesia-de-san-francisco-de-la-serena": [
    "church",
    "Visita primero el ángulo de Balmaceda y Eduardo de la Barra; pregunta luego por el horario del museo colonial contiguo.",
    "Start at the corner of Balmaceda and Eduardo de la Barra, then check visiting hours for the adjoining colonial museum.",
    "先看 Balmaceda 和 Eduardo de la Barra 街角，再问毗邻的殖民历史博物馆几点开放。"
  ],
  "iglesia-de-san-agustin-de-la-serena": [
    "church",
    "Haz la parada exterior antes de entrar a La Recova para poder fotografiar la torre desde la vereda del mercado.",
    "Make the exterior stop before entering La Recova so you can photograph the tower from the market-side pavement.",
    "进拉雷科瓦市场前先停一下，从市场一侧的人行道拍钟塔。"
  ],
  "centro-cultural-santa-ines": [
    "venue",
    "Combina la fachada del antiguo templo con una exposición del recinto cuando la cartelera la incluya.",
    "Pair the former church façade with an exhibition when one is on the programme.",
    "先看原教堂外观，活动日历有展览时再安排入内。"
  ],
  "casa-carmona": [
    "exterior",
    "Mira desde Balmaceda y desde Amunátegui: la esquina deja ver dos frentes y su mirador elevado.",
    "Look from both Balmaceda and Amunátegui for the two fronts and the raised lookout.",
    "分别从 Balmaceda 和 Amunátegui 街看，比较两面立面和高起的瞭望结构。"
  ],
  "casa-pinera": [
    "exterior",
    "Haz una parada corta desde la vereda de Arturo Prat y continúa a la plaza sin depender del acceso al interior.",
    "Make a short stop from the Arturo Prat pavement, then continue to the square without relying on interior access.",
    "从 Arturo Prat 街的公共人行道短暂停留看外观，再继续走去广场。"
  ],
  "iglesia-de-la-merced-de-la-serena": [
    "church",
    "Antes de seguir por Arturo Prat, compara la entrada desde la esquina y desde la vereda opuesta de Balmaceda.",
    "Before continuing along Arturo Prat, compare the entrance from the corner and across Balmaceda.",
    "沿 Arturo Prat 街继续之前，先在街角和 Balmaceda 对侧分别观察教堂入口。"
  ],
  "domo-cultura-las-animas": [
    "venue",
    "Empieza en la plaza Gabriela Mistral y empareja el domo con el Museo Arqueológico de La Serena si quieres seguir la historia de los hallazgos.",
    "Start in Plaza Gabriela Mistral and add the Archaeological Museum in La Serena to follow the story of the finds.",
    "从加夫列拉·米斯特拉尔广场进入这一站，若想继续了解考古发现，可再去拉塞雷纳考古博物馆。"
  ],
  "playa-morrillos": [
    "beach",
    "Al llegar distingue el acceso peatonal del recinto de camping y calcula el regreso antes de seguir la línea de marea.",
    "On arrival, distinguish the pedestrian access from the campsite and allow time to return before walking along the tide line.",
    "到达后分清行人通道和营地入口，沿潮线远走前给返程留出时间。"
  ],
  "iglesia-de-guayacan": [
    "church",
    "Mira primero el frente metálico desde Plaza Urmeneta y sigue a pie al Cementerio Inglés por Errázuriz.",
    "Start with the metal frontage from Plaza Urmeneta, then walk towards the English Cemetery along Errázuriz.",
    "先从乌尔梅内塔广场看金属正立面，再沿 Errázuriz 街步行去英国公墓。"
  ],
  "centro-cultural-palace": [
    "venue",
    "Revisa la función o muestra de ese día y deja tiempo para observar los balcones de Aldunate antes de entrar.",
    "Check that day’s performance or exhibition and allow time for Aldunate’s balconies before entering.",
    "先查当天的演出或展览，入内前留些时间观察 Aldunate 街的阳台立面。"
  ],
  "cruz-del-tercer-milenio": [
    "venue",
    "Sube antes del cierre de salas y mira desde arriba la curva de la bahía y la dirección de La Serena.",
    "Go up before the museum rooms close and look out over the curve of the bay towards La Serena.",
    "赶在展厅闭馆前上山，从高处看海湾弧线以及拉塞雷纳方向。"
  ],
  "cementerio-ingles-de-guayacan": [
    "cemetery",
    "Vincula la visita con la Iglesia de Guayacán. Dentro, lee las lápidas desde los senderos y respeta las ceremonias.",
    "Pair the visit with Guayacán Church. Read headstones from the paths and respect any ceremonies in progress.",
    "可和瓜亚坎教堂连游，进入公墓后从步道读墓碑，遇到仪式注意保持距离。"
  ]
};

export function visitorInformation(slug: string, lang: NearbyLanguage) {
  const [profile, ...advice] = itineraries[slug];
  const [category, hours, admission, stay] = profiles[profile];
  const index = languageIndex[lang];
  const override = overrides[slug];
  return {
    kind: category[index],
    hours: (override?.[0] ?? hours)[index],
    cost: (override?.[1] ?? admission)[index],
    stay: stay[index],
    advice: advice[index],
    source: override?.[2],
  };
}
