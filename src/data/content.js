// ✏️ Edit everything in this file to personalize the site.

export const names = {
  from: "Jorge",
  to: "Tammy",
};

export const letter = {
  heading: "Feliz Año Nuevo, Mi amor ❤️",
  // Use "\n\n" to start a new paragraph.
  body: `Tammy,

Ya se acabó el año y solo quería decirte lo feliz y agradecido que estoy de haberte encontrado y de poder compartir mi vida contigo.

De verdad, gracias por tantos momentos bonitos, por las risas, las desveladas, las aventuras, nuestra increíble primera cita y hasta por esas pequeñas cosas que hacemos juntos y que tal vez parecen insignificantes, pero que para mí significan muchísimo. Me encanta pensar en todo lo que hemos vivido y darme cuenta de que tengo tantos recuerdos de este año en los que apareces tú. Y si pudiera volver a vivir alguno de esos días, lo haría sin pensarlo.

En el 2027, de todas las cosas que podría pedir, creo que la que más quiero es seguir compartiendo tiempo contigo. Quiero más aventuras, más citas, más mañanas juntos, más risas por cualquier tontería y muchísimos momentos que todavía nos faltan por vivir. No sabes lo bonito que es tener a alguien con quien simplemente quieres compartir hasta el momento más sencillo del día.

Creo varias veces he dicho esto, pero cuando pienso en el futuro hay muchas cosas que me gustaría hacer contigo. Me imagino casándonos, teniendo nuestra propia casa, viajando por muchos lugares, yendo a todos lados agarrados de la mano, llegando del trabajo para bañarnos juntos y terminando el día abrazados. Y también me imagino todas esas cosas que parecen muy normales, pero que a mí me harían inmensamente feliz si las pudiera compartir contigo. Porque al final, más que todos esos planes, lo que realmente quiero es que seas tú con quien pueda vivirlos.

A veces me pongo a pensar en lo curioso que es cómo una persona puede llegar a significar tanto para alguien y cómo, poco a poco, empieza a formar parte de tus planes, tus sueños y hasta de la manera en la que imaginas tu futuro. Y eso me pasa contigo. Me hace muchísima ilusión pensar que todavía tenemos tantas primeras veces por vivir, tantos lugares por conocer y tantas historias que algún día serán nuestros recuerdos favoritos.

No quiero que pensemos que todo tiene que ser perfecto. Sé que habrá días buenos, días difíciles y momentos en los que las cosas no salgan como esperamos. Seguramente habrá cosas que tendremos que aprender el uno del otro, pero me gustaría que pudiéramos seguir creciendo, aprendiendo y disfrutando de todo lo que venga. Quiero que podamos ser nosotros mismos, apoyarnos, escucharnos y seguir encontrando motivos para elegirnos todos los días.

Espero que este año nos acerque todavía más, que podamos cumplir muchos de esos sueños que tenemos y que sigamos creando recuerdos de los que algún día podamos sentarnos a hablar y decir: ¿Te acuerdas cuando...?. Y ojalá que, cuando lleguen muchos años nuevos, todavía podamos estar juntos, abrazarnos a medianoche y emocionarnos por todo lo que nos espera.

La verdad, no se me ocurre una mejor manera de terminar este año ni una mejor forma de empezar el siguiente que teniéndote a mi lado. Si algo quiero pedirle a este nuevo año, es que nos regale muchísimo tiempo juntos y la oportunidad de seguir construyendo todo eso que tanto me ilusiona contigo.

Gracias por ser una parte tan bonita de mi vida, pekas. Gracias por dejarme conocerte, por compartir tantos pedacitos de ti conmigo y por hacer que tenga tantas ganas de descubrir lo que viene. No sé qué nos tenga preparado la vida, pero sí sé que me emociona muchísimo imaginar todo lo que todavía nos falta.

Te amo muchísimo, Pekas. Y si pudiera pedir una sola cosa para este año que comienza, sería que no nos falten motivos para seguir sonriendo juntos.

Feliz Año Nuevo, mi amor. ❤️
`,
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
