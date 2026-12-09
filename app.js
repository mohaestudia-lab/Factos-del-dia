const quotes = [
  {q:"Quien arregla su jardín no tiene tiempo para mirar el de los demás.",c:"REFLEXIÓN"},
  {q:"La ropa usada sirve para estar por casa, pero a veces da vergüenza ponértela en la calle.",c:"CALLE"},
  {q:"No todo el que está callado está de acuerdo; algunos simplemente ya entendieron.",c:"REALIDAD"},
  {q:"Hay gente que te quiere ver bien, pero nunca mejor que ella.",c:"INDIRECTA"},
  {q:"A veces perder el plan es la mejor forma de encontrarte.",c:"REFLEXIÓN"},
  {q:"Quien solo aparece cuando necesita algo ya te ha dicho qué lugar ocupas.",c:"INDIRECTA"},
  {q:"No confundas tener acceso a alguien con tener importancia en su vida.",c:"REALIDAD"},
  {q:"El respeto se nota más en cómo te tratan cuando no necesitan nada de ti.",c:"REALIDAD"},
  {q:"Hay silencios que explican más que veinte mensajes.",c:"REFLEXIÓN"},
  {q:"No presumas de lealtad si cambias de versión según quién te escuche.",c:"INDIRECTA"},
  {q:"La prisa por demostrar algo suele venir de quien todavía no lo ha conseguido.",c:"FACTO"},
  {q:"A quien le molesta tu tranquilidad quizá le convenía tu caos.",c:"INDIRECTA"},
  {q:"No todo lo caro tiene valor y no todo lo sencillo es poca cosa.",c:"REFLEXIÓN"},
  {q:"La confianza tarda en llegar y un segundo en cambiar de dirección.",c:"REALIDAD"},
  {q:"Hay puertas que se cierran solas cuando dejas de empujarlas.",c:"REFLEXIÓN"},
  {q:"Ser buena persona no significa estar disponible para todo el mundo.",c:"FACTO"},
  {q:"Quien habla mucho de códigos suele olvidarse de cumplirlos.",c:"INDIRECTA"},
  {q:"No necesitas ganar todas las discusiones para tener razón en tu vida.",c:"REFLEXIÓN"},
  {q:"La gente nota tu ausencia cuando deja de recibir lo que daba por hecho.",c:"REALIDAD"},
  {q:"Un consejo que no sigues también puede ser una lección.",c:"FACTO"},
  {q:"No es orgullo: a veces simplemente ya no te nace insistir.",c:"INDIRECTA"},
  {q:"La mejor respuesta a algunas provocaciones es seguir con tu día.",c:"CALLE"},
  {q:"Quien cuida lo pequeño demuestra cómo tratará lo importante.",c:"REFLEXIÓN"},
  {q:"No todo el mundo merece una explicación; algunos ya vieron tus actos.",c:"REALIDAD"},
  {q:"Puedes echar de menos una etapa y aun así no querer volver.",c:"FACTO"},
  {q:"La apariencia llama la atención; la forma de ser decide quién se queda.",c:"REFLEXIÓN"},
  {q:"Hay personas que piden sinceridad y se enfadan cuando la reciben.",c:"INDIRECTA"},
  {q:"No rebajes tus límites para encajar en sitios que no te hacen bien.",c:"FACTO"},
  {q:"Quien te escucha solo para responder nunca llegó a escucharte.",c:"REALIDAD"},
  {q:"A veces madurar es dejar de tomarte todo como algo personal.",c:"REFLEXIÓN"},
  {q:"No hace falta anunciar cada paso; los resultados también hablan.",c:"CALLE"}
];

// La misma frase se mantiene durante todo el día y cambia según la fecha local.
const now = new Date();
const start = new Date(now.getFullYear(), 0, 0);
const dayOfYear = Math.floor((now - start) / 86400000);
const index = (dayOfYear + now.getFullYear() * 7) % quotes.length;
const item = quotes[index];
document.getElementById("quote").textContent = item.q;
document.getElementById("category").textContent = item.c;
document.getElementById("date-label").textContent = now.toLocaleDateString("es-ES",{day:"2-digit",month:"short",year:"numeric"}).toUpperCase();
document.getElementById("day-count").textContent = `FACTO ${String(dayOfYear).padStart(3,"0")} · ${quotes.length} FRASES`;

const feedback = document.getElementById("feedback");
document.getElementById("copy-btn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(`“${item.q}” — FACTOS DEL DÍA`); feedback.textContent = "COPIADO. SUÉLTALO."; }
  catch { feedback.textContent = "No se pudo copiar en este navegador."; }
});
document.getElementById("share-btn").addEventListener("click", async () => {
  const data = {title:"Facto del día",text:`“${item.q}”\n\n— FACTOS DEL DÍA`};
  if (navigator.share) { try { await navigator.share(data); } catch(e) {} }
  else { try { await navigator.clipboard.writeText(data.text); feedback.textContent="FRASE COPIADA PARA COMPARTIR."; } catch(e) { feedback.textContent="Comparte la frase manualmente."; } }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
