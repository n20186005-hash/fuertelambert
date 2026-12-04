import { regionalStops } from './regional-stops';
import { cemeteryCopy, cemeteryLanguages, cemeteryPath } from './cemetery';

export const nearbyLanguages = cemeteryLanguages;
export type NearbyLanguage = (typeof nearbyLanguages)[number];
export type NearbyCopy = (typeof cemeteryCopy)[NearbyLanguage];

export type LocalizedPlaceCopy = Pick<NearbyCopy, 'name' | 'description' | 'tagline' | 'management' | 'access' | 'transport' | 'history' | 'route' | 'photo' | 'faq'> & Partial<Pick<NearbyCopy, 'managementTitle'>>;

export interface NearbyPlace {
  slug: string;
  name: string;
  street: string;
  mapQuery?: string;
  extraPhotos?: NearbyPlace['photo'][];
  city?: string;
  area: string;
  photo: { url: string; page: string; credit: string; license?: string; licenseUrl?: string; width?: number; height?: number };
  reviews?: { rating: string; url: string };
  sources: [string, string][];
}

export const churchToCross: Array<NearbyPlace & { copy: Record<NearbyLanguage, LocalizedPlaceCopy> }> = [
  {
    "slug": "iglesia-de-guayacan",
    "mapQuery": "Iglesia de Guayacán, Los Rieles y Urmeneta, Coquimbo, Chile",
    "name": "Iglesia de Guayacán",
    "street": "Urmeneta esq. Los Rieles",
    "area": "Guayacán",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Iglesia_de_Guayac%C3%A1n.jpg/500px-Iglesia_de_Guayac%C3%A1n.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Iglesia_de_Guayac%C3%A1n.jpg",
      "credit": "Tomaso2702 · Wikimedia Commons",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "width": 500,
      "height": 667
    },
    "reviews": {
      "rating": "3.8/5 (17)",
      "url": "https://www.tripadvisor.es/Attraction_Review-g303669-d10092016-Reviews-Iglesia_de_Guayacan-Coquimbo_Coquimbo_Region.html"
    },
    "sources": [
      [
        "Chile Patrimonios",
        "https://www.chilepatrimonios.gob.cl/ficha?doi=01PMN-2063"
      ],
      [
        "Iglesia Católica en Chile",
        "https://www.iglesia.cl/43541-pueblo-de-guayacan-se-prepara-para-volver-a-vivir-su-fiesta-religiosa.html"
      ],
      [
        "Consejo de Monumentos Nacionales",
        "https://www.monumentos.gob.cl/sites/default/files/articles-48024_doc_pdf.pdf#page=29"
      ]
    ],
    "copy": {
      "es": {
        "name": "Iglesia de Guayacán",
        "description": "Iglesia de Guayacán en Coquimbo. La iglesia metálica que preside la plaza del antiguo barrio cuprífero. Consulta el acceso, la información de visita y el mapa.",
        "tagline": "La iglesia metálica que preside la plaza del antiguo barrio cuprífero.",
        "management": "El templo del Inmaculado Corazón de María pertenece a la parroquia San Luis Gonzaga de Coquimbo. El interior se visita según los avisos de la comunidad parroquial.",
        "access": "La fachada se ve desde la plaza pública. Consulta a la parroquia el horario y las condiciones de ingreso al templo.",
        "transport": "Desde el centro de Coquimbo, pide que te dejen en la Plaza Urmeneta de Guayacán. Busca la esquina de Los Rieles y Urmeneta para situarte frente a la iglesia.",
        "history": "El templo llegó desde Bélgica en piezas metálicas a fines del siglo XIX, cuando Guayacán crecía alrededor de la fundición de cobre. Detente frente a la nave y sigue con la vista los vanos apuntados hasta la torre. El templo está protegido como Monumento Histórico.",
        "route": [
          "Empieza frente a la iglesia en la plaza.",
          "Rodea la plaza para ver de perfil el campanario y los vanos de la nave.",
          "Continúa por Errázuriz hacia el Cementerio Inglés para seguir la historia de la comunidad minera."
        ],
        "photo": "Encuadra la fachada completa desde el lado opuesto de la plaza. Si se celebra un oficio, haz las fotos desde el exterior. El centro de Coquimbo sirve de base para combinar Guayacán y el Barrio Inglés.",
        "faq": [
          [
            "¿Dónde está la entrada?",
            "Frente a la Plaza Urmeneta, en el entorno de Los Rieles."
          ],
          [
            "¿Se puede visitar el interior?",
            "Consulta los avisos de la parroquia San Luis Gonzaga."
          ],
          [
            "¿De qué material es la iglesia?",
            "Su estructura es de piezas metálicas prefabricadas."
          ],
          [
            "¿Se puede fotografiar la fachada?",
            "Sí, desde la plaza pública."
          ],
          [
            "¿Qué sitio combina bien con la iglesia?",
            "El Cementerio Inglés de Guayacán, por calle Errázuriz."
          ]
        ]
      },
      "en": {
        "name": "Guayacán Church",
        "description": "Guayacán Church in Coquimbo. A prefabricated metal church overlooking the old copper district’s square. Find the entrance, visitor information and map.",
        "tagline": "A prefabricated metal church overlooking the old copper district’s square.",
        "management": "The Immaculate Heart of Mary church belongs to Coquimbo’s San Luis Gonzaga parish. Follow parish notices for visits inside.",
        "access": "The façade is visible from the public square. Ask the parish about opening times and entry to the church.",
        "transport": "From central Coquimbo, ask to be dropped at Plaza Urmeneta in Guayacán. Find the corner of Los Rieles and Urmeneta to face the church.",
        "history": "The church arrived from Belgium in prefabricated metal sections in the late nineteenth century, when Guayacán was growing around a copper smelter. From the square, follow the pointed openings of the nave up to the bell tower. The church is protected as a Historic Monument.",
        "route": [
          "Start in the square in front of the church.",
          "Cross to the side of the square for a profile view of the tower and the nave openings.",
          "Continue along Errázuriz toward the English Cemetery to learn about the mining community."
        ],
        "photo": "Frame the entire façade from the far side of the square. During a service, take photos outside. Stay in central Coquimbo to combine Guayacán and the English Quarter.",
        "faq": [
          [
            "Where is the entrance?",
            "It faces Plaza Urmeneta near Los Rieles."
          ],
          [
            "Can I go inside?",
            "Check notices from the San Luis Gonzaga parish."
          ],
          [
            "What is the church made of?",
            "Its structure uses prefabricated metal sections."
          ],
          [
            "Can I photograph the façade?",
            "Yes, from the public square."
          ],
          [
            "What goes well with this stop?",
            "The English Cemetery of Guayacán on Calle Errázuriz."
          ]
        ]
      },
      "zh": {
        "name": "瓜亚坎教堂",
        "description": "瓜亚坎教堂游览指南。从老铜冶炼区的广场抬头，看一座由金属构件拼装而成的教堂。 查看入口、参观安排、路线和地图。",
        "tagline": "从老铜冶炼区的广场抬头，看一座由金属构件拼装而成的教堂。",
        "management": "圣母无玷圣心教堂隶属科金博圣路易斯·贡萨加堂区。入内参观以堂区公告为准。",
        "access": "从公共广场即可看见正立面。入内时间和参观安排请向堂区查询。",
        "transport": "从科金博市中心乘车到瓜亚坎的乌尔梅内塔广场，在 Los Rieles 与 Urmeneta 街交会处寻找教堂。",
        "history": "19 世纪末，瓜亚坎围绕铜冶炼厂发展，教堂的预制金属构件从比利时运来。站在广场上，从中殿的尖拱开口一路望向钟塔。教堂已列为历史古迹。",
        "route": [
          "先在广场正对教堂的位置看立面。",
          "走向广场一侧，观察钟塔和中殿尖拱开口的侧影。",
          "沿 Errázuriz 街前往英国公墓，接着了解当地矿业社群的历史。"
        ],
        "photo": "从广场对面取景，可以拍到完整的教堂立面。碰到宗教仪式时，在室外拍摄。若想连游瓜亚坎和英国街区，可住在科金博市中心。",
        "faq": [
          [
            "入口在哪里？",
            "面向乌尔梅内塔广场，靠近 Los Rieles 街。"
          ],
          [
            "能进教堂参观吗？",
            "请查看圣路易斯·贡萨加堂区的公告。"
          ],
          [
            "教堂用什么材料建造？",
            "主体由预制金属构件拼装。"
          ],
          [
            "能拍摄立面吗？",
            "可以，从公共广场取景。"
          ],
          [
            "附近可以顺路去哪？",
            "沿 Errázuriz 街前往瓜亚坎英国公墓。"
          ]
        ]
      }
    }
  },
  {
    "slug": "centro-cultural-palace",
    "mapQuery": "Centro Cultural Palace, José Santiago Aldunate 599, Coquimbo, Chile",
    "extraPhotos": [{"url":"https://delfaroalpuerto.cl/wp-content/uploads/2021/11/242548903_6786560674717356_6476434018377010667_n.jpg?w=1024","page":"https://delfaroalpuerto.cl/2021/11/22/centro-cultural-palace/","credit":"Centro Cultural Palace · Del Faro al Puerto"}],
    "name": "Centro Cultural Palace",
    "street": "José Santiago Aldunate 599",
    "area": "Barrio Inglés",
    "photo": {
      "url": "https://delfaroalpuerto.cl/wp-content/uploads/2021/11/20210516_101457-01.jpeg?w=1024",
      "page": "https://delfaroalpuerto.cl/2021/11/22/centro-cultural-palace/",
      "credit": "Cleyton Cortés Ferreira · Del Faro al Puerto"
    },
    "reviews": {
      "rating": "4.7/5 (6)",
      "url": "https://www.tripadvisor.es/Attraction_Review-g303669-d10089038-Reviews-Centro_Cultural_Palace-Coquimbo_Coquimbo_Region.html"
    },
    "sources": [
      [
        "Noche de Museos",
        "https://nochedemuseos.cl/espacios/436-centro-cultural-palace"
      ],
      [
        "Centro Cultural Palace",
        "https://www.instagram.com/centroculturalpalace/"
      ],
      [
        "Red Yakana",
        "https://redyakana.cl/centro-cultural-palace-coquimbo/"
      ]
    ],
    "copy": {
      "es": {
        "name": "Centro Cultural Palace",
        "description": "Centro Cultural Palace en Coquimbo. Del antiguo hotel del Barrio Inglés a las salas de arte de Coquimbo. Consulta el acceso, la información de visita y el mapa.",
        "tagline": "Del antiguo hotel del Barrio Inglés a las salas de arte de Coquimbo.",
        "management": "La Municipalidad de Coquimbo gestiona este centro cultural. Su cartelera reúne exposiciones, teatro, música y talleres.",
        "access": "Entra por Aldunate 599. Consulta en la cartelera el horario, el precio y la inscripción de la actividad que quieres ver.",
        "transport": "Camina por calle Aldunate en el Barrio Inglés hasta el número 599. Si llegas en auto y necesitas estacionamiento accesible, la referencia publicada queda en el lateral de calle Argandoña.",
        "history": "El centro recupera la fachada del antiguo Hotel Palace en un edificio adaptado a usos culturales. Compara el ritmo de los balcones de la calle con el patio que comunica los distintos niveles por dentro.",
        "route": [
          "Mira los balcones y las molduras desde la acera de enfrente.",
          "Entra por Aldunate y consulta en recepción qué salas están abiertas.",
          "Después de la exposición o función, sigue a pie por el Barrio Inglés y elige transporte para subir a la Cruz del Tercer Milenio."
        ],
        "photo": "Fotografía los balcones desde la acera sin obstruir el paso. Si quieres fotografiar una exposición, consulta primero en la sala. Elige alojamiento céntrico si vas a combinar una función con una caminata por el puerto.",
        "faq": [
          [
            "¿Cuál es la puerta principal?",
            "José Santiago Aldunate 599, en el Barrio Inglés."
          ],
          [
            "¿Quién gestiona el recinto?",
            "La Municipalidad de Coquimbo."
          ],
          [
            "¿Cuánto cuesta entrar?",
            "Consulta el anuncio de la actividad. Las condiciones dependen de la función, taller o exposición."
          ],
          [
            "¿Qué se conserva del antiguo hotel?",
            "La fachada del antiguo Hotel Palace se recreó para el centro cultural."
          ],
          [
            "¿Dónde queda el estacionamiento accesible?",
            "La referencia publicada indica el lateral por calle Argandoña."
          ]
        ]
      },
      "en": {
        "name": "Palace Cultural Center",
        "description": "Palace Cultural Center in Coquimbo. A former English Quarter hotel façade fronts Coquimbo’s exhibition and performance spaces. Find the entrance, visitor information and map.",
        "tagline": "A former English Quarter hotel façade fronts Coquimbo’s exhibition and performance spaces.",
        "management": "The Municipality of Coquimbo runs the centre. Its programme includes exhibitions, theatre, music and workshops.",
        "access": "Enter at Aldunate 599. Check the programme for the hours, price and booking details of your chosen event.",
        "transport": "Follow Calle Aldunate through the English Quarter to number 599. If you drive and need accessible parking, the published directions point to the side of the building on Calle Argandoña.",
        "history": "The centre recreates the former Hotel Palace façade around a building adapted for cultural use. Compare the row of street-facing balconies with the internal courtyard connecting the different levels.",
        "route": [
          "Look at the balconies and mouldings from the opposite pavement.",
          "Enter on Aldunate and ask reception which galleries are open.",
          "After the exhibition or performance, continue through the English Quarter and arrange a ride uphill to the Third Millennium Cross."
        ],
        "photo": "Photograph the balconies from the pavement without blocking pedestrians. Ask gallery staff before photographing an exhibition. Stay centrally to combine an evening performance with a walk through the port district.",
        "faq": [
          [
            "Where is the main entrance?",
            "José Santiago Aldunate 599, in the English Quarter."
          ],
          [
            "Who runs the centre?",
            "The Municipality of Coquimbo."
          ],
          [
            "What does it cost?",
            "Check the event listing. Admission terms vary by performance, workshop or exhibition."
          ],
          [
            "What survives of the old hotel?",
            "The cultural centre recreates the old Hotel Palace façade."
          ],
          [
            "Where is accessible parking?",
            "The published directions point to Calle Argandoña beside the building."
          ]
        ]
      },
      "zh": {
        "name": "Palace 文化中心",
        "description": "Palace 文化中心游览指南。从英国街区的旧旅馆立面走进科金博的展厅与演出空间。 查看入口、参观安排、路线和地图。",
        "tagline": "从英国街区的旧旅馆立面走进科金博的展厅与演出空间。",
        "management": "文化中心由科金博市政府运营，设有视觉艺术展览、戏剧、音乐和工作坊。",
        "access": "从 Aldunate 街 599 号入内。开放时段、票价和报名方式请查看所选活动的公告。",
        "transport": "沿英国街区的 Aldunate 街走到 599 号。若驾车且需要无障碍车位，可按公开指引从建筑侧面的 Argandoña 街寻找。",
        "history": "文化中心重现了原 Palace 酒店的立面，内部空间则按文化场馆用途设计。先从街上看一排阳台，再到室内观察连接各楼层的中央庭院。",
        "route": [
          "先站在街对面的人行道上，看阳台和立面的线脚。",
          "从 Aldunate 街进入，到接待处询问当天开放的展厅。",
          "看完展览或演出，可步行游览英国街区，再乘车上山去第三千禧年十字架。"
        ],
        "photo": "在人行道上拍阳台，给行人留出通道。拍展品前先问现场工作人员。若想把晚间演出和港区步行排在同一天，住市中心较方便。",
        "faq": [
          [
            "正门在哪里？",
            "英国街区 José Santiago Aldunate 街 599 号。"
          ],
          [
            "由谁运营？",
            "科金博市政府。"
          ],
          [
            "需要买票吗？",
            "以活动公告为准，演出、工作坊和展览各有安排。"
          ],
          [
            "旧酒店保留了什么？",
            "文化中心重现了原 Palace 酒店的立面。"
          ],
          [
            "无障碍车位在哪里？",
            "公开指引标在建筑侧面的 Argandoña 街。"
          ]
        ]
      }
    }
  },
  {
    "slug": "cruz-del-tercer-milenio",
    "mapQuery": "Cruz del Tercer Milenio, Juan Pablo II, Coquimbo, Chile",
    "name": "Cruz del Tercer Milenio",
    "street": "SS Juan Pablo II s/n",
    "area": "Parte Alta",
    "photo": {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Cruz_del_Tercer_Milenio.jpg/960px-Cruz_del_Tercer_Milenio.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Cruz_del_Tercer_Milenio.jpg",
      "credit": "Edu3k · Wikimedia Commons",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "width": 960,
      "height": 600
    },
    "reviews": {
      "rating": "4.1/5 (703)",
      "url": "https://www.tripadvisor.es/Attraction_Review-g303669-d3519133-Reviews-Cruz_Del_Tercer_Milenio-Coquimbo_Coquimbo_Region.html"
    },
    "sources": [
      [
        "Registro de Museos de Chile",
        "https://www.registromuseoschile.cl/663/w3-article-116499.html"
      ],
      [
        "SERNATUR Región de Coquimbo",
        "https://turismoregiondecoquimbo.cl/wp-content/uploads/2026/06/REPORTE-VIAJERO-2026-Junio_compressed.pdf#page=15"
      ],
      ["Mercado Público · Municipalidad de Coquimbo", "https://www.mercadopublico.cl/Procurement/Modules/RFB/DetailsAcquisition.aspx?qs=+JZNOtz5tIYjCdEaVZ9bVw%3D%3D"]
    ],
    "copy": {
      "es": {
        "name": "Cruz del Tercer Milenio",
        "description": "Cruz del Tercer Milenio en Coquimbo. Un mirador sobre el cerro El Vigía, con el puerto y la bahía a sus pies. Consulta el acceso, la información de visita y el mapa.",
        "tagline": "Un mirador sobre el cerro El Vigía, con el puerto y la bahía a sus pies.",
        "management": "La Municipalidad de Coquimbo administra el monumento. Para entradas, cierres y servicios, usa el correo municipal publicado en el Registro de Museos de Chile.",
        "access": "El museo abre de 09:00 a 17:00. Cierra el 1 de enero, 1 de mayo y 25 de diciembre. SERNATUR publicó tarifas de CLP 2.500 adulto, CLP 1.000 niño y CLP 1.500 adulto mayor en junio de 2026. Consulta la boletería antes de subir al mirador.",
        "transport": "Desde el Barrio Inglés o el terminal, pide un taxi a la entrada de la Cruz, en Juan Pablo II s/n, Parte Alta. Si subes a pie, cuenta con pendientes urbanas y planifica también el regreso.",
        "history": "El monumento y el museo interior se crearon en torno al año 2000. Abajo puedes ver piezas litúrgicas y regalos de autoridades eclesiásticas. Desde el mirador, el perfil del puerto ayuda a orientarte antes de seguir con la vista la costa hacia La Serena.",
        "route": [
          "Llega a la explanada del cerro El Vigía y localiza la boletería.",
          "Recorre las salas interiores dedicadas a la memoria del monumento y sus colecciones religiosas.",
          "En el mirador, identifica primero el puerto de Coquimbo y después la costa al norte."
        ],
        "photo": "Lleva cortaviento y reserva un margen antes del cierre. Fotografía la cruz desde la explanada para mostrar su escala y encuadra la bahía desde el mirador. El centro de Coquimbo es una base para combinar el cerro con el puerto.",
        "faq": [
          [
            "¿Cuál es la dirección?",
            "Juan Pablo II s/n, sector Parte Alta de Coquimbo."
          ],
          [
            "¿Cuándo abre el museo?",
            "De 09:00 a 17:00, salvo el 1 de enero, 1 de mayo y 25 de diciembre."
          ],
          [
            "¿Hay tarifa de entrada?",
            "SERNATUR publicó tarifas por categoría en junio de 2026. Consulta la boletería para el precio del día."
          ],
          [
            "¿Qué hay dentro?",
            "Vestimentas y objetos litúrgicos, esculturas y fotografías."
          ],
          [
            "¿Puedo subir en vehículo?",
            "Sí, indica como destino la explanada de la Cruz del Tercer Milenio."
          ]
        ]
      },
      "en": {
        "name": "Third Millennium Cross",
        "description": "Third Millennium Cross in Coquimbo. A hilltop viewpoint on Cerro El Vigía above Coquimbo’s harbour and bay. Find the entrance, visitor information and map.",
        "tagline": "A hilltop viewpoint on Cerro El Vigía above Coquimbo’s harbour and bay.",
        "management": "The Municipality of Coquimbo manages the monument. For tickets, closures and visitor services, use the municipal email in Chile’s Museum Registry.",
        "access": "Museum hours are 09:00–17:00. It closes on January 1, May 1 and December 25. In June 2026, SERNATUR listed CLP 2,500 for adults, CLP 1,000 for children and CLP 1,500 for seniors. Check at the ticket desk before going up to the viewpoint.",
        "transport": "From the English Quarter or the bus terminal, take a taxi to the monument entrance at Juan Pablo II, Parte Alta. If you walk, allow for steep city streets and plan the descent as well.",
        "history": "The monument and its museum were created around 2000. Inside, look for liturgical objects and gifts from church authorities. At the viewpoint, pick out Coquimbo’s harbour before following the coastline north towards La Serena.",
        "route": [
          "Reach the plaza on Cerro El Vigía and find the ticket desk.",
          "See the indoor displays about the monument and its religious collections.",
          "At the viewpoint, find Coquimbo’s port first, then follow the coast north."
        ],
        "photo": "Bring a windbreaker and leave time before closing. Frame the cross from the plaza to show its scale and photograph the bay from the viewpoint. Stay in central Coquimbo to combine the hill and harbour.",
        "faq": [
          [
            "What is the address?",
            "Juan Pablo II, with no street number, in Coquimbo’s Parte Alta district."
          ],
          [
            "When does the museum open?",
            "09:00–17:00, except January 1, May 1 and December 25."
          ],
          [
            "Is there an admission charge?",
            "SERNATUR published rates by category in June 2026. Ask the ticket desk for the day’s price."
          ],
          [
            "What is inside?",
            "Liturgical garments and objects, sculpture and photographs."
          ],
          [
            "Can I reach it by car?",
            "Yes, set your destination to the plaza at the Third Millennium Cross."
          ]
        ]
      },
      "zh": {
        "name": "第三千禧年十字架",
        "description": "第三千禧年十字架游览指南。登上埃尔维希亚山，从科金博港望向海湾和北面的海岸。 查看入口、参观安排、路线和地图。",
        "tagline": "登上埃尔维希亚山，从科金博港望向海湾和北面的海岸。",
        "management": "纪念碑由科金博市政府管理。门票、闭馆和访客服务可通过智利博物馆名录公布的市政府邮箱咨询。",
        "access": "馆内参观时段为 09:00–17:00，1 月 1 日、5 月 1 日和 12 月 25 日闭馆。SERNATUR 2026 年 6 月公布的参考票价为成人 2,500、儿童 1,000、长者 1,500 智利比索。上观景台前到售票处查询当日安排。",
        "transport": "从英国街区或客运站可搭出租车到山城 Parte Alta 的 Juan Pablo II 街纪念碑入口。步行上山要经过有坡度的城市道路，出发时一起安排下山方式。",
        "history": "纪念碑及内部博物馆在 2000 年前后建成。馆内可看礼仪用品和教会人士赠送的物件。到观景台先找科金博港，再沿着海岸向北望向拉塞雷纳。",
        "route": [
          "抵达埃尔维希亚山顶广场，先找售票处。",
          "进入展厅，看看纪念碑历史和宗教藏品。",
          "到观景台先辨认科金博港，再看向北面的海岸。"
        ],
        "photo": "带件防风外套，给闭馆前的参观留些时间。站在山顶广场向上拍，能交代十字架的体量，再到观景台拍海湾。若打算连游港区和山顶，住科金博市中心方便衔接。",
        "faq": [
          [
            "入口地址在哪里？",
            "科金博 Parte Alta 片区的 Juan Pablo II 街，无门牌号。"
          ],
          [
            "博物馆几点开？",
            "09:00–17:00，1 月 1 日、5 月 1 日和 12 月 25 日闭馆。"
          ],
          [
            "需要买票吗？",
            "SERNATUR 曾公布 2026 年 6 月分档票价，当日价格以售票处为准。"
          ],
          [
            "馆内有什么？",
            "礼仪服饰、礼器、雕塑和照片。"
          ],
          [
            "可以乘车上山吗？",
            "可以，把第三千禧年十字架山顶广场设为目的地。"
          ]
        ]
      }
    }
  }
];

