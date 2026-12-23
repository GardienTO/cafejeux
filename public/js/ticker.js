// Worker qui rythme les demandes : dans un onglet caché, les minuteries de la page peuvent ne sonner qu'une fois par
// minute.
setInterval(() => postMessage(null), 1000);
