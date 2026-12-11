// Archivo: mensajes.js (Completo: Días 1 al 24 personalizados con tus fotos reales)

const CARTAS_ADVIENTO = [
  {
    dia: 1,
    imagen: "imagenes/1.jpg",
    titulo: "Nuestros suéteres navideños",
    mensaje:
      "Arrancamos este calendario con nosotros dos pegaditos, tirando piquito y estrenando nuestros suéteres navideños iguales, mi amorcito. Me encanta cómo hasta en los detalles más pequeños hacemos el equipo perfecto. Tenerte así de cerquita es mi plan favorito en todo el mundo. Te amo muto."
  },
  {
    dia: 2,
    imagen: "imagenes/2.jpg",
    titulo: "Esa sonrisa que me derrite",
    mensaje:
      "Mírate esa sonrisa tan radiante mientras te doy un besito en el cachete en plena noche navideña, mi princesita. Con nuestros sacos de arbolito puestos y tus ojitos brillando así, siento que no necesito absolutamente nada más. Eres lo más hermoso que me ha pasado en la vida."
  },
  {
    dia: 3,
    imagen: "imagenes/3.jpg",
    titulo: "Chispitas y abrazos bajo la noche",
    mensaje:
      "Esta foto con las chispitas encendidas y nosotros abrazados dándonos un beso me llena el corazón de magia, mi cielito. Entre luces, frío de diciembre y tu calorcito pegado al mío, ese instante quedó guardado para siempre en mi alma. Gracias por iluminar mi vida, te amo muto."
  },
  {
    dia: 4,
    imagen: "imagenes/4.jpg",
    titulo: "En medio de la multitud, solo tú",
    mensaje:
      "Aunque estuviéramos rodeados de muchísima gente en pleno concierto, mi única atención siempre estabas siendo tú, mi muñequita. Te veías espectacular con esa blusa brillante y haciendo trompitas para la selfie conmigo. Contigo cualquier parche se vuelve el mejor recuerdo."
  },
  {
    dia: 5,
    imagen: "imagenes/5.jpg",
    titulo: "Guapos frente al espejo",
    mensaje:
      "Me fascina esta selfie en el espejo porque te ves divina con tu chaqueta beige y esa sonrisa tan dulce que me tiene loco, mi amorcito. Ver lo bien que nos vemos juntos me llena de orgullo y ternura. Eres mi compañera favorita para salir, reír y tomarnos mil fotos."
  },
  {
    dia: 6,
    imagen: "imagenes/6.jpg",
    titulo: "Doble piquito para la cámara",
    mensaje:
      "Aquí estamos los dos cachete con cachete mandando besitos con esa complicidad que solo nosotros entendemos, mi princesita. Me encanta cómo me miras y lo natural que fluye todo cuando estamos juntos. Cada segundo a tu lado vale oro, te amo muto."
  },
  {
    dia: 7,
    imagen: "imagenes/7.jpg",
    titulo: "Recostadita en mi hombro",
    mensaje:
      "No hay sensación más bonita que sentir tu cabecita apoyada en mí mientras nos tomamos fotos así de cerquita, mi cielito. En esta imagen se nota toda la paz y el cariño que nos tenemos. Quédate siempre así conmigo, porque contigo todo es hogar."
  },
  {
    dia: 8,
    imagen: "imagenes/8.jpg",
    titulo: "Nuestras locuras favoritas",
    mensaje:
      "Amo esta foto en blanco y negro sacando la lengua y haciendo muecas sin pena de nada, mi muñequita. Contigo puedo ser yo mismo, reírme a carcajadas y disfrutar nuestra versión más auténtica y divertida. Gracias por ser mi novia y mi mejor amiga, te amo muto."
  },
  {
    dia: 9,
    imagen: "imagenes/9.jpg",
    titulo: "Celebrando nuestro amor",
    mensaje:
      "Qué recuerdo tan especial de ese día rodeados de globos rojos, corazones y con los dos sonriendo así de felices, mi amorcito. Te veías preciosa con tu collarcito de perla y esa mirada llena de ternura. Contigo cada salida se siente como una celebración inolvidable."
  },
  {
    dia: 10,
    imagen: "imagenes/10.jpg",
    titulo: "Bajo luces moradas y besitos",
    mensaje:
      "Me encanta esta toma tan cerquita con esas luces moradas iluminándonos mientras tú mandas un beso y yo hago caras chistosas, mi princesita. Amo nuestra espontaneidad y lo bien que la pasamos sin importar dónde estemos. Eres mi persona favorita en el universo, te amo muto."
  },
  {
    dia: 11,
    imagen: "imagenes/11.jpg",
    titulo: "Abrazaditos y sin querer soltarnos",
    mensaje:
      "Esta foto me derrite por completo: tú abrazándome por el cuello con tu diadema brillante y yo dándote un piquito en el cachete, mi cielito. En tus brazos encuentro toda la calma del mundo y esa mirada tuya me enamora cada día más. Qué suerte tengo de llamarte mía."
  },
  {
    dia: 12,
    imagen: "imagenes/12.jpg",
    titulo: "Caritas graciosas en fondo naranja",
    mensaje:
      "No puedo evitar reírme cada vez que veo nuestras expresiones en esta foto frente a ese fondo naranja, mi muñequita. Me fascina que podamos ser así de relajados, hacer muecas juntos y guardar recuerdos tan genuinos de nuestra relación. Contigo la vida siempre es más alegre, te amo muto."
  },
  {
    dia: 13,
    imagen: "imagenes/13.jpg",
    titulo: "Un beso bajo techo de bambú",
    mensaje:
      "Qué momento tan mágico quedó capturado aquí, dándonos un beso tierno bajo ese quiosco de guadua rodeados de naturaleza, mi amorcito. La forma en que pones tu manito en mi rostro me hace sentir el hombre más querido del planeta. Quiero seguir viajando y descubriendo lugares así contigo."
  },
  {
    dia: 14,
    imagen: "imagenes/14.jpg",
    titulo: "Entre hojas verdes y tu sonrisa",
    mensaje:
      "Míranos rodeados de vegetación, yo con mi gorra roja haciendo cara de bravo y tú regalando esa sonrisa perfecta que me vuelve loco, mi princesita. Me encanta el contraste de nuestras expresiones y lo mucho que disfrutamos ese paseo juntos. Eres lo más lindo de mi vida."
  },
  {
    dia: 15,
    imagen: "imagenes/15.jpg",
    titulo: "Perdidos entre palmeras y abrazos",
    mensaje:
      "Esta foto abrazados en medio de tantas palmeras y plantas parece sacada de una película romántica, mi cielito. Tenerte apretadita contra mí mientras nos besamos rodeados de verde es de mis recuerdos más preciados. Gracias por entregarte así a nuestro amor, te amo muto."
  },
  {
    dia: 16,
    imagen: "imagenes/16.jpg",
    titulo: "Risas puras bajo los árboles",
    mensaje:
      "Amo ver esa carcajada tan sincera en tu carita recostada en mi hombro mientras yo saco la lengua bajo los árboles, mi muñequita. Esta foto resume perfectamente lo que somos: alegría pura, confianza y un amor gigantesco que no para de crecer. Te amo muto hoy y siempre."
  },
  {
    dia: 17,
    imagen: "imagenes/17.jpg",
    titulo: "Tu dulzura y mis muecas",
    mensaje:
      "Mientras yo hago mi típica mueca apretando los dientes con la gorra roja puesta, tú sales tan angelical y preciosa como siempre, mi amorcito. Me encanta cómo nos complementamos y lo bien que la pasamos juntos en cada salida. Eres la dueña completa de mi corazón."
  },
  {
    dia: 18,
    imagen: "imagenes/18.jpg",
    titulo: "Miradita enamorada en las escaleras",
    mensaje:
      "Lo que más amo de esta foto frente al espejo de las escaleras es la forma tan tierna en la que me miras sonriendo, mi princesita. Te veías hermosa con tu blusita blanca y tu diadema brillante. Sentir esa mirada tuya sobre mí me hace sentir invencible, te amo muto."
  },
  {
    dia: 19,
    imagen: "imagenes/19.jpg",
    titulo: "Sacando la lengua sin parar",
    mensaje:
      "Esta selfie tan pegaditos sacando la lengua los dos demuestra que nunca nos aburrimos cuando estamos juntos, mi cielito. Amo nuestra química, nuestras bromas internas y esa confianza tan bonita que tenemos para ser tal cual somos. Contigo cada día es una aventura."
  },
  {
    dia: 20,
    imagen: "imagenes/20.jpg",
    titulo: "Cuidándote siempre de la mano",
    mensaje:
      "Me fascina esta foto con mi brazo rodeándote y tú brillando con esa sonrisa tan espectacular y tu collar de corazoncito, mi muñequita. Estar a tu lado cuidándote y viéndote tan feliz es mi mayor orgullo. Gracias por regalarme los mejores momentos de mi vida, te amo muto."
  },
  {
    dia: 21,
    imagen: "imagenes/21.jpg",
    titulo: "Dos cabecitas juntas bajo la luz",
    mensaje:
      "Qué ángulo tan lindo y diferente tiene esta foto con nuestras frentes pegaditas bajo esa lámpara cálida, mi amorcito. Parece que la luz nos estuviera iluminando justo a los dos para recordarnos lo bonito que brillamos juntos. Quédate siempre así de cerca de mí."
  },
  {
    dia: 22,
    imagen: "imagenes/22.jpg",
    titulo: "Besitos en primer plano",
    mensaje:
      "Me derrito viendo esta toma tan cerquita de nuestros rostros haciendo trompitas de beso para la cámara, mi princesita. Tus ojitos expresivos y tu ternura me tienen completamente enamorado desde el primer día. No me alcanzan las palabras para decirte cuánto te amo muto."
  },
  {
    dia: 23,
    imagen: "imagenes/23.jpg",
    titulo: "Un abrazo a contraluz",
    mensaje:
      "Esta foto abrazados con ese destello de luz rodeándonos parece un sueño hecho realidad, mi cielito. Tenerte recostada sobre mi pecho mientras te rodeo con mis brazos es mi refugio favorito en todo el universo. Gracias por ser mi paz en medio de todo."
  },
  {
    dia: 24,
    imagen: "imagenes/24.jpg",
    titulo: "¡Feliz Navidad, Mi Amorcito!",
    mensaje:
      "Cerramos estas 24 cajitas con esta foto tan tierna de ti arropadita con tu capucha blanca guiñando el ojo mientras te abrazo, mi muñequita. Gracias por cada risa, cada beso y cada recuerdo mágico de este álbum. Que esta y todas las navidades nos encuentren así de enamorados. ¡Te amo muto!"
  }
];