export const cemetery: NearbyPlace = {
  slug: cemeteryPath.slice('cerca/'.length),
  name: 'Cementerio Inglés de Guayacán',
  street: 'Errázuriz 918',
  area: 'Guayacán',
  photo: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Cementerio_Ingl%C3%A9s_de_Coquimbo.jpg/500px-Cementerio_Ingl%C3%A9s_de_Coquimbo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Cementerio_Ingl%C3%A9s_de_Coquimbo.jpg',
    credit: 'Primoya · Wikimedia Commons',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    width: 500,
    height: 667,
  },
  reviews: {
    rating: '4.5/5 (11)',
    url: 'https://www.tripadvisor.com.mx/Attraction_Review-g303669-d10088907-Reviews-Cementerio_Ingles-Coquimbo_Coquimbo_Region.html',
  },
  sources: [
    ['Del Faro al Puerto', 'https://delfaroalpuerto.cl/2021/09/20/cementerio-ingles/'],
    ['Crematorio Guayacán', 'https://www.crematorioguayacan.cl/'],
  ],
};

export function nearbyHeading(lang: NearbyLanguage) {
  return { es: 'Qué visitar cerca', en: 'Nearby attractions', zh: '周边游览' }[lang];
}

export const nearbyGuides = [...churchToCross, ...regionalStops];

export function nearbyStops(lang: NearbyLanguage) {
  const stops = nearbyGuides.map((place) => ({
    slug: place.slug,
    city: place.city ?? 'Coquimbo',
    name: place.copy[lang].name,
    tagline: place.copy[lang].tagline,
  }));
  const { name, tagline } = cemeteryCopy[lang];
  stops.splice(1, 0, { slug: cemetery.slug, name, tagline, city: 'Coquimbo' });
  return stops;
}
