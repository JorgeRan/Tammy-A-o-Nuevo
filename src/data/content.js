// ✏️ Edit everything in this file to personalize the site.

export const names = {
  from: "Jorge",
  to: "Tammy",
};

export const letter = {
  heading: "Feliz Año Nuevo, Mi amor ❤️",
  // Use "\n\n" to start a new paragraph.
  body: `Tammy,

Ya se está acabando el año y no quería dejarlo terminar sin decirte lo feliz y agradecido que estoy de haberte tenido en mi vida durante este tiempo.

De verdad, gracias por tantos momentos bonitos, por las risas, las desveladas, las aventuras, la increible primera cita y hasta por esas pequeñas cosas que hacemos juntos y que tal vez parecen insignificantes, pero que para mí significan muchísimo. Si algo tengo claro es que este año tiene muchísimos recuerdos que siempre voy a guardar con mucho cariño, y me encanta que tú seas parte de ellos.

Cuando sean las doce y empiece el 2027, de todas las cosas que podría pedir, creo que la que más quiero es seguir compartiendo tiempo contigo. Quiero más aventuras, más citas, más mañanas juntos, más risas por cualquier tontería y muchísimos momentos que todavía nos faltan por vivir.

No sé si alguna vez te lo he dicho así, pero cuando pienso en el futuro hay muchísimas cosas que me gustaría hacer contigo. Me imagino casándonos, teniendo nuestra propia casa, viajando por muchos lugares, yendo al super agarrados de la mano, llegando del trabajo para bañarnos juntos y terminando el día abrazados. Y también me imagino todas esas cosas que parecen muy normales, pero que a mí me harían muy feliz si las pudiera compartir contigo.

No quiero que pensemos que todo tiene que ser perfecto. Sé que habrá días buenos, días difíciles y momentos en los que las cosas no salgan como esperamos, pero me gustaría que pudiéramos seguir aprendiendo, creciendo y disfrutando de todo lo que venga, juntos.

Espero que este año nos acerque todavía más, que podamos cumplir muchos de esos sueños que tenemos y que sigamos creando recuerdos de los que algún día podamos sentarnos a hablar y decir: ¿Te acuerdas cuando...?.

La verdad, no se me ocurre una mejor manera de terminar este año ni una mejor forma de empezar el siguiente que teniéndote a mi lado.

Gracias por ser una parte tan bonita de mi vida, pekas. No sabes cuánto me emociona pensar en todo lo que todavía nos falta.

Te amo muchísimo, Pekas. ❤️`,
  signature: "— Jorge",
};

// Drop your photos/videos into /public/media and reference them here.
// "type" is "image" or "video". Each item can have an optional "caption".
// "withBase" prefixes paths with the site's base URL, so links keep working when
// deployed under a subpath (e.g. GitHub Pages project sites like /repo-name/).
const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const media = [
  { type: "image", src: withBase("/media/memory-01.jpg"), caption: "" },
  { type: "video", src: withBase("/media/memory-02.mp4"), caption: "" },
  { type: "video", src: withBase("/media/memory-03.mp4"), caption: "" },
  { type: "image", src: withBase("/media/memory-04.jpg"), caption: "" },
  { type: "video", src: withBase("/media/memory-05.mp4"), caption: "" },
  { type: "image", src: withBase("/media/memory-06.png"), caption: "" },
  { type: "video", src: withBase("/media/memory-07.mp4"), caption: "" },
];
