import fetch from "node-fetch";
import FormData from "form-data";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  try {
    const { imagemBase64 } = req.body;

    if (!imagemBase64) {
      return res.status(400).json({ error: "Imagem não enviada" });
    }

    const formData = new FormData();
    formData.append("model", "gpt-image-1");
    formData.append(
      "image",
      Buffer.from(imagemBase64, "base64"),
      "input.png"
    );
    formData.append(
      "prompt",
      `Melhore a imagem fornecida, focando em : nitidez, cores, iluminação, remoção de ruído
      - Tipo de imagem: comida
      - Conteúdo principal: uma pessoa segurando um lanche
      - Condição atual: escura, granulada, desfocada, cores desbotadas, com ruído
      - Aumente resolução e nitidez (4K), ajuste iluminação, cores realistas, remova ruído.
      - Estilo fotorrealista/cinematográfico sem alterar conteúdo principal.`
    );

    const response = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: formData,
    });

    const result = await response.json();
    res.status(200).json(result);
  } catch (error) {
    console.error("Erro:", error);
    res.status(500).json({ error: "Falha ao melhorar imagem" });
  }
}
