const copyButton = document.querySelector("#copy-button");

copyButton.addEventListener("click", async () => {
  const text = [
    "**Ars Carmesii (Berserker)**",
    "",
    "Desenvolvida por Marcy Darkwood durante o isolamento, a Ars Carmesii transforma o corpo numa extensão do poder paranormal. Sangue, ossos, nervos e membros podem ser moldados e usados de formas incomuns, como se cada parte respondesse diretamente à sua vontade. A técnica representa o ápice do elemento biológico convertido em força de combate, sem ferramentas ou limitações morais.",
    "",
    "O estilo não se limita ao sangue; Ele combina diferentes manifestações corporais, cada uma com sua própria forma e função. Sangue pode ganhar consistência e mudar de forma; Ossos podem assumir formatos rígidos; Nervos podem se estender como fios; e os membros podem se desprender e agir como entidades por um curto período. Em conjunto, essas habilidades tornam a Ars Carmesii versátil e imprevisível, permitindo que Marcy adapte o próprio corpo à situação, em troca de claro, a própria vitalidade em risco pelos ferimentos."
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyButton.querySelector("span").textContent = "Copiado";
  } catch {
    copyButton.querySelector("span").textContent = "Falha ao copiar";
  }

  setTimeout(() => {
    copyButton.querySelector("span").textContent = "Copiar texto";
  }, 1800);
});